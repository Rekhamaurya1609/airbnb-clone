const http = require('http');

http.get('http://localhost:3000', (res) => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    const checks = [
      ['Header Search Anywhere', html.includes('Anywhere')],
      ['Header Search Anytime', html.includes('Anytime')],
      ['Header Search Add guests', html.includes('Add guests')],
      ['Airbnb Logo/Brand', html.includes('airbnb') || html.includes('Airbnb')],
      ['Property Title', html.includes('Romantic Jacuzzi 1BHK Candolim | Mirashya UG10')],
      ['Share Action', html.includes('Share')],
      ['Save Action', html.includes('Save')],
      ['Capacity Summary', html.includes('3 guests · 1 bedroom · 1 bed · 1 bathroom')],
      ['Property Type', html.includes('Entire serviced apartment in Candolim, India')],
      ['Hero Show All Photos', html.includes('Show all photos')],
      ['Guest Favourite', html.includes('Guest favourite')],
      ['Score 4.95', html.includes('4.95')],
      ['Reviews Count 19', html.includes('19')],
      ['Hosted by Mirashya Homes', /Hosted by (<!-- -->)?Mirashya Homes/.test(html)],
      ['2 years hosting', /(<!-- -->)?2(<!-- -->)? years hosting/.test(html)],
      ['Outdoor entertainment', html.includes('Outdoor entertainment')],
      ['Designed for staying cool', html.includes('Designed for staying cool')],
      ['Self check-in', html.includes('Self check-in')],
      ['Where you will sleep', html.includes('Where you&#x27;ll sleep') || html.includes('Where you\'ll sleep')],
      ['Bedroom - 1 double bed', html.includes('1 double bed')],
      ['Living room - 1 sofa', html.includes('1 sofa')],
      ['What this place offers', html.includes('What this place offers')],
      ['Show all amenities', html.includes('amenities')],
      ['5 nights in Candolim', /(<!-- -->)?5(<!-- -->)? nights in Candolim/.test(html)],
      ['Cleanliness 5.0', /Cleanliness/i.test(html) && html.includes('5.0')],
      ['Accuracy 5.0', /Accuracy/i.test(html) && html.includes('5.0')],
      ['Check-in 5.0', /Check-in/i.test(html) && html.includes('5.0')],
      ['Communication 5.0', /Communication/i.test(html) && html.includes('5.0')],
      ['Location 4.8', /Location/i.test(html) && html.includes('4.8')],
      ['Value 4.8', /Value/i.test(html) && html.includes('4.8')],
      ['Reviewer Amit', html.includes('Amit')],
      ['Reviewer Aheesh', html.includes('Aheesh')],
      ['Reviewer Samiksha', html.includes('Samiksha')],
      ['Reviewer Vedant', html.includes('Vedant')],
      ['Reviewer Vaibhav S', html.includes('Vaibhav S')],
      ['Reviewer Mohd', html.includes('Mohd')],
      ['Where you will be', html.includes('Where you&#x27;ll be') || html.includes('Where you\'ll be')],
      ['Candolim, Goa, India', html.includes('Candolim, Goa, India')],
      ['Meet your host', html.includes('Meet your host')],
      ['1463 Reviews', html.includes('1463')],
      ['Co-hosts Sharath', html.includes('Sharath')],
      ['Co-hosts Simran', html.includes('Simran')],
      ['Response rate: 100%', html.includes('100%')],
      ['Responds within an hour', html.includes('Responds within an hour')],
      ['Message host button', html.includes('Message host')],
      ['Cancellation policy', html.includes('Cancellation policy')],
      ['House rules', html.includes('House rules')],
      ['Safety & property', html.includes('Safety &amp; property') || html.includes('Safety & property')],
      ['More stays nearby', html.includes('More stays nearby')],
      ['Sticky card Reserve', html.includes('Reserve')],
      ['Free cancellation', html.includes('Free cancellation before 17 October')],
      ['You wont be charged yet', html.includes('charged yet')],
      ['Report this listing', html.includes('Report this listing')]
    ];

    console.log('=== FRONTEND SSR DOM VERIFICATION REPORT ===');
    let passed = 0;
    checks.forEach(([name, ok]) => {
      console.log((ok ? '✓ PASS: ' : '✗ FAIL: ') + name);
      if (ok) passed++;
    });
    console.log('\nTotal Result: ' + passed + ' / ' + checks.length + ' checks passed.');
  });
});
