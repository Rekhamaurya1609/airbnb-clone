const express = require("express");
const router = express.Router();
const propertyController = require("../controllers/propertyController");

// GET /api/property
router.get("/property", propertyController.getProperty.bind(propertyController));

// GET /api/amenities
router.get("/amenities", propertyController.getAmenities.bind(propertyController));

// GET /api/reviews
router.get("/reviews", propertyController.getReviews.bind(propertyController));

// GET /api/host
router.get("/host", propertyController.getHost.bind(propertyController));

// GET /api/nearby-stays
router.get("/nearby-stays", propertyController.getNearbyStays.bind(propertyController));

module.exports = router;
