from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.ai.analysis_engine import generate_resume_analysis
from app.models.analysis import Analysis
from app.models.job_description import JobDescription
from app.models.resume import Resume
from app.repositories.analysis_repository import AnalysisRepository
from app.schemas.analysis import AnalysisCreate


class AnalysisService:

    @staticmethod
    def create_analysis(
        db: Session,
        user_id: int,
        analysis_data: AnalysisCreate,
    ):
        resume = (
            db.query(Resume)
            .filter(
                Resume.id == analysis_data.resume_id,
                Resume.user_id == user_id,
            )
            .first()
        )

        if not resume:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Resume not found.",
            )

        job_description = (
            db.query(JobDescription)
            .filter(
                JobDescription.id == analysis_data.job_description_id,
                JobDescription.user_id == user_id,
            )
            .first()
        )

        if not job_description:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Job description not found.",
            )

        ai_result = generate_resume_analysis(
            resume_text=resume.extracted_text,
            job_description_text=job_description.description_text,
        )

        analysis = Analysis(
            user_id=user_id,
            resume_id=analysis_data.resume_id,
            job_description_id=analysis_data.job_description_id,
            match_score=ai_result["match_score"],
            ats_score=ai_result["ats_score"],
            missing_skills=ai_result["missing_skills"],
            strengths=ai_result["strengths"],
            weaknesses=ai_result["weaknesses"],
            learning_roadmap=ai_result["learning_roadmap"],
            interview_questions=ai_result["interview_questions"],
            cover_letter=ai_result["cover_letter"],
        )

        return AnalysisRepository.create(db, analysis)

    @staticmethod
    def get_user_analyses(db: Session, user_id: int):
        return AnalysisRepository.get_all_by_user(db, user_id)

    @staticmethod
    def get_analysis_by_id(
        db: Session,
        analysis_id: int,
        user_id: int,
    ):
        analysis = AnalysisRepository.get_by_id_and_user(
            db,
            analysis_id,
            user_id,
        )

        if not analysis:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Analysis not found.",
            )

        return analysis

    @staticmethod
    def delete_analysis(
        db: Session,
        analysis_id: int,
        user_id: int,
    ):
        analysis = AnalysisRepository.get_by_id_and_user(
            db,
            analysis_id,
            user_id,
        )

        if not analysis:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Analysis not found.",
            )

        return AnalysisRepository.delete(db, analysis)