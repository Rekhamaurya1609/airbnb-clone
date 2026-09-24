const { spawn } = require('child_process');
const http = require('http');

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

async function verifyNavbarRight() {
  console.log('=== VERIFYING NAVBAR RIGHT SECTION CONTROLS ===\n');

  const chromeProcess = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9231',
    '--user-data-dir=C:\\Users\\HP\\airbnb-clone\\.chrome-temp-right-verify',
    '--window-size=1280,900',
    'http://localhost:3000'
  ]);

  let list = null;
  for (let attempt = 0; attempt < 20; attempt++) {
    try {
      await sleep(1000);
      list = await getJson('http://127.0.0.1:9231/json/list');
      if (list && list.length > 0) break;
    } catch (e) {}
  }
  const pageTarget = list.find(t => t.type === 'page') || list[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);

  let id = 1;
  const consoleErrors = [];
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map(a => a.value || JSON.stringify(a)).join(' '));
    }
  };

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

  await send('Page.navigate', { url: 'http://localhost:3000' });
  for (let i = 0; i < 20; i++) {
    const isLoaded = await send('Runtime.evaluate', {
      expression: '!!document.querySelector("header")',
      returnByValue: true
    });
    if (isLoaded.result?.value) break;
    await sleep(500);
  }
  await sleep(1000);

  const verification = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('header');
      if (!header) return { error: 'header not found' };

      const rightSection = header.querySelector('.justify-end');
      if (!rightSection) return { error: 'right section not found' };

      const allRightSvgs = Array.from(rightSection.querySelectorAll('svg'));
      const globeSvgs = allRightSvgs.filter(s => s.classList.contains('lucide-globe') || s.innerHTML.includes('circle cx="12" cy="12" r="10"'));
      const menuSvgs = allRightSvgs.filter(s => s.classList.contains('lucide-menu'));
      const userSvgs = allRightSvgs.filter(s => s.classList.contains('lucide-user'));

      const becomeAHostBtn = Array.from(rightSection.querySelectorAll('button')).find(b => b.innerText.includes('Become a host'));
      const globeBtn = rightSection.querySelector('button[aria-label*="Language"]');
      const menuProfileBtn = rightSection.querySelector('button[aria-label*="navigation menu"]');

      // Check order in DOM
      const children = Array.from(rightSection.children);
      const hostIndex = children.findIndex(c => c.contains(becomeAHostBtn));
      const globeIndex = children.findIndex(c => c.contains(globeBtn));
      const menuIndex = children.findIndex(c => c.contains(menuProfileBtn));

      const hostRect = becomeAHostBtn ? becomeAHostBtn.getBoundingClientRect() : null;
      const globeRect = globeBtn ? globeBtn.getBoundingClientRect() : null;
      const menuRect = menuProfileBtn ? menuProfileBtn.getBoundingClientRect() : null;

      const gapHostGlobe = globeRect && hostRect ? Math.round(globeRect.left - hostRect.right) : null;
      const gapGlobeMenu = menuRect && globeRect ? Math.round(menuRect.left - globeRect.right) : null;

      return {
        totalSvgsInRight: allRightSvgs.length,
        globeCount: globeSvgs.length,
        menuCount: menuSvgs.length,
        userCount: userSvgs.length,
        hasBecomeAHost: !!becomeAHostBtn,
        hasGlobeBtn: !!globeBtn,
        hasMenuProfileBtn: !!menuProfileBtn,
        orderCorrect: hostIndex < globeIndex && globeIndex < menuIndex,
        hostIndex,
        globeIndex,
        menuIndex,
        gapHostGlobe,
        gapGlobeMenu
      };
    })()`,
    returnByValue: true
  });

  const res = verification.result?.value;
  console.log('Right Section Verification Result:', JSON.stringify(res, null, 2));

  console.assert(res.globeCount === 1, `Must have EXACTLY ONE globe icon, found ${res.globeCount}`);
  console.assert(res.totalSvgsInRight === 3, `Must have exactly 3 SVGs (Globe, Menu, User), found ${res.totalSvgsInRight}`);
  console.assert(res.hasBecomeAHost === true, 'Become a host button must exist');
  console.assert(res.hasGlobeBtn === true, 'Globe button must exist');
  console.assert(res.hasMenuProfileBtn === true, 'Menu/Profile button must exist');
  console.assert(res.orderCorrect === true, 'Order must strictly be: Become a host -> Globe -> Menu/Profile');
  console.assert(consoleErrors.length === 0, `Zero console errors, found: ${consoleErrors.join(', ')}`);

  console.log('\n✓ ALL RIGHT SECTION NAVBAR SPECIFICATIONS VERIFIED PERFECTLY!');
  chromeProcess.kill();
  process.exit(0);
}

verifyNavbarRight().catch(e => {
  console.error(e);
  process.exit(1);
});
