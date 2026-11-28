from typing import List, Optional, Any, Dict
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.modules.users.models import User, Service
from app.modules.users.schemas import UserCreate, ServiceCreate
from app.core.permissions import UserRole


class UserRepository:
    def get_by_id(self, db: Session, user_id: int) -> Optional[User]:
        return db.get(User, user_id)

    def get_by_email(self, db: Session, email: str) -> Optional[User]:
        statement = select(User).where(User.email == email)
        return db.execute(statement).scalar_one_or_none()

    def get_multi(
        self,
        db: Session,
        skip: int = 0,
        limit: int = 100,
        role: Optional[UserRole] = None,
        service_id: Optional[int] = None,
    ) -> List[User]:
        statement = select(User)
        if role:
            statement = statement.where(User.role == role)
        if service_id:
            statement = statement.where(User.service_id == service_id)
        statement = statement.offset(skip).limit(limit)
        return list(db.execute(statement).scalars().all())

    def create(
        self, db: Session, user_in: UserCreate, password_hash: str
    ) -> User:
        db_user = User(
            email=user_in.email,
            password_hash=password_hash,
            full_name=user_in.full_name,
            role=user_in.role or UserRole.SERVICE,
            service_id=user_in.service_id,
            is_active=True,
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    def update(
        self, db: Session, db_user: User, update_data: Dict[str, Any]
    ) -> User:
        for field, value in update_data.items():
            setattr(db_user, field, value)
        db.commit()
        db.refresh(db_user)
        return db_user

    def delete(self, db: Session, user_id: int) -> Optional[User]:
        user = self.get_by_id(db, user_id)
        if user:
            db.delete(user)
            db.commit()
        return user


class ServiceRepository:
    def get_by_id(self, db: Session, service_id: int) -> Optional[Service]:
        return db.get(Service, service_id)

    def get_by_name(self, db: Session, name: str) -> Optional[Service]:
        statement = select(Service).where(Service.name == name)
        return db.execute(statement).scalar_one_or_none()

    def get_multi(
        self, db: Session, skip: int = 0, limit: int = 100
    ) -> List[Service]:
        statement = select(Service).offset(skip).limit(limit)
        return list(db.execute(statement).scalars().all())

    def create(self, db: Session, service_in: ServiceCreate) -> Service:
        db_service = Service(
            name=service_in.name,
            is_active=service_in.is_active if service_in.is_active is not None else True,
        )
        db.add(db_service)
        db.commit()
        db.refresh(db_service)
        return db_service


user_repository = UserRepository()
service_repository = ServiceRepository()
