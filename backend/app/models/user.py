# app/models/user.py

import uuid
from sqlalchemy import Column, String, Enum, Boolean, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from app.database import Base


class UserRole(enum.Enum):
    ADMIN = "admin"
    DESIGN = "design"
    FULFILLMENT = "fulfillment"
    CLIENT = "client"


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    email = Column(String, unique=True, nullable=False, index=True)
    full_name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(UserRole, name="userrole_enum"), nullable=False)
    shopify_customer_id = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # --- Relationships ---
    created_jobs = relationship("Job", back_populates="created_by_user", foreign_keys="Job.created_by_id")
    assigned_jobs = relationship("Job", back_populates="assigned_to_user", foreign_keys="Job.assigned_to_id")
    uploaded_files = relationship("OrderFile", back_populates="uploaded_by_user")
    comments = relationship("Comment", back_populates="user")
    approvals = relationship("Approval", back_populates="approved_by_user")
    audit_logs = relationship("AuditLog", back_populates="performed_by_user")

    def __repr__(self):
        return f"<User(id={self.id}, email={self.email}, role={self.role.value})>"
