from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import job as job_crud
from app.schemas import job as job_schema

router = APIRouter()

# --- Create ---
@router.post("/", response_model=job_schema.JobRead, status_code=status.HTTP_201_CREATED)
def create_job(job_data: job_schema.JobCreate, db: Session = Depends(get_db)):
    existing_job = job_crud.get_job_by_order_number(db, job_data.order_number)
    if existing_job:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A job with this order number already exists.",
        )
    return job_crud.create_job(db, job_data)

# --- Read ---
@router.get("/{job_id}", response_model=job_schema.JobRead)
def get_job(job_id: UUID, db: Session = Depends(get_db)):
    db_job = job_crud.get_job(db, job_id)
    if not db_job:
        raise HTTPException(status_code=404, detail="Job not found")
    return db_job

@router.get("/", response_model=List[job_schema.JobRead])
def list_jobs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return job_crud.get_all_jobs(db, skip=skip, limit=limit)

# --- Update ---
@router.put("/{job_id}", response_model=job_schema.JobRead)
def update_job(job_id: UUID, job_data: job_schema.JobUpdate, db: Session = Depends(get_db)):
    db_job = job_crud.get_job(db, job_id)
    if not db_job:
        raise HTTPException(status_code=404, detail="Job not found")

    # apply updates dynamically
    if job_data.order_number is not None:
        db_job.order_number = job_data.order_number
    if job_data.status is not None:
        db_job.status = job_data.status
    if job_data.locked is not None:
        db_job.locked = job_data.locked
    if job_data.assigned_to is not None:
        db_job.assigned_to_id = job_data.assigned_to

    db.commit()
    db.refresh(db_job)
    return db_job

# --- Assign / Reassign ---
@router.put("/{job_id}/assign/{user_id}", response_model=job_schema.JobRead)
def assign_job(job_id: UUID, user_id: UUID, db: Session = Depends(get_db)):
    updated_job = job_crud.assign_job(db, job_id, user_id)
    if not updated_job:
        raise HTTPException(status_code=404, detail="Job not found")
    return updated_job

# --- Delete ---
@router.delete("/{job_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_job(job_id: UUID, db: Session = Depends(get_db)):
    deleted = job_crud.delete_job(db, job_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Job not found")
    return None
