from datetime import datetime, timezone
from enum import Enum
from typing import Optional, List, Dict, Any, TYPE_CHECKING
from sqlalchemy import String, Text, DateTime, ForeignKey, Enum as SQLEnum, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

if TYPE_CHECKING:
    from app.modules.users.models import User, Service


class DeclarationStatus(str, Enum):
    DRAFT = "draft"
    SUBMITTED = "submitted"
    UNDER_REVIEW = "under_review"
    APPROVED = "approved"
    REJECTED = "rejected"


class Declaration(Base):
    __tablename__ = "declarations"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    declaration_code: Mapped[str] = mapped_column(
        String(50), unique=True, index=True, nullable=False
    )
    service_id: Mapped[int] = mapped_column(
        ForeignKey("services.id", ondelete="CASCADE"), nullable=False, index=True
    )
    created_by: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    disease_code: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    disease_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    patient_identifier: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    status: Mapped[DeclarationStatus] = mapped_column(
        SQLEnum(DeclarationStatus),
        default=DeclarationStatus.DRAFT,
        nullable=False,
        index=True,
    )
    clinical_data: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)
    epidemiological_data: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON, nullable=True)

    submitted_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    reviewed_by: Mapped[Optional[int]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    reviewed_at: Mapped[Optional[datetime]] = mapped_column(DateTime, nullable=True)
    review_notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(timezone.utc), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    service: Mapped["Service"] = relationship("Service", back_populates="declarations")
    creator: Mapped["User"] = relationship(
        "User", foreign_keys=[created_by], back_populates="declarations_created"
    )
    reviewer: Mapped[Optional["User"]] = relationship(
        "User", foreign_keys=[reviewed_by], back_populates="declarations_reviewed"
    )
    history: Mapped[List["DeclarationHistory"]] = relationship(
        "DeclarationHistory",
        back_populates="declaration",
        cascade="all, delete-orphan",
        order_by="DeclarationHistory.created_at.desc()",
    )


class DeclarationHistory(Base):
    __tablename__ = "declaration_history"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    declaration_id: Mapped[int] = mapped_column(
        ForeignKey("declarations.id", ondelete="CASCADE"), nullable=False, index=True
    )
    changed_by: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    from_status: Mapped[Optional[DeclarationStatus]] = mapped_column(
        SQLEnum(DeclarationStatus), nullable=True
    )
    to_status: Mapped[DeclarationStatus] = mapped_column(
        SQLEnum(DeclarationStatus), nullable=False
    )
    notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(timezone.utc), nullable=False
    )

    declaration: Mapped["Declaration"] = relationship("Declaration", back_populates="history")
    user: Mapped["User"] = relationship("User")
