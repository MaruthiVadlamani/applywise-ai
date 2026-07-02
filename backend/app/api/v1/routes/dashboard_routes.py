from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.dashboard import DashboardSummaryResponse
from app.services.dashboard_service import DashboardService


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/user/{user_id}", response_model=DashboardSummaryResponse)
def get_dashboard_summary(
    user_id: int,
    db: Session = Depends(get_db)
):
    return DashboardService.get_user_dashboard_summary(db, user_id)