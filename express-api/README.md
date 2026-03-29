# IdeaLab - Research Validation Platform

![Version](https://img.shields.io/badge/version-1.0.4-indigo)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-blue)
![React](https://img.shields.io/badge/react-18.x-cyan)

**IdeaLab** is a high-performance, full-stack ecosystem designed for modern creators and researchers to share, validate, and evolve innovative proposals. Built with a robust **Node.js/Express** backend and a polished **React/Tailwind CSS** frontend, it delivers a professional SaaS experience with a focus on community-driven validation.

---

## 🚀 Core Features

- **Strategic Dashboard**: A high-fidelity sidebar-based interface for clear information architecture.
- **Proposal Lifecycle**: Create, list, and explore detailed research proposals with persistent storage.
- **Community Validation**: Integrated feedback system with automated **Validation Score** calculation.
- **Enterprise Authentication**: Secure user management using **JWT (JSON Web Tokens)** and **bcrypt** password hashing.
- **Modern UI/UX**: Dark-themed SaaS aesthetic featuring glassmorphism, smooth micro-animations, and responsive layouts.

---

## 🛠 Tech Stack

### Frontend
- **React 18** (Vite-powered)
- **Tailwind CSS v4** (Modern utility-first styling)
- **React Router Dom** (Dynamic client-side routing)
- **State Management** (React Hooks & LocalStorage for session persistence)

### Backend
- **Node.js & Express** (Scalable REST API architecture)
- **MongoDB & Mongoose** (NoSQL document storage & modeling)
- **JWT** (Stateless authentication)
- **CORS & Dotenv** (Security and environment configuration)

---

## 📂 Project Structure

```text
express-api/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI Library (Button, Card, Input)
│   │   ├── pages/          # View Layer (Home, IdeaDetails, Auth)
│   │   └── api.js          # Centralized API Client
│   └── tailwind.config.js  # Styling Configuration
├── server/                 # Backend (Node.js + Express)
│   ├── controllers/        # Business Logic Layer
│   ├── models/             # Data Schemas (User, Idea, Feedback)
│   ├── routes/             # API Endpoint Definitions
│   └── server.js           # Application Entry Point
└── .env                    # Environment Variables (Ignored by Git)
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (>= 18.0.0)
- MongoDB Instance (Local or Atlas)

### 1. Clone & Dependencies
```bash
git clone https://github.com/YOUR_USER/NOME_DO_REPO.git
cd express-api
npm install
cd client && npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_string
PORT=5000
```

### 3. Execution
**Start Backend:**
```bash
# In the root folder
node server/server.js
```

**Start Frontend:**
```bash
# In the client folder
npm run dev
```

---

## 🔒 Security & Standards

- **Password Hashing**: Industry-standard encryption using `bcryptjs`.
- **Stateless Auth**: Secure API access via `Bearer Token` authorization.
- **Modular Design**: Clean separation of concerns following the MVC (Model-View-Controller) pattern.
- **Data Validation**: Strict schema definitions in Mongoose for data integrity.

---

## 📈 Roadmap

- [ ] Email notifications for feedback.
- [ ] User profiles and reputation system.
- [ ] Search and category filtering for ideas.
- [ ] Real-time updates via WebSockets.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

**Built with ❤️ for the Research Community.**
