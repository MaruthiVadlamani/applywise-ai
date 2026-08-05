# 🚀 ApplyWise AI

<p align="center">
  <strong>
    An AI-powered resume analysis platform that helps job seekers evaluate resumes,
    compare them against job descriptions, improve ATS compatibility,
    identify missing skills, and prepare for interviews.
  </strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge&logo=postgresql" />
  <img src="https://img.shields.io/badge/AI-OpenRouter-blueviolet?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Auth-JWT-success?style=for-the-badge" />
</p>

<p align="center">
  <a href="https://applywise-ai-rust.vercel.app">
    <strong>🚀 Live Demo</strong>
  </a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://applywise-ai-45ev.onrender.com/docs">
    <strong>📚 API Documentation</strong>
  </a>
</p>

---

# 📖 Overview

ApplyWise AI is a production-style full-stack web application that helps job seekers prepare stronger applications using AI.

Instead of manually comparing resumes against job descriptions, users can upload a resume, store job descriptions, and instantly receive AI-powered feedback including:

- Resume Match Score
- ATS Compatibility Score
- Strengths
- Weaknesses
- Missing Skills
- Personalized Learning Roadmap
- Interview Questions
- AI-Generated Cover Letter

The project demonstrates production-ready software engineering using **React, TypeScript, FastAPI, PostgreSQL, JWT Authentication, and OpenRouter AI**.

---

# ✨ Features

## 🔐 Authentication

- Secure JWT Authentication
- Protected API routes
- User-specific data isolation
- Persistent login sessions

---

## 📄 Resume Management

- Upload PDF resumes
- Automatic PDF text extraction
- Resume search
- Resume deletion
- Resume storage

---

## 💼 Job Descriptions

- Create job descriptions
- Search by company or title
- Store multiple roles
- Delete job descriptions

---

## 🤖 AI Resume Analysis

Generate AI-powered analysis including:

- Resume Match Score
- ATS Compatibility Score
- Strengths
- Weaknesses
- Missing Skills
- Personalized Learning Roadmap
- Interview Questions
- AI Cover Letter

---

## 📌 Saved Jobs

- Save opportunities
- Store job links
- Add notes
- Track locations
- Search saved jobs

---

## 📊 Dashboard

View:

- Total Resumes
- Job Descriptions
- AI Analyses
- Saved Jobs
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
- TanStack Query
- React Router
- Axios

---

## Backend

- FastAPI
- SQLAlchemy
- Alembic
- PostgreSQL
- JWT Authentication
- Pydantic
- OpenRouter API

---

## Database

- PostgreSQL
- Neon

---

## Deployment

- Vercel
- Render

---

## Development Tools

- Git
- GitHub
- VS Code
- Postman

---

# 🌐 Live Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend API | Render |
| Database | Neon PostgreSQL |
| AI Provider | OpenRouter |

### 🌍 Live Application

https://applywise-ai-rust.vercel.app

### ⚡ Backend API

https://applywise-ai-45ev.onrender.com

### 📚 Swagger API Docs

https://applywise-ai-45ev.onrender.com/docs

---

# 📸 Application Screenshots

## Dashboard

> View application statistics and AI insights.

![Dashboard](assets/screenshots/dashboard.png)

---

## Resume Management

> Upload, organize, search, and manage resumes.

![Resumes](assets/screenshots/resumes.png)

---

## Job Descriptions

> Store and manage target job descriptions.

![Jobs](assets/screenshots/jobs.png)

---

## AI Analysis

> Generate detailed AI-powered resume evaluations.

![Analysis](assets/screenshots/analysis.png)

---

## Saved Jobs

> Organize future job opportunities.

![Saved Jobs](assets/screenshots/saved-jobs.png)

---

# 🏗 Project Architecture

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
                    | Authentication API   |
                    | Resume Analysis API  |
                    +----------+-----------+
                               |
                        SQLAlchemy ORM
                               |
                    +----------v-----------+
                    |    PostgreSQL DB     |
                    |       (Neon)         |
                    +----------+-----------+
                               |
                               |
                    +----------v-----------+
                    |    OpenRouter AI     |
                    +----------------------+