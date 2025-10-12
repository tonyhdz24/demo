# app/models/approval.py

import uuid
from sqlalchemy import (
    Column,
    String,
    ForeignKey,
    DateTime,
    Text,
    UniqueConstraint,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class Approval(Base):
    __tablename__ = "approvals"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    job_id = Column(UUID(as_uuid=True), ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False, unique=True)
    approved_by_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)

    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    note = Column(Text, nullable=True)

    # --- Relationships ---
    job = relationship("Job", back_populates="approval")
    approved_by_user = relationship("User", back_populates="approvals")

    __table_args__ = (
        UniqueConstraint("job_id", name="uq_approval_job_id"),
    )

    def __repr__(self):
        return (
            f"<Approval(id={self.id}, job_id={self.job_id}, "
            f"approved_by={self.approved_by_id}, timestamp={self.timestamp})>"
        )
