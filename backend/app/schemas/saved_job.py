from pydantic import BaseModel


class SavedJobCreate(BaseModel):
    user_id: int
    company_name: str
    job_title: str
    job_url: str | None = None
    location: str | None = None
    notes: str | None = None


class SavedJobResponse(BaseModel):
    id: int
    user_id: int
    company_name: str
    job_title: str
    job_url: str | None = None
    location: str | None = None
    notes: str | None = None

    class Config:
        from_attributes = True