@echo off
echo.
echo 🌿 AyurSutra - Panchakarma Management System
echo ==========================================
echo.

echo 📦 Starting Backend Server...
start "AyurSutra Backend" cmd /k "cd /d %~dp0 && npm run dev:simple"

timeout /t 3 /nobreak > nul

echo 🎨 Starting Frontend Server...
start "AyurSutra Frontend" cmd /k "cd /d %~dp0\frontend && npm start"

echo.
echo ✅ AyurSutra is starting up!
echo 🔗 Backend will be available at: http://localhost:5000
echo 🔗 Frontend will be available at: http://localhost:3000
echo 📊 Patient Dashboard: http://localhost:3000/patient/progress
echo.
echo Press any key to close this window...
pause > nul