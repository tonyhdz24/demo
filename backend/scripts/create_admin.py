# scripts/create_admin.py
import sys, os
sys.path.append(os.path.join(os.path.dirname(__file__), ".."))

from app.database import SessionLocal
from app.core.security import get_password_hash

# Force-load all model modules so SQLAlchemy can configure relationships
from app.models import (
    user,
    job,
    notes,
    order_file,
    comment,
    approval,
    audit_log,
    shopify_order,
)

# Import actual classes used by this script
from app.models.user import User, UserRole


def main():
    print("=== Create Admin User ===")
    email = input("Email: ").strip().lower()
    full_name = input("Full name: ").strip()
    password = input("Password: ").strip()

    db = SessionLocal()

    # Check if user already exists
    exists = db.query(User).filter(User.email == email).first()
    if exists:
        print(f"Error: User '{email}' already exists.")
        return

    hashed = get_password_hash(password)

    user_obj = User(
        email=email,
        full_name=full_name,
        hashed_password=hashed,
        role=UserRole.ADMIN,
        is_active=True
    )

    db.add(user_obj)
    db.commit()
    db.refresh(user_obj)

    print("\nAdmin user created:")
    print(" ID:", user_obj.id)
    print(" Email:", user_obj.email)
    print(" Role:", user_obj.role.value)


if __name__ == "__main__":
    main()
