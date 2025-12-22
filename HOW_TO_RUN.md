# 🚀 How to Run Blockchain eGov Application

## Quick Start (3 Steps)

### Step 1: Open Terminal/PowerShell
Go to: `c:\Users\gandh\OneDrive\Desktop\blockchain-egov-frontend`

### Step 2: Run the Startup Script

**Option A: Using Batch File (Windows)**
```
start.bat
```

**Option B: Using PowerShell**
```powershell
.\start.ps1
```

**Option C: Manual Command (If scripts don't work)**
```powershell
$env:PATH = "c:\Users\gandh\OneDrive\Desktop\node-v18.18.0-win-x64\bin;$env:PATH"
npm run dev
```

### Step 3: Open Browser
Go to: `http://localhost:5175`

---

## 📂 File Structure & What Runs

```
blockchain-egov-frontend/
├── start.bat              ← Double-click this to run (Windows)
├── start.ps1              ← Or run this in PowerShell
├── package.json           ← Lists all npm scripts & dependencies
├── vite.config.js         ← Frontend build configuration
├── server.js              ← Backend API server (optional)
├── index.html             ← Main HTML file (entry point)
├── src/
│   ├── main.jsx           ← React app starter
│   ├── App.jsx            ← Main app component
│   ├── index.css          ← Global styles
│   └── components/        ← All React components
│       ├── Login.jsx
│       ├── RequestForm.jsx
│       ├── StatusPage.jsx
│       ├── AllDetails.jsx
│       └── OfficerDashboard.jsx
└── node_modules/          ← Dependencies (created after npm install)
```

---

## 🎯 Which File to Run?

### ✅ **Just One File - `start.bat` or `start.ps1`**

That's it! These startup scripts will:
1. ✅ Set up the Node.js path
2. ✅ Install/update dependencies
3. ✅ Start the Frontend development server
4. ✅ Open everything automatically

**You don't need to run individual component files** - they all load through the React app!

---

## 🔑 Login Credentials

Once the app starts:

| Role | Username | Password |
|------|----------|----------|
| Citizen | `citizen1` | `pass123` |
| Officer | `officer1` | `pass123` |
| Admin | `admin` | `admin123` |

---

## 📊 Available npm Commands

You can also run these commands manually:

```powershell
# Start frontend only (fastest)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Start backend server only
npm run server
```

---

## 🛑 How to Stop

Press `Ctrl + C` in the terminal where the app is running.

---

## 🌐 What Runs Where

| Component | URL | Status |
|-----------|-----|--------|
| Frontend (React) | `http://localhost:5175` | ✅ **This is what you see** |
| Backend (Optional) | `http://localhost:4000` | 🔄 Uses mock data automatically |

---

## ❓ Troubleshooting

**If Node.js path error occurs:**
- Make sure Node.js is at: `c:\Users\gandh\OneDrive\Desktop\node-v18.18.0-win-x64\bin`
- Or run the PowerShell script instead of batch file

**If port 5175 is in use:**
- Vite will automatically use the next available port (5176, 5177, etc.)

**If npm not found:**
- Try running `start.ps1` instead of `start.bat`

---

## ✨ Features to Try

1. **Login** - Use credentials above
2. **Submit Request** - Fill form with all details
3. **Check Status** - View request status
4. **All Details** - See all stored submissions
5. **Officer Dashboard** - Review all requests (if logged as officer)

---

## 🧹 Clearing Demo Data (Reset)

If you want to reset the demo state (remove all users, requests and auth tokens), sign in as an officer and use the **Demo controls → Clear demo data** button on the Officer Dashboard. The app will clear local storage and reload so you can start fresh.

Note: For demo convenience, the very first officer who logs in will be automatically marked as **verified** so verification flows can be exercised without additional accounts.

Happy coding! 🎉
