const { execSync } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

console.log('Capturing Desktop Full Page (1280px)...');
execSync(`"${chromePath}" --headless=new --disable-gpu --window-size=1280,6000 --screenshot="C:\\Users\\HP\\airbnb-clone\\desktop_full.png" http://localhost:3000`, { stdio: 'inherit' });

console.log('Capturing Mobile 390px...');
execSync(`"${chromePath}" --headless=new --disable-gpu --window-size=390,6000 --screenshot="C:\\Users\\HP\\airbnb-clone\\mobile_full.png" http://localhost:3000`, { stdio: 'inherit' });

console.log('Capturing Mobile 375px...');
execSync(`"${chromePath}" --headless=new --disable-gpu --window-size=375,6000 --screenshot="C:\\Users\\HP\\airbnb-clone\\mobile_view_375.png" http://localhost:3000`, { stdio: 'inherit' });

console.log('Done!');
