from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from app.models.order_file import FileType


class OrderFileBase(BaseModel):
    job_id: UUID
    uploaded_by: Optional[UUID] = None
    file_url: str
    version_number: int = 1
    file_type: FileType
    notes: Optional[str] = None


class OrderFileCreate(OrderFileBase):
    pass


class OrderFileRead(OrderFileBase):
    id: UUID
    created_at: datetime

    class Config:
        use_enum_values = True
        from_attributes = True


