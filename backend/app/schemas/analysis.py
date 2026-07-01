from pydantic import BaseModel


class AnalysisCreate(BaseModel):
    user_id: int
    resume_id: int
    job_description_id: int


class AnalysisResponse(BaseModel):
    id: int
    user_id: int
    resume_id: int
    job_description_id: int
    match_score: int
    ats_score: int
    missing_skills: str
    strengths: str
    weaknesses: str
    learning_roadmap: str
    interview_questions: str
    cover_letter: str

    class Config:
        from_attributes = True