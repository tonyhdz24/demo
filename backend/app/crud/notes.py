from sqlalchemy.orm import Session
from uuid import UUID

from app.models.notes import Note
from app.schemas.notes import NoteCreate


def create_note(db: Session, job_id: UUID, data: NoteCreate) -> Note:
    note = Note(
        job_id=job_id,
        author=data.author,
        text=data.text,
    )
    db.add(note)
    db.commit()
    db.refresh(note)
    return note


def get_notes_for_job(db: Session, job_id: UUID):
    return (
        db.query(Note)
        .filter(Note.job_id == job_id)
        .order_by(Note.created_at.asc())
        .all()
    )


def delete_note_by_id(db: Session, note_id: UUID) -> bool:
    note = db.query(Note).filter(Note.id == note_id).first()
    if not note:
        return False

    db.delete(note)
    db.commit()
    return True
