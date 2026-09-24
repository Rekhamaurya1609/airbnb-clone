const { mockListing } = require("../data/mockListing");

/**
 * Controller for dedicated Property REST API endpoints
 */
class PropertyController {
  /**
   * GET /api/property
   * Complete property details including title, location, capacity, rating, pricing, etc.
   */
  getProperty(req, res, next) {
    try {
      res.json({
        success: true,
        data: {
          id: mockListing.id,
          title: mockListing.title,
          propertyType: mockListing.propertyType,
          location: mockListing.location,
          capacity: mockListing.capacity,
          rating: mockListing.rating,
          pricing: mockListing.pricing,
          host: mockListing.host,
          highlights: mockListing.highlights,
          description: mockListing.description,
          images: mockListing.images,
          sleepingSpaces: mockListing.sleepingSpaces,
          amenities: mockListing.amenities,
          reviewsCount: mockListing.reviews.length,
          reviews: mockListing.reviews,
          reviewFilterTags: mockListing.reviewFilterTags,
          thingsToKnow: mockListing.thingsToKnow,
          nearbyStays: mockListing.nearbyStays
        }
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /api/amenities
   * Returns all 50 amenities categorized + top 10 amenities
   */
  getAmenities(req, res, next) {
    try {
      const { category } = req.query;
      let categories = mockListing.amenities.categories;

      if (category) {
        if (typeof category !== "string" || category.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: { message: "Invalid category query parameter" }
          });
        }
        categories = categories.filter((c) =>
          c.categoryName.toLowerCase().includes(category.trim().toLowerCase())
        );
      }

      res.json({
        success: true,
        data: {
          totalCount: mockListing.amenities.totalCount,
          topAmenities: mockListing.amenities.topAmenities,
          categories
        }
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /api/reviews
   * Returns verified reviews with histogram, category scores, and optional tag filter
   */
  getReviews(req, res, next) {
    try {
      const { tag, limit } = req.query;
      let filteredReviews = [...mockListing.reviews];

      // Validate & apply tag filter if provided
      if (tag) {
        if (typeof tag !== "string" || tag.trim().length === 0) {
          return res.status(400).json({
            success: false,
            error: { message: "Invalid tag query parameter" }
          });
        }
        const normalizedTag = tag.trim().toLowerCase();
        filteredReviews = filteredReviews.filter((r) =>
          r.tags.some((t) => t.toLowerCase() === normalizedTag)
        );
      }

      // Validate & apply optional limit if provided
      if (limit !== undefined) {
        const parsedLimit = parseInt(limit, 10);
        if (isNaN(parsedLimit) || parsedLimit < 1) {
          return res.status(400).json({
            success: false,
            error: { message: "Limit must be a positive integer" }
          });
        }
        filteredReviews = filteredReviews.slice(0, parsedLimit);
      }

      res.json({
        success: true,
        data: {
          totalCount: mockListing.reviews.length,
          returnedCount: filteredReviews.length,
          score: mockListing.rating.score,
          isGuestFavourite: mockListing.rating.isGuestFavourite,
          badgeText: mockListing.rating.badgeText,
          categories: mockListing.rating.categories,
          distribution: mockListing.rating.distribution,
          filterTags: mockListing.reviewFilterTags,
          reviews: filteredReviews
        }
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /api/host
   * Host profile, superhost badge, co-hosts, stats, and response metrics
   */
  getHost(req, res, next) {
    try {
      res.json({
        success: true,
        data: mockListing.host
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * GET /api/nearby-stays
   * Nearby recommended listings in Candolim, Goa
   */
  getNearbyStays(req, res, next) {
    try {
      res.json({
        success: true,
        count: mockListing.nearbyStays.length,
        data: mockListing.nearbyStays
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new PropertyController();
