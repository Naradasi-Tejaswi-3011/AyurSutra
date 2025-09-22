// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes - with error handling
try {
  const therapyNotesRoutes = require('./routes/therapyNotes');
  const chatRoutes = require('./routes/chat');
  const authRoutes = require('./routes/auth');
  const appointmentRoutes = require('./routes/appointments');
  const centerRoutes = require('./routes/centers');
  const feedbackRoutes = require('./routes/feedback');
  const resourceRoutes = require('./routes/resources');

  // API Routes
  app.use('/api/therapy-notes', therapyNotesRoutes);
  app.use('/api/chatbot', chatRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/appointments', appointmentRoutes);
  app.use('/api/centers', centerRoutes);
  app.use('/api/feedback', feedbackRoutes);
  app.use('/api/resources', resourceRoutes);
  
  console.log('✅ All routes loaded successfully!');
} catch (error) {
  console.error('❌ Error loading routes:', error.message);
  console.log('🔄 Server will continue with basic routes only...');
}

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
    documentation: '/api/health'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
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
    message: 'Route not found',
    availableEndpoints: {
      'Health Check': '/api/health',
      'Progress Dashboard': '/api/therapy-notes/:patientId',
      'Chatbot': '/api/chatbot/message',
      'Chat History': '/api/chatbot/history/:patientId'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌿 AyurSutra Backend Server running on port ${PORT}`);
  console.log(`📊 Progress Dashboard API: http://localhost:${PORT}/api/therapy-notes/1`);
  console.log(`💬 Chatbot API: http://localhost:${PORT}/api/chatbot/message`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`📖 API Documentation: http://localhost:${PORT}`);
});