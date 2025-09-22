// backend/routes/feedback.js
const express = require('express');
const router = express.Router();

// Placeholder feedback routes
router.get('/health', (req, res) => {
  res.json({ status: 'Feedback service is working' });
});

module.exports = router;