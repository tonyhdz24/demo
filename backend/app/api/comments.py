from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from typing import List

from app.database import get_db
from app.schemas.comment import CommentBase, CommentRead, CommentUpdate
from app.crud.comment import (
    create_comment,
    get_comment,
    get_all_comments,
    get_comments_by_job,
    update_comment,
    delete_comment,
)
from app.core.auth import get_current_user
from app.models.user import User

router = APIRouter()


@router.post("/", response_model=CommentRead)
def api_create_comment(
    payload: CommentBase,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_comment(db=db, data=payload, user_id=current_user.id)


@router.get("/job/{job_id}", response_model=List[CommentRead])
def api_get_comments_for_job(job_id: UUID, db: Session = Depends(get_db)):
    return get_comments_by_job(db, job_id)


@router.get("/{comment_id}", response_model=CommentRead)
def api_get_comment(comment_id: UUID, db: Session = Depends(get_db)):
    result = get_comment(db, comment_id)
    if not result:
        raise HTTPException(404)
    return result


@router.get("/", response_model=List[CommentRead])
def api_list_comments(db: Session = Depends(get_db)):
    return get_all_comments(db)


@router.put("/{comment_id}", response_model=CommentRead)
def api_update_comment(
    comment_id: UUID, payload: CommentUpdate, db: Session = Depends(get_db)
):
    updated = update_comment(db, comment_id, payload)
    if not updated:
        raise HTTPException(404)
    return updated


@router.delete("/{comment_id}", status_code=204)
def api_delete(comment_id: UUID, db: Session = Depends(get_db)):
    if not delete_comment(db, comment_id):
        raise HTTPException(404)
