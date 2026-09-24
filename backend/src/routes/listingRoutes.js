const express = require("express");
const router = express.Router();
const listingController = require("../controllers/listingController");

// Calculate dynamic price breakdown
router.get("/calculate-price", listingController.calculatePrice);

// Get single listing by ID (e.g. /api/listings/mirashya-ug10)
router.get("/:id", listingController.getListing);

// Get all listings summary
router.get("/", listingController.getAllListings);

module.exports = router;
