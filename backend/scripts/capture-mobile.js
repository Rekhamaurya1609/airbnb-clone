const { execSync } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outputPath = 'C:\\Users\\HP\\airbnb-clone\\mobile_view_exact.png';

const cmd = `"${chromePath}" --headless=new --disable-gpu --window-size=390,844 --screenshot="${outputPath}" http://localhost:3000`;

console.log('Running:', cmd);
execSync(cmd, { stdio: 'inherit' });
console.log('Mobile screenshot saved to:', outputPath);
