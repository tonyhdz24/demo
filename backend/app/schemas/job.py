from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from enum import Enum


class JobStatus(str, Enum):
    DRAFT = "DRAFT"
    REVIEWED = "REVIEWED"
    MODIFIED = "MODIFIED"
    APPROVED = "APPROVED"
    FULFILLED = "FULFILLED"


class JobBase(BaseModel):
    order_number: str
    status: JobStatus
    locked: bool = False
    company: Optional[str] = None


class JobCreate(JobBase):
    created_by: Optional[UUID] = None
    assigned_to: Optional[UUID] = None


class JobUpdate(BaseModel):
    order_number: Optional[str] = None
    status: Optional[JobStatus] = None
    locked: Optional[bool] = None
    assigned_to: Optional[UUID] = None


class JobRead(JobBase):
    id: UUID
    company: Optional[str] 
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        orm_mode = True
