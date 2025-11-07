# backend/app/schemas/auth.py
from pydantic import BaseModel, EmailStr
from app.models.user import UserRole


class LoginRequest(BaseModel):
    """Schema for login request."""
    email: EmailStr
    password: str


class UserInfo(BaseModel):
    """Schema for user information in login response."""
    id: str
    email: EmailStr
    full_name: str
    role: UserRole


class LoginResponse(BaseModel):
    """Schema for login response."""
    access_token: str
    token_type: str = "bearer"
    user: UserInfo


class TokenData(BaseModel):
    """Schema for token data."""
    email: str
