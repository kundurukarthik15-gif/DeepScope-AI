@echo off
title DeepScope AI - Startup Launcher
echo ==========================================================
echo           DeepScope AI - Context Research Studio          
echo ==========================================================
echo.

echo [1/4] Checking and installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend packages. Make sure Node.js is installed on your PATH.
    pause
    exit /b %errorlevel%
)

echo [2/4] Checking and installing frontend dependencies...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend packages. Make sure Node.js is installed on your PATH.
    pause
    exit /b %errorlevel%
)

echo.
echo [3/4] Starting concurrent execution services...
echo.

:: Launch backend in a separate terminal window
start "DeepScope AI - Backend Server" cmd /k "cd ../backend && npm start"

:: Launch frontend in a separate terminal window
start "DeepScope AI - Frontend Client" cmd /k "cd ../frontend && npm run dev"

echo.
echo [4/4] Launching complete!
echo 🚀 DeepScope AI Frontend: http://localhost:3000
echo 🔌 DeepScope AI Backend:  http://localhost:5000
echo.
echo Please review the command windows that opened for execution output.
echo Press any key to exit this launcher...
pause > nul
