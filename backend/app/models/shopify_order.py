import uuid
from sqlalchemy import (
    Column,
    String,
    Float,
    DateTime,
    JSON,
    Index,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.database import Base


class ShopifyOrder(Base):
    __tablename__ = "shopify_orders"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    order_id = Column(String, unique=True, nullable=False, index=True)
    customer_name = Column(String, nullable=True, index=True)
    email = Column(String, nullable=True, index=True)
    order_status = Column(String, nullable=True)
    total_price = Column(Float, nullable=True)
    currency = Column(String, nullable=True)
    tracking_number = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), nullable=True)
    updated_at = Column(DateTime(timezone=True), nullable=True)
    received_at = Column(DateTime(timezone=True), server_default=func.now())

    # store structured fields as JSON for full order context
    line_items = Column(JSON, nullable=True)
    shipping_address = Column(JSON, nullable=True)

    # Suggested query indexes
    __table_args__ = (
        Index("idx_shopify_orders_email", "email"),
        Index("idx_shopify_orders_created_at", "created_at"),
    )

    def __repr__(self):
        return f"<ShopifyOrder(order_id={self.order_id}, email={self.email}, total={self.total_price})>"
