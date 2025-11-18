from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from app.models.order_file import FileType


class OrderFileBase(BaseModel):
    job_id: UUID
    uploaded_by: Optional[UUID] = None
    version_number: int = 1
    file_type: FileType = FileType.DESIGN_DRAFT
    notes: Optional[str] = None



class OrderFileCreate(OrderFileBase):
    pass


class OrderFileRead(OrderFileBase):
    id: UUID
    filename: str
    content_type: str
    file_size: int
    created_at: datetime

    class Config:
        use_enum_values = True
        from_attributes = True



