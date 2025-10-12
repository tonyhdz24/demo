from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime
from app.models.role_enum import JobStatusEnum  # assuming you have an enum


class JobBase(BaseModel):
    order_number: str
    status: JobStatusEnum
    locked: bool = False


class JobCreate(JobBase):
    created_by: UUID
    assigned_to: Optional[UUID] = None


class JobRead(JobBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True
