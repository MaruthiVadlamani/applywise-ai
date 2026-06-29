from fastapi import FastAPI
from app.models import User
from app.db.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ApplyWise AI API",
    version="1.0.0"
)


@app.get("/")
def root():
    return {"message": "Welcome to ApplyWise AI 🚀"}


@app.get("/health")
def health():
    return {"status": "healthy"}