from sqlalchemy import Column, Integer, String, Text

from app.db.database import Base


class SavedJob(Base):
    __tablename__ = "saved_jobs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    company_name = Column(String, nullable=False)
    job_title = Column(String, nullable=False)
    job_url = Column(String, nullable=True)
    location = Column(String, nullable=True)
    notes = Column(Text, nullable=True)