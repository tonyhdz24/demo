from datetime import datetime
from uuid import UUID
from pydantic import BaseModel, Field


# Base properties shared across create/read
class NoteBase(BaseModel):
    text: str = Field(..., description="Content of the note")
    author: str = Field(..., description="Name of the note author")


# Payload for creating a note (body)
class NoteCreate(NoteBase):
    pass


# Response model for reading notes
class NoteRead(NoteBase):
    id: UUID
    job_id: UUID
    created_at: datetime

    model_config = {
        "from_attributes": True 
    }
