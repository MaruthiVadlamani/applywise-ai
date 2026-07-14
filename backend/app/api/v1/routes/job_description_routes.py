from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.job_description import (
    JobDescriptionCreate,
    JobDescriptionResponse,
)
from app.services.job_description_service import JobDescriptionService


router = APIRouter(
    prefix="/job-descriptions",
    tags=["Job Descriptions"],
)


@router.post("", response_model=JobDescriptionResponse)
def create_job_description(
    job_description: JobDescriptionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return JobDescriptionService.create_job_description(
        db,
        current_user.id,
        job_description,
    )


@router.get("", response_model=list[JobDescriptionResponse])
def get_job_descriptions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return JobDescriptionService.get_job_descriptions_by_user(
        db,
        current_user.id,
    )


@router.get("/{job_description_id}", response_model=JobDescriptionResponse)
def get_job_description(
    job_description_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    job_description = JobDescriptionService.get_job_description_by_id(
        db,
        job_description_id,
    )

    if job_description.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job description not found.",
        )

    return job_description


@router.delete("/{job_description_id}", response_model=JobDescriptionResponse)
def delete_job_description(
    job_description_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    job_description = JobDescriptionService.get_job_description_by_id(
        db,
        job_description_id,
    )

    if job_description.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job description not found.",
        )

    return JobDescriptionService.delete_job_description(
        db,
        job_description_id,
    )