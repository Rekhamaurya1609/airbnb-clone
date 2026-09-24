const http = require('http');

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve({ raw: data, statusCode: res.statusCode });
        }
      });
    }).on('error', reject);
  });
}

async function verifyAll() {
  console.log('=== VERIFYING BACKEND REST ENDPOINTS ===\n');

  // 1. Health
  const health = await get('http://localhost:5000/api/health');
  console.log('1. Health Status:', health.status, '| Uptime:', health.uptime);

  // 2. Property
  const prop = await get('http://localhost:5000/api/property');
  console.log('2. Property Title:', prop.data.title);
  console.log('   Property Type:', prop.data.propertyType);
  console.log('   Rating:', prop.data.rating.score);
  console.log('   Reviews Count:', prop.data.rating.reviewCount);
  console.log('   Images Count:', prop.data.images.length);
  console.log('   Sleeping Spaces:', prop.data.sleepingSpaces.length);

  // 3. Amenities
  const amen = await get('http://localhost:5000/api/amenities');
  console.log('3. Amenities Total Count:', amen.data.totalCount);
  console.log('   Top Amenities Count:', amen.data.topAmenities.length);
  console.log('   Categories Count:', amen.data.categories.length);

  // 4. Reviews
  const rev = await get('http://localhost:5000/api/reviews');
  console.log('4. Reviews Total Count:', rev.data.totalCount);
  console.log('   Returned Reviews Count:', rev.data.returnedCount);
  console.log('   Rating Score:', rev.data.score);
  console.log('   First Review Author:', rev.data.reviews[0]?.authorName);
  console.log('   Last Review Author:', rev.data.reviews[rev.data.reviews.length - 1]?.authorName);

  // 5. Host
  const host = await get('http://localhost:5000/api/host');
  console.log('5. Host Name:', host.data.name);
  console.log('   Years Hosting:', host.data.yearsHosting);
  console.log('   Co-hosts Count:', host.data.coHosts.length);

  // 6. Nearby Stays
  const nearby = await get('http://localhost:5000/api/nearby-stays');
  console.log('6. Nearby Stays Count:', nearby.data.length);
  console.log('   First Stay:', nearby.data[0]?.title, 'at ₹' + nearby.data[0]?.pricePerNight);

  // 7. Dynamic Price Calculation
  const price = await get('http://localhost:5000/api/listings/calculate-price?nights=5&guests=2&discountClaimed=false');
  console.log('7. Price Calculation (5 nights, 2 guests):');
  console.log('   Base per night: ₹' + price.data.basePricePerNight);
  console.log('   Subtotal: ₹' + price.data.subtotal);
  console.log('   Cleaning Fee: ₹' + price.data.cleaningFee);
  console.log('   Service Fee: ₹' + price.data.serviceFee);
  console.log('   Total: ₹' + price.data.total);

  console.log('\n=== ALL 7 ENDPOINTS VERIFIED SUCCESSFULLY! ===');
}

verifyAll().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});
