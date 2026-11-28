from datetime import datetime
from enum import Enum
from typing import Optional
from pydantic import BaseModel, ConfigDict
from app.modules.declarations.models import DeclarationStatus


class ReviewDecision(str, Enum):
    UNDER_REVIEW = "under_review"
    APPROVE = "approve"
    REJECT = "reject"


class ReviewAction(BaseModel):
    decision: ReviewDecision
    review_notes: Optional[str] = None


class ReviewResponse(BaseModel):
    declaration_id: int
    previous_status: DeclarationStatus
    new_status: DeclarationStatus
    reviewed_by: int
    reviewed_at: datetime
    review_notes: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)
