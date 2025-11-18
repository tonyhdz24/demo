from sqlalchemy.orm import Session
from app.services.user_provision_service import provision_user_from_order
from app.services.email_service import send_order_email
from app.services.token_service import generate_dummy_token

def process_shopify_order(order: dict, db: Session) -> None:
    # Create or update user
    user = provision_user_from_order(db, order)

    # Create token (dummy for now)
    token = generate_dummy_token(user.email)

    # Build the frontend URL
    access_link = f"https://frontend.16proof-services.com/client-access?token={token}"

    # Send notification email
    send_order_email(
        customer_name=user.full_name,
        email=user.email,
        order_id=str(order.get("id")),
        extra_message=f"\nAccess your project here:\n{access_link}\n"
    )
