from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.database import get_db
from app.crud import comment
from app.schemas.comment import CommentBase, CommentUpdate, CommentRead

router = APIRouter()



# --- Create ---
@router.post("/", response_model=CommentRead, status_code=status.HTTP_201_CREATED)
def create_comment(comment_data: CommentBase, db: Session = Depends(get_db)):
    return comment.create_comment(db, comment_data)


# --- Read ---
@router.get("/{comment_id}", response_model=CommentRead)
def get_comment(comment_id: UUID, db: Session = Depends(get_db)):
    comment = comment.get_comment(db, comment_id)
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    return comment


@router.get("/", response_model=List[CommentRead])
def list_comments(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return comment.get_all_comments(db, skip=skip, limit=limit)


@router.get("/job/{job_id}", response_model=List[CommentRead])
def get_comments_for_job(job_id: UUID, db: Session = Depends(get_db)):
    return comment.get_comments_by_job(db, job_id)


# --- Update ---
@router.put("/{comment_id}", response_model=CommentRead)
def update_comment(comment_id: UUID, update_data: CommentUpdate, db: Session = Depends(get_db)):
    updated = comment.update_comment(db, comment_id, update_data)
    if not updated:
        raise HTTPException(status_code=404, detail="Comment not found")
    return updated


# --- Delete ---
@router.delete("/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_comment(comment_id: UUID, db: Session = Depends(get_db)):
    success = comment.delete_comment(db, comment_id)
    if not success:
        raise HTTPException(status_code=404, detail="Comment not found")
    return None
