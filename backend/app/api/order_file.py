# /orders endpoints
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from typing import List

from app.database import get_db
from app.schemas.order_file import OrderFileBase, OrderFileRead
from app.crud import order_file

# Replace with your real user dependency later
# For now, it's a placeholder so routes can call get_secure_db later
def get_current_user():
    # Stub user object, replace once auth is implemented
    class User:
        id = UUID("00000000-0000-0000-0000-000000000000")
        role = "customer"
    return User()

router = APIRouter()



# ---------- CREATE ----------
@router.post("/", response_model=OrderFileRead, status_code=status.HTTP_201_CREATED)
def create_order_file(
    file_data: OrderFileBase,
    db: Session = Depends(get_db),
):
    """
    Upload a new file associated with a job.
    """
    new_file = order_file.create_order_file(db, file_data)
    return new_file


# ---------- READ ----------
@router.get("/", response_model=List[OrderFileRead])
def get_all_order_files(db: Session = Depends(get_db)):
    """
    Retrieve all accessible order files (RLS will enforce visibility).
    """
    return order_file.get_all_order_files(db)


@router.get("/{file_id}", response_model=OrderFileRead)
def get_order_file(file_id: UUID, db: Session = Depends(get_db)):
    """
    Retrieve a single order file by ID.
    """
    order_file = order_file.get_order_file(db, file_id)
    if not order_file:
        raise HTTPException(status_code=404, detail="Order file not found")
    return order_file


@router.get("/job/{job_id}", response_model=List[OrderFileRead])
def get_order_files_by_job(job_id: UUID, db: Session = Depends(get_db)):
    """
    Retrieve all order files tied to a specific job.
    """
    return order_file.get_order_files_by_job(db, job_id)


# ---------- UPDATE ----------
@router.put("/{file_id}", response_model=OrderFileRead)
def update_order_file(
    file_id: UUID,
    updates: dict,
    db: Session = Depends(get_db),
):
    """
    Update metadata or version number of an order file.
    """
    updated_file = order_file.update_order_file(db, file_id, updates)
    if not updated_file:
        raise HTTPException(status_code=404, detail="Order file not found")
    return updated_file


# ---------- DELETE ----------
@router.delete("/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_order_file(file_id: UUID, db: Session = Depends(get_db)):
    """
    Delete an order file entry.
    """
    deleted = order_file.delete_order_file(db, file_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Order file not found")
    return None
