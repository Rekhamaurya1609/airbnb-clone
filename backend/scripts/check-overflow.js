const { execSync } = require('child_process');

// Script to inspect elements that overflow 375px width in Chrome
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const script = `
  const overflows = [];
  document.querySelectorAll('*').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.right > 380 || el.scrollWidth > 380) {
      overflows.push({
        tag: el.tagName,
        id: el.id,
        className: (el.className || '').toString().slice(0, 100),
        width: rect.width,
        right: rect.right,
        scrollWidth: el.scrollWidth
      });
    }
  });
  console.log(JSON.stringify(overflows.slice(0, 20), null, 2));
`;

// Let's run a node script with a small puppeteer-like evaluation or check the CSS
console.log('Searching for fixed widths in components...');
