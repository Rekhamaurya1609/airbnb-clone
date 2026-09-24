const { execSync } = require('child_process');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
execSync(`"${chromePath}" --headless=new --disable-gpu --window-size=375,900 --screenshot="C:\\Users\\HP\\airbnb-clone\\mobile_top.png" http://localhost:3000`);
console.log('mobile_top.png captured');
