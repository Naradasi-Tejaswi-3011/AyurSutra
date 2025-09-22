// backend/routes/chat.js
const express = require('express');
const router = express.Router();
const { sendMessage, getChatHistory } = require('../controllers/chatController');

// POST /api/chatbot/message - Send message to chatbot
router.post('/message', sendMessage);

// GET /api/chatbot/history/:patientId - Get chat history
router.get('/history/:patientId', getChatHistory);

module.exports = router;