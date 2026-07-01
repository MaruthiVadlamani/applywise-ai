from sqlalchemy.orm import Session

from app.repositories.job_description_repository import JobDescriptionRepository
from app.schemas.job_description import JobDescriptionCreate


class JobDescriptionService:

    @staticmethod
    def create_job_description(db: Session, job_description: JobDescriptionCreate):
        return JobDescriptionRepository.create(db, job_description)

    @staticmethod
    def get_job_descriptions_by_user(db: Session, user_id: int):
        return JobDescriptionRepository.get_all_by_user(db, user_id)