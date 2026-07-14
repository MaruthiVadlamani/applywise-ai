from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.saved_job import SavedJobCreate, SavedJobResponse
from app.services.saved_job_service import SavedJobService


router = APIRouter(
    prefix="/saved-jobs",
    tags=["Saved Jobs"],
)


@router.post("", response_model=SavedJobResponse)
def create_saved_job(
    saved_job: SavedJobCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return SavedJobService.create_saved_job(
        db,
        current_user.id,
        saved_job,
    )


@router.get("", response_model=list[SavedJobResponse])
def get_saved_jobs(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return SavedJobService.get_saved_jobs_by_user(
        db,
        current_user.id,
    )


@router.delete("/{saved_job_id}", response_model=SavedJobResponse)
def delete_saved_job(
    saved_job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return SavedJobService.delete_saved_job(
        db,
        saved_job_id,
        current_user.id,
    )