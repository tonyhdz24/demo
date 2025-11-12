from fastapi import APIRouter
from pydantic import RootModel
from typing import Any

router = APIRouter()

@router.get("/ping")
async def ping_webhooks():
    return {"webhooks": "ok"}

# Corrected for Pydantic v2
class ShopifyPayload(RootModel[Any]):
    pass

@router.post("/shopify-order")
async def shopify_order_webhook(payload: ShopifyPayload):
    print("Received Shopify order:", payload.root)
    return {"status": "success"}
