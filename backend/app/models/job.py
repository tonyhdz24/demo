# app/models/job.py

import uuid
import enum
from sqlalchemy import (
    Column,
    String,
    Boolean,
    Enum,
    ForeignKey,
    DateTime,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class JobStatus(enum.Enum):
    DRAFT = "DRAFT"
    REVIEWED = "REVIEWED"
    MODIFIED = "MODIFIED"
    APPROVED = "APPROVED"
    FULFILLED = "FULFILLED"


class Job(Base):
    __tablename__ = "jobs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    order_number = Column(String, unique=True, nullable=False, index=True)

    status = Column(
        Enum(JobStatus, name="jobstatus_enum"),
        nullable=False,
        default=JobStatus.DRAFT,
    )

    locked = Column(Boolean, default=False)

    company = Column(String, nullable=True)

    created_by_id = Column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL")
    )
    assigned_to_id = Column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL")
    )

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # --- Relationships ---
    created_by_user = relationship(
        "User", back_populates="created_jobs", foreign_keys=[created_by_id]
    )
    assigned_to_user = relationship(
        "User", back_populates="assigned_jobs", foreign_keys=[assigned_to_id]
    )

    files = relationship(
        "OrderFile", back_populates="job", cascade="all, delete-orphan"
    )
    comments = relationship(
        "Comment", back_populates="job", cascade="all, delete-orphan"
    )
    approval = relationship("Approval", back_populates="job", uselist=False)
    notes = relationship("Note", back_populates="job", cascade="all, delete-orphan")

    def __repr__(self):
        return (
            f"<Job(id={self.id}, order_number={self.order_number}, "
            f"status={self.status.value}, locked={self.locked})>"
        )
