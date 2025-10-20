from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from app.models.order_file import FileType


class OrderFileBase(BaseModel):
    job_id: UUID
    uploaded_by: UUID
    file_url: str
    version_number: int
    file_type: FileType
    notes: Optional[str] = None


class OrderFileRead(OrderFileBase):
    id: UUID
    created_at: datetime

    class Config:
        orm_mode = True
