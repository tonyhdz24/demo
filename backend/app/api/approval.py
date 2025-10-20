from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import approval
from app.schemas.approval import ApprovalBase, ApprovalRead


router = APIRouter()


# --- Create ---
@router.post("/", response_model=ApprovalRead, status_code=status.HTTP_201_CREATED)
def create_approval(approval_data: ApprovalBase, db: Session = Depends(get_db)):
    existing = approval.get_approval_by_job(db, approval_data.job_id)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Approval already exists for this job",
        )
    return approval.create_approval(db, approval_data)


# --- Read ---
@router.get("/{approval_id}", response_model=ApprovalRead)
def get_approval(approval_id: UUID, db: Session = Depends(get_db)):
    approval = approval.get_approval(db, approval_id)
    if not approval:
        raise HTTPException(status_code=404, detail="Approval not found")
    return approval


@router.get("/", response_model=List[ApprovalRead])
def list_approvals(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return approval.get_all_approvals(db, skip=skip, limit=limit)


# --- Update ---
@router.put("/{approval_id}", response_model=ApprovalRead)
def update_approval(approval_id: UUID, approval_data: ApprovalBase, db: Session = Depends(get_db)):
    updated = approval.update_approval(db, approval_id, approval_data)
    if not updated:
        raise HTTPException(status_code=404, detail="Approval not found")
    return updated


# --- Delete ---
@router.delete("/{approval_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_approval(approval_id: UUID, db: Session = Depends(get_db)):
    success = approval.delete_approval(db, approval_id)
    if not success:
        raise HTTPException(status_code=404, detail="Approval not found")
    return None
