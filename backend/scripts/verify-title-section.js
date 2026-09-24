const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DEBUG_PORT = 9238;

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
  console.log('=== VERIFYING TITLE AND REMOVAL OF SUBTITLE ===\n');

  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--user-data-dir=C:\\Users\\HP\\airbnb-clone\\.chrome-temp-title-verify',
    '--window-size=1536,1000',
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

  for (let i = 0; i < 30; i++) {
    const res = await send('Runtime.evaluate', {
      expression: '!!document.querySelector("h1")'
    });
    if (res.result && res.result.value) break;
    await sleep(500);
  }

  await sleep(1000);

  const evalResult = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const h1 = document.querySelector('h1');
        const photos = document.getElementById('photos');
        const shareBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Share'));
        const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Save') || b.textContent.includes('Saved'));
        
        // Check for subtitle text in the header area
        const headerSection = h1 ? h1.closest('section') : null;
        const subtitleText = headerSection ? headerSection.textContent : '';
        const containsSubtitle = subtitleText.includes('Entire serviced apartment') || subtitleText.includes('3 guests · 1 bedroom');

        const h1Rect = h1 ? h1.getBoundingClientRect() : null;
        const photosRect = photos ? photos.getBoundingClientRect() : null;
        const gap = (h1Rect && photosRect) ? Math.round(photosRect.top - h1Rect.bottom) : null;

        return {
          titleText: h1 ? h1.textContent.trim() : null,
          containsSubtitle,
          hasShareBtn: !!shareBtn,
          hasSaveBtn: !!saveBtn,
          gapBetweenTitleAndGallery: gap,
          h1Bottom: h1Rect ? Math.round(h1Rect.bottom) : null,
          photosTop: photosRect ? Math.round(photosRect.top) : null
        };
      })()
    `,
    returnByValue: true
  });

  console.log('Result:', JSON.stringify(evalResult.result.value, null, 2));

  // Capture screenshot of title and hero gallery
  const screenshot = await send('Page.captureScreenshot', {
    clip: { x: 0, y: 0, width: 1536, height: 700, scale: 1 }
  });
  fs.writeFileSync('title_section_verified.png', Buffer.from(screenshot.data, 'base64'));
  console.log('Saved screenshot title_section_verified.png');

  ws.close();
  chromeProcess.kill();
}

runTest().catch(console.error);
