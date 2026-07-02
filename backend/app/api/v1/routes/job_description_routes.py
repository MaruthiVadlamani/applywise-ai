from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.job_description import (
    JobDescriptionCreate,
    JobDescriptionResponse,
)
from app.services.job_description_service import JobDescriptionService


router = APIRouter(
    prefix="/job-descriptions",
    tags=["Job Descriptions"]
)


@router.post("/", response_model=JobDescriptionResponse)
def create_job_description(
    job_description: JobDescriptionCreate,
    db: Session = Depends(get_db)
):
    return JobDescriptionService.create_job_description(db, job_description)


@router.get("/user/{user_id}", response_model=list[JobDescriptionResponse])
def get_job_descriptions_by_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    return JobDescriptionService.get_job_descriptions_by_user(db, user_id)


@router.get("/{job_description_id}", response_model=JobDescriptionResponse)
def get_job_description(
    job_description_id: int,
    db: Session = Depends(get_db)
):
    return JobDescriptionService.get_job_description_by_id(db, job_description_id)


@router.delete("/{job_description_id}", response_model=JobDescriptionResponse)
def delete_job_description(
    job_description_id: int,
    db: Session = Depends(get_db)
):
    return JobDescriptionService.delete_job_description(db, job_description_id)