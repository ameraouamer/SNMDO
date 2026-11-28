from datetime import datetime, timezone
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.permissions import UserRole
from app.modules.declarations.models import Declaration, DeclarationStatus
from app.modules.declarations.repository import (
    declaration_repository,
    DeclarationRepository,
)
from app.modules.reviews.schemas import ReviewAction, ReviewDecision, ReviewResponse
from app.modules.users.models import User


class ReviewService:
    def __init__(
        self, declaration_repo: DeclarationRepository = declaration_repository
    ):
        self.declaration_repo = declaration_repo

    def process_review(
        self,
        db: Session,
        declaration_id: int,
        review_in: ReviewAction,
        current_user: User,
    ) -> ReviewResponse:
        # Enforce role: only hygienist or admin can review declarations
        if current_user.role not in [UserRole.HYGIENIST, UserRole.ADMIN]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only hygienists and administrators can review declarations",
            )

        declaration = self.declaration_repo.get_by_id(db, declaration_id)
        if not declaration:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Declaration with ID {declaration_id} not found",
            )

        # Check valid state transitions
        if declaration.status == DeclarationStatus.DRAFT:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot review a declaration that is still in draft",
            )

        previous_status = declaration.status

        # Determine target status based on decision
        if review_in.decision == ReviewDecision.UNDER_REVIEW:
            target_status = DeclarationStatus.UNDER_REVIEW
        elif review_in.decision == ReviewDecision.APPROVE:
            target_status = DeclarationStatus.APPROVED
        elif review_in.decision == ReviewDecision.REJECT:
            target_status = DeclarationStatus.REJECTED
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Unknown review decision: {review_in.decision}",
            )

        now = datetime.now(timezone.utc)

        # Update declaration fields
        self.declaration_repo.update(
            db,
            declaration,
            {
                "status": target_status,
                "reviewed_by": current_user.id,
                "reviewed_at": now,
                "review_notes": review_in.review_notes,
            },
        )

        # Log atomic change into declaration audit history
        self.declaration_repo.add_history(
            db,
            declaration_id=declaration.id,
            changed_by=current_user.id,
            to_status=target_status,
            from_status=previous_status,
            notes=review_in.review_notes or f"Status changed to {target_status.value}",
        )

        return ReviewResponse(
            declaration_id=declaration.id,
            previous_status=previous_status,
            new_status=target_status,
            reviewed_by=current_user.id,
            reviewed_at=now,
            review_notes=review_in.review_notes,
        )


review_service = ReviewService()
