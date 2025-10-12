from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from app.models.role_enum import FileTypeEnum


class OrderFileBase(BaseModel):
    job_id: UUID
    uploaded_by: UUID
    file_url: str
    version_number: int
    file_type: FileTypeEnum
    notes: Optional[str] = None


class OrderFileRead(OrderFileBase):
    id: UUID
    created_at: datetime

    class Config:
        orm_mode = True
