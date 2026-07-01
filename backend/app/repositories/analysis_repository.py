from sqlalchemy.orm import Session

from app.models.analysis import Analysis


class AnalysisRepository:

    @staticmethod
    def create(db: Session, analysis: Analysis):
        db.add(analysis)
        db.commit()
        db.refresh(analysis)
        return analysis

    @staticmethod
    def get_all_by_user(db: Session, user_id: int):
        return (
            db.query(Analysis)
            .filter(Analysis.user_id == user_id)
            .all()
        )