# /auth endpoints
# app/api/auth.py
from fastapi import APIRouter

router = APIRouter()

@router.get("/ping")
async def ping():
    return {"auth": "ok"}
