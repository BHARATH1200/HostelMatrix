# HostelMatrix — Hostel Management & Allocation System

A full-stack, role-based **Hostel Inventory, Compatibility Matching & Allocation System** built with **React + Vite**, **Node.js + Next.js + Socket.io**, and **MongoDB (Mongoose)**.

---

## ✨ Key Features

### 🎓 Student Portal (`/student/*`)
- **35-Question Compatibility Assessment**: Lifestyle & study-habit quiz with personality tendency detection, retake history, and deal-breaker alerts.
- **Roommate Discovery & Comparison**: Top-3 compatibility recommendations, side-by-side trait comparison, and advisory mutual roommate consent.
- **Hostel Applications & Room Availability**: Browse hostels/blocks/floors/rooms, submit room preferences and accessibility flags, and track application status.
- **My Room & Mutual Room Shifting**: View allotted room/roommates and initiate policy-validated mutual room swap requests.
- **Leave Management & Gate Passes**: Apply for outstation/home leave, track Warden approval, and view electronic leave slips.
- **Complaints & Maintenance**: Lodge room/corridor repair tickets, monitor technician assignment & timeline updates, and rate resolutions.
- **Warden Directory & Appointments**: View assigned warden details, book in-person office slots, and access 24/7 emergency helplines.
- **Fees, Notices & Profile**: View fee invoices/payments, hostel circulars, and manage student profile/password.

### 🛡️ Warden Console (`/warden/*`)
- **Operational Dashboard**: Real-time overview of resident compatibility completion, pending applications, leave requests, and active complaints.
- **Student Directory**: Search and filter residents by floor and assessment completion status.
- **Application & Allocation Review**: Review intake submissions with priority scores, assign rooms, inspect the room inventory matrix, and review compatibility pairings.
- **Leave Approvals & Room Shifting**: Approve/decline outstation leave gate passes and mutual room transfer requests with audit remarks.
- **Complaints Dispatch & Visitor Logs**: Assign maintenance technicians, update repair status (`Assigned`, `In Progress`, `Resolved`), and register/check out hostel visitors.
- **Broadcast Notices, Reports & Audit Trail**: Publish pinned/category circulars, review occupancy and SLA metrics, and inspect tamper-evident action logs.

### ⚙️ Administrator Portal (`/admin/*`)
- **Hostel, Block, Floor & Room Inventory**: Manage residential buildings, floors, and room capacities/types.
- **Student Registry & Warden Management**: Enroll students (auto-generated 7-digit UIDs) and appoint wardens (auto-generated 4-digit UIDs & initial credentials).
- **Policy Engine & Allocation Controls**: Configure priority weights/rules and oversee automated draft allocation runs.
- **System Audit Logs, Analytics & Settings**: Full system-wide governance, reporting, and factory data reset.

### ⚡ Real-Time Synchronization
- Powered by **Socket.io** (`application_updated`, `leave_updated`, `complaint_updated`, `announcement_updated`, `realtime_notification`) plus cross-tab `localStorage` syncing.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 6, React Router DOM v6, Tailwind CSS 3, Recharts, Lucide React, Socket.io Client |
| **Backend** | Node.js, Next.js 14, Socket.io 4, custom HTTP + JSON API handler (`backend/server/routes/api.js`) |
| **Database** | MongoDB, Mongoose 9 |

---

## 📁 Project Structure

```text
hostel-allocation/
├── backend/
│   ├── config/                 # Backend configuration
│   ├── lib/                    # Auth, db, and allocation engine helpers
│   ├── middleware/             # Auth & error handling middleware
│   ├── pages/                  # Next.js pages & API routes
│   ├── routes/                 # Modular Express-style route definitions
│   ├── server/
│   │   └── routes/api.js       # Active MongoDB REST API router (/api/*)
│   ├── server.js               # HTTP + Next.js + Socket.io entry point (Port 5000)
│   ├── .env.example            # Backend environment template
│   └── package.json
├── database/
│   ├── connection.js           # Mongoose connection manager
│   ├── models/index.js         # 18 Mongoose schemas & models
│   └── seed.js                 # Database seeder & reset CLI
├── frontend/
│   ├── api/client.js           # Fetch API client (VITE_API_URL)
│   ├── components/             # Reusable UI components, Navbar, Sidebar, ProtectedRoute
│   ├── context/                # AuthContext (RBAC) & AppContext (state + Socket.io sync)
│   ├── data/                   # Compatibility questions & baseline seed data
│   ├── layouts/                # StudentLayout, WardenLayout, AdminLayout
│   ├── pages/
│   │   ├── admin/              # 12 Admin pages
│   │   ├── auth/               # RBAC Login page
│   │   ├── student/            # 17 Student pages
│   │   └── warden/             # 12 Warden pages
│   ├── utils/                  # Compatibility engine, deal-breaker detector, Socket.io client
│   ├── App.jsx
│   └── main.jsx
├── package.json                # Root scripts (concurrently dev, build, seed)
├── tailwind.config.js
└── vite.config.js              # Vite config (root: ./frontend, outDir: ../dist)
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `>= 18.x`
- **MongoDB** running locally (`mongodb://127.0.0.1:27017/hostelmatrix`) or a **MongoDB Atlas** URI

### 1. Install Dependencies
Install packages in both the root directory and `backend/`:

```bash
npm install
cd backend
npm install
cd ..
```

### 2. Configure Environment Variables
Create `backend/.env` from `backend/.env.example`:

```bash
cp backend/.env.example backend/.env
```

Example `backend/.env`:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/hostelmatrix
```

### 3. Seed the Database (Optional)
The backend automatically seeds MongoDB on startup if the `Hostel` collection is empty, or you can run the CLI commands manually:

```bash
npm run seed         # Seed if empty
npm run seed:reset   # Wipe and re-seed all collections
npm run seed:list    # Inspect collection counts
```

### 4. Run in Development
Start both the backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) with a single command:

```bash
npm run dev
```

Or run them separately:
```bash
npm run dev:backend
npm run dev:frontend
```

### 5. Build Frontend for Production
```bash
npm run build
```
Static production assets are generated in `dist/`.

---

## 🔑 Demo Login Credentials (RBAC)

Select the matching role tab on `/login`:

| Role | Identifier / Email | Password |
| :--- | :--- | :--- |
| **Student** | `12400002` | `student123` (or `Student@12400002`) |
| **Warden** | `warden.bs13@lpu.in` or `4001` | `warden123` (or `Warden@4001`) |
| **Administrator** | `admin.hostels@lpu.in` | `admin123` (or `Admin@123`) |

---

## 📡 Core Backend API Endpoints (`backend/server/routes/api.js`)

| Domain | Endpoints |
| :--- | :--- |
| **Health & Bootstrap** | `GET /api/health`, `GET /api/bootstrap` |
| **Authentication** | `POST /api/auth/login`, `POST /api/auth/change-password` |
| **Students & Assessments** | `GET /api/students`, `POST /api/students`, `GET /api/assessments/:regNo`, `POST /api/assessments/:regNo` |
| **Applications** | `GET /api/applications`, `POST /api/applications`, `PATCH /api/applications/:id/status`, `PUT /api/applications/:id` |
| **Leaves** | `GET /api/leaves`, `POST /api/leaves`, `PATCH /api/leaves/:id/status`, `PATCH /api/leaves/:id/cancel` |
| **Room Transfers** | `GET /api/transfers`, `POST /api/transfers`, `PATCH /api/transfers/:id/respond`, `PATCH /api/transfers/:id/status`, `DELETE /api/transfers/:id` |
| **Complaints** | `GET /api/complaints`, `POST /api/complaints`, `PATCH /api/complaints/:id/status`, `POST /api/complaints/:id/rating`, `POST /api/complaints/:id/notes`, `DELETE /api/complaints/:id` |
| **Wardens & Appointments** | `GET /api/wardens`, `POST /api/wardens`, `PUT /api/wardens/:id`, `GET /api/appointments`, `POST /api/appointments`, `PATCH /api/appointments/:id/cancel` |
| **Visitors & Notices** | `GET /api/visitors`, `POST /api/visitors`, `PATCH /api/visitors/:id/checkout`, `GET /api/announcements`, `POST /api/announcements` |
| **Payments, Policies & Audit** | `GET /api/payments`, `POST /api/payments/:id/pay`, `GET /api/policies`, `PUT /api/policies`, `GET /api/audit-logs`, `POST /api/audit-logs`, `POST /api/admin/reset` |

---

## ☁️ Production Deployment (3-Tier Architecture on AWS)

- **Tier 1 (Web / Public Subnet)**: **Nginx** serving the Vite static build (`dist/`) with SPA fallback (`try_files $uri $uri/ /index.html;`) and reverse-proxying `/api/` and `/socket.io/` (WebSocket upgrade headers) to Tier 2.
- **Tier 2 (App / Private Subnet)**: **Node.js** running `backend/server.js` via `pm2` on port `5000`, reachable only from Tier 1's security group.
- **Tier 3 (Database / Private Subnet)**: **MongoDB** (EC2 or MongoDB Atlas via VPC Peering) on port `27017`, reachable only from Tier 2's security group.

> Before deploying behind Nginx, configure `VITE_API_URL` in the frontend build and update `frontend/utils/socket.js` so Socket.io connects to your public domain/origin instead of `localhost:5000`.
