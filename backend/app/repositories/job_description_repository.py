from sqlalchemy.orm import Session

from app.models.job_description import JobDescription
from app.schemas.job_description import JobDescriptionCreate


class JobDescriptionRepository:

    @staticmethod
    def create(
        db: Session,
        user_id: int,
        job_description: JobDescriptionCreate,
    ):
        db_job_description = JobDescription(
            user_id=user_id,
            company_name=job_description.company_name,
            job_title=job_description.job_title,
            description_text=job_description.description_text,
        )

        db.add(db_job_description)
        db.commit()
        db.refresh(db_job_description)

        return db_job_description

    @staticmethod
    def get_all_by_user(db: Session, user_id: int):
        return (
            db.query(JobDescription)
            .filter(JobDescription.user_id == user_id)
            .all()
        )

    @staticmethod
    def get_by_id(db: Session, job_description_id: int):
        return (
            db.query(JobDescription)
            .filter(JobDescription.id == job_description_id)
            .first()
        )

    @staticmethod
    def delete(db: Session, job_description: JobDescription):
        db.delete(job_description)
        db.commit()
        return job_description