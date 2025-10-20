from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import comment as comment_crud
from app.schemas import comment as comment_schema

router = APIRouter()

# --- Create ---
@router.post("/", response_model=comment_schema.CommentRead, status_code=status.HTTP_201_CREATED)
def create_comment(comment_data: comment_schema.CommentBase, db: Session = Depends(get_db)):
    return comment_crud.create_comment(db, comment_data)

# --- Read ---
@router.get("/{comment_id}", response_model=comment_schema.CommentRead)
def get_comment(comment_id: UUID, db: Session = Depends(get_db)):
    db_comment = comment_crud.get_comment(db, comment_id)
    if not db_comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    return db_comment


@router.get("/", response_model=List[comment_schema.CommentRead])
def list_comments(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return comment_crud.get_all_comments(db, skip=skip, limit=limit)


@router.get("/job/{job_id}", response_model=List[comment_schema.CommentRead])
def get_comments_for_job(job_id: UUID, db: Session = Depends(get_db)):
    return comment_crud.get_comments_by_job(db, job_id)

# --- Update ---
@router.put("/{comment_id}", response_model=comment_schema.CommentRead)
def update_comment(comment_id: UUID, update_data: comment_schema.CommentUpdate, db: Session = Depends(get_db)):
    updated_comment = comment_crud.update_comment(db, comment_id, update_data)
    if not updated_comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    return updated_comment

# --- Delete ---
@router.delete("/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_comment(comment_id: UUID, db: Session = Depends(get_db)):
    deleted = comment_crud.delete_comment(db, comment_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Comment not found")
    return None
