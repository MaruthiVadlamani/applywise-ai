import os
import shutil
from uuid import uuid4

from fastapi import UploadFile
from pypdf import PdfReader

from app.models.resume import Resume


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
        file_extension = file.filename.split(".")[-1].lower()

        unique_file_name = f"{uuid4()}.{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, unique_file_name)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        extracted_text = ResumeService.extract_text_from_pdf(file_path)

        resume = Resume(
            user_id=user_id,
            file_name=file.filename,
            file_path=file_path,
            extracted_text=extracted_text
        )

        db.add(resume)
        db.commit()
        db.refresh(resume)

        return resume