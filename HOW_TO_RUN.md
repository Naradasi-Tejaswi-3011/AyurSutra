# 🌿 How to Run AyurSutra - Patient Progress Dashboard & Chatbot

## 🚀 **Quick Start (Easiest Method)**

### Option 1: Use Batch File (Windows)
1. **Double-click** `start-ayursutra.bat` in the main folder
2. **Wait** for both servers to start (2-3 minutes)
3. **Open browser** and go to: `http://localhost:3000`

---

## 📋 **Manual Setup Instructions**

### **Prerequisites**
✅ **Node.js** (v14 or higher) - You have v22.11.0  
✅ **npm** (v6 or higher) - You have v11.2.0

### **Step 1: Install Dependencies**

#### Backend Dependencies
```bash
# From the main project directory
npm install
```

#### Frontend Dependencies
```bash
# Navigate to frontend directory
cd frontend
npm install
cd ..
```

### **Step 2: Start the Servers**

#### Method A: Start Both Servers Simultaneously
```bash
# Terminal 1 - Start Backend
npm run dev:simple

# Terminal 2 - Start Frontend (open new terminal window)
cd frontend
npm start
```

#### Method B: Individual Commands
```bash
# Backend Server
npm run dev:simple
# ✅ Backend runs on: http://localhost:5000

# Frontend Server (in new terminal)
cd frontend
npm start  
# ✅ Frontend runs on: http://localhost:3000
```

---

## 🔗 **Access URLs**

| Service | URL | Description |
|---------|-----|-------------|
| **Patient Dashboard** | `http://localhost:3000/patient/progress` | Main Progress Dashboard |
| **Frontend Home** | `http://localhost:3000` | React App Home |
| **Backend API** | `http://localhost:5000` | API Documentation |
| **Health Check** | `http://localhost:5000/api/health` | Server Status |
| **Test API** | `http://localhost:5000/api/test` | API Test Endpoint |

---

## 📊 **Key API Endpoints**

### Progress Dashboard APIs
- **GET** `/api/therapy-notes/1` - Get patient progress data
- **POST** `/api/therapy-notes/feedback` - Submit patient feedback

### Chatbot APIs
- **GET** `/api/chatbot/history/1` - Get chat history
- **POST** `/api/chatbot/message` - Send message to chatbot

---

## 🎯 **Features to Test**

### **1. Progress Dashboard**
- ✅ **Progress Overview** - View current therapy and session stats
- ✅ **Recovery Graph** - Interactive Recharts visualization 
- ✅ **Therapy Logs** - View past sessions and notes
- ✅ **Feedback Form** - Submit symptom severity and notes
- ✅ **Achievement Badges** - Gamification elements

### **2. Chatbot**
- ✅ **Floating Widget** - Bottom-right chatbot button
- ✅ **Message History** - Persistent conversation
- ✅ **Typing Animation** - Real-time indicators
- ✅ **Panchakarma Knowledge** - Ask about therapies

### **3. Try These Chat Queries**
- "What is Abhyanga?"
- "How to prepare for therapy?"
- "What should I eat during Panchakarma?"
- "Can I exercise after treatment?"
- "Tell me about Shirodhara"

---

## 🛠️ **Troubleshooting**

### **Common Issues & Solutions**

#### Issue 1: "Module not found" errors
```bash
# Solution: Reinstall dependencies
npm install
cd frontend && npm install
```

#### Issue 2: Port already in use
```bash
# Find and kill processes using ports 3000/5000
# Windows:
netstat -ano | findstr :3000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

#### Issue 3: API not responding
- ✅ Check backend server is running on port 5000
- ✅ Visit `http://localhost:5000/api/health` 
- ✅ Check browser console for CORS errors

#### Issue 4: Frontend build errors
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 **Development Commands**

| Command | Description |
|---------|-------------|
| `npm run dev:simple` | Start backend with essential routes only |
| `npm run dev` | Start full backend with all routes |
| `npm start` | Start frontend development server |
| `npm run build` | Build frontend for production |

---

## 🌟 **Project Structure**

```
AyurSutra/
├── backend/
│   ├── controllers/
│   │   ├── therapyNoteController.js    # Progress & feedback APIs
│   │   └── chatController.js           # Chatbot logic
│   ├── routes/
│   │   ├── therapyNotes.js            # Progress routes
│   │   └── chat.js                    # Chat routes
│   ├── server.js                      # Full server
│   └── server-simple.js               # Essential routes only
├── frontend/
│   ├── src/
│   │   ├── pages/patient/
│   │   │   └── ProgressDashboard.js   # Main dashboard
│   │   ├── components/patient/
│   │   │   ├── ProgressGraph.js       # Recharts visualization
│   │   │   └── ChatBot.js             # Floating chatbot
│   │   └── mock/                      # Mock data files
│   ├── public/
│   │   └── index.html                 # React app template
│   └── package.json                   # Frontend dependencies
├── package.json                       # Backend dependencies  
├── start-ayursutra.bat               # Windows startup script
└── HOW_TO_RUN.md                     # This file
```

---

## 🎨 **UI/UX Features**

- **🌿 Ayurvedic Theme** - Green gradients and natural colors
- **📱 Responsive Design** - Works on all device sizes  
- **✨ Smooth Animations** - Loading states and transitions
- **🎯 Gamification** - Achievement badges and progress bars
- **💬 Real-time Chat** - Typing indicators and message bubbles
- **📊 Data Visualization** - Interactive charts with Recharts

---

## ✅ **Success Indicators**

### Backend Running Successfully:
```
🌿 AyurSutra Backend Server Started Successfully!
📍 Server running on: http://localhost:5000
📊 Progress Dashboard API: http://localhost:5000/api/therapy-notes/1
💬 Chatbot API: http://localhost:5000/api/chatbot/message
```

### Frontend Running Successfully:
```
webpack compiled with 0 errors
Local:            http://localhost:3000
Network:          http://192.168.x.x:3000
```

---

## 🔧 **Technical Stack**

- **Backend**: Node.js + Express + CORS
- **Frontend**: React 18 + TailwindCSS + Recharts
- **Data**: Mock JSON data (easily replaceable with MongoDB)
- **UI**: Responsive design with Panchakarma theming
- **APIs**: RESTful endpoints with comprehensive error handling

---

**🌿 Ready to explore holistic wellness with AyurSutra!**

*Need help? Check the console logs or create an issue.*