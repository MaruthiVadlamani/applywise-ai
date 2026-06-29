from fastapi import FastAPI

app = FastAPI(
    title="ApplyWise AI API",
    version="1.0.0"
)


@app.get("/")
def root():
    return {
        "message": "Welcome to ApplyWise AI 🚀"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }