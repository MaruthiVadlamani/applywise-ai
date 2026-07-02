from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.saved_job import SavedJobCreate, SavedJobResponse
from app.services.saved_job_service import SavedJobService


router = APIRouter(
    prefix="/saved-jobs",
    tags=["Saved Jobs"]
)


@router.post("/", response_model=SavedJobResponse)
def create_saved_job(
    saved_job: SavedJobCreate,
    db: Session = Depends(get_db)
):
    return SavedJobService.create_saved_job(db, saved_job)


@router.get("/user/{user_id}", response_model=list[SavedJobResponse])
def get_saved_jobs_by_user(
    user_id: int,
    db: Session = Depends(get_db)
):
    return SavedJobService.get_saved_jobs_by_user(db, user_id)


@router.delete("/{saved_job_id}", response_model=SavedJobResponse)
def delete_saved_job(
    saved_job_id: int,
    db: Session = Depends(get_db)
):
    return SavedJobService.delete_saved_job(db, saved_job_id)