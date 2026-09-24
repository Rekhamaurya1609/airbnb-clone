const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "airbnb-clone-backend",
    uptimeSeconds: Math.floor(process.processUptime ? process.processUptime() : process.uptime())
  });
});

module.exports = router;
