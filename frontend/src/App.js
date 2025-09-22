// frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProgressDashboard from './pages/patient/ProgressDashboard';
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route redirects to Progress Dashboard */}
          <Route path="/" element={<Navigate to="/patient/progress" replace />} />
          
          {/* Patient Progress Dashboard */}
          <Route path="/patient/progress" element={<ProgressDashboard />} />
          
          {/* Fallback route */}
          <Route path="*" element={
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">AyurSutra</h1>
                <p className="text-gray-600 mb-8">Panchakarma Management System</p>
                <a 
                  href="/patient/progress" 
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Go to Progress Dashboard 🌿
                </a>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;