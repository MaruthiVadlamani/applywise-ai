from sqlalchemy.orm import Session

from app.models.saved_job import SavedJob
from app.schemas.saved_job import SavedJobCreate


class SavedJobRepository:

    @staticmethod
    def create(
        db: Session,
        user_id: int,
        saved_job: SavedJobCreate,
    ):
        db_saved_job = SavedJob(
            user_id=user_id,
            company_name=saved_job.company_name,
            job_title=saved_job.job_title,
            job_url=saved_job.job_url,
            location=saved_job.location,
            notes=saved_job.notes,
        )

        db.add(db_saved_job)
        db.commit()
        db.refresh(db_saved_job)

        return db_saved_job

    @staticmethod
    def get_all_by_user(db: Session, user_id: int):
        return (
            db.query(SavedJob)
            .filter(SavedJob.user_id == user_id)
            .all()
        )

    @staticmethod
    def get_by_id_and_user(
        db: Session,
        saved_job_id: int,
        user_id: int,
    ):
        return (
            db.query(SavedJob)
            .filter(
                SavedJob.id == saved_job_id,
                SavedJob.user_id == user_id,
            )
            .first()
        )

    @staticmethod
    def delete(db: Session, saved_job: SavedJob):
        db.delete(saved_job)
        db.commit()

        return saved_job