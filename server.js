const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Mock JWT token (in production, use proper JWT library)
const generateToken = (username, role) => {
  return `mock-token-${username}-${role}-${Date.now()}`;
};

// Mock users database
const mockUsers = {
  citizen1: { password: "pass123", role: "citizen" },
  officer1: { password: "pass123", role: "officer" },
  admin: { password: "admin123", role: "officer" },
};

// Authentication endpoint
app.post("/api/auth/login", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  const user = mockUsers[username];
  if (!user || user.password !== password || user.role !== role) {
    return res.status(401).json({ message: "Invalid credentials or role mismatch" });
  }

  const token = generateToken(username, role);
  res.json({ token, user: { username, role } });
});

// Get all requests (for officers)
app.get("/api/requests", (req, res) => {
  res.json([
    { id: 1, name: "Ravi Kumar", serviceType: "Birth Certificate", status: "Pending" },
    { id: 2, name: "Anjali Sharma", serviceType: "Income Certificate", status: "Approved" },
  ]);
});

// Get user's own requests
app.get("/api/requests/mine", (req, res) => {
  res.json([
    { id: 101, serviceType: "Birth Certificate", status: "Pending", createdAt: "2025-12-05" },
  ]);
});

// Create new request
app.post("/api/requests", (req, res) => {
  res.json({ id: 102, message: "Request submitted successfully", status: "Pending" });
});

// Update request status
app.put("/api/requests/:id/status", (req, res) => {
  res.json({ message: "Status updated successfully" });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Backend server running" });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
