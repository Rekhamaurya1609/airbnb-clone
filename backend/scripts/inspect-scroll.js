const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DEBUG_PORT = 9226;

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

async function test() {
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--user-data-dir=C:\\Users\\HP\\airbnb-clone\\.chrome-temp-debug',
    '--window-size=1280,900',
    'http://localhost:3000'
  ]);
  await sleep(2500);
  const list = await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
  const pageTarget = list.find(t => t.type === 'page');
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

  // Wait for loading to finish and property details to render
  for (let i = 0; i < 30; i++) {
    const isLoaded = await send('Runtime.evaluate', {
      expression: '!!document.querySelector("aside")',
      returnByValue: true
    });
    if (isLoaded.result?.value) break;
    await sleep(500);
  }
  await sleep(1000);

  function unpackRect(el) {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), height: Math.round(r.height) };
  }

  // Measure initial positions at scroll 0
  const initialInfo = await send('Runtime.evaluate', {
    expression: `(() => {
      function r(el) {
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return { top: Math.round(b.top), bottom: Math.round(b.bottom), left: Math.round(b.left), width: Math.round(b.width), height: Math.round(b.height) };
      }
      const header = document.querySelector('header');
      const promo = document.querySelector('button[aria-label="Claim"]') || Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Claim'))?.closest('.flex');
      const reservationCard = document.querySelector('aside');
      return {
        scrollY: window.scrollY,
        header: r(header),
        promo: r(promo),
        reservationCard: r(reservationCard),
      };
    })()`,
    returnByValue: true
  });
  console.log('Initial (scrollY = 0):', JSON.stringify(initialInfo.result?.value, null, 2));

  // Test multiple scroll positions
  const scrollPositions = [400, 800, 1400, 2000, 2600];
  for (const pos of scrollPositions) {
    await send('Runtime.evaluate', {
      expression: `window.scrollTo(0, ${pos});`
    });
    await sleep(400);

    const posInfo = await send('Runtime.evaluate', {
      expression: `(() => {
        function r(el) {
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return { top: Math.round(b.top), bottom: Math.round(b.bottom), left: Math.round(b.left), width: Math.round(b.width), height: Math.round(b.height) };
        }
        const sidebar = document.querySelector('.sidebar');
        const promo = document.querySelector('.sidebar .border-gray-200');
        const reservation = document.querySelector('.sidebar .rounded-2xl.border-gray-200');
        return {
          scrollY: window.scrollY,
          sidebar: r(sidebar),
          promo: r(promo),
          reservation: r(reservation)
        };
      })()`,
      returnByValue: true
    });
    console.log(`Scroll pos = ${pos}:`, JSON.stringify(posInfo.result?.value, null, 2));

    if (pos === 1400) {
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync('C:\\Users\\HP\\airbnb-clone\\scroll_1400.png', Buffer.from(shot.data, 'base64'));
      console.log('Saved scroll_1400.png');
    }
  }

  try {
    chromeProcess.kill();
  } catch(e) {}
}

test().catch(console.error);
