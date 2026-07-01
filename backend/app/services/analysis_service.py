from sqlalchemy.orm import Session

from app.models.analysis import Analysis
from app.repositories.analysis_repository import AnalysisRepository
from app.schemas.analysis import AnalysisCreate


class AnalysisService:

    @staticmethod
    def create_analysis(db: Session, analysis_data: AnalysisCreate):
        analysis = Analysis(
            user_id=analysis_data.user_id,
            resume_id=analysis_data.resume_id,
            job_description_id=analysis_data.job_description_id,
            match_score=78,
            ats_score=82,
            missing_skills="Docker, AWS, System Design",
            strengths="Python, FastAPI, PostgreSQL, API development",
            weaknesses="Limited cloud deployment and testing experience",
            learning_roadmap="1. Learn Docker basics. 2. Deploy APIs on AWS. 3. Practice system design fundamentals.",
            interview_questions="1. Explain REST APIs. 2. How does PostgreSQL indexing work? 3. Describe your FastAPI project.",
            cover_letter="Dear Hiring Manager, I am excited to apply for this role because my experience with FastAPI, PostgreSQL, and AI projects aligns well with this opportunity."
        )

        return AnalysisRepository.create(db, analysis)

    @staticmethod
    def get_user_analyses(db: Session, user_id: int):
        return AnalysisRepository.get_all_by_user(db, user_id)