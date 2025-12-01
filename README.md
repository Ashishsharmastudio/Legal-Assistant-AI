# ⚖️ Legal Assistant AI

> AI-powered legal practice assistant delivering structured client intake, case analysis, and automated documentation for law firms, solo practitioners, and corporate legal departments.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org/)
[![Flask](https://img.shields.io/badge/Flask-3.x-000000?logo=flask)](https://flask.palletsprojects.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**Legal Assistant AI** is an enterprise-grade platform that transforms chaotic client intake into structured, trackable legal workflows. Built for modern law practices, it provides:

- **Structured Case Analysis**: AI-guided conversations that organize client inquiries into attorney-ready summaries.
- **Intelligent Case Prioritization**: Priority-based management using structured decision-support tools.
- **Secure & Confidential**: Enterprise-grade encryption with audit-ready conversation history.
- **Professional Design**: A sophisticated, trust-building interface tailored for the legal industry.

### The Problem We Solve

Legal professionals aren't short of expertise—they're short of **time**. Legal Assistant AI addresses:

- ❌ Unstructured client intake (emails, calls, vague notes)
- ❌ Manual triage with buried high-priority cases
- ❌ Repetitive initial consultations
- ❌ Scattered case information
- ❌ No centralized dashboard for client queries

### Our Solution

✅ **Structured intake & triage** with practice-area aware AI questions  
✅ **Audit-ready history** with compliant conversation trails  
✅ **Source-aware guidance** constrained to legal principles  
✅ **Professional Client Experience** with a premium, trustworthy UI  
✅ **Admin dashboard** for real-time monitoring (roadmap)

---

## ✨ Features

### 🎯 Core Features

- **AI-Powered Legal Consultation**
  - Real-time legal conversation with context awareness
  - Practice-specific question flows (Family Law, Corporate, Criminal Defense, IP)
  - Multi-turn conversation with memory

- **Advanced Case Analysis**
  - Structured issue spotting and fact extraction
  - Urgency-based triage recommendations
  - Legal context summarization

- **User Management**
  - Secure authentication with JWT tokens
  - Role-based access control (Client, Attorney, Admin)
  - Conversation history per user

- **Conversation Storage**
  - MongoDB-based chat history
  - Audit trail for compliance
  - Searchable client interactions

### 🎨 Professional Design System

- **Premium Aesthetic**
  - **Refined Color Palette**: Sophisticated neutrals (creams, beiges, taupes, deep browns) and professional blue-gray accents.
  - **Elegant Gradients**: Custom `bg-gradient-elegant`, `bg-gradient-dark`, and text gradients for a polished look.
  - **Typography**: `Cormorant Garamond` (serif) for authoritative headings and `Inter` (sans-serif) for clean readability.

- **Modern UI Components**
  - **Glassmorphism**: Subtle glass effects for navigation and cards.
  - **Micro-interactions**: Smooth hover states and transitions using Framer Motion.
  - **Responsive Layouts**: Fully optimized for desktop, tablet, and mobile.

### 🔒 Security & Compliance

- Enterprise-grade encryption (AES-256)
- Secure authentication (JWT with HTTP-only cookies)
- CORS protection
- Rate limiting
- Input sanitization

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS 3 + Custom Legal Design System
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **SEO**: React Helmet Async

### Backend
- **Framework**: Flask 3 (Python)
- **Database**: MongoDB (Mongoose ODM)
- **AI/ML**: 
  - Google Generative AI (Gemini)
  - LangChain for conversation chains
  - FAISS for vector search
  - Sentence Transformers for embeddings
- **Authentication**: JWT (PyJWT)
- **API**: RESTful architecture
- **CORS**: Flask-CORS

### DevOps & Tools
- **Version Control**: Git
- **Package Management**: npm (frontend), pip (backend)
- **Environment**: dotenv for configuration
- **Development**: Hot reload with Vite and Flask debug mode

---

## 🏗 Architecture

```
┌─────────────────┐
│  React Frontend │
│   (Port 5173)   │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐
│  Flask Backend  │
│   (Port 5000)   │
└────────┬────────┘
         │
    ┌────┴────┬──────────┬──────────┐
    ▼         ▼          ▼          ▼
┌────────┐ ┌─────┐ ┌─────────┐ ┌──────┐
│MongoDB │ │ JWT │ │ Gemini  │ │FAISS │
│  DB    │ │Auth │ │   AI    │ │Vector│
└────────┘ └─────┘ └─────────┘ └──────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **MongoDB** (local or Atlas)
- **Google AI API Key** (for Gemini)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Legal-Assistant-AI.git
cd Legal-Assistant-AI
```

#### 2. Backend Setup

```bash
cd Legal_Assistant-backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Start the server
python server.js
```

Backend will run on `http://localhost:5000`

#### 3. Frontend Setup

```bash
cd Legal_Assistant-frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### Quick Start with npm

```bash
# Terminal 1 - Backend
cd Legal_Assistant-backend && npm run dev

# Terminal 2 - Frontend
cd Legal_Assistant-frontend && npm run dev
```

---

## 📁 Project Structure

```
Legal-Assistant-AI/
├── Legal_Assistant-backend/      # Flask backend
│   ├── config/                   # Configuration files
│   ├── controllers/              # Route controllers
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   └── userController.js
│   ├── middleware/               # Auth & validation
│   ├── models/                   # MongoDB models
│   │   ├── User.js
│   │   ├── Conversation.js
│   │   └── Message.js
│   ├── routes/                   # API routes
│   ├── services/                 # Business logic
│   │   ├── geminiService.js
│   │   ├── ragService.js
│   │   └── vectorService.js
│   ├── utils/                    # Helper functions
│   ├── data/                     # Legal knowledge base
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── Legal_Assistant-frontend/     # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/          # Modular landing components
│   │   │   ├── ChatInput.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── SEO.jsx
│   │   │   └── ...
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── README.md
├── legal_bot_pitch_strategy.md
└── legal_setup_guide.md
```

---

## 🔌 API Documentation

### Authentication Endpoints

#### POST `/api/auth/signup`
Register a new user.

**Request:**
```json
{
  "email": "attorney@firm.com",
  "password": "SecurePassword123",
  "name": "Jane Doe, Esq.",
  "role": "attorney"
}
```

#### POST `/api/auth/login`
Authenticate user.

### Chat Endpoints

#### POST `/api/chat/message`
Send a message to the AI assistant.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request:**
```json
{
  "message": "Draft a clause for a non-compete agreement",
  "conversationId": "optional_conversation_id"
}
```

#### GET `/api/chat/history`
Get user's conversation history.

---

## 🔐 Environment Variables

### Backend (.env)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/legal-assistant
# or MongoDB Atlas URI

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Google AI
GOOGLE_API_KEY=your_google_gemini_api_key

# CORS
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=Legal Assistant AI
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Google Gemini AI** for natural language processing
- **LangChain** for conversation management
- **Framer Motion** for beautiful animations
- **Tailwind CSS** for utility-first styling

---

## 📞 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/Legal-Assistant-AI/issues)
- **Email**: support@legal-assistant-ai.com

---

<div align="center">

**Built with ❤️ for legal professionals**

</div>
