from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.job_description_repository import JobDescriptionRepository
from app.schemas.job_description import JobDescriptionCreate


class JobDescriptionService:

    @staticmethod
    def create_job_description(
        db: Session,
        user_id: int,
        job_description: JobDescriptionCreate,
    ):
        return JobDescriptionRepository.create(
            db,
            user_id,
            job_description,
        )

    @staticmethod
    def get_job_descriptions_by_user(db: Session, user_id: int):
        return JobDescriptionRepository.get_all_by_user(db, user_id)

    @staticmethod
    def get_job_description_by_id(db: Session, job_description_id: int):
        job_description = JobDescriptionRepository.get_by_id(
            db,
            job_description_id,
        )

        if not job_description:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Job description not found.",
            )

        return job_description

    @staticmethod
    def delete_job_description(db: Session, job_description_id: int):
        job_description = JobDescriptionRepository.get_by_id(
            db,
            job_description_id,
        )

        if not job_description:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Job description not found.",
            )

        return JobDescriptionRepository.delete(db, job_description)