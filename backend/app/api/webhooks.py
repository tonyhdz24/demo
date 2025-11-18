from fastapi import APIRouter, BackgroundTasks, Request, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.shopify_service import process_shopify_order

router = APIRouter(prefix="/webhooks", tags=["Shopify"])

@router.post("/shopify-order")
async def shopify_order_webhook(
    request: Request,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON payload")

    background_tasks.add_task(process_shopify_order, payload, db)
    return {"status": "accepted"}
