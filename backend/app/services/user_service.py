from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate


class UserService:

    @staticmethod
    def create_user(db: Session, user: UserCreate):
        existing_email = UserRepository.get_by_email(db, user.email)
        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A user with this email already exists."
            )

        existing_clerk_id = UserRepository.get_by_clerk_id(db, user.clerk_id)
        if existing_clerk_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A user with this Clerk ID already exists."
            )

        return UserRepository.create(db, user)

    @staticmethod
    def get_users(db: Session):
        return UserRepository.get_all(db)