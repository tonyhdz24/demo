from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from typing import List

from app.database import get_db
from app.crud import order_file as order_file_crud
from app.schemas import order_file as order_file_schema

router = APIRouter()

# --- Placeholder until auth integration ---
def get_current_user():
    """Stub user object — replace with real dependency later."""
    class User:
        id = UUID("00000000-0000-0000-0000-000000000000")
        role = "customer"
    return User()

# --- Create ---
@router.post("/", response_model=order_file_schema.OrderFileRead, status_code=status.HTTP_201_CREATED)
def create_order_file(
    file_data: order_file_schema.OrderFileBase,
    db: Session = Depends(get_db),
):
    """Upload a new file associated with a job."""
    return order_file_crud.create_order_file(db, file_data)

# --- Read ---
@router.get("/", response_model=List[order_file_schema.OrderFileRead])
def get_all_order_files(db: Session = Depends(get_db)):
    """Retrieve all accessible order files (RLS will enforce visibility)."""
    return order_file_crud.get_all_order_files(db)

@router.get("/{file_id}", response_model=order_file_schema.OrderFileRead)
def get_order_file(file_id: UUID, db: Session = Depends(get_db)):
    """Retrieve a single order file by ID."""
    db_order_file = order_file_crud.get_order_file(db, file_id)
    if not db_order_file:
        raise HTTPException(status_code=404, detail="Order file not found")
    return db_order_file

@router.get("/job/{job_id}", response_model=List[order_file_schema.OrderFileRead])
def get_order_files_by_job(job_id: UUID, db: Session = Depends(get_db)):
    """Retrieve all order files tied to a specific job."""
    return order_file_crud.get_order_files_by_job(db, job_id)

# --- Update ---
@router.put("/{file_id}", response_model=order_file_schema.OrderFileRead)
def update_order_file(
    file_id: UUID,
    updates: dict,
    db: Session = Depends(get_db),
):
    """Update metadata or version number of an order file."""
    updated_file = order_file_crud.update_order_file(db, file_id, updates)
    if not updated_file:
        raise HTTPException(status_code=404, detail="Order file not found")
    return updated_file

# --- Delete ---
@router.delete("/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_order_file(file_id: UUID, db: Session = Depends(get_db)):
    """Delete an order file entry."""
    deleted = order_file_crud.delete_order_file(db, file_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Order file not found")
    return None
