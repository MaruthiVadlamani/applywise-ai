from sqlalchemy import Column, Integer, Text

from app.db.database import Base


class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    resume_id = Column(Integer, nullable=False)
    job_description_id = Column(Integer, nullable=False)

    match_score = Column(Integer, nullable=False)
    ats_score = Column(Integer, nullable=False)

    missing_skills = Column(Text, nullable=False)
    strengths = Column(Text, nullable=False)
    weaknesses = Column(Text, nullable=False)
    learning_roadmap = Column(Text, nullable=False)
    interview_questions = Column(Text, nullable=False)
    cover_letter = Column(Text, nullable=False)