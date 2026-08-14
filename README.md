# 🚀 HireSense – AI Interview Preparation Platform

HireSense is a full-stack AI-powered interview preparation platform that helps candidates prepare for job interviews by analyzing their resume, self-description, and target job description.

It uses Google's Gemini API to generate personalized interview preparation reports including a job match score, technical and behavioral interview questions, skill-gap analysis, and a day-wise preparation plan.

---

## ✨ Features

- 🔐 JWT-based authentication using HTTP cookies
- 📝 User registration and login
- 📄 Resume upload and PDF text extraction
- 🤖 AI-powered interview report generation using Google Gemini
- 📊 Resume-to-job match score
- 💡 Skill-gap identification with severity levels
- 🎯 Personalized technical interview questions
- 💬 Personalized behavioral interview questions
- 📅 Day-wise interview preparation plan
- 🗂️ View previously generated interview reports
- 👁️ View individual interview reports
- 🗑️ Delete previously generated reports
- 🔒 User-specific report access and authorization
- ✅ AI response validation using Zod

---

## 🛠️ Tech Stack

### Frontend

- React
- React Router
- Context API
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Multer
- pdf-parse
- Zod

### AI

- Google Gemini API

---

## 🏗️ Project Architecture


                    React Frontend
                         │
                         │ Axios
                         ▼
                 Express REST API
                         │
              ┌──────────┼──────────┐
              │          │          │
              ▼          ▼          ▼
        Authentication  Interview  MongoDB
              │          │
              │          ├── PDF Parsing
              │          │
              │          └── Gemini API
              │
              ▼
          JWT Cookie
