import os
import shutil
from uuid import uuid4

from fastapi import HTTPException, UploadFile, status
from pypdf import PdfReader

from app.models.resume import Resume
from app.repositories.resume_repository import ResumeRepository


UPLOAD_DIR = "uploads/resumes"


class ResumeService:

    @staticmethod
    def extract_text_from_pdf(file_path: str):
        reader = PdfReader(file_path)
        text = ""

        for page in reader.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

        return text.strip()

    @staticmethod
    def save_resume(db, user_id: int, file: UploadFile):
        if not file.filename or not file.filename.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only PDF resumes are supported right now.",
            )

        os.makedirs(UPLOAD_DIR, exist_ok=True)

        file_extension = file.filename.rsplit(".", 1)[-1].lower()
        unique_file_name = f"{uuid4()}.{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, unique_file_name)

        try:
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)

            extracted_text = ResumeService.extract_text_from_pdf(file_path)

            resume = Resume(
                user_id=user_id,
                file_name=file.filename,
                file_path=file_path,
                extracted_text=extracted_text,
            )

            return ResumeRepository.create(db, resume)

        except Exception:
            if os.path.exists(file_path):
                os.remove(file_path)

            raise

        finally:
            file.file.close()

    @staticmethod
    def get_user_resumes(db, user_id: int):
        return ResumeRepository.get_all_by_user(db, user_id)

    @staticmethod
    def get_resume_by_id(db, resume_id: int):
        resume = ResumeRepository.get_by_id(db, resume_id)

        if not resume:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Resume not found.",
            )

        return resume

    @staticmethod
    def delete_resume(db, resume_id: int):
        resume = ResumeRepository.get_by_id(db, resume_id)

        if not resume:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Resume not found.",
            )

        if resume.file_path and os.path.exists(resume.file_path):
            os.remove(resume.file_path)

        return ResumeRepository.delete(db, resume)