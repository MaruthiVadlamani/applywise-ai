from fastapi import FastAPI

from app.api.v1.routes.user_routes import router as user_router
from app.db.database import Base, engine
from app.models import User

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ApplyWise AI API",
    version="1.0.0"
)

app.include_router(user_router, prefix="/api/v1")


@app.get("/")
def root():
    return {
        "message": "Welcome to ApplyWise AI 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }