from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_active_user, require_roles
from app.core.permissions import UserRole
from app.db.session import get_db
from app.modules.reviews.schemas import ReviewAction, ReviewResponse
from app.modules.reviews.service import review_service
from app.modules.users.models import User

router = APIRouter(prefix="/reviews", tags=["Reviews & Triage"])


@router.post(
    "/declarations/{declaration_id}",
    response_model=ReviewResponse,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_roles([UserRole.HYGIENIST, UserRole.ADMIN]))],
)
def review_declaration(
    declaration_id: int,
    review_in: ReviewAction,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return review_service.process_review(
        db,
        declaration_id=declaration_id,
        review_in=review_in,
        current_user=current_user,
    )
