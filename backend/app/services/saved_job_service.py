from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.saved_job_repository import SavedJobRepository
from app.schemas.saved_job import SavedJobCreate


class SavedJobService:

    @staticmethod
    def create_saved_job(db: Session, saved_job: SavedJobCreate):
        return SavedJobRepository.create(db, saved_job)

    @staticmethod
    def get_saved_jobs_by_user(db: Session, user_id: int):
        return SavedJobRepository.get_all_by_user(db, user_id)

    @staticmethod
    def delete_saved_job(db: Session, saved_job_id: int):
        saved_job = SavedJobRepository.get_by_id(db, saved_job_id)

        if not saved_job:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Saved job not found."
            )

        return SavedJobRepository.delete(db, saved_job)