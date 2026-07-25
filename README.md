# 🚀 HireSense – AI Interview Preparation Platform

HireSense is a full-stack AI-powered web application that helps job seekers prepare for interviews by analyzing their resumes against target job descriptions. It generates personalized interview reports, identifies skill gaps, creates day-wise preparation plans, suggests technical and behavioral interview questions, and generates ATS-friendly resumes using Google's Gemini API.

---

## ✨ Features

- 🔐 Secure JWT cookie-based authentication
- 📄 Upload resume (PDF) for analysis
- 🤖 AI-powered interview report generation using Gemini API
- 📊 Resume-to-job match score
- 💡 Skill gap identification with severity levels
- 🎯 Personalized technical & behavioral interview questions
- 📅 Day-wise interview preparation roadmap
- 📥 Generate and download ATS-friendly resumes as PDF
- 🗂️ View previously generated interview reports

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router
- Context API
- Axios
- SCSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- PDF Parse
- Zod
- Puppeteer

### AI
- Google Gemini API

---

## 🏗️ Project Architecture

```
Frontend (React)
        │
        ▼
REST API (Axios)
        │
        ▼
Express.js Backend
        │
 ┌──────┴────────┐
 │               │
 ▼               ▼
MongoDB      Gemini API
 │               │
 ▼               ▼
Interview Reports  AI Analysis
```

---

## ⚙️ Workflow

1. User registers or logs in.
2. Uploads a resume (PDF) and enters a job description.
3. Backend extracts resume text using **pdf-parse**.
4. Resume, self-description, and job description are sent to **Gemini API**.
5. Gemini generates:
   - Match Score
   - Technical Questions
   - Behavioral Questions
   - Skill Gap Analysis
   - Preparation Roadmap
6. Report is stored in MongoDB.
7. User can view previous reports anytime.
8. User can generate and download an ATS-friendly resume as a PDF.

---

## 📂 Folder Structure

```
HireSense
│
├── Frontend
│   ├── features
│   │   ├── auth
│   │   └── interview
│   ├── App.jsx
│   └── main.jsx
│
├── Backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middlewares
│   ├── services
│   └── config
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/your-username/HireSense.git
```

### Backend

```bash
cd Backend
npm install
npm run dev
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the Backend directory.

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

