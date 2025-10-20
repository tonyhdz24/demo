from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID

from app.models.audit_log import AuditLog, AuditAction
from app.schemas.audit_log import AuditLogBase


# --- Create ---
def create_audit_log(db: Session, log_data: AuditLogBase) -> AuditLog:
    log_entry = AuditLog(
        entity_type=log_data.entity_type,
        entity_id=log_data.entity_id,
        action=AuditAction[log_data.action],
        performed_by_id=log_data.performed_by,
    )
    db.add(log_entry)
    db.commit()
    db.refresh(log_entry)
    return log_entry


# --- Read ---
def get_audit_log(db: Session, log_id: UUID) -> Optional[AuditLog]:
    return db.query(AuditLog).filter(AuditLog.id == log_id).first()


def get_audit_logs_by_entity(db: Session, entity_type: str, entity_id: UUID) -> List[AuditLog]:
    return (
        db.query(AuditLog)
        .filter(AuditLog.entity_type == entity_type, AuditLog.entity_id == entity_id)
        .order_by(AuditLog.timestamp.desc())
        .all()
    )


def get_all_audit_logs(db: Session, skip: int = 0, limit: int = 100) -> List[AuditLog]:
    return (
        db.query(AuditLog)
        .order_by(AuditLog.timestamp.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


# --- Delete (rarely used, but included for completeness) ---
def delete_audit_log(db: Session, log_id: UUID) -> bool:
    log_entry = db.query(AuditLog).filter(AuditLog.id == log_id).first()
    if not log_entry:
        return False
    db.delete(log_entry)
    db.commit()
    return True
