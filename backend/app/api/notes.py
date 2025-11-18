from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID

from app.database import get_db
from app.schemas.notes import NoteRead, NoteCreate
from app.crud.notes import (
    create_note,
    get_notes_for_job,
    delete_note_by_id,
)

router = APIRouter()


# ---------------------------------------
# List notes for a job
# GET /jobs/{job_id}/notes/
# ---------------------------------------
@router.get("/", response_model=list[NoteRead])
def list_notes(
    job_id: UUID,
    db: Session = Depends(get_db),
):
    return get_notes_for_job(db, job_id)


# ---------------------------------------
# Add a note to a job
# POST /jobs/{job_id}/notes/
# ---------------------------------------
@router.post("/", response_model=NoteRead)
def add_note(
    job_id: UUID,
    data: NoteCreate,
    db: Session = Depends(get_db),
):
    return create_note(db, job_id, data)


# ---------------------------------------
# Delete a specific note
# DELETE /jobs/{job_id}/notes/{note_id}
# ---------------------------------------
@router.delete("/{note_id}", status_code=204)
def delete_note(
    job_id: UUID,
    note_id: UUID,
    db: Session = Depends(get_db),
):
    deleted = delete_note_by_id(db, note_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Note not found")
