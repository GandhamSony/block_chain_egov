# Block-Chain Enabled E-Governance — Frontend (Citizen + Officer)

Overview
- Minimal React frontend implementing:
  - Citizen portal: Login, Request Form (with file upload), Status page
  - Officer dashboard: Login, Requests table, Approve/Reject actions
- Designed to be simple, mobile-friendly, and ready to integrate with a backend + blockchain.

Tech Stack (Frontend only)
- React (function components + hooks)
- React Router for navigation
- Bootstrap (for styling) — optionally Material UI if you prefer
- Axios for HTTP requests
- Ethers.js for blockchain interactions (MetaMask)
- Optional: IPFS/Pinata for storing documents and saving hash on-chain

Quick start (Vite + React)
1. Create project
   npm create vite@latest bceg-frontend -- --template react
   cd bceg-frontend

2. Install dependencies
   npm install react-router-dom axios bootstrap react-bootstrap ethers

3. Add files from this repo under `src/`

4. Run locally
   npm run dev

What to implement / pages & components
- Public:
  - /login (citizen / officer login; could be separate routes or same form with role selector)
- Citizen:
  - /request/new — RequestForm: name, service type, upload document
  - /status — StatusPage: list of citizen's requests, status (Pending/Approved/Rejected)
- Officer:
  - /officer/login
  - /officer/requests — OfficerDashboard: table of requests, Approve/Reject buttons

API contract (suggested)
- POST /api/auth/login -> { token, user }
- POST /api/requests -> { requestId, message }
- GET /api/requests?userId=... -> [requests]
- GET /api/requests -> [requests] (for officer)
- PUT /api/requests/:id/status -> { status }
- POST /api/upload -> { ipfsHash / url } (optional for file storage)

Blockchain integration (high level)
- On request create:
  - Upload doc -> get IPFS hash or store doc on backend.
  - Call smart contract method to store (requestId, documentHash) or store hash+metadata.
  - Save txHash in request metadata for auditability.
- On status change:
  - Officer confirm in backend, optionally call smart contract to record status change tx.

Security considerations
- Use HTTPS, secure tokens (JWT) stored in HttpOnly cookies if possible.
- Validate files on backend and limit size.
- Only connect to MetaMask for blockchain actions requiring user signature.

Testing & Quality
- Unit test components with React Testing Library.
- Basic E2E with Playwright or Cypress.
- Accessibility checks (a11y).

Deployment
- Build with `npm run build`.
- Serve on static host (Netlify, Vercel) or your server.
- Configure environment variables for API URL and contract address.

Run & test (quick)
- Start dev server: `npm run dev` or use `start.ps1` / `start.bat` on Windows
- Visit `http://localhost:5175` (Vite may auto-pick another port if 5175 is busy)
- Try both roles:
  - Citizen: submit a request and check the Status page
  - Officer: review requests on the Officer Dashboard and Approve/Reject
- To reset the demo data (users, requests, and local auth), sign in as an officer and use the **Demo controls → Clear demo data** button on the Officer Dashboard; the app will clear localStorage and reload.

Security & auth notes
- Password policy: registration enforces a password policy (8-12 chars, upper/lower, number, special char). Frontend provides immediate feedback and backend enforces the policy.
- Passwords are hashed with Argon2 on the server. Existing demo accounts will be transparently upgraded to hashed passwords on successful login.
- Rate limiting is enabled on auth endpoints to help prevent brute-force attempts.

Documents & previews (demo)
- When submitting a request you can upload a document (PNG/JPG/PDF). For the demo the app stores an in-memory object URL so officers can preview documents inline.
- Verified officers can preview documents via the Officer Dashboard; unverified officers see redacted values until verified.


---

Starter files (React, JS). Drop into `src/` in a Vite React app. Update API_BASE and contract constants as needed.