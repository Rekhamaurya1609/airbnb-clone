const http = require('http');

// Simple script to inspect elements in HTML that could have fixed widths
http.get('http://localhost:3000', (res) => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    // Let's check for any inline styles or fixed widths
    const widthMatches = html.match(/style="[^"]*width:[^"]*"/gi) || [];
    console.log('Inline width styles:', widthMatches);

    // Let's check w-[...] classes
    const arbitraryWidths = html.match(/w-\[[^\]]+\]/g) || [];
    console.log('Arbitrary widths:', arbitraryWidths);

    // Check min-w classes
    const minWidths = html.match(/min-w-\[[^\]]+\]/g) || [];
    console.log('Arbitrary min-widths:', minWidths);
  });
});
