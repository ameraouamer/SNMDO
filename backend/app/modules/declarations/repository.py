from typing import List, Optional, Any, Dict
from sqlalchemy.orm import Session
from sqlalchemy import select, func, or_

from app.modules.declarations.models import (
    Declaration,
    DeclarationHistory,
    DeclarationStatus,
)
from app.modules.declarations.schemas import DeclarationCreate


class DeclarationRepository:
    def get_by_id(self, db: Session, declaration_id: int) -> Optional[Declaration]:
        return db.get(Declaration, declaration_id)

    def get_by_code(self, db: Session, declaration_code: str) -> Optional[Declaration]:
        statement = select(Declaration).where(
            Declaration.declaration_code == declaration_code
        )
        return db.execute(statement).scalar_one_or_none()

    def get_next_sequence(self, db: Session) -> int:
        statement = select(func.count(Declaration.id))
        count = db.execute(statement).scalar_one()
        return count + 1

    def get_multi(
        self,
        db: Session,
        skip: int = 0,
        limit: int = 100,
        service_id: Optional[int] = None,
        created_by: Optional[int] = None,
        status: Optional[DeclarationStatus] = None,
        disease_code: Optional[str] = None,
        search: Optional[str] = None,
    ) -> List[Declaration]:
        statement = select(Declaration)
        if service_id is not None:
            statement = statement.where(Declaration.service_id == service_id)
        if created_by is not None:
            statement = statement.where(Declaration.created_by == created_by)
        if status is not None:
            statement = statement.where(Declaration.status == status)
        if disease_code is not None:
            statement = statement.where(Declaration.disease_code == disease_code)
        if search:
            search_filter = f"%{search}%"
            statement = statement.where(
                or_(
                    Declaration.declaration_code.ilike(search_filter),
                    Declaration.disease_code.ilike(search_filter),
                    Declaration.disease_name.ilike(search_filter),
                    Declaration.patient_identifier.ilike(search_filter),
                )
            )
        statement = statement.order_by(Declaration.created_at.desc()).offset(skip).limit(limit)
        return list(db.execute(statement).scalars().all())

    def count(
        self,
        db: Session,
        service_id: Optional[int] = None,
        created_by: Optional[int] = None,
        status: Optional[DeclarationStatus] = None,
        disease_code: Optional[str] = None,
    ) -> int:
        statement = select(func.count(Declaration.id))
        if service_id is not None:
            statement = statement.where(Declaration.service_id == service_id)
        if created_by is not None:
            statement = statement.where(Declaration.created_by == created_by)
        if status is not None:
            statement = statement.where(Declaration.status == status)
        if disease_code is not None:
            statement = statement.where(Declaration.disease_code == disease_code)
        return db.execute(statement).scalar_one()

    def create(
        self,
        db: Session,
        declaration_code: str,
        service_id: int,
        created_by: int,
        declaration_in: DeclarationCreate,
    ) -> Declaration:
        db_obj = Declaration(
            declaration_code=declaration_code,
            service_id=service_id,
            created_by=created_by,
            disease_code=declaration_in.disease_code,
            disease_name=declaration_in.disease_name or declaration_in.disease_code,
            patient_identifier=declaration_in.patient_identifier,
            clinical_data=declaration_in.clinical_data,
            epidemiological_data=declaration_in.epidemiological_data,
            status=DeclarationStatus.DRAFT,
        )
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def update(
        self, db: Session, db_obj: Declaration, update_data: Dict[str, Any]
    ) -> Declaration:
        for field, value in update_data.items():
            setattr(db_obj, field, value)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def delete(self, db: Session, declaration_id: int) -> Optional[Declaration]:
        db_obj = self.get_by_id(db, declaration_id)
        if db_obj:
            db.delete(db_obj)
            db.commit()
        return db_obj

    def add_history(
        self,
        db: Session,
        declaration_id: int,
        changed_by: int,
        to_status: DeclarationStatus,
        from_status: Optional[DeclarationStatus] = None,
        notes: Optional[str] = None,
    ) -> DeclarationHistory:
        history_entry = DeclarationHistory(
            declaration_id=declaration_id,
            changed_by=changed_by,
            from_status=from_status,
            to_status=to_status,
            notes=notes,
        )
        db.add(history_entry)
        db.commit()
        db.refresh(history_entry)
        return history_entry

    def get_history(
        self, db: Session, declaration_id: int
    ) -> List[DeclarationHistory]:
        statement = (
            select(DeclarationHistory)
            .where(DeclarationHistory.declaration_id == declaration_id)
            .order_by(DeclarationHistory.created_at.desc())
        )
        return list(db.execute(statement).scalars().all())


declaration_repository = DeclarationRepository()
