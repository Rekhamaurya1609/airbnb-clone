require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const healthRoutes = require("./routes/healthRoutes");
const listingRoutes = require("./routes/listingRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

// CORS Configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl) or matching frontend
      if (!origin || origin.startsWith("http://localhost:") || origin === FRONTEND_URL) {
        callback(null, true);
      } else {
        callback(null, true); // Permissive in development
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
  })
);

app.use(express.json());
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// API Routes
app.use("/api", healthRoutes);
app.use("/api", propertyRoutes);
app.use("/api/listings", listingRoutes);

// Root informational endpoint
app.get("/", (req, res) => {
  res.json({
    name: "Airbnb Clone REST API",
    status: "running",
    version: "1.0.0",
    documentation: "/api/health",
    sampleEndpoint: "/api/listings/mirashya-ug10"
  });
});

// 404 Catch-all for undefined routes
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Centralized error handler
app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`[Airbnb Backend] Server running on http://localhost:${PORT}`);
    console.log(`[Airbnb Backend] Health check: http://localhost:${PORT}/api/health`);
    console.log(`[Airbnb Backend] Sample listing: http://localhost:${PORT}/api/listings/mirashya-ug10`);
  });
}

module.exports = app;
