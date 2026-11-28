from datetime import datetime
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, ConfigDict
from app.modules.declarations.models import DeclarationStatus
from app.modules.users.schemas import ServiceResponse, UserResponse


class DeclarationBase(BaseModel):
    disease_code: str
    disease_name: Optional[str] = None
    patient_identifier: Optional[str] = None
    service_id: Optional[int] = None
    clinical_data: Optional[Dict[str, Any]] = None
    epidemiological_data: Optional[Dict[str, Any]] = None


class DeclarationCreate(DeclarationBase):
    pass


class DeclarationUpdate(BaseModel):
    disease_code: Optional[str] = None
    disease_name: Optional[str] = None
    patient_identifier: Optional[str] = None
    clinical_data: Optional[Dict[str, Any]] = None
    epidemiological_data: Optional[Dict[str, Any]] = None


class DeclarationHistoryResponse(BaseModel):
    id: int
    declaration_id: int
    changed_by: int
    from_status: Optional[DeclarationStatus] = None
    to_status: DeclarationStatus
    notes: Optional[str] = None
    created_at: datetime
    user: Optional[UserResponse] = None

    model_config = ConfigDict(from_attributes=True)


class DeclarationResponse(BaseModel):
    id: int
    declaration_code: str
    service_id: int
    created_by: int
    disease_code: str
    disease_name: Optional[str] = None
    patient_identifier: Optional[str] = None
    status: DeclarationStatus
    clinical_data: Optional[Dict[str, Any]] = None
    epidemiological_data: Optional[Dict[str, Any]] = None
    submitted_at: Optional[datetime] = None
    reviewed_by: Optional[int] = None
    reviewed_at: Optional[datetime] = None
    review_notes: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    service: Optional[ServiceResponse] = None
    creator: Optional[UserResponse] = None
    reviewer: Optional[UserResponse] = None
    history: Optional[List[DeclarationHistoryResponse]] = None

    model_config = ConfigDict(from_attributes=True)
