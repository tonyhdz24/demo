import uuid
import enum
from datetime import datetime
from sqlalchemy import String, Enum, Boolean, DateTime
from sqlalchemy.dialects.postgresql import UUID as PGUUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.sql import func
from app.database import Base


class UserRole(enum.Enum):
    ADMIN = "admin"
    EMPLOYEE = "employee"
    CUSTOMER = "customer"


class User(Base):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(
        PGUUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True
    )
    email: Mapped[str] = mapped_column(String, unique=True, index=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String, nullable=False)
    role: Mapped[UserRole] = mapped_column(
        Enum(
            UserRole,
            name="userrole_enum",
            values_callable=lambda x: [
                e.value for e in x
            ],  # ensures lowercase inserted
            native_enum=False,  # ensures SQLAlchemy stores value, not name
        ),
        nullable=False,
    )

    shopify_customer_id: Mapped[str | None] = mapped_column(String, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),  # <<< REQUIRED FIX
        onupdate=func.now(),
        nullable=False,
    )

    # === Relationships ===
    created_jobs = relationship(
        "Job", back_populates="created_by_user", foreign_keys="Job.created_by_id"
    )
    assigned_jobs = relationship(
        "Job", back_populates="assigned_to_user", foreign_keys="Job.assigned_to_id"
    )
    comments = relationship("Comment", back_populates="user")
    uploaded_files = relationship("OrderFile", back_populates="uploaded_by_user")
    approvals = relationship("Approval", back_populates="approved_by_user")
    audit_logs = relationship("AuditLog", back_populates="performed_by_user")

    def __repr__(self) -> str:
        return f"<User {self.email} ({self.role.value})>"
