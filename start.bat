@echo off
REM Blockchain eGov Application Launcher
echo 🚀 Starting Blockchain eGov Application...

cd /d "C:\Users\gandh\OneDrive\Desktop\blockchain-egov-frontend"

REM Use full npm path
set NPM_PATH=C:\Users\gandh\OneDrive\Desktop\node-v18.18.0-win-x64\npm.cmd

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules\" (
    echo 📦 Installing dependencies...
    call "%NPM_PATH%" install --silent
)

REM Start dev server in background  
echo Starting dev server...
start "" "%NPM_PATH%" run dev

REM Wait for server to be ready
echo ⏳ Waiting for server to start (5 seconds)...
timeout /t 5 /nobreak

REM Open browser to localhost:5176 (our typical fallback port)
echo 📱 Opening browser...
start http://localhost:5176

echo.
echo ✅ Application launched! Check your browser.
echo.
pause
echo Frontend: http://localhost:5175
echo Backend:  http://localhost:4000
echo.
echo Press Ctrl+C to stop
echo.

call npm run dev

pause
