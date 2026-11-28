from typing import List, Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import get_password_hash, verify_password
from app.modules.users.models import User, Service
from app.modules.users.repository import (
    user_repository,
    UserRepository,
    service_repository,
    ServiceRepository,
)
from app.modules.users.schemas import UserCreate, UserUpdate, ServiceCreate
from app.core.permissions import UserRole


class UserService:
    def __init__(
        self,
        repository: UserRepository = user_repository,
        service_repo: ServiceRepository = service_repository,
    ):
        self.repository = repository
        self.service_repo = service_repo

    def get_by_id(self, db: Session, user_id: int) -> User:
        user = self.repository.get_by_id(db, user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"User with ID {user_id} not found",
            )
        return user

    def get_by_email(self, db: Session, email: str) -> Optional[User]:
        return self.repository.get_by_email(db, email)

    def list_users(
        self,
        db: Session,
        skip: int = 0,
        limit: int = 100,
        role: Optional[UserRole] = None,
        service_id: Optional[int] = None,
    ) -> List[User]:
        return self.repository.get_multi(
            db, skip=skip, limit=limit, role=role, service_id=service_id
        )

    def create(self, db: Session, user_in: UserCreate) -> User:
        existing_user = self.repository.get_by_email(db, user_in.email)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A user with this email already exists",
            )
        if user_in.service_id:
            service = self.service_repo.get_by_id(db, user_in.service_id)
            if not service:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Health Service with ID {user_in.service_id} does not exist",
                )
        password_hash = get_password_hash(user_in.password)
        return self.repository.create(db, user_in, password_hash)

    def authenticate(
        self, db: Session, email: str, password: str
    ) -> Optional[User]:
        user = self.repository.get_by_email(db, email)
        if not user or not verify_password(password, user.password_hash):
            return None
        return user

    def update(self, db: Session, user_id: int, user_in: UserUpdate) -> User:
        user = self.get_by_id(db, user_id)
        update_data = user_in.model_dump(exclude_unset=True)
        if "password" in update_data and update_data["password"]:
            update_data["password_hash"] = get_password_hash(update_data.pop("password"))
        if "service_id" in update_data and update_data["service_id"] is not None:
            service = self.service_repo.get_by_id(db, update_data["service_id"])
            if not service:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Health Service with ID {update_data['service_id']} does not exist",
                )
        return self.repository.update(db, user, update_data)

    def delete(self, db: Session, user_id: int) -> Optional[User]:
        user = self.get_by_id(db, user_id)
        return self.repository.delete(db, user.id)

    # Healthcare Services operations
    def list_services(
        self, db: Session, skip: int = 0, limit: int = 100
    ) -> List[Service]:
        return self.service_repo.get_multi(db, skip=skip, limit=limit)

    def create_service(self, db: Session, service_in: ServiceCreate) -> Service:
        existing = self.service_repo.get_by_name(db, service_in.name)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Service with name '{service_in.name}' already exists",
            )
        return self.service_repo.create(db, service_in)


user_service = UserService()
