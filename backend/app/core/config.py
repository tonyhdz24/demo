# App configuration (Pydantic BaseSettings)
import os
from pathlib import Path
from dotenv import load_dotenv

# locate project root (two levels up from this file)
env_path = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(env_path)

# now environment variables are available anywhere via os.getenv()
POSTGRES_USER = os.getenv("POSTGRES_USER")
POSTGRES_PASSWORD = os.getenv("POSTGRES_PASSWORD")
POSTGRES_DB = os.getenv("POSTGRES_DB")
DATABASE_URL = os.getenv("DATABASE_URL")
