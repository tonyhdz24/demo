from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status, Header
from sqlalchemy.orm import Session
import os

from app.database import get_db
from app.schemas.auth import LoginRequest, LoginResponse, UserInfo
from app.crud.user import get_user_by_email
from app.core.security import verify_password, get_password_hash
from app.core.auth import create_access_token
from app.models.user import User, UserRole


router = APIRouter(tags=["Auth"])


# -------------------------------------------------------------------
# LOGIN
# -------------------------------------------------------------------
@router.post("/login", response_model=LoginResponse)
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    """Authenticate user and return JWT token."""

    user = get_user_by_email(db, login_data.email)
    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive",
        )

    # JWT MUST contain {"sub": <user.id>}
    token = create_access_token({"sub": str(user.id)})

    user_info = UserInfo(
        id=str(user.id),
        email=user.email,
        full_name=user.full_name,
        role=user.role.value,
    )

    return LoginResponse(
        access_token=token,
        token_type="bearer",
        user=user_info,
    )


# -------------------------------------------------------------------
# HEALTH CHECK
# -------------------------------------------------------------------
@router.get("/ping")
def ping():
    return {"auth": "ok"}


# -------------------------------------------------------------------
# ADMIN CREATION ENDPOINT (SECRET-PROTECTED)
# -------------------------------------------------------------------
ADMIN_CREATION_SECRET = os.getenv("ADMIN_CREATION_SECRET")


@router.post("/create-admin")
def create_admin(
    email: str,
    full_name: str,
    password: str,
    secret: str = Header(None),
    db: Session = Depends(get_db),
):
    if secret != ADMIN_CREATION_SECRET:
        raise HTTPException(status_code=403, detail="Forbidden")

    # Check if user already exists
    existing = get_user_by_email(db, email.lower())
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed = get_password_hash(password)
    now = datetime.now(timezone.utc)

    user = User(
        email=email.lower(),
        full_name=full_name,
        hashed_password=hashed,
        role=UserRole.ADMIN,
        is_active=True,
        created_at=now,
        updated_at=now,
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {
        "id": str(user.id),
        "email": user.email,
        "role": user.role.value,
    }
