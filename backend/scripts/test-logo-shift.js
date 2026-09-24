const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DEBUG_PORT = 9232;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

async function runTest() {
  console.log('=== INSPECTING NAVBAR AND LOGO POSITION ===\n');

  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--user-data-dir=C:\\Users\\HP\\airbnb-clone\\.chrome-temp-inspect-nav-2',
    '--window-size=1920,1080',
    'http://localhost:3000'
  ]);

  let list = null;
  for (let attempt = 0; attempt < 25; attempt++) {
    try {
      await sleep(1000);
      list = await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
      if (list && list.length > 0) break;
    } catch (e) {}
  }
  const pageTarget = list.find(t => t.type === 'page') || list[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  function send(method, params = {}) {
    return new Promise(resolve => {
      const curId = id++;
      const handler = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.id === curId) {
          ws.removeEventListener('message', handler);
          resolve(msg.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  await send('Page.enable');
  await send('Runtime.enable');

  // Wait until logo is present in DOM
  for (let i = 0; i < 30; i++) {
    const res = await send('Runtime.evaluate', {
      expression: '!!document.querySelector("header img[alt=\'Airbnb\']")'
    });
    if (res.result && res.result.value) break;
    await sleep(500);
  }

  const viewports = [1280, 1440, 1536, 1920];
  for (const w of viewports) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: w,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sleep(600);

    const metrics = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const img = document.querySelector('header img[alt="Airbnb"]');
          const header = document.querySelector('header');
          const searchPill = document.querySelector('header div.rounded-full.border');
          const hostBtn = Array.from(document.querySelectorAll('header button')).find(b => b.textContent.includes('Become a host'));
          const globes = document.querySelectorAll('header button[aria-label*="currency"], header button[aria-label*="Language"]');
          const menuBtn = document.querySelector('header button[aria-label*="navigation"]');

          const imgRect = img ? img.getBoundingClientRect() : null;
          const headerRect = header ? header.getBoundingClientRect() : null;
          const pillRect = searchPill ? searchPill.getBoundingClientRect() : null;

          return {
            windowWidth: window.innerWidth,
            logoRect: imgRect ? { left: Math.round(imgRect.left), right: Math.round(imgRect.right), top: Math.round(imgRect.top), width: Math.round(imgRect.width), height: Math.round(imgRect.height) } : null,
            headerHeight: headerRect ? Math.round(headerRect.height) : null,
            pillCenterOffset: pillRect ? Math.round((pillRect.left + pillRect.width / 2) - (window.innerWidth / 2)) : null,
            hostBtnLeft: hostBtn ? Math.round(hostBtn.getBoundingClientRect().left) : null,
            globeLeft: globes.length > 0 ? Math.round(globes[0].getBoundingClientRect().left) : null,
            menuLeft: menuBtn ? Math.round(menuBtn.getBoundingClientRect().left) : null,
          };
        })()
      `,
      returnByValue: true
    });

    console.log('Viewport ' + w + 'px:', JSON.stringify(metrics.result.value, null, 2));
  }

  ws.close();
  chromeProcess.kill();
}

runTest().catch(console.error);
