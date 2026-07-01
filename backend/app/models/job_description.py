from sqlalchemy import Column, Integer, String, Text

from app.db.database import Base


class JobDescription(Base):
    __tablename__ = "job_descriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    company_name = Column(String, nullable=False)
    job_title = Column(String, nullable=False)
    description_text = Column(Text, nullable=False)