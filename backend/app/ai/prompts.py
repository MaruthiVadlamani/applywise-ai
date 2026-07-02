def build_resume_analysis_prompt(resume_text: str, job_description_text: str) -> str:
    return f"""
You are ApplyWise AI, an expert internship resume reviewer.

Analyze the resume against the job description.

Return ONLY valid JSON. Do not include markdown. Do not include explanations outside JSON.

JSON format:
{{
  "match_score": 0,
  "ats_score": 0,
  "missing_skills": "string",
  "strengths": "string",
  "weaknesses": "string",
  "learning_roadmap": "string",
  "interview_questions": "string",
  "cover_letter": "string"
}}

Rules:
- match_score must be an integer from 0 to 100.
- ats_score must be an integer from 0 to 100.
- Be specific to the resume and job description.
- Keep cover_letter concise and professional.
- interview_questions should include 5 questions.

Resume:
{resume_text}

Job Description:
{job_description_text}
"""