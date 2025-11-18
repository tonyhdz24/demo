import os
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    SMTP_HOST: str = os.getenv("SMTP_HOST", "")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT", "465"))
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASS: str = os.getenv("SMTP_PASS", "")
    SMTP_SENDER: str = os.getenv("SMTP_SENDER", "")

settings = Settings()
