from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime


class CommentBase(BaseModel):
    job_id: UUID
    user_id: UUID
    order_file_id: Optional[UUID] = None
    text: str
    resolved: bool = False


class CommentRead(CommentBase):
    id: UUID
    created_at: datetime

    class Config:
        orm_mode = True
