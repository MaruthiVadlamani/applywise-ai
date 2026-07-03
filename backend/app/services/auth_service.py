from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.auth.hashing import hash_password
from app.repositories.user_repository import UserRepository
from app.schemas.auth import RegisterRequest


class AuthService:

    @staticmethod
    def register(db: Session, request: RegisterRequest):
        existing_user = UserRepository.get_by_email(db, request.email)

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email is already registered",
            )

        hashed_password = hash_password(request.password)

        return UserRepository.create(
            db=db,
            full_name=request.full_name,
            email=request.email,
            hashed_password=hashed_password,
        )