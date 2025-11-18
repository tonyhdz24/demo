from typing import Optional
import smtplib, ssl
from email.message import EmailMessage
from app.config import settings

def send_order_email(customer_name: Optional[str], email: Optional[str],
                     order_id: Optional[str], extra_message: str = "") -> None:
    if not email:
        return

    msg = EmailMessage()
    msg["Subject"] = f"Order Confirmation #{order_id or 'N/A'}"
    msg["From"] = settings.SMTP_SENDER
    msg["To"] = email
    msg.set_content(
        f"Hi {customer_name or 'Customer'}, your order {order_id or 'N/A'} has been received."
        f"{extra_message}"
    )

    context = ssl.create_default_context()
    with smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, context=context) as server:
        server.login(settings.SMTP_USER, settings.SMTP_PASS)
        server.send_message(msg)
