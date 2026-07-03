from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.auth.hashing import hash_password, verify_password
from app.auth.jwt import create_access_token
from app.repositories.user_repository import UserRepository
from app.schemas.auth import LoginRequest, RegisterRequest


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

    @staticmethod
    def login(db: Session, request: LoginRequest):
        user = UserRepository.get_by_email(db, request.email)

        if not user or not user.hashed_password:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        if not verify_password(request.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        access_token = create_access_token(user.id)

        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": user,
        }