from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class ApprovalBase(BaseModel):
    job_id: UUID
    approved_by: UUID
    note: Optional[str] = None


class ApprovalRead(ApprovalBase):
    id: UUID
    timestamp: datetime

    class Config:
        orm_mode = True
