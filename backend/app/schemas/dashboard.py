from pydantic import BaseModel


class DashboardSummaryResponse(BaseModel):
    total_resumes: int
    total_job_descriptions: int
    total_analyses: int
    total_saved_jobs: int
    average_match_score: float
    average_ats_score: float