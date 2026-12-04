"""
Auth router — POST /auth/login to get JWT token.
"""
from fastapi import APIRouter, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from fastapi import Depends

from auth import authenticate_admin, create_access_token
from schemas import Token, UserLoginRequest

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    Login with Admin credentials (requires strict verification and validation).
    Default: username=admin, password=admin123
    """
    if not authenticate_admin(form_data.username, form_data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect administrator username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": form_data.username, "role": "admin"})
    return Token(access_token=access_token, token_type="bearer", role="admin")


@router.post("/user-login", response_model=Token)
async def user_login(payload: UserLoginRequest = None):
    """
    Public User login. NO password verification or validation required.
    Allows citizens and guardians to immediately enter to search and file complaints.
    """
    display_name = payload.name if payload and payload.name else "Public User"
    access_token = create_access_token(data={"sub": display_name, "role": "user"})
    return Token(access_token=access_token, token_type="bearer", role="user")
