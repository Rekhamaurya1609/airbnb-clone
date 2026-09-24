const { mockListing } = require("../data/mockListing");

class ListingService {
  /**
   * Fetch single listing by ID.
   * Architecture ready for MongoDB Model (e.g. await ListingModel.findById(id))
   */
  async getListingById(id) {
    // In production with MongoDB:
    // if (process.env.MONGODB_URI && mongoose.connection.readyState === 1) {
    //   return await ListingModel.findOne({ id });
    // }

    // Fallback to static reference data:
    if (!id || id === mockListing.id || id === "default") {
      return mockListing;
    }

    // Default fallback to ensure frontend always renders the reference property
    return mockListing;
  }

  /**
   * Fetch all listings summary
   */
  async getAllListings() {
    return [
      {
        id: mockListing.id,
        title: mockListing.title,
        propertyType: mockListing.propertyType,
        location: mockListing.location,
        rating: mockListing.rating,
        pricing: mockListing.pricing,
        coverImage: mockListing.images[0]?.url || ""
      }
    ];
  }

  /**
   * Calculate live pricing based on nights & discount
   */
  calculatePricing({ nights = 5, guests = 2, discountClaimed = false } = {}) {
    const numNights = Math.max(1, parseInt(nights, 10) || 5);
    const baseRate = mockListing.pricing.basePricePerNight;
    const subtotal = baseRate * numNights;
    const cleaningFee = mockListing.pricing.cleaningFee;
    const discountRate = discountClaimed ? mockListing.pricing.discountPercent / 100 : 0;
    const discountAmount = Math.round(subtotal * discountRate);
    const serviceFee = Math.round(subtotal * 0.05);
    const total = subtotal - discountAmount + cleaningFee + serviceFee;

    return {
      nights: numNights,
      guests: parseInt(guests, 10) || 2,
      basePricePerNight: baseRate,
      subtotal,
      cleaningFee,
      serviceFee,
      discountClaimed,
      discountAmount,
      total,
      currency: mockListing.pricing.currency
    };
  }
}

module.exports = new ListingService();
