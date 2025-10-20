from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from uuid import UUID
from typing import List, Optional

from app.models.order_file import OrderFile
from app.schemas.order_file import OrderFileBase, OrderFileRead


# ---------- CREATE ----------
def create_order_file(db: Session, file_data: OrderFileBase) -> OrderFile:
    new_file = OrderFile(
        job_id=file_data.job_id,
        uploaded_by_id=file_data.uploaded_by,
        file_url=file_data.file_url,
        version_number=file_data.version_number,
        file_type=file_data.file_type,
        notes=file_data.notes,
    )
    try:
        db.add(new_file)
        db.commit()
        db.refresh(new_file)
        return new_file
    except SQLAlchemyError as e:
        db.rollback()
        raise RuntimeError(f"Database error creating order file: {e}")


# ---------- READ ----------
def get_order_file(db: Session, file_id: UUID) -> Optional[OrderFile]:
    return db.query(OrderFile).filter(OrderFile.id == file_id).first()


def get_order_files_by_job(db: Session, job_id: UUID) -> List[OrderFile]:
    return db.query(OrderFile).filter(OrderFile.job_id == job_id).all()


def get_all_order_files(db: Session) -> List[OrderFile]:
    return db.query(OrderFile).all()


# ---------- UPDATE ----------
def update_order_file(
    db: Session, file_id: UUID, updates: dict
) -> Optional[OrderFile]:
    file = db.query(OrderFile).filter(OrderFile.id == file_id).first()
    if not file:
        return None
    for key, value in updates.items():
        if hasattr(file, key):
            setattr(file, key, value)
    try:
        db.commit()
        db.refresh(file)
        return file
    except SQLAlchemyError as e:
        db.rollback()
        raise RuntimeError(f"Database error updating order file: {e}")


# ---------- DELETE ----------
def delete_order_file(db: Session, file_id: UUID) -> bool:
    file = db.query(OrderFile).filter(OrderFile.id == file_id).first()
    if not file:
        return False
    try:
        db.delete(file)
        db.commit()
        return True
    except SQLAlchemyError as e:
        db.rollback()
        raise RuntimeError(f"Database error deleting order file: {e}")
