// backend/routes/centers.js
const express = require('express');
const router = express.Router();

// Placeholder centers routes
router.get('/health', (req, res) => {
  res.json({ status: 'Centers service is working' });
});

module.exports = router;