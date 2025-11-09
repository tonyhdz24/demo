# app/database.py
import os
from pathlib import Path
from urllib.parse import quote_plus
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# --- Load environment variables from project root ---
load_dotenv()
# --- Load environment variables from project root ---
load_dotenv()

# --- Database URL ---
ACTIVE_DB = os.getenv("ACTIVE_DB", "prod")

if ACTIVE_DB == "team":
    user = os.getenv("TEAM_POSTGRES_USER")
    password = os.getenv("TEAM_POSTGRES_PASSWORD")
    db = os.getenv("TEAM_POSTGRES_DB")
    host = os.getenv("TEAM_POSTGRES_HOST")
    port = os.getenv("TEAM_POSTGRES_PORT")
else:
    user = os.getenv("POSTGRES_USER")
    password = os.getenv("POSTGRES_PASSWORD")
    db = os.getenv("POSTGRES_DB")
    host = os.getenv("POSTGRES_HOST")
    port = os.getenv("POSTGRES_PORT")

DATABASE_URL = f"postgresql://{user}:{password}@{host}:{port}/{db}"

if not DATABASE_URL:
    raise ValueError("Database configuration incomplete in .env file")


# --- SQLAlchemy Engine ---
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

# --- Session factory ---
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# --- Base class for models ---
Base = declarative_base()

# --- Dependency helper for FastAPI routes ---
def get_db():
    """Yields a new SQLAlchemy session for each request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
