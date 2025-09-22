// backend/routes/therapyNotes.js
const express = require('express');
const router = express.Router();
const { getTherapyNotes, addFeedback } = require('../controllers/therapyNoteController');

// GET /api/therapy-notes/:patientId - Get therapy progress and notes
router.get('/:patientId', getTherapyNotes);

// POST /api/feedback - Add patient feedback
router.post('/feedback', addFeedback);

module.exports = router;