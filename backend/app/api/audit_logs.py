from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import audit_log
from app.schemas.audit_log import AuditLogBase, AuditLogRead


router = APIRouter()


# --- Create ---
@router.post("/", response_model=AuditLogRead, status_code=status.HTTP_201_CREATED)
def create_audit_log(log_data: AuditLogBase, db: Session = Depends(get_db)):
    try:
        return audit_log.create_audit_log(db, log_data)
    except KeyError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid action type: {log_data.action}",
        )


# --- Read ---
@router.get("/{log_id}", response_model=AuditLogRead)
def get_audit_log(log_id: UUID, db: Session = Depends(get_db)):
    log_entry = audit_log.get_audit_log(db, log_id)
    if not log_entry:
        raise HTTPException(status_code=404, detail="Audit log not found")
    return log_entry


@router.get("/", response_model=List[AuditLogRead])
def list_audit_logs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return audit_log.get_all_audit_logs(db, skip=skip, limit=limit)


@router.get("/entity/{entity_type}/{entity_id}", response_model=List[AuditLogRead])
def get_logs_by_entity(entity_type: str, entity_id: UUID, db: Session = Depends(get_db)):
    return audit_log.get_audit_logs_by_entity(db, entity_type, entity_id)


# --- Delete (optional) ---
@router.delete("/{log_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_audit_log(log_id: UUID, db: Session = Depends(get_db)):
    success = audit_log.delete_audit_log(db, log_id)
    if not success:
        raise HTTPException(status_code=404, detail="Audit log not found")
    return None
