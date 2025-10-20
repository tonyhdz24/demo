from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import user as user_crud
from app.schemas import user as user_schema

router = APIRouter()

# --- Health check (optional) ---
@router.get("/ping")
async def ping_users():
    return {"users": "ok"}

# --- Create ---
@router.post("/", response_model=user_schema.UserRead, status_code=status.HTTP_201_CREATED)
def create_user(user_data: user_schema.UserCreate, db: Session = Depends(get_db)):
    """Create a new user."""
    return user_crud.create_user(db, user_data)

# --- Read ---
@router.get("/{user_id}", response_model=user_schema.UserRead)
def get_user(user_id: UUID, db: Session = Depends(get_db)):
    """Retrieve a user by UUID."""
    db_user = user_crud.get_user(db, user_id)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@router.get("/", response_model=List[user_schema.UserRead])
def list_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """List all users with pagination."""
    return user_crud.get_all_users(db, skip=skip, limit=limit)

@router.get("/email/{email}", response_model=user_schema.UserRead)
def get_user_by_email(email: str, db: Session = Depends(get_db)):
    """Retrieve a user by email."""
    db_user = user_crud.get_user_by_email(db, email)
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

# --- Update ---
@router.put("/{user_id}", response_model=user_schema.UserRead)
def update_user(user_id: UUID, user_data: user_schema.UserBase, db: Session = Depends(get_db)):
    """Update user profile information."""
    updated_user = user_crud.update_user(db, user_id, user_data)
    if not updated_user:
        raise HTTPException(status_code=404, detail="User not found")
    return updated_user

# --- Delete ---
@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: UUID, db: Session = Depends(get_db)):
    """Delete a user by UUID."""
    deleted = user_crud.delete_user(db, user_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User not found")
    return None
