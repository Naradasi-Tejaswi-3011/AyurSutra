// backend/routes/resources.js
const express = require('express');
const router = express.Router();

// Placeholder resources routes
router.get('/health', (req, res) => {
  res.json({ status: 'Resources service is working' });
});

module.exports = router;