from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID
from fastapi import HTTPException, status

from app.models.user import User, UserRole
from app.schemas.user import UserCreate, UserBase
from app.core.security import get_password_hash


# --- Create / Signup ---
def create_user(db: Session, user_data: UserCreate) -> User:
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered.",
        )

    hashed_pw = get_password_hash(user_data.password)

    user = User(
        email=user_data.email.lower(),
        full_name=user_data.full_name,
        hashed_password=hashed_pw,
        role=user_data.role,   # ← correct, no fallback
        shopify_customer_id=user_data.shopify_customer_id,
        is_active=True,
    )

    db.add(user)
    db.commit()
    db.refresh(user)
    return user



# --- Read ---
def get_user(db: Session, user_id: UUID) -> Optional[User]:
    return db.query(User).filter(User.id == user_id).first()


def get_user_by_email(db: Session, email: str) -> Optional[User]:
    return db.query(User).filter(User.email == email).first()


def get_all_users(db: Session, skip: int = 0, limit: int = 100) -> List[User]:
    return (
        db.query(User)
        .order_by(User.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


# --- Update ---
def update_user(db: Session, user_id: UUID, user_data: UserBase) -> Optional[User]:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return None
    user.email = user_data.email
    user.full_name = user_data.full_name
    user.role = user_data.role
    user.shopify_customer_id = user_data.shopify_customer_id
    db.commit()
    db.refresh(user)
    return user


# --- Delete ---
def delete_user(db: Session, user_id: UUID) -> bool:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        return False
    db.delete(user)
    db.commit()
    return True


def get_user_by_id(db: Session, user_id: UUID):
    return get_user(db, user_id)
