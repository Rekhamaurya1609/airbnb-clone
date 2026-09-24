const listingService = require("../services/listingService");

exports.getListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const listing = await listingService.getListingById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        error: { message: "Listing not found" }
      });
    }

    res.json({
      success: true,
      data: {
        ...listing,
        reviewsCount: listing.reviews.length
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllListings = async (req, res, next) => {
  try {
    const listings = await listingService.getAllListings();
    res.json({
      success: true,
      count: listings.length,
      data: listings
    });
  } catch (err) {
    next(err);
  }
};

exports.calculatePrice = (req, res, next) => {
  try {
    const { nights, guests, discountClaimed } = req.query;
    const calculation = listingService.calculatePricing({
      nights,
      guests,
      discountClaimed: discountClaimed === "true"
    });

    res.json({
      success: true,
      data: calculation
    });
  } catch (err) {
    next(err);
  }
};
