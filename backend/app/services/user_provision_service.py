from sqlalchemy.orm import Session
from app.models.user import User, UserRole
from app.core.security import get_password_hash

def provision_user_from_order(db: Session, order: dict) -> User:
    email = order.get("email") or order.get("customer", {}).get("email")
    first = order.get("customer", {}).get("first_name", "")
    last = order.get("customer", {}).get("last_name", "")
    name = f"{first} {last}".strip()
    shopify_id = order.get("customer", {}).get("id")

    user = db.query(User).filter(User.email == email).first()
    if not user:
        user = User(
            email=email,
            full_name=name,
            role=UserRole.CLIENT,
            hashed_password=get_password_hash("temp123"),  # temporary
            is_active=True,
            shopify_customer_id=shopify_id,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    return user
