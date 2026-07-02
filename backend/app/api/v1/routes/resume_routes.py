from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.resume import ResumeResponse
from app.services.resume_service import ResumeService


router = APIRouter(
    prefix="/resumes",
    tags=["Resumes"]
)


@router.post("/upload", response_model=ResumeResponse)
def upload_resume(
    user_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    return ResumeService.save_resume(db, user_id, file)


@router.get("/user/{user_id}", response_model=list[ResumeResponse])
def get_user_resumes(
    user_id: int,
    db: Session = Depends(get_db)
):
    return ResumeService.get_user_resumes(db, user_id)


@router.get("/{resume_id}", response_model=ResumeResponse)
def get_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):
    return ResumeService.get_resume_by_id(db, resume_id)


@router.delete("/{resume_id}", response_model=ResumeResponse)
def delete_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):
    return ResumeService.delete_resume(db, resume_id)