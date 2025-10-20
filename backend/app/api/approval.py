from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import approval as approval_crud
from app.schemas import approval as approval_schema

router = APIRouter()

# --- Create ---
@router.post("/", response_model=approval_schema.ApprovalRead, status_code=status.HTTP_201_CREATED)
def create_approval(approval_data: approval_schema.ApprovalBase, db: Session = Depends(get_db)):
    existing_approval = approval_crud.get_approval_by_job(db, approval_data.job_id)
    if existing_approval:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Approval already exists for this job",
        )
    return approval_crud.create_approval(db, approval_data)


# --- Read ---
@router.get("/{approval_id}", response_model=approval_schema.ApprovalRead)
def get_approval(approval_id: UUID, db: Session = Depends(get_db)):
    db_approval = approval_crud.get_approval(db, approval_id)
    if not db_approval:
        raise HTTPException(status_code=404, detail="Approval not found")
    return db_approval


@router.get("/", response_model=List[approval_schema.ApprovalRead])
def list_approvals(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return approval_crud.get_all_approvals(db, skip=skip, limit=limit)


# --- Update ---
@router.put("/{approval_id}", response_model=approval_schema.ApprovalRead)
def update_approval(approval_id: UUID, approval_data: approval_schema.ApprovalBase, db: Session = Depends(get_db)):
    updated_approval = approval_crud.update_approval(db, approval_id, approval_data)
    if not updated_approval:
        raise HTTPException(status_code=404, detail="Approval not found")
    return updated_approval


# --- Delete ---
@router.delete("/{approval_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_approval(approval_id: UUID, db: Session = Depends(get_db)):
    deleted = approval_crud.delete_approval(db, approval_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Approval not found")
    return None
