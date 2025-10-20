from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID

from app.models.comment import Comment
from app.schemas.comment import CommentBase, CommentUpdate


# --- Create ---
def create_comment(db: Session, comment_data: CommentBase) -> Comment:
    comment = Comment(
        job_id=comment_data.job_id,
        user_id=comment_data.user_id,
        order_file_id=comment_data.order_file_id,
        text=comment_data.text,
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment


# --- Read ---
def get_comment(db: Session, comment_id: UUID) -> Optional[Comment]:
    return db.query(Comment).filter(Comment.id == comment_id).first()


def get_comments_by_job(db: Session, job_id: UUID) -> List[Comment]:
    return (
        db.query(Comment)
        .filter(Comment.job_id == job_id)
        .order_by(Comment.created_at.desc())
        .all()
    )


def get_all_comments(db: Session, skip: int = 0, limit: int = 100) -> List[Comment]:
    return (
        db.query(Comment)
        .order_by(Comment.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


# --- Update ---
def update_comment(db: Session, comment_id: UUID, update_data: CommentUpdate) -> Optional[Comment]:
    comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not comment:
        return None

    if update_data.text is not None:
        comment.text = update_data.text
    if update_data.resolved is not None:
        comment.resolved = update_data.resolved

    db.commit()
    db.refresh(comment)
    return comment


# --- Delete ---
def delete_comment(db: Session, comment_id: UUID) -> bool:
    comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not comment:
        return False

    db.delete(comment)
    db.commit()
    return True
