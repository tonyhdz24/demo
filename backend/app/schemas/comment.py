from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class CommentBase(BaseModel):
    job_id: UUID
    user_id: Optional[UUID] = None
    order_file_id: Optional[UUID] = None
    text: str


class CommentUpdate(BaseModel):
    text: Optional[str] = None
    resolved: Optional[bool] = None


class CommentRead(CommentBase):
    id: UUID
    resolved: bool
    created_at: datetime

    class Config:
        orm_mode = True
