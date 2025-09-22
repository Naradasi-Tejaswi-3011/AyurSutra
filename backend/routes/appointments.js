// backend/routes/appointments.js
const express = require('express');
const router = express.Router();

// Placeholder appointments routes
router.get('/health', (req, res) => {
  res.json({ status: 'Appointments service is working' });
});

module.exports = router;