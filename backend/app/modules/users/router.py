from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_active_user, require_roles
from app.core.permissions import UserRole
from app.core.security import create_access_token
from app.db.session import get_db
from app.modules.users.models import User
from app.modules.users.schemas import (
    UserCreate,
    UserResponse,
    UserUpdate,
    UserLogin,
    Token,
    ServiceCreate,
    ServiceResponse,
)
from app.modules.users.service import user_service

router = APIRouter(tags=["Users & Services"])


@router.post("/users/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(
    user_in: UserCreate,
    db: Session = Depends(get_db),
):
    return user_service.create(db, user_in)


@router.post("/users/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    user = user_service.authenticate(
        db, email=form_data.username, password=form_data.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials or missing fields",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User account is inactive",
        )
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user,
    }


@router.post("/users/login-json", response_model=Token)
def login_json(
    credentials: UserLogin,
    db: Session = Depends(get_db),
):
    user = user_service.authenticate(
        db, email=credentials.email, password=credentials.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials or missing fields",
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User account is inactive",
        )
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user,
    }


@router.get("/users/me", response_model=UserResponse)
def get_current_user_profile(
    current_user: User = Depends(get_current_active_user),
):
    return current_user


@router.put("/users/me", response_model=UserResponse)
def update_current_user_profile(
    user_in: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return user_service.update(db, user_id=current_user.id, user_in=user_in)


@router.get(
    "/users",
    response_model=List[UserResponse],
    dependencies=[Depends(require_roles([UserRole.ADMIN, UserRole.DIRECTOR]))],
)
def list_users(
    skip: int = 0,
    limit: int = 100,
    role: Optional[UserRole] = None,
    service_id: Optional[int] = None,
    db: Session = Depends(get_db),
):
    return user_service.list_users(
        db, skip=skip, limit=limit, role=role, service_id=service_id
    )


@router.get(
    "/users/{user_id}",
    response_model=UserResponse,
    dependencies=[Depends(require_roles([UserRole.ADMIN, UserRole.DIRECTOR, UserRole.HYGIENIST]))],
)
def get_user_by_id(
    user_id: int,
    db: Session = Depends(get_db),
):
    return user_service.get_by_id(db, user_id=user_id)


# Healthcare Services endpoints
@router.get("/services", response_model=List[ServiceResponse])
def list_services(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    return user_service.list_services(db, skip=skip, limit=limit)


@router.post(
    "/services",
    response_model=ServiceResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_roles([UserRole.ADMIN]))],
)
def create_service(
    service_in: ServiceCreate,
    db: Session = Depends(get_db),
):
    return user_service.create_service(db, service_in)
