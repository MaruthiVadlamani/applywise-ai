from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.analysis import AnalysisCreate, AnalysisResponse
from app.services.analysis_service import AnalysisService


router = APIRouter(
    prefix="/analyses",
    tags=["Analyses"]
)


@router.post("/", response_model=AnalysisResponse)
def create_analysis(
    analysis_data: AnalysisCreate,
    db: Session = Depends(get_db)
):
    return AnalysisService.create_analysis(db, analysis_data)


@router.get("/user/{user_id}", response_model=list[AnalysisResponse])
def get_user_analyses(
    user_id: int,
    db: Session = Depends(get_db)
):
    return AnalysisService.get_user_analyses(db, user_id)