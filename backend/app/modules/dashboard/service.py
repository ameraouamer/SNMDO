from datetime import datetime, timezone
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from sqlalchemy import select, func

from app.modules.declarations.models import Declaration, DeclarationStatus
from app.modules.users.models import User, Service


class DashboardService:
    def get_service_dashboard(self, db: Session, service_id: int) -> Dict[str, Any]:
        """Metrics specific to a health service department."""
        # Counts by status for this specific service
        status_counts = dict(
            db.execute(
                select(Declaration.status, func.count(Declaration.id))
                .where(Declaration.service_id == service_id)
                .group_by(Declaration.status)
            ).all()
        )

        total_submitted = sum(
            count
            for status, count in status_counts.items()
            if status != DeclarationStatus.DRAFT
        )
        pending_review = status_counts.get(
            DeclarationStatus.SUBMITTED, 0
        ) + status_counts.get(DeclarationStatus.UNDER_REVIEW, 0)
        accepted = status_counts.get(DeclarationStatus.APPROVED, 0)
        rejected = status_counts.get(DeclarationStatus.REJECTED, 0)
        drafts = status_counts.get(DeclarationStatus.DRAFT, 0)

        # Recent declarations from this service
        recent_declarations = list(
            db.execute(
                select(Declaration)
                .where(Declaration.service_id == service_id)
                .order_by(Declaration.created_at.desc())
                .limit(5)
            ).scalars().all()
        )

        return {
            "total_submitted": total_submitted,
            "pending_review": pending_review,
            "accepted": accepted,
            "rejected": rejected,
            "drafts": drafts,
            "recent_declarations": [
                {
                    "id": d.id,
                    "code": d.declaration_code,
                    "disease_code": d.disease_code,
                    "status": d.status,
                    "created_at": d.created_at,
                    "submitted_at": d.submitted_at,
                    "review_notes": d.review_notes,
                }
                for d in recent_declarations
            ],
        }

    def get_hygienist_dashboard(self, db: Session) -> Dict[str, Any]:
        """Triage, inbox and epidemiological statistics for hygienists."""
        # Pending review queues
        inbox_submitted = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status == DeclarationStatus.SUBMITTED
            )
        ).scalar_one()

        inbox_under_review = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status == DeclarationStatus.UNDER_REVIEW
            )
        ).scalar_one()

        approved_total = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status == DeclarationStatus.APPROVED
            )
        ).scalar_one()

        rejected_total = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status == DeclarationStatus.REJECTED
            )
        ).scalar_one()

        # Disease breakdown
        disease_stats = [
            {"disease_code": disease, "count": count}
            for disease, count in db.execute(
                select(Declaration.disease_code, func.count(Declaration.id))
                .where(Declaration.status != DeclarationStatus.DRAFT)
                .group_by(Declaration.disease_code)
                .order_by(func.count(Declaration.id).desc())
            ).all()
        ]

        # Service breakdown
        service_stats = [
            {"service_name": name, "count": count}
            for name, count in db.execute(
                select(Service.name, func.count(Declaration.id))
                .join(Declaration, Declaration.service_id == Service.id)
                .where(Declaration.status != DeclarationStatus.DRAFT)
                .group_by(Service.name)
                .order_by(func.count(Declaration.id).desc())
            ).all()
        ]

        return {
            "pending_submitted": inbox_submitted,
            "under_review": inbox_under_review,
            "approved_total": approved_total,
            "rejected_total": rejected_total,
            "disease_distribution": disease_stats,
            "service_distribution": service_stats,
        }

    def get_director_dashboard(self, db: Session) -> Dict[str, Any]:
        """High-level monitoring metrics for Establishment Director / Health Directorate."""
        approved_total = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status == DeclarationStatus.APPROVED
            )
        ).scalar_one()

        now = datetime.now(timezone.utc)
        first_day_of_month = datetime(now.year, now.month, 1, tzinfo=timezone.utc)
        month_total = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status != DeclarationStatus.DRAFT,
                Declaration.created_at >= first_day_of_month,
            )
        ).scalar_one()

        reporting_services_count = db.execute(
            select(func.count(func.distinct(Declaration.service_id))).where(
                Declaration.status != DeclarationStatus.DRAFT
            )
        ).scalar_one()

        reported_diseases_count = db.execute(
            select(func.count(func.distinct(Declaration.disease_code))).where(
                Declaration.status != DeclarationStatus.DRAFT
            )
        ).scalar_one()

        # Disease distribution
        disease_breakdown = [
            {"disease": disease, "count": count}
            for disease, count in db.execute(
                select(Declaration.disease_code, func.count(Declaration.id))
                .where(Declaration.status == DeclarationStatus.APPROVED)
                .group_by(Declaration.disease_code)
                .order_by(func.count(Declaration.id).desc())
                .limit(10)
            ).all()
        ]

        # Recent activities across the establishment
        recent_declarations = list(
            db.execute(
                select(Declaration)
                .where(Declaration.status != DeclarationStatus.DRAFT)
                .order_by(Declaration.created_at.desc())
                .limit(6)
            ).scalars().all()
        )

        return {
            "approved_declarations_total": approved_total,
            "declarations_this_month": month_total,
            "active_reporting_services": reporting_services_count,
            "reported_diseases_count": reported_diseases_count,
            "disease_distribution": disease_breakdown,
            "recent_activity": [
                {
                    "id": d.id,
                    "code": d.declaration_code,
                    "disease_code": d.disease_code,
                    "service_id": d.service_id,
                    "status": d.status,
                    "created_at": d.created_at,
                }
                for d in recent_declarations
            ],
        }

    def get_admin_dashboard(self, db: Session) -> Dict[str, Any]:
        """System monitoring and health dashboard for System Administrator."""
        total_users = db.execute(select(func.count(User.id))).scalar_one()
        active_users = db.execute(
            select(func.count(User.id)).where(User.is_active.is_(True))
        ).scalar_one()

        registered_services = db.execute(
            select(func.count(Service.id))
        ).scalar_one()

        total_cases = db.execute(
            select(func.count(Declaration.id)).where(
                Declaration.status != DeclarationStatus.DRAFT
            )
        ).scalar_one()

        status_breakdown = dict(
            db.execute(
                select(Declaration.status, func.count(Declaration.id)).group_by(
                    Declaration.status
                )
            ).all()
        )

        return {
            "system_health": {
                "status": "healthy",
                "database": "connected",
                "version": "1.0.0",
            },
            "total_users": total_users,
            "active_users": active_users,
            "registered_services": registered_services,
            "reported_cases": total_cases,
            "declarations_by_status": {
                status.value if hasattr(status, "value") else str(status): count
                for status, count in status_breakdown.items()
            },
        }


dashboard_service = DashboardService()
