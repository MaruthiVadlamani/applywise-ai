from pydantic import BaseModel


class JobDescriptionCreate(BaseModel):
    user_id: int
    company_name: str
    job_title: str
    description_text: str


class JobDescriptionResponse(BaseModel):
    id: int
    user_id: int
    company_name: str
    job_title: str
    description_text: str

    class Config:
        from_attributes = True