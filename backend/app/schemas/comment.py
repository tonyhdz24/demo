from pydantic import BaseModel, Field
from typing import Optional
from uuid import UUID
from datetime import datetime


# -----------------------------
# BASE (used for Create)
# -----------------------------
class CommentBase(BaseModel):
    job_id: UUID
    order_file_id: Optional[UUID] = None
    content: str


# -----------------------------
# UPDATE
# -----------------------------
class CommentUpdate(BaseModel):
    content: Optional[str] = None  # <-- match the rename
    resolved: Optional[bool] = None


# -----------------------------
# READ (returned to frontend)
# -----------------------------
class CommentRead(BaseModel):
    id: UUID
    job_id: UUID
    user_id: Optional[UUID]
    order_file_id: Optional[UUID]
    content: str
    resolved: bool
    created_at: datetime
    author_name: Optional[str]  # <-- allow None

    model_config = {"from_attributes": True}
