from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from enum import Enum


class JobStatus(str, Enum):
    DRAFT = "draft"
    REVIEWED = "reviewed"
    MODIFIED = "modified"
    APPROVED = "approved"
    FULFILLED = "fulfilled"


class JobBase(BaseModel):
    order_number: str
    status: JobStatus
    locked: bool = False


class JobCreate(JobBase):
    created_by: UUID
    assigned_to: Optional[UUID] = None


class JobUpdate(BaseModel):
    order_number: Optional[str] = None
    status: Optional[JobStatus] = None
    locked: Optional[bool] = None
    assigned_to: Optional[UUID] = None


class JobRead(JobBase):
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        orm_mode = True
