from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.analysis import AnalysisCreate, AnalysisResponse
from app.services.analysis_service import AnalysisService


router = APIRouter(
    prefix="/analyses",
    tags=["Analyses"],
)


@router.post("", response_model=AnalysisResponse)
def create_analysis(
    analysis_data: AnalysisCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService.create_analysis(
        db,
        current_user.id,
        analysis_data,
    )


@router.get("", response_model=list[AnalysisResponse])
def get_user_analyses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService.get_user_analyses(
        db,
        current_user.id,
    )


@router.get("/{analysis_id}", response_model=AnalysisResponse)
def get_analysis(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService.get_analysis_by_id(
        db,
        analysis_id,
        current_user.id,
    )


@router.delete("/{analysis_id}", response_model=AnalysisResponse)
def delete_analysis(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return AnalysisService.delete_analysis(
        db,
        analysis_id,
        current_user.id,
    )