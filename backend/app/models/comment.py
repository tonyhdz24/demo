# app/models/comment.py

import uuid
from sqlalchemy import (
    Column,
    String,
    Boolean,
    ForeignKey,
    DateTime,
    Text,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class Comment(Base):
    __tablename__ = "comments"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)

    job_id = Column(UUID(as_uuid=True), ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    order_file_id = Column(UUID(as_uuid=True), ForeignKey("order_files.id", ondelete="SET NULL"), nullable=True)

    content = Column(Text, nullable=False)
    resolved = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # --- Relationships ---
    job = relationship("Job", back_populates="comments")
    user = relationship("User", back_populates="comments")
    order_file = relationship("OrderFile", back_populates="comments")

    def __repr__(self):
        return (
            f"<Comment(id={self.id}, job_id={self.job_id}, user_id={self.user_id}, "
            f"resolved={self.resolved})>"
        )
