from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate


class UserRepository:

    @staticmethod
    def create(db: Session, user: UserCreate):
        db_user = User(
            clerk_id=user.clerk_id,
            email=user.email,
            full_name=user.full_name,
        )

        db.add(db_user)
        db.commit()
        db.refresh(db_user)

        return db_user

    @staticmethod
    def get_all(db: Session):
        return db.query(User).all()

    @staticmethod
    def get_by_email(db: Session, email: str):
        return db.query(User).filter(User.email == email).first()

    @staticmethod
    def get_by_clerk_id(db: Session, clerk_id: str):
        return db.query(User).filter(User.clerk_id == clerk_id).first()