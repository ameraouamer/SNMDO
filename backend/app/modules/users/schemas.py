from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict
from app.core.permissions import UserRole


class ServiceBase(BaseModel):
    name: str
    is_active: Optional[bool] = True


class ServiceCreate(ServiceBase):
    pass


class ServiceResponse(ServiceBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserBase(BaseModel):
    email: str
    full_name: str
    role: Optional[UserRole] = UserRole.SERVICE
    service_id: Optional[int] = None
    is_active: Optional[bool] = True


class UserCreate(BaseModel):
    email: str
    password: str
    full_name: str
    role: Optional[UserRole] = UserRole.SERVICE
    service_id: Optional[int] = None


class UserUpdate(BaseModel):
    email: Optional[str] = None
    full_name: Optional[str] = None
    password: Optional[str] = None
    role: Optional[UserRole] = None
    service_id: Optional[int] = None
    is_active: Optional[bool] = None


class UserResponse(UserBase):
    id: int
    service: Optional[ServiceResponse] = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserLogin(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: Optional[UserResponse] = None


class TokenPayload(BaseModel):
    sub: Optional[str] = None
