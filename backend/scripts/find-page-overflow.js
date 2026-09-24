const http = require('http');

http.get('http://localhost:3000', (res) => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    // Check for elements with min-w or fixed w that are large
    const lines = html.split('\n');
    lines.forEach((line, idx) => {
      if (line.includes('min-w-[') || line.includes('w-[') || line.includes('max-w-')) {
        console.log(`Line ${idx}: ${line.trim().slice(0, 120)}`);
      }
    });
  });
});
