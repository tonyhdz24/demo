# app/models/order_file.py

import uuid
import enum
from sqlalchemy import (
    Column,
    String,
    Integer,
    Enum,
    ForeignKey,
    DateTime,
    Text,
    LargeBinary,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database import Base


class FileType(enum.Enum):
    CLIENT_UPLOAD = "client_upload"
    DESIGN_DRAFT = "design_draft"
    FINAL = "final"


class OrderFile(Base):
    __tablename__ = "order_files"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)

    job_id = Column(UUID(as_uuid=True), ForeignKey("jobs.id", ondelete="CASCADE"), nullable=False)
    uploaded_by_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"))

    # --- new binary storage fields ---
    filename = Column(String, nullable=False)              # original file name
    content_type = Column(String, nullable=False)          # MIME
    file_size = Column(Integer, nullable=False)            # bytes
    data = Column(LargeBinary, nullable=False)             # actual file bytes

    version_number = Column(Integer, nullable=False, default=1)

    file_type = Column(
        Enum(FileType, name="filetype_enum"),
        nullable=False,
        default=FileType.DESIGN_DRAFT,
    )

    notes = Column(Text, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # --- Relationships ---
    job = relationship("Job", back_populates="files")
    uploaded_by_user = relationship("User", back_populates="uploaded_files")
    comments = relationship("Comment", back_populates="order_file", cascade="all, delete-orphan")

    def __repr__(self):
        return (
            f"<OrderFile(id={self.id}, job_id={self.job_id}, "
            f"version={self.version_number}, type={self.file_type.value})>"
        )
