# app/models/audit_log.py

import uuid
import enum
from sqlalchemy import (
    Column,
    String,
    Enum,
    ForeignKey,
    DateTime,
    Text,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class AuditAction(enum.Enum):
    CREATE = "create"
    UPDATE = "update"
    DELETE = "delete"
    STATUS_CHANGE = "status_change"
    APPROVAL = "approval"
    FILE_UPLOAD = "file_upload"
    COMMENT = "comment"


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)

    entity_type = Column(String, nullable=False)  # e.g. "Job", "OrderFile", "Comment"
    entity_id = Column(UUID(as_uuid=True), nullable=False)
    action = Column(Enum(AuditAction, name="auditaction_enum"), nullable=False)

    performed_by_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    description = Column(Text, nullable=True)

    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    # --- Relationships ---
    performed_by_user = relationship("User", back_populates="audit_logs")

    def __repr__(self):
        return (
            f"<AuditLog(id={self.id}, entity_type={self.entity_type}, "
            f"action={self.action.value}, performed_by={self.performed_by_id})>"
        )
