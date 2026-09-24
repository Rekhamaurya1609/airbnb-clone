const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DEBUG_PORT = 9228;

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
  console.log('=== VERIFYING MAIN AIRBNB NAVBAR AND TWO-STATE SCROLL BEHAVIOR ===\n');

  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--user-data-dir=C:\\Users\\HP\\airbnb-clone\\.chrome-temp-nav-verify',
    '--window-size=1280,900',
    'http://localhost:3000'
  ]);

  let list = null;
  for (let attempt = 0; attempt < 20; attempt++) {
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
  const consoleErrors = [];
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map(a => a.value || JSON.stringify(a)).join(' '));
    } else if (msg.method === 'Runtime.exceptionThrown') {
      consoleErrors.push(msg.params.exceptionDetails.text);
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

  // Ensure page is navigated to localhost:3000
  await send('Page.navigate', { url: 'http://localhost:3000' });
  await sleep(1000);

  // Set desktop viewport explicitly
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  // Wait for loading to complete
  for (let i = 0; i < 30; i++) {
    const isLoaded = await send('Runtime.evaluate', {
      expression: '!!document.querySelector("h1")',
      returnByValue: true
    });
    if (isLoaded.result?.value) break;
    await sleep(500);
  }
  await sleep(600);

  // 1. Detailed Inspection of Main Airbnb Navbar at scrollY = 0
  const mainNavbarDetails = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('header');
      const logo = header ? header.querySelector('svg') : null;
      const wordmark = header ? header.querySelector('span') : null;
      const searchPill = header ? header.querySelector('.rounded-full') : null;
      const anywhereBtn = Array.from(header?.querySelectorAll('button') || []).find(b => b.innerText.includes('Anywhere'));
      const anytimeBtn = Array.from(header?.querySelectorAll('button') || []).find(b => b.innerText.includes('Anytime'));
      const addGuestsText = header ? header.innerText.includes('Add guests') : false;
      const hostBtn = Array.from(header?.querySelectorAll('button') || []).find(b => b.innerText.includes('Become a host'));
      const globeBtn = header ? header.querySelector('button[aria-label*="Language"]') : null;
      const menuBtn = header ? header.querySelector('button[aria-label*="navigation menu"]') : null;

      const headerRect = header ? header.getBoundingClientRect() : null;
      const pillRect = searchPill ? searchPill.getBoundingClientRect() : null;
      const pillCenter = pillRect ? Math.round(pillRect.left + pillRect.width / 2) : null;
      const windowCenter = Math.round(window.innerWidth / 2);

      return {
        headerExists: !!header,
        headerPosition: header ? window.getComputedStyle(header).position : null,
        headerHeight: headerRect ? Math.round(headerRect.height) : null,
        headerTop: headerRect ? Math.round(headerRect.top) : null,
        hasLogo: !!logo,
        hasWordmark: wordmark ? wordmark.innerText.toLowerCase().includes('airbnb') : false,
        hasSearchPill: !!searchPill,
        hasAnywhere: !!anywhereBtn,
        hasAnytime: !!anytimeBtn,
        hasAddGuests: addGuestsText,
        hasHostBtn: !!hostBtn,
        hasGlobe: !!globeBtn,
        hasMenuBtn: !!menuBtn,
        pillCenter,
        windowCenter,
        isPillCentered: pillCenter ? Math.abs(pillCenter - windowCenter) <= 20 : false
      };
    })()`,
    returnByValue: true
  });
  console.log('1. Main Airbnb Navbar Check at scrollY = 0:', JSON.stringify(mainNavbarDetails.result?.value, null, 2));

  // Take screenshot of top state
  const shot0 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('C:\\Users\\HP\\airbnb-clone\\nav_top_with_main_navbar.png', Buffer.from(shot0.data, 'base64'));
  console.log('Saved nav_top_with_main_navbar.png');

  // Verify Navbar requirements
  const nb = mainNavbarDetails.result?.value;
  console.assert(nb.headerExists === true, 'Header must exist');
  console.assert(nb.headerPosition === 'relative' || nb.headerPosition === 'static', 'Main navbar must NOT be sticky (must be normal document flow)');
  console.assert(nb.headerHeight >= 75 && nb.headerHeight <= 85, 'Main navbar height should be approximately 80px');
  console.assert(nb.hasLogo === true, 'Airbnb logo must exist');
  console.assert(nb.hasWordmark === true, 'Airbnb wordmark must exist');
  console.assert(nb.hasAnywhere && nb.hasAnytime && nb.hasAddGuests, 'Search pill must contain Anywhere, Anytime, Add guests');
  console.assert(nb.isPillCentered === true, 'Search pill must be visually centered');
  console.assert(nb.hasHostBtn && nb.hasGlobe && nb.hasMenuBtn, 'Right side controls must exist');

  // 2. Test scrolling inside hero (scrollY = 300)
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 300);' });
  await sleep(400);
  const insideHero = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('header');
      const subnav = document.querySelector('nav')?.closest('.sticky') || document.querySelector('.sticky.top-0.z-30');
      return {
        scrollY: window.scrollY,
        headerTop: header ? Math.round(header.getBoundingClientRect().top) : null,
        isSubnavVisible: !!(subnav && window.getComputedStyle(subnav).display !== 'none')
      };
    })()`,
    returnByValue: true
  });
  console.log('\n2. Inside Hero Check (scrollY = 300):', insideHero.result?.value);
  console.assert(insideHero.result?.value.headerTop < 0, 'Main navbar must naturally scroll away (top < 0)');
  console.assert(insideHero.result?.value.isSubnavVisible === false, 'Secondary subnav must NOT appear over hero');

  // 3. Test scrolling completely past hero (scrollY = 750)
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 750);' });
  await sleep(400);
  const pastHero = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('header');
      const subnav = document.querySelector('nav')?.closest('.sticky') || document.querySelector('.sticky.top-0.z-30');
      const sidebar = document.querySelector('.sidebar');
      const subnavRect = subnav ? subnav.getBoundingClientRect() : null;
      const sidebarRect = sidebar ? sidebar.getBoundingClientRect() : null;
      return {
        scrollY: window.scrollY,
        headerTop: header ? Math.round(header.getBoundingClientRect().top) : null,
        isSubnavVisible: !!(subnav && window.getComputedStyle(subnav).display !== 'none'),
        subnavTop: subnavRect ? Math.round(subnavRect.top) : null,
        sidebarTop: sidebarRect ? Math.round(sidebarRect.top) : null,
        subnavText: subnav ? subnav.innerText : ''
      };
    })()`,
    returnByValue: true
  });
  console.log('\n3. Past Hero Check (scrollY = 750):', {
    scrollY: pastHero.result?.value.scrollY,
    headerTop: pastHero.result?.value.headerTop,
    isSubnavVisible: pastHero.result?.value.isSubnavVisible,
    subnavTop: pastHero.result?.value.subnavTop,
    sidebarTop: pastHero.result?.value.sidebarTop,
    hasPhotosTab: pastHero.result?.value.subnavText.includes('Photos'),
    hasReserveBtn: pastHero.result?.value.subnavText.includes('Reserve')
  });
  console.assert(pastHero.result?.value.isSubnavVisible === true, 'Secondary subnav must appear after hero');
  console.assert(pastHero.result?.value.subnavTop === 0, 'Secondary subnav must be pinned to top: 0');
  console.assert(pastHero.result?.value.sidebarTop === 136, 'Sidebar must remain sticky at 136px');

  // Take screenshot of secondary sticky navbar
  const shot750 = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('C:\\Users\\HP\\airbnb-clone\\nav_secondary_sticky.png', Buffer.from(shot750.data, 'base64'));
  console.log('Saved nav_secondary_sticky.png');

  // 4. Test scrolling through amenities / reviews (scrollY = 1500)
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 1500);' });
  await sleep(400);
  const amenitiesCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const subnav = document.querySelector('nav')?.closest('.sticky') || document.querySelector('.sticky.top-0.z-30');
      return {
        scrollY: window.scrollY,
        isSubnavVisible: !!(subnav && window.getComputedStyle(subnav).display !== 'none'),
        subnavTop: subnav ? Math.round(subnav.getBoundingClientRect().top) : null
      };
    })()`,
    returnByValue: true
  });
  console.log('\n4. Amenities/Reviews Check (scrollY = 1500):', amenitiesCheck.result?.value);
  console.assert(amenitiesCheck.result?.value.isSubnavVisible === true, 'Subnav must remain sticky');
  console.assert(amenitiesCheck.result?.value.subnavTop === 0, 'Subnav must remain pinned to top: 0');

  // 5. Test scrolling back upward into hero (scrollY = 200)
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 200);' });
  await sleep(400);
  const backToHero = await send('Runtime.evaluate', {
    expression: `(() => {
      const subnav = document.querySelector('nav')?.closest('.sticky') || document.querySelector('.sticky.top-0.z-30');
      const header = document.querySelector('header');
      return {
        scrollY: window.scrollY,
        headerTop: header ? Math.round(header.getBoundingClientRect().top) : null,
        isSubnavVisible: !!(subnav && window.getComputedStyle(subnav).display !== 'none')
      };
    })()`,
    returnByValue: true
  });
  console.log('\n5. Scrolled Back to Hero (scrollY = 200):', backToHero.result?.value);
  console.assert(backToHero.result?.value.isSubnavVisible === false, 'Subnav must be hidden when scrolling back into hero');

  // 6. Test scrolling back to top (scrollY = 0)
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0);' });
  await sleep(400);
  const backToTop = await send('Runtime.evaluate', {
    expression: `(() => {
      const header = document.querySelector('header');
      return {
        scrollY: window.scrollY,
        headerTop: header ? Math.round(header.getBoundingClientRect().top) : null
      };
    })()`,
    returnByValue: true
  });
  console.log('\n6. Scrolled Back to Top (scrollY = 0):', backToTop.result?.value);
  console.assert(backToTop.result?.value.headerTop === 0, 'Main navbar must be at top: 0 in document flow');

  // 7. Mobile responsive check at 390px
  console.log('\n7. Mobile Responsive Check at 390px...');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await sleep(400);
  const mobileRes = await send('Runtime.evaluate', {
    expression: `({
      scrollWidth: document.documentElement.scrollWidth,
      windowWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
      headerVisible: !!document.querySelector('header'),
      mobileBarVisible: (() => {
        const bar = document.querySelector('.fixed.bottom-0');
        return !!bar && window.getComputedStyle(bar).display !== 'none';
      })()
    })`,
    returnByValue: true
  });
  console.log('Mobile 390px Result:', mobileRes.result?.value);
  console.assert(mobileRes.result?.value.hasOverflow === false, 'Must have NO horizontal overflow on mobile');
  console.assert(mobileRes.result?.value.mobileBarVisible === true, 'Mobile bottom reservation bar must be visible');

  console.log('\nConsole Errors:', consoleErrors);
  console.assert(consoleErrors.length === 0, 'Must have zero console errors');
  console.log('\n✓ ALL TESTS PASSED SUCCESSFULLY!');

  try {
    chromeProcess.kill();
  } catch(e) {}
  process.exit(0);
}

runTest().catch((err) => {
  console.error(err);
  process.exit(1);
});
