from sqlalchemy.orm import Session
from uuid import UUID
from typing import Optional, List

from app.models.approval import Approval
from app.schemas.approval import ApprovalBase, ApprovalRead


# --- Create ---
def create_approval(db: Session, approval_data: ApprovalBase) -> Approval:
    approval = Approval(
        job_id=approval_data.job_id,
        approved_by_id=approval_data.approved_by,
        note=approval_data.note,
    )
    db.add(approval)
    db.commit()
    db.refresh(approval)
    return approval


# --- Read ---
def get_approval(db: Session, approval_id: UUID) -> Optional[Approval]:
    return db.query(Approval).filter(Approval.id == approval_id).first()


def get_approval_by_job(db: Session, job_id: UUID) -> Optional[Approval]:
    return db.query(Approval).filter(Approval.job_id == job_id).first()


def get_all_approvals(db: Session, skip: int = 0, limit: int = 100) -> List[Approval]:
    return db.query(Approval).offset(skip).limit(limit).all()


# --- Update ---
def update_approval(db: Session, approval_id: UUID, approval_data: ApprovalBase) -> Optional[Approval]:
    approval = db.query(Approval).filter(Approval.id == approval_id).first()
    if not approval:
        return None

    approval.job_id = approval_data.job_id
    approval.approved_by_id = approval_data.approved_by
    approval.note = approval_data.note

    db.commit()
    db.refresh(approval)
    return approval


# --- Delete ---
def delete_approval(db: Session, approval_id: UUID) -> bool:
    approval = db.query(Approval).filter(Approval.id == approval_id).first()
    if not approval:
        return False

    db.delete(approval)
    db.commit()
    return True
