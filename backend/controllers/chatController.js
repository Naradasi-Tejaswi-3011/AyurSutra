// backend/controllers/chatController.js

// In-memory chat sessions storage
const chatSessions = {};

// Rule-based responses for Panchakarma-related queries
const panchakarmaResponses = {
  // Preparation questions
  'prepare|preparation|before': 'Before your Panchakarma session: 🌿\n• Drink warm water (avoid cold drinks)\n• Eat light meals 2-3 hours before\n• Wear comfortable, loose clothing\n• Arrive 10 minutes early for consultation',
  
  // Therapy types
  'abhyanga': 'Abhyanga is a full-body warm oil massage that:\n• Balances Vata dosha\n• Improves circulation\n• Promotes deep relaxation\n• Typically lasts 45-60 minutes',
  
  'shirodhara': 'Shirodhara involves continuous pouring of warm oil on the forehead:\n• Calms the nervous system\n• Reduces stress and anxiety\n• Improves sleep quality\n• Duration: 30-45 minutes',
  
  'pizhichil': 'Pizhichil is a warm medicated oil bath therapy:\n• Excellent for joint stiffness\n• Rejuvenates muscles\n• Balances Vata and Pitta doshas\n• Known as the "King of Ayurvedic treatments"',
  
  'kizhi': 'Kizhi uses herbal poultices for massage:\n• Reduces inflammation\n• Relieves muscle tension\n• Promotes detoxification\n• Available in different types (leaf, rice, sand)',
  
  'udwarthanam': 'Udwarthanam is a therapeutic powder massage:\n• Aids weight management\n• Improves skin texture\n• Reduces Kapha dosha\n• Stimulates lymphatic drainage',
  
  // Post-therapy care
  'after|post|care': 'After your therapy session:\n• Rest for 30-60 minutes\n• Drink warm water or herbal tea\n• Avoid heavy meals for 2 hours\n• No cold showers for 4-6 hours\n• Light walking is beneficial',
  
  // Side effects
  'side.effect|effects': 'Common responses after Panchakarma:\n• Mild fatigue (normal detox response)\n• Increased urination\n• Slight emotional release\n• Temporary skin changes\n\nContact your practitioner if symptoms persist.',
  
  // Diet
  'diet|food|eat': 'Panchakarma diet guidelines:\n• Favor warm, cooked foods\n• Include ghee and warm spices\n• Avoid raw, cold, or processed foods\n• Herbal teas are recommended\n• Follow your practitioner\'s specific advice',
  
  // Sessions
  'session|sessions|number': 'Panchakarma treatment typically involves:\n• 7-21 days depending on condition\n• 3-14 sessions per therapy type\n• Personalized based on your dosha\n• Your practitioner will recommend the ideal duration',
  
  // Exercise
  'exercise|workout|gym': 'Exercise guidelines during Panchakarma:\n• Avoid intense workouts\n• Light yoga and stretching are beneficial\n• Walking is encouraged\n• No strenuous activities for 2-4 hours post-session',
  
  // Booking/Schedule
  'reschedule|cancel|book|appointment': 'For appointment changes:\n• Use the "My Schedule" page in your dashboard\n• Contact your center directly\n• 24-hour notice preferred for changes\n• Emergency cancellations: call your center',
  
  // General wellness
  'wellness|health|benefit': 'Panchakarma benefits include:\n• Detoxification and rejuvenation\n• Improved immunity\n• Better sleep and energy\n• Stress reduction\n• Enhanced mental clarity\n• Dosha balancing',
  
  // Default responses
  'default': [
    'I\'m here to help with your Panchakarma journey! You can ask me about:\n• Therapy types (Abhyanga, Shirodhara, etc.)\n• Pre/post-care instructions\n• Diet guidelines\n• Session scheduling\n• General wellness tips',
    'Feel free to ask about any aspect of your Panchakarma treatment. I can provide information about therapies, preparation, aftercare, and more! 🌿',
    'How can I assist you with your Ayurvedic wellness journey today?'
  ]
};

// Function to find matching response
const findResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  for (const [pattern, response] of Object.entries(panchakarmaResponses)) {
    if (pattern === 'default') continue;
    
    const regex = new RegExp(pattern, 'i');
    if (regex.test(lowerMessage)) {
      return response;
    }
  }
  
  // Return random default response
  const defaultResponses = panchakarmaResponses.default;
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

const sendMessage = async (req, res) => {
  try {
    const { patientId, message } = req.body;
    
    if (!patientId || !message) {
      return res.status(400).json({ message: 'Patient ID and message are required' });
    }
    
    // Initialize chat session if not exists
    if (!chatSessions[patientId]) {
      chatSessions[patientId] = [];
    }
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      from: 'patient',
      text: message,
      timestamp: new Date().toISOString()
    };
    
    chatSessions[patientId].push(userMessage);
    
    // Generate bot response
    const botResponseText = findResponse(message);
    const botMessage = {
      id: Date.now() + 1,
      from: 'bot',
      text: botResponseText,
      timestamp: new Date().toISOString()
    };
    
    // Simulate typing delay
    setTimeout(() => {
      chatSessions[patientId].push(botMessage);
    }, 1000);
    
    res.json({
      success: true,
      data: {
        userMessage,
        botMessage: {
          ...botMessage,
          isTyping: true // Indicates bot is typing
        }
      }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const { patientId } = req.params;
    
    const history = chatSessions[patientId] || [];
    
    // Return last 20 messages
    const recentHistory = history.slice(-20);
    
    res.json({
      success: true,
      data: {
        patientId,
        messages: recentHistory,
        totalMessages: history.length
      }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add some initial chat history for demo
const initializeDemoHistory = () => {
  chatSessions[1] = [
    {
      id: 1,
      from: 'bot',
      text: 'Welcome to AyurSutra! I\'m here to help you with your Panchakarma journey. How can I assist you today? 🌿',
      timestamp: new Date(Date.now() - 86400000).toISOString() // 1 day ago
    },
    {
      id: 2,
      from: 'patient',
      text: 'What should I do before my Abhyanga session tomorrow?',
      timestamp: new Date(Date.now() - 82800000).toISOString()
    },
    {
      id: 3,
      from: 'bot',
      text: 'Before your Panchakarma session: 🌿\n• Drink warm water (avoid cold drinks)\n• Eat light meals 2-3 hours before\n• Wear comfortable, loose clothing\n• Arrive 10 minutes early for consultation',
      timestamp: new Date(Date.now() - 82740000).toISOString()
    }
  ];
};

// Initialize demo data
initializeDemoHistory();

module.exports = {
  sendMessage,
  getChatHistory
};