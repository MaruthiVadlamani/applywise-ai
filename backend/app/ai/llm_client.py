import os

from dotenv import load_dotenv
from fastapi import HTTPException, status
from openai import OpenAI

load_dotenv()

LLM_PROVIDER = os.getenv("LLM_PROVIDER", "openrouter")
LLM_MODEL = os.getenv("LLM_MODEL", "openrouter/free")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")


class LLMClient:
    def __init__(self):
        if LLM_PROVIDER != "openrouter":
            raise ValueError(f"Unsupported LLM provider: {LLM_PROVIDER}")

        if not OPENROUTER_API_KEY:
            raise ValueError("OPENROUTER_API_KEY is missing.")

        self.client = OpenAI(
            base_url="https://openrouter.ai/api/v1",
            api_key=OPENROUTER_API_KEY
        )

    def generate(self, prompt: str) -> str:
        try:
            response = self.client.chat.completions.create(
                model=LLM_MODEL,
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
            )

            return response.choices[0].message.content

        except Exception as error:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail=f"LLM provider error: {str(error)}"
            )


llm_client = LLMClient()


def generate_ai_response(prompt: str) -> str:
    return llm_client.generate(prompt)