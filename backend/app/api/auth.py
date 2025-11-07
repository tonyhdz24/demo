from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.auth import LoginRequest, LoginResponse, UserInfo  # import UserInfo
from app.crud import user as user_crud
from app.core.security import verify_password
from app.core.auth import create_access_token

router = APIRouter(tags=["Auth"])


@router.post("/login", response_model=LoginResponse)
async def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    """Authenticate user and return JWT token."""
    user = user_crud.get_user_by_email(db, email=login_data.email)
    if not user or not verify_password(login_data.password, user.hashed_password):  # type: ignore[arg-type]
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not user.is_active:  # type: ignore[truthy-bool]
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive",
        )

    token = create_access_token({"sub": user.email})

    # Construct proper UserInfo model
    user_info = UserInfo(
        id=str(user.id),
        email=user.email,
        full_name=user.full_name,
        role=user.role,  # pass the actual Enum, not .value
    )

    return LoginResponse(
        access_token=token,
        token_type="bearer",
        user=user_info,  # now a model, not a dict
    )


@router.get("/ping")
async def ping():
    return {"auth": "ok"}
