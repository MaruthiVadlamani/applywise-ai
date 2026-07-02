from sqlalchemy.orm import Session

from app.models.analysis import Analysis
from app.models.job_description import JobDescription
from app.models.resume import Resume
from app.models.saved_job import SavedJob


class DashboardService:

    @staticmethod
    def get_user_dashboard_summary(db: Session, user_id: int):
        total_resumes = (
            db.query(Resume)
            .filter(Resume.user_id == user_id)
            .count()
        )

        total_job_descriptions = (
            db.query(JobDescription)
            .filter(JobDescription.user_id == user_id)
            .count()
        )

        total_saved_jobs = (
            db.query(SavedJob)
            .filter(SavedJob.user_id == user_id)
            .count()
        )

        analyses = (
            db.query(Analysis)
            .filter(Analysis.user_id == user_id)
            .all()
        )

        total_analyses = len(analyses)

        if total_analyses == 0:
            average_match_score = 0
            average_ats_score = 0
        else:
            average_match_score = sum(a.match_score for a in analyses) / total_analyses
            average_ats_score = sum(a.ats_score for a in analyses) / total_analyses

        return {
            "total_resumes": total_resumes,
            "total_job_descriptions": total_job_descriptions,
            "total_analyses": total_analyses,
            "total_saved_jobs": total_saved_jobs,
            "average_match_score": round(average_match_score, 2),
            "average_ats_score": round(average_ats_score, 2),
        }