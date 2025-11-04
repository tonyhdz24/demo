from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID

from app.models.job import Job, JobStatus
from app.schemas.job import JobCreate, JobBase


# --- Create ---
def create_job(db: Session, job_data: JobCreate) -> Job:
    job = Job(
        order_number=job_data.order_number,
        status=job_data.status,
        locked=job_data.locked,
        company=job_data.company,
        created_by_id=job_data.created_by,
        assigned_to_id=job_data.assigned_to,
    )
    db.add(job)
    db.commit()
    db.refresh(job)
    return job


# --- Read ---
def get_job(db: Session, job_id: UUID) -> Optional[Job]:
    return db.query(Job).filter(Job.id == job_id).first()


def get_job_by_order_number(db: Session, order_number: str) -> Optional[Job]:
    return db.query(Job).filter(Job.order_number == order_number).first()


def get_all_jobs(db: Session, skip: int = 0, limit: int = 100) -> List[Job]:
    return (
        db.query(Job)
        .order_by(Job.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


# --- Update ---
def update_job(db: Session, job_id: UUID, job_data: JobBase) -> Optional[Job]:
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        return None

    job.order_number = job_data.order_number
    job.status = job_data.status
    job.locked = job_data.locked

    db.commit()
    db.refresh(job)
    return job


# --- Assign / Reassign ---
def assign_job(db: Session, job_id: UUID, user_id: UUID) -> Optional[Job]:
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        return None

    job.assigned_to_id = user_id
    db.commit()
    db.refresh(job)
    return job


# --- Delete ---
def delete_job(db: Session, job_id: UUID) -> bool:
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        return False
    db.delete(job)
    db.commit()
    return True
