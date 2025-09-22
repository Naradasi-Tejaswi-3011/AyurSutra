// backend/routes/auth.js
const express = require('express');
const router = express.Router();

// Placeholder auth routes
router.get('/health', (req, res) => {
  res.json({ status: 'Auth service is working' });
});

module.exports = router;