from fastapi import FastAPI
from app.api import router as api_router

app = FastAPI(title="FA25-16Proof Backend")

app.include_router(api_router)

@app.get("/")
def read_root():
    return {"message": "Backend is running!"}
