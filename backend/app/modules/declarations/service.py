from datetime import datetime, timezone
from typing import List, Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.permissions import UserRole
from app.modules.declarations.models import (
    Declaration,
    DeclarationHistory,
    DeclarationStatus,
)
from app.modules.declarations.repository import (
    declaration_repository,
    DeclarationRepository,
)
from app.modules.declarations.schemas import (
    DeclarationCreate,
    DeclarationUpdate,
)
from app.modules.users.models import User


class DeclarationService:
    def __init__(
        self, repository: DeclarationRepository = declaration_repository
    ):
        self.repository = repository

    def _generate_code(self, db: Session) -> str:
        current_year = datetime.now(timezone.utc).year
        seq = self.repository.get_next_sequence(db)
        return f"DEC-{current_year}-{seq:04d}"

    def get_by_id(
        self, db: Session, declaration_id: int, current_user: Optional[User] = None
    ) -> Declaration:
        declaration = self.repository.get_by_id(db, declaration_id)
        if not declaration:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Declaration with ID {declaration_id} not found",
            )
        if current_user and current_user.role == UserRole.SERVICE:
            if current_user.service_id and declaration.service_id != current_user.service_id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Not enough permissions to access declarations of another service",
                )
        return declaration

    def list_declarations(
        self,
        db: Session,
        current_user: User,
        skip: int = 0,
        limit: int = 100,
        status_filter: Optional[DeclarationStatus] = None,
        disease_code: Optional[str] = None,
        service_id: Optional[int] = None,
        search: Optional[str] = None,
    ) -> List[Declaration]:
        if current_user.role == UserRole.SERVICE:
            effective_service_id = current_user.service_id
            return self.repository.get_multi(
                db,
                skip=skip,
                limit=limit,
                service_id=effective_service_id,
                status=status_filter,
                disease_code=disease_code,
                search=search,
            )
        # Hygienist, Director, Admin can view all or filter by requested service_id
        return self.repository.get_multi(
            db,
            skip=skip,
            limit=limit,
            service_id=service_id,
            status=status_filter,
            disease_code=disease_code,
            search=search,
        )

    def create(
        self, db: Session, declaration_in: DeclarationCreate, current_user: User
    ) -> Declaration:
        service_id = declaration_in.service_id or current_user.service_id
        if not service_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A valid service_id is required to create a declaration",
            )
        if current_user.role == UserRole.SERVICE and current_user.service_id:
            service_id = current_user.service_id

        declaration_code = self._generate_code(db)
        declaration = self.repository.create(
            db,
            declaration_code=declaration_code,
            service_id=service_id,
            created_by=current_user.id,
            declaration_in=declaration_in,
        )
        # Record initial creation in history
        self.repository.add_history(
            db,
            declaration_id=declaration.id,
            changed_by=current_user.id,
            to_status=DeclarationStatus.DRAFT,
            from_status=None,
            notes="Declaration draft created",
        )
        return declaration

    def update(
        self,
        db: Session,
        declaration_id: int,
        declaration_in: DeclarationUpdate,
        current_user: User,
    ) -> Declaration:
        declaration = self.get_by_id(db, declaration_id, current_user)
        if current_user.role == UserRole.SERVICE and declaration.status not in [
            DeclarationStatus.DRAFT,
            DeclarationStatus.REJECTED,
        ]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Cannot edit declaration in '{declaration.status.value}' status",
            )
        update_data = declaration_in.model_dump(exclude_unset=True)
        return self.repository.update(db, declaration, update_data)

    def submit(
        self, db: Session, declaration_id: int, current_user: User
    ) -> Declaration:
        declaration = self.get_by_id(db, declaration_id, current_user)
        if declaration.status not in [DeclarationStatus.DRAFT, DeclarationStatus.REJECTED]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only draft or rejected declarations can be submitted",
            )
        old_status = declaration.status
        now = datetime.now(timezone.utc)
        updated = self.repository.update(
            db,
            declaration,
            {
                "status": DeclarationStatus.SUBMITTED,
                "submitted_at": now,
            },
        )
        # Log to audit history
        self.repository.add_history(
            db,
            declaration_id=declaration.id,
            changed_by=current_user.id,
            to_status=DeclarationStatus.SUBMITTED,
            from_status=old_status,
            notes="Electronically submitted for review",
        )
        return updated

    def delete(
        self, db: Session, declaration_id: int, current_user: User
    ) -> Declaration:
        declaration = self.get_by_id(db, declaration_id, current_user)
        if current_user.role == UserRole.SERVICE and declaration.status != DeclarationStatus.DRAFT:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Can only delete declarations in draft status",
            )
        return self.repository.delete(db, declaration_id)

    def get_history(
        self, db: Session, declaration_id: int, current_user: User
    ) -> List[DeclarationHistory]:
        # Validates user access first
        self.get_by_id(db, declaration_id, current_user)
        return self.repository.get_history(db, declaration_id)


declaration_service = DeclarationService()
