from pydantic import BaseModel
from typing import Literal
from uuid import UUID
from datetime import datetime


class AuditLogBase(BaseModel):
    entity_type: str
    entity_id: UUID
    action: Literal["CREATE", "UPDATE", "DELETE", "STATUS_CHANGE"]
    performed_by: UUID


class AuditLogRead(AuditLogBase):
    id: UUID
    timestamp: datetime

    class Config:
        orm_mode = True
