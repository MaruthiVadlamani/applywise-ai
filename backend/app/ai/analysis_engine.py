import json

from fastapi import HTTPException, status

from app.ai.llm_client import generate_ai_response
from app.ai.prompts import build_resume_analysis_prompt


def generate_resume_analysis(resume_text: str, job_description_text: str):
    prompt = build_resume_analysis_prompt(
        resume_text=resume_text,
        job_description_text=job_description_text
    )

    response_text = generate_ai_response(prompt)

    cleaned_response = (
        response_text
        .replace("```json", "")
        .replace("```", "")
        .strip()
    )

    try:
        return json.loads(cleaned_response)
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="AI response was not valid JSON."
        )