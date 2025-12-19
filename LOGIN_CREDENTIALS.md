# Blockchain eGov - Frontend

A secure document management system using blockchain technology.

## ✅ Fixed: Login Issue

The "network error" was happening because there was no backend server. Now the app uses **mock authentication** - login will work instantly without needing a backend!

### 🔑 Test Credentials

**Citizen Login:**
- Username: `citizen1`
- Password: `pass123`

**Officer Login:**
- Username: `officer1`
- Password: `pass123`

**Or try:**
- Username: `admin`
- Password: `admin123`

## 🚀 Running the App

```bash
npm run dev
```

The app will start on `http://localhost:5175/`

## 📋 Features

### For Citizens:
- ✅ Sign in with role selection
- ✅ Submit document requests (Birth Certificate, Income Certificate, etc.)
- ✅ Track request status in real-time
- ✅ Upload supporting documents

### For Officers:
- ✅ View all pending requests
- ✅ Statistics dashboard (Total, Pending, Approved requests)
- ✅ Approve or reject requests
- ✅ Color-coded status tracking

## 🎨 Modern UI

- Beautiful gradient design (purple theme)
- Responsive layout
- Smooth animations
- Color-coded status badges
- Professional card-based design

## 📁 Project Structure

```
src/
├── App.jsx                 # Main app with routing
├── main.jsx               # React entry point
├── index.css              # Global styles
├── components/
│   ├── Login.jsx          # Authentication page
│   ├── RequestForm.jsx    # Submit new request
│   ├── StatusPage.jsx     # Track request status
│   └── OfficerDashboard.jsx # Officer management
└── services/
    ├── api.js             # API calls (with mock fallback)
    └── blockchain.js      # Blockchain integration
```

## 🔐 Authentication

Currently using mock authentication with localStorage for demo purposes. In production, replace with:
- Real JWT tokens
- Secure API backend
- Proper password hashing
- OAuth/SSO integration

---

**Happy tracking! 🎉**
