from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


class ShopifyLineItem(BaseModel):
    name: str
    sku: Optional[str] = None
    quantity: Optional[int] = None
    price: Optional[float] = None


class ShopifyAddress(BaseModel):
    name: Optional[str] = None
    address1: Optional[str] = None
    city: Optional[str] = None
    province: Optional[str] = None
    country: Optional[str] = None
    zip: Optional[str] = None


class ShopifyOrderBase(BaseModel):
    order_id: str = Field(..., description="Shopify order ID string")
    customer_name: Optional[str] = None
    email: Optional[str] = None
    order_status: Optional[str] = None
    total_price: Optional[float] = None
    currency: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    tracking_number: Optional[str] = None
    line_items: Optional[List[ShopifyLineItem]] = None
    shipping_address: Optional[ShopifyAddress] = None


class ShopifyOrderCreate(ShopifyOrderBase):
    pass


class ShopifyOrderRead(ShopifyOrderBase):
    id: str
    received_at: datetime

    class Config:
        from_attributes = True
        use_enum_values = True
