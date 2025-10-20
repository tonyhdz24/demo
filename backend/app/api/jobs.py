from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import job
from app.schemas.job import JobCreate, JobUpdate, JobRead

router = APIRouter()



# --- Create ---
@router.post("/", response_model=JobRead, status_code=status.HTTP_201_CREATED)
def create_job(job_data: JobCreate, db: Session = Depends(get_db)):
    existing = job.get_job_by_order_number(db, job_data.order_number)
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A job with this order number already exists.",
        )
    return job.create_job(db, job_data)


# --- Read ---
@router.get("/{job_id}", response_model=JobRead)
def get_job(job_id: UUID, db: Session = Depends(get_db)):
    job = job.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.get("/", response_model=List[JobRead])
def list_jobs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return job.get_all_jobs(db, skip=skip, limit=limit)


# --- Update ---
@router.put("/{job_id}", response_model=JobRead)
def update_job(job_id: UUID, job_data: JobUpdate, db: Session = Depends(get_db)):
    job = job.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    # apply updates dynamically
    if job_data.order_number is not None:
        job.order_number = job_data.order_number
    if job_data.status is not None:
        job.status = job_data.status
    if job_data.locked is not None:
        job.locked = job_data.locked
    if job_data.assigned_to is not None:
        job.assigned_to_id = job_data.assigned_to

    db.commit()
    db.refresh(job)
    return job


# --- Assign / Reassign ---
@router.put("/{job_id}/assign/{user_id}", response_model=JobRead)
def assign_job(job_id: UUID, user_id: UUID, db: Session = Depends(get_db)):
    updated = job.assign_job(db, job_id, user_id)
    if not updated:
        raise HTTPException(status_code=404, detail="Job not found")
    return updated


# --- Delete ---
@router.delete("/{job_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_job(job_id: UUID, db: Session = Depends(get_db)):
    success = job.delete_job(db, job_id)
    if not success:
        raise HTTPException(status_code=404, detail="Job not found")
    return None
