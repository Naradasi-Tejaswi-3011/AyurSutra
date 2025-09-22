// backend/controllers/therapyNoteController.js
const { therapyNotes } = require('../utils/seedData');

// Mock data for patient progress
const mockProgressData = {
  1: {
    currentTherapy: 'Panchakarma Detox Program',
    totalSessions: 14,
    completedSessions: 8,
    nextAppointment: '2024-01-25',
    symptomSeverity: [
      { session: 1, severity: 8, date: '2024-01-10' },
      { session: 2, severity: 7, date: '2024-01-12' },
      { session: 3, severity: 6, date: '2024-01-14' },
      { session: 4, severity: 5, date: '2024-01-16' },
      { session: 5, severity: 4, date: '2024-01-18' },
      { session: 6, severity: 4, date: '2024-01-20' },
      { session: 7, severity: 3, date: '2024-01-22' },
      { session: 8, severity: 2, date: '2024-01-24' },
    ],
    therapyLogs: [
      {
        id: 1,
        date: '2024-01-24',
        therapyType: 'Abhyanga',
        practitionerNotes: 'Patient responded well to sesame oil massage. Vata dosha balancing observed.',
        patientFeedback: 'Felt deeply relaxed and energized'
      },
      {
        id: 2,
        date: '2024-01-22',
        therapyType: 'Shirodhara',
        practitionerNotes: 'Continuous oil pouring on forehead for 30 minutes. Good stress relief.',
        patientFeedback: 'Mind felt calm, improved sleep quality'
      },
      {
        id: 3,
        date: '2024-01-20',
        therapyType: 'Pizhichil',
        practitionerNotes: 'Warm medicated oil bath therapy. Excellent for joint mobility.',
        patientFeedback: 'Joint stiffness reduced significantly'
      },
      {
        id: 4,
        date: '2024-01-18',
        therapyType: 'Kizhi',
        practitionerNotes: 'Herbal poultice massage completed. Good detoxification response.',
        patientFeedback: 'Muscle tension relieved, feeling lighter'
      }
    ],
    achievements: [
      { id: 1, title: 'First Week Complete', icon: '🎯', earned: true },
      { id: 2, title: 'Consistency Champion', icon: '⭐', earned: true },
      { id: 3, title: 'Halfway Hero', icon: '🏆', earned: true },
      { id: 4, title: 'Wellness Warrior', icon: '🌟', earned: false },
    ]
  }
};

// In-memory storage for new feedback
let feedbackStorage = [];

const getTherapyNotes = async (req, res) => {
  try {
    const { patientId } = req.params;
    const patientData = mockProgressData[patientId];
    
    if (!patientData) {
      return res.status(404).json({ message: 'Patient data not found' });
    }

    res.json({
      success: true,
      data: {
        ...patientData,
        progressPercentage: Math.round((patientData.completedSessions / patientData.totalSessions) * 100),
        recentFeedback: feedbackStorage.filter(f => f.patientId === parseInt(patientId)).slice(-5)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const addFeedback = async (req, res) => {
  try {
    const { patientId, symptomSeverity, notes, therapyType } = req.body;
    
    const newFeedback = {
      id: feedbackStorage.length + 1,
      patientId: parseInt(patientId),
      date: new Date().toISOString().split('T')[0],
      symptomSeverity: parseInt(symptomSeverity),
      notes,
      therapyType: therapyType || 'General',
      createdAt: new Date().toISOString()
    };
    
    feedbackStorage.push(newFeedback);
    
    // Update symptom severity tracking
    if (mockProgressData[patientId]) {
      const currentSession = mockProgressData[patientId].completedSessions + 1;
      mockProgressData[patientId].symptomSeverity.push({
        session: currentSession,
        severity: parseInt(symptomSeverity),
        date: newFeedback.date
      });
      
      // Add to therapy logs
      mockProgressData[patientId].therapyLogs.unshift({
        id: mockProgressData[patientId].therapyLogs.length + 1,
        date: newFeedback.date,
        therapyType: newFeedback.therapyType,
        practitionerNotes: 'Patient feedback recorded',
        patientFeedback: notes
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'Feedback recorded successfully',
      data: newFeedback
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getTherapyNotes,
  addFeedback
};