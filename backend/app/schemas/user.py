from pydantic import BaseModel


class UserCreate(BaseModel):
    clerk_id: str
    email: str
    full_name: str


class UserResponse(BaseModel):
    id: int
    clerk_id: str
    email: str
    full_name: str

    class Config:
        from_attributes = True