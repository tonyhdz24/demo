from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.shopify_order import ShopifyOrder

router = APIRouter(prefix="/orders", tags=["Orders"])

@router.get("/search")
def search_orders(
    q: str = Query(..., description="Order ID or customer name fragment"),
    db: Session = Depends(get_db),
):
    results = (
        db.query(ShopifyOrder)
        .filter(
            (ShopifyOrder.shopify_order_id.ilike(f"%{q}%")) |
            (ShopifyOrder.customer_name.ilike(f"%{q}%"))
        )
        .limit(25)
        .all()
    )

    return [
        {
            "id": str(order.id),
            "shopify_order_id": order.shopify_order_id,
            "customer_name": order.customer_name,
            "status": order.status,
            "created_at": order.created_at,
        }
        for order in results
    ]
