from typing import List, Optional
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_active_user
from app.db.session import get_db
from app.modules.declarations.models import DeclarationStatus
from app.modules.declarations.schemas import (
    DeclarationCreate,
    DeclarationResponse,
    DeclarationUpdate,
    DeclarationHistoryResponse,
)
from app.modules.declarations.service import declaration_service
from app.modules.users.models import User

router = APIRouter(prefix="/declarations", tags=["Declarations"])


@router.post("/", response_model=DeclarationResponse, status_code=status.HTTP_201_CREATED)
def create_declaration(
    declaration_in: DeclarationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return declaration_service.create(db, declaration_in, current_user)


@router.get("/", response_model=List[DeclarationResponse])
def list_declarations(
    skip: int = 0,
    limit: int = 100,
    status: Optional[DeclarationStatus] = None,
    disease_code: Optional[str] = None,
    service_id: Optional[int] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return declaration_service.list_declarations(
        db,
        current_user=current_user,
        skip=skip,
        limit=limit,
        status_filter=status,
        disease_code=disease_code,
        service_id=service_id,
        search=search,
    )


@router.get("/{declaration_id}", response_model=DeclarationResponse)
def get_declaration(
    declaration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return declaration_service.get_by_id(
        db, declaration_id=declaration_id, current_user=current_user
    )


@router.put("/{declaration_id}", response_model=DeclarationResponse)
def update_declaration(
    declaration_id: int,
    declaration_in: DeclarationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return declaration_service.update(
        db,
        declaration_id=declaration_id,
        declaration_in=declaration_in,
        current_user=current_user,
    )


@router.post("/{declaration_id}/submit", response_model=DeclarationResponse)
def submit_declaration(
    declaration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return declaration_service.submit(
        db, declaration_id=declaration_id, current_user=current_user
    )


@router.delete("/{declaration_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_declaration(
    declaration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    declaration_service.delete(
        db, declaration_id=declaration_id, current_user=current_user
    )
    return None


@router.get("/{declaration_id}/history", response_model=List[DeclarationHistoryResponse])
def get_declaration_history(
    declaration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return declaration_service.get_history(
        db, declaration_id=declaration_id, current_user=current_user
    )
