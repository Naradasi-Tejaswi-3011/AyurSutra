// backend/server-simple.js - Focused on Patient Dashboard & Chatbot
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import only our essential routes
const therapyNotesRoutes = require('./routes/therapyNotes');
const chatRoutes = require('./routes/chat');

// API Routes - Only the essential ones for Patient Dashboard
app.use('/api/therapy-notes', therapyNotesRoutes);
app.use('/api/chatbot', chatRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'AyurSutra Backend Server is running! 🌿',
    timestamp: new Date().toISOString(),
    endpoints: {
      'Progress Dashboard': '/api/therapy-notes/:patientId',
      'Chatbot': '/api/chatbot/message',
      'Chat History': '/api/chatbot/history/:patientId',
      'Submit Feedback': '/api/therapy-notes/feedback'
    }
  });
});

// Default route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to AyurSutra API! 🌿',
    description: 'Panchakarma Management System Backend',
    version: '1.0.0',
    features: ['Patient Progress Dashboard', 'AI Chatbot', 'Therapy Notes', 'Feedback System'],
    documentation: '/api/health'
  });
});

// Test route for development
app.get('/api/test', (req, res) => {
  res.json({
    message: 'Test route working! ✅',
    server: 'AyurSutra Backend',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// Handle 404 routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
    availableEndpoints: {
      'Health Check': '/api/health',
      'Test Route': '/api/test',
      'Progress Dashboard': '/api/therapy-notes/:patientId',
      'Chatbot': '/api/chatbot/message',
      'Chat History': '/api/chatbot/history/:patientId'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n🌿 AyurSutra Backend Server Started Successfully!');
  console.log(`📍 Server running on: http://localhost:${PORT}`);
  console.log(`📊 Progress Dashboard API: http://localhost:${PORT}/api/therapy-notes/1`);
  console.log(`💬 Chatbot API: http://localhost:${PORT}/api/chatbot/message`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🧪 Test Route: http://localhost:${PORT}/api/test`);
  console.log('\n✅ Ready to serve Patient Progress Dashboard & Chatbot!\n');
});