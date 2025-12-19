# Set Node.js path
$NodePath = "c:\Users\gandh\OneDrive\Desktop\node-v18.18.0-win-x64\bin"

# Add to PATH
$env:PATH = "$NodePath;$env:PATH"

# Navigate to project
Set-Location "c:\Users\gandh\OneDrive\Desktop\blockchain-egov-frontend"

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install --silent

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Starting Blockchain eGov Application" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend: http://localhost:5175" -ForegroundColor Yellow
Write-Host "Backend:  http://localhost:4000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop" -ForegroundColor Cyan
Write-Host ""

# Start the dev server
npm run dev

Read-Host "Press Enter to exit"
