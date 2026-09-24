const http = require('http');

http.get('http://localhost:3000', (res) => {
  let html = '';
  res.on('data', c => html += c);
  res.on('end', () => {
    // Check all class strings for fixed widths or min-widths
    const matches = html.match(/class="[^"]*"/g) || [];
    const wideClasses = new Set();
    matches.forEach(m => {
      // Look for w-[400px+], min-w-[300px+], etc.
      const words = m.replace('class="', '').replace('"', '').split(/\s+/);
      words.forEach(w => {
        if (w.match(/w-\[(\d+)px\]/)) {
          const px = parseInt(w.match(/w-\[(\d+)px\]/)[1]);
          if (px > 350) wideClasses.add(w);
        }
        if (w.match(/min-w-\[(\d+)px\]/)) {
          const px = parseInt(w.match(/min-w-\[(\d+)px\]/)[1]);
          if (px > 350) wideClasses.add(w);
        }
      });
    });
    console.log('Fixed wide classes found:', Array.from(wideClasses));
  });
});
