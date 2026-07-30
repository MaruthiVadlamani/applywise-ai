# 🚀 ApplyWise AI

<p align="center">
  <strong>An AI-powered resume analysis platform that helps job seekers evaluate resumes, compare them against job descriptions, identify missing skills, improve ATS compatibility, and generate personalized interview preparation.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge&logo=postgresql" />
  <img src="https://img.shields.io/badge/AI-OpenRouter-blueviolet?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Auth-JWT-success?style=for-the-badge" />
</p>

---

# 📖 Overview

ApplyWise AI is a full-stack web application designed to streamline the job application process.

Instead of manually comparing resumes with job descriptions, users can upload their resume, add a job description, and receive AI-powered feedback including:

- Resume Match Score
- ATS Compatibility Score
- Strengths
- Weaknesses
- Missing Skills
- Learning Roadmap
- Interview Questions
- AI-Generated Cover Letter

The project was built to demonstrate production-style full-stack software engineering using React, FastAPI, PostgreSQL, JWT authentication, and AI integration.

---

# ✨ Features

### 🔐 Authentication

- Secure JWT Authentication
- Protected API routes
- User-specific data isolation

### 📄 Resume Management

- Upload PDF resumes
- Store extracted resume content
- Search resumes
- Delete resumes

### 💼 Job Descriptions

- Create and manage job descriptions
- Search by company or job title
- Delete job descriptions

### 🤖 AI Resume Analysis

Generate AI-powered analysis including:

- Resume Match Score
- ATS Score
- Strengths
- Weaknesses
- Missing Skills
- Learning Roadmap
- Interview Questions
- Personalized Cover Letter

### 📌 Saved Jobs

- Save jobs for future applications
- Add notes and job links
- Search saved jobs
- Delete saved jobs

### 📊 Dashboard

View:

- Total resumes
- Job descriptions
- AI analyses
- Saved jobs
- Average Match Score
- Average ATS Score

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Query
- Axios

## Backend

- FastAPI
- SQLAlchemy
- PostgreSQL
- Alembic
- JWT Authentication
- OpenRouter API

## Development Tools

- Git
- GitHub
- Postman
- VS Code

---

# 📸 Application Screenshots

## Dashboard

> Modern analytics dashboard showing application statistics and AI insights.

![Dashboard](assets/screenshots/dashboard.png)

---

## Resume Management

> Upload, organize, search, and manage resumes.

![Resumes](assets/screenshots/resumes.png)

---

## Job Descriptions

> Store and manage job descriptions for AI comparison.

![Jobs](assets/screenshots/jobs.png)

---

## AI Analysis

> Generate detailed AI-powered resume evaluations.

![AI Analysis](assets/screenshots/analysis.png)

---

## Saved Jobs

> Keep track of interesting opportunities.

![Saved Jobs](assets/screenshots/saved-jobs.png)

---


---

# 🏗️ Project Architecture

```text
                    +----------------------+
                    |      React App       |
                    | (TypeScript + Vite)  |
                    +----------+-----------+
                               |
                               | REST API
                               |
                    +----------v-----------+
                    |      FastAPI         |
                    |  Authentication API  |
                    | Resume Analysis API  |
                    +----------+-----------+
                               |
                    SQLAlchemy ORM
                               |
                    +----------v-----------+
                    |    PostgreSQL DB     |
                    +----------+-----------+
                               |
                               |
                    +----------v-----------+
                    |     OpenRouter AI    |
                    +----------------------+
```

The frontend communicates with a FastAPI backend through REST APIs. The backend handles authentication, business logic, AI requests, and database operations. SQLAlchemy is used as the ORM for PostgreSQL, while OpenRouter powers the AI analysis features.

---



# 📂 Project Structure

```text
applywise-ai/
│
├── backend/
│   ├── app/
│   ├── alembic/
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── assets/
│   └── screenshots/
│
├── docs/
│
└── README.md
```

---



# ⚙️ Getting Started

## Clone the repository

```bash
git clone https://github.com/MaruthiVadlamani/applywise-ai.git
cd applywise-ai
```

## Backend

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---


# 🚀 Future Improvements

- Deploy frontend to Vercel
- Deploy backend to Railway
- Export AI analysis as PDF
- Dark/Light theme toggle
- AI interview simulator
- Resume version history
- Analytics dashboard improvements
- Multi-language support

---

# 👨‍💻 Author

**Sai Srinivasa Maruthi Vadlamani**

- GitHub: https://github.com/MaruthiVadlamani

If you found this project interesting, feel free to ⭐ the repository.

---


