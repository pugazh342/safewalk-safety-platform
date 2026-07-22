# 🛡️ SafeWalk — Real-Time Community Safety & Escort Network

> **Never walk alone again.** SafeWalk is an end-to-end, production-ready safety platform that connects verified community volunteers with passengers for real-time GPS-escorted journeys, backed by instant SOS emergency panic alerts.

---

## 🏗️ System Architecture & Workflow


```

[ Public Landing Page ]
│
├──> Passenger Dashboard ──> Book Escort (Pickup/Dropoff) ──> Real-Time Leaflet Map + WebSocket Tracking
│
├──> Volunteer Onboarding ──> ID & Document Submission ──> Admin Verification Gate (isVerified: true)
│         └──> Verified Volunteer Hub ──> Live Request Feed ──> GPS Telemetry Broadcast
│
└──> Admin Command Center ──> Live Emergency SOS Telemetry & System Oversight

```

---

## 🚀 Key Features

* **Interactive SaaS Landing & Onboarding:** Professional public-facing entry point with role-based routing and Supabase Auth integration.
* **Passenger Escort Booking:** Custom address selection and route broadcasting to notify nearby volunteers.
* **Real-Time GPS Telemetry:** Bi-directional live location tracking powered by **Socket.IO** rooms and interactive **Leaflet Maps**.
* **Verified Volunteer Pipeline:** Strict administrative review workflow ensuring only vetted users can accept escort requests.
* **Emergency Panic SOS:** One-touch emergency trigger that instantly dispatches real-time coordinates via **Nodemailer** email alerts and **Discord Webhooks**.
* **Centralized Admin Command Center:** Real-time monitoring console for tracking emergency distress signals and managing user roles.
* **User Profile & Emergency Contact Management:** Allows users to configure guardian metadata for automated safety dispatches.

---

## 🧰 Tech Stack

### **Frontend**
* **React.js** (Vite)
* **Tailwind CSS** (Modern styling & responsive layouts)
* **React Router DOM** (Client-side routing & auth protection)
* **Leaflet & React-Leaflet** (Interactive mapping & coordinate rendering)
* **Socket.IO-Client** (Real-time event synchronization)

### **Backend**
* **Node.js & Express.js** (REST API & routing architecture)
* **Socket.IO** (Low-latency bidirectional WebSocket server)
* **Prisma ORM** (Type-safe database modeling & queries)
* **Nodemailer & Discord Webhooks** (Emergency alert dispatch engines)

### **Database & Authentication**
* **Supabase PostgreSQL** (Relational cloud database)
* **Supabase Auth** (Secure user session management & tokens)

---

## ⚙️ Getting Started Locally

### Prerequisites
* Node.js (v18+ recommended)
* PostgreSQL Database (or Supabase project URL)

### 1. Clone the Repository
```bash
git clone https://github.com/pugazh342/safewalk-safety-platform.git
cd safewalk-safety-platform

```

### 2. Configure Environment Variables

Create a `.env` file inside your `backend` directory:

```env
PORT=5000
DATABASE_URL="your-supabase-postgresql-connection-string"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
DISCORD_WEBHOOK_URL="your-discord-webhook-url"

```

Create a `.env` file inside your `frontend` directory:

```env
VITE_SUPABASE_URL="your-supabase-project-url"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"
VITE_BACKEND_URL="http://localhost:5000"

```

### 3. Run the Database Migrations

```bash
cd backend
npx prisma db push

```

### 4. Start the Application

**Start the Backend Server:**

```bash
cd backend
npm run dev

```

**Start the Frontend Client:**

```bash
cd frontend
npm run dev

```

Open your browser and navigate to `http://localhost:5174`.

---

## 📱 Core Routes Overview

* `GET /` — Public SaaS Landing Page
* `GET /auth` — Unified Sign In / Registration Gateway
* `GET /dashboard` — Passenger Booking & Live Map Tracking Hub
* `GET /volunteer-apply` — Volunteer Credential & ID Submission Portal
* `GET /volunteer` — Verified Volunteer Active Request Feed
* `GET /profile` — Account Profile & Emergency Guardian Configuration
* `GET /admin` — Centralized Command Center & Emergency SOS Monitor

---

## 🏆 Hackathon & Project Highlights

SafeWalk bridges the gap between community trust and technical reliability. By combining real-time WebSocket room partitioning with automated external webhook alerts, SafeWalk guarantees that users are never left isolated during transit emergencies.

---

## 📄 License

This project is open-source and built for community safety. Feel free to fork, contribute, or adapt for academic and social impact initiatives.
