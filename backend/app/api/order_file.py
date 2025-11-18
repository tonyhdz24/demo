from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
    Form,
    Response,
    status,
)
from sqlalchemy.orm import Session
from uuid import UUID
from typing import List
from app.database import get_db
from app.models.order_file import OrderFile
from app.schemas.order_file import OrderFileRead
from sqlalchemy import select

router = APIRouter()


# -------- Upload (binary) --------
@router.post(
    "/upload", response_model=OrderFileRead, status_code=status.HTTP_201_CREATED
)
async def upload_order_file(
    job_id: UUID = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    file_bytes = await file.read()

    new_file = OrderFile(
        job_id=job_id,
        filename=file.filename,
        content_type=file.content_type,
        file_size=len(file_bytes),
        data=file_bytes,
    )

    db.add(new_file)
    db.commit()
    db.refresh(new_file)
    return new_file


# -------- List all --------
@router.get("/", response_model=List[OrderFileRead])
def list_order_files(db: Session = Depends(get_db)):
    stmt = select(OrderFile)
    return db.scalars(stmt).all()


# -------- Get by id (metadata only) --------
@router.get("/{file_id}", response_model=OrderFileRead)
def get_order_file(file_id: UUID, db: Session = Depends(get_db)):
    file = db.get(OrderFile, file_id)
    if not file:
        raise HTTPException(status_code=404, detail="File not found")
    return file


# -------- Download binary --------
@router.get("/{file_id}/download")
def download_order_file(file_id: UUID, db: Session = Depends(get_db)):
    file = db.get(OrderFile, file_id)
    if not file:
        raise HTTPException(status_code=404, detail="File not found")

    return Response(
        content=file.data,
        media_type=file.content_type,
        headers={"Content-Disposition": f'attachment; filename="{file.filename}"'},
    )


# -------- List by job --------
@router.get("/job/{job_id}", response_model=List[OrderFileRead])
def list_by_job(job_id: UUID, db: Session = Depends(get_db)):
    stmt = select(OrderFile).where(OrderFile.job_id == job_id)
    return db.scalars(stmt).all()


# -------- Delete --------
@router.delete("/{file_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_order_file(file_id: UUID, db: Session = Depends(get_db)):
    file = db.get(OrderFile, file_id)
    if not file:
        raise HTTPException(status_code=404, detail="File not found")

    db.delete(file)
    db.commit()
    return None
