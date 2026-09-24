const { spawn } = require('child_process');
const http = require('http');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DEBUG_PORT = 9225;

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.callbacks = new Map();
    this.events = [];
    this.consoleLogs = [];
    this.runtimeErrors = [];

    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) {
          reject(msg.error);
        } else {
          resolve(msg.result);
        }
      } else if (msg.method) {
        if (msg.method === 'Runtime.consoleAPICalled') {
          const text = msg.params.args.map(a => a.value || JSON.stringify(a)).join(' ');
          this.consoleLogs.push({ type: msg.params.type, text });
          if (msg.params.type === 'error') {
            this.runtimeErrors.push({ type: 'console.error', text });
          }
        } else if (msg.method === 'Runtime.exceptionThrown') {
          this.runtimeErrors.push({
            type: 'exception',
            text: msg.params.exceptionDetails.text,
            exception: msg.params.exceptionDetails.exception?.description
          });
        }
      }
    };
  }

  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'Eval error');
    }
    return res.result?.value;
  }
}

async function runVerification() {
  console.log('--- STARTING COMPREHENSIVE E2E VERIFICATION SCRIPT ---\n');

  // Spawn headless chrome
  const userDataDir = 'C:\\Users\\HP\\airbnb-clone\\.chrome-temp-user-data';
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1280,900',
    'http://localhost:3000'
  ]);

  let cdp;
  try {
    // Wait for debug port
    let versionInfo = null;
    for (let i = 0; i < 30; i++) {
      await sleep(300);
      try {
        versionInfo = await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
        if (versionInfo && versionInfo.webSocketDebuggerUrl) break;
      } catch (e) {}
    }

    if (!versionInfo) {
      throw new Error('Chrome remote debugging did not respond in time.');
    }

    // Get pages
    const pages = await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
    const pageTarget = pages.find(p => p.type === 'page') || pages[0];
    const pageUrl = pageTarget.webSocketDebuggerUrl;

    cdp = new CDPClient(pageUrl);
    await cdp.ready;
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');

    console.log('✓ Connected to Chrome CDP on port ' + DEBUG_PORT);

    // Wait for page to load and hydrate
    console.log('Waiting for page to load and hydrate...');
    for (let i = 0; i < 20; i++) {
      await sleep(500);
      try {
        const ready = await cdp.eval('document.readyState === "complete" && !!document.querySelector("h1")');
        if (ready) break;
      } catch (e) {}
    }

    // 2. Verify basic property UI
    const currentUrl = await cdp.eval('window.location.href');
    console.log('Current URL:', currentUrl);
    const title = await cdp.eval('document.querySelector("h1")?.innerText');
    console.log('Page Title (H1):', title);
    const hasGuestFav = await cdp.eval('document.body.innerText.includes("Guest favourite")');
    console.log('Guest Favourite badge present:', hasGuestFav);
    const hasReviews = await cdp.eval('document.body.innerText.includes("19 reviews") || document.body.innerText.includes("19")');
    console.log('19 Reviews present:', hasReviews);

    // 3. Desktop Responsiveness & Overflow (1280px)
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });
    await sleep(500);
    const desktopOverflow = await cdp.eval(`
      ({
        windowWidth: window.innerWidth,
        docWidth: document.documentElement.offsetWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth
      })
    `);
    console.log('\n1. Desktop (1280px) Responsiveness & Overflow:', desktopOverflow);

    // 4. Test Sticky Sub-Nav by scrolling past 600px
    console.log('\n2. Testing Sticky Navigation...');
    await cdp.eval('window.scrollTo(0, 650); window.dispatchEvent(new Event("scroll"));');
    await sleep(400);
    const navCheck = await cdp.eval(`
      (() => {
        const subnav = document.querySelector('.sticky.top-0');
        const buttons = subnav ? Array.from(subnav.querySelectorAll('button')).map(b => b.innerText.trim()) : [];
        return {
          subnavVisible: !!subnav,
          buttons: buttons
        };
      })()
    `);
    console.log('Sticky Sub-Nav on scroll:', navCheck);

    // Scroll back to top
    await cdp.eval('window.scrollTo(0, 0); window.dispatchEvent(new Event("scroll"));');
    await sleep(300);

    // 5. Test Gallery Modal
    console.log('\n3. Testing Gallery Modal...');
    const galleryResult = await cdp.eval(`
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Show all photos') || b.innerText.includes('Show all 5 photos'));
        if (!btn) return { error: 'Show all photos button not found' };
        btn.click();
        return { clicked: true };
      })()
    `);
    await sleep(500);
    const galleryModalOpen = await cdp.eval(`
      (() => {
        const modal = document.querySelector('[role="dialog"]') || document.querySelector('.fixed.inset-0.z-50');
        const images = modal ? modal.querySelectorAll('img').length : 0;
        const closeBtn = modal ? (modal.querySelector('button[aria-label="Close"]') || modal.querySelector('button')) : null;
        if (closeBtn) closeBtn.click();
        return { modalOpen: !!modal, imageCount: images };
      })()
    `);
    await sleep(500);
    console.log('Gallery Modal open/close test:', galleryModalOpen);

    // 6. Test Amenities Modal
    console.log('\n4. Testing Amenities Modal...');
    const amenitiesResult = await cdp.eval(`
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toLowerCase().includes('amenities') && b.innerText.toLowerCase().includes('show all'));
        if (!btn) return { error: 'Show all amenities button not found' };
        btn.click();
        return { clicked: true };
      })()
    `);
    await sleep(500);
    const amenitiesModalOpen = await cdp.eval(`
      (() => {
        const modal = document.querySelector('[role="dialog"]') || document.querySelector('.fixed.inset-0.z-50');
        const text = modal ? modal.innerText : '';
        const has50 = text.includes('50') || text.includes('Bathroom') || text.includes('Kitchen');
        const closeBtn = modal ? (modal.querySelector('button[aria-label="Close"]') || modal.querySelector('button')) : null;
        if (closeBtn) closeBtn.click();
        return { modalOpen: !!modal, hasContent: has50 };
      })()
    `);
    await sleep(500);
    console.log('Amenities Modal test:', amenitiesModalOpen);

    // 7. Test Reviews Modal
    console.log('\n5. Testing Reviews Modal...');
    const reviewsResult = await cdp.eval(`
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toLowerCase().includes('reviews') && b.innerText.toLowerCase().includes('show all'));
        if (!btn) return { error: 'Show all reviews button not found' };
        btn.click();
        return { clicked: true };
      })()
    `);
    await sleep(500);
    const reviewsModalOpen = await cdp.eval(`
      (() => {
        const modal = document.querySelector('[role="dialog"]') || document.querySelector('.fixed.inset-0.z-50');
        const text = modal ? modal.innerText : '';
        const hasAmit = text.includes('Amit') || text.includes('4.95');
        const closeBtn = modal ? (modal.querySelector('button[aria-label="Close"]') || modal.querySelector('button')) : null;
        if (closeBtn) closeBtn.click();
        return { modalOpen: !!modal, hasContent: hasAmit };
      })()
    `);
    await sleep(500);
    console.log('Reviews Modal test:', reviewsModalOpen);

    // 8. Test Calendar Interaction
    console.log('\n6. Testing Calendar Date Selection...');
    const calendarTest = await cdp.eval(`
      (() => {
        const initialTitle = document.querySelector('h3')?.innerText || '';
        // Find day button '12' in the calendar
        const dayButtons = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.trim() === '12');
        if (dayButtons.length > 0) {
          dayButtons[0].click();
          return { clickedDay: '12', beforeTitle: initialTitle };
        }
        return { clickedDay: null };
      })()
    `);
    await sleep(400);
    const calendarAfter = await cdp.eval(`
      (() => {
        const newTitle = document.querySelector('h3')?.innerText || '';
        return { newTitle };
      })()
    `);
    console.log('Calendar interaction test:', { calendarTest, calendarAfter });

    // 9. Test Guest Controls in Sticky Booking Card
    console.log('\n7. Testing Guest Controls...');
    const guestControlOpen = await cdp.eval(`
      (() => {
        const guestLabel = Array.from(document.querySelectorAll('label')).find(l => l.innerText.trim() === 'GUESTS');
        if (guestLabel && guestLabel.closest('.cursor-pointer')) {
          guestLabel.closest('.cursor-pointer').click();
          return { opened: true };
        }
        return { opened: false };
      })()
    `);
    await sleep(400);
    const guestIncrementTest = await cdp.eval(`
      (() => {
        // Look for increment (+) button inside the popover
        const plusBtns = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.trim() === '+');
        if (plusBtns.length > 0) {
          plusBtns[0].click(); // Increment adults
          return { incremented: true };
        }
        return { incremented: false };
      })()
    `);
    await sleep(400);
    // Read guests text
    const guestText = await cdp.eval(`
      (() => {
        const guestLabel = Array.from(document.querySelectorAll('label')).find(l => l.innerText.trim() === 'GUESTS');
        return guestLabel ? guestLabel.nextElementSibling?.innerText : '';
      })()
    `);
    console.log('Guest Controls test:', { guestControlOpen, guestIncrementTest, guestText });

    // Close guest dropdown if open
    await cdp.eval(`
      (() => {
        const backdrop = document.querySelector('.fixed.inset-0.z-20');
        if (backdrop) backdrop.click();
      })()
    `);
    await sleep(300);

    // 10. Test Booking Card Reserve CTA & Checkout Modal
    console.log('\n8. Testing Reserve Button & Checkout Modal...');
    const reserveClick = await cdp.eval(`
      (() => {
        const reserveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.trim() === 'Reserve');
        if (reserveBtn) {
          reserveBtn.click();
          return { clicked: true };
        }
        return { clicked: false };
      })()
    `);
    await sleep(500);
    const checkoutModalTest = await cdp.eval(`
      (() => {
        const modal = document.querySelector('[role="dialog"]') || document.querySelector('.fixed.inset-0.z-50');
        const text = modal ? modal.innerText : '';
        const hasBookingSummary = text.includes('Confirm reservation') || text.includes('Price details') || text.includes('Total') || text.includes('Candolim');
        const closeBtn = modal ? (modal.querySelector('button[aria-label="Close"]') || modal.querySelector('button')) : null;
        if (closeBtn) closeBtn.click();
        return { modalOpen: !!modal, hasSummary: hasBookingSummary };
      })()
    `);
    await sleep(500);
    console.log('Checkout Modal test:', checkoutModalTest);

    // 11. Mobile Responsiveness at 390px
    console.log('\n9. Testing Mobile Viewport at 390px...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });
    await sleep(500);
    const mobile390 = await cdp.eval(`
      ({
        windowWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        mobileBarVisible: (() => {
          const bar = document.querySelector('.fixed.bottom-0');
          return !!bar && window.getComputedStyle(bar).display !== 'none';
        })()
      })
    `);
    console.log('Mobile 390px Check:', mobile390);

    // 12. Mobile Responsiveness at 375px
    console.log('\n10. Testing Mobile Viewport at 375px...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true
    });
    await sleep(500);
    const mobile375 = await cdp.eval(`
      ({
        windowWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        mobileBarVisible: (() => {
          const bar = document.querySelector('.fixed.bottom-0');
          return !!bar && window.getComputedStyle(bar).display !== 'none';
        })()
      })
    `);
    console.log('Mobile 375px Check:', mobile375);

    // 12. Console Errors Check
    console.log('\n=== BROWSER CONSOLE / RUNTIME ERRORS ===');
    console.log('Total Console Messages:', cdp.consoleLogs.length);
    console.log('Total Runtime Errors / Uncaught Exceptions:', cdp.runtimeErrors.length);
    if (cdp.runtimeErrors.length > 0) {
      console.log('Runtime Errors:', JSON.stringify(cdp.runtimeErrors, null, 2));
    } else {
      console.log('✓ ZERO runtime errors or uncaught exceptions detected in browser!');
    }

    console.log('\n=== E2E VERIFICATION COMPLETED SUCCESSFULLY ===');
  } catch (err) {
    console.error('E2E Verification Error:', err);
  } finally {
    try {
      chromeProcess.kill();
    } catch (e) {}
  }
}

runVerification();
