from sqlalchemy.orm import Session
from uuid import UUID

from app.models.comment import Comment
from app.models.user import User
from app.schemas.comment import CommentBase, CommentUpdate


def create_comment(db: Session, data: CommentBase, user_id: UUID):
    comment = Comment(
        job_id=data.job_id,
        user_id=user_id,
        content=data.content,
        order_file_id=data.order_file_id,
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)

    # Attach author_name (computed)
    full_name = db.query(User.full_name).filter(User.id == user_id).scalar()
    comment.author_name = full_name or None

    return comment


# -----------------------
# Get single comment
# -----------------------
def get_comment(db: Session, comment_id: UUID):
    result = (
        db.query(Comment, User.full_name)
        .join(User, Comment.user_id == User.id, isouter=True)
        .filter(Comment.id == comment_id)
        .first()
    )
    if not result:
        return None

    comment, full_name = result
    comment.author_name = full_name or None
    return comment


# -----------------------
# Get comments for a job
# -----------------------
def get_comments_by_job(db: Session, job_id: UUID):
    results = (
        db.query(Comment, User.full_name)
        .join(User, Comment.user_id == User.id, isouter=True)
        .filter(Comment.job_id == job_id)
        .order_by(Comment.created_at.desc())
        .all()
    )

    comments = []
    for comment, full_name in results:
        comment.author_name = full_name or None
        comments.append(comment)

    return comments


# -----------------------
# Get all comments
# -----------------------
def get_all_comments(db: Session, skip: int = 0, limit: int = 100):
    results = (
        db.query(Comment, User.full_name)
        .join(User, Comment.user_id == User.id, isouter=True)
        .order_by(Comment.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    comments = []
    for comment, full_name in results:
        comment.author_name = full_name or None
        comments.append(comment)

    return comments


# -----------------------
# Update comment
# -----------------------
def update_comment(db: Session, comment_id: UUID, update_data: CommentUpdate):
    comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not comment:
        return None

    if update_data.content is not None:
        comment.content = update_data.content
    if update_data.resolved is not None:
        comment.resolved = update_data.resolved

    db.commit()
    db.refresh(comment)

    # attach author_name
    full_name = db.query(User.full_name).filter(User.id == comment.user_id).scalar()
    comment.author_name = full_name or None

    return comment


# -----------------------
# Delete comment
# -----------------------
def delete_comment(db: Session, comment_id: UUID) -> bool:
    comment = db.query(Comment).filter(Comment.id == comment_id).first()
    if not comment:
        return False

    db.delete(comment)
    db.commit()
    return True
