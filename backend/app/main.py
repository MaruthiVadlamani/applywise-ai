from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.routes.analysis_routes import router as analysis_router
from app.api.v1.routes.auth_routes import router as auth_router
from app.api.v1.routes.dashboard_routes import router as dashboard_router
from app.api.v1.routes.job_description_routes import (
    router as job_description_router,
)
from app.api.v1.routes.resume_routes import router as resume_router
from app.api.v1.routes.saved_job_routes import router as saved_job_router
from app.api.v1.routes.user_routes import router as user_router
from app.db.database import Base, engine
from app.models import Analysis, JobDescription, Resume, SavedJob, User

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ApplyWise AI API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://applywise-ai-rust.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router, prefix="/api/v1")
app.include_router(resume_router, prefix="/api/v1")
app.include_router(job_description_router, prefix="/api/v1")
app.include_router(analysis_router, prefix="/api/v1")
app.include_router(dashboard_router, prefix="/api/v1")
app.include_router(saved_job_router, prefix="/api/v1")
app.include_router(auth_router, prefix="/api/v1")


@app.get("/")
def root():
    return {"message": "Welcome to ApplyWise AI 🚀"}


@app.get("/health")
def health():
    return {"status": "healthy"}