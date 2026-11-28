from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_active_user, require_roles
from app.core.permissions import UserRole
from app.db.session import get_db
from app.modules.dashboard.service import dashboard_service
from app.modules.users.models import User

router = APIRouter(prefix="/dashboard", tags=["Dashboards & Reporting"])


@router.get("/service")
def get_service_dashboard(
    service_id: Optional[int] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    target_service_id = service_id or current_user.service_id
    if not target_service_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A service_id is required to fetch service metrics",
        )
    return dashboard_service.get_service_dashboard(db, service_id=target_service_id)


@router.get(
    "/hygienist",
    dependencies=[Depends(require_roles([UserRole.HYGIENIST, UserRole.ADMIN]))],
)
def get_hygienist_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return dashboard_service.get_hygienist_dashboard(db)


@router.get(
    "/director",
    dependencies=[
        Depends(require_roles([UserRole.DIRECTOR, UserRole.ADMIN, UserRole.HYGIENIST]))
    ],
)
def get_director_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return dashboard_service.get_director_dashboard(db)


@router.get(
    "/admin",
    dependencies=[Depends(require_roles([UserRole.ADMIN]))],
)
def get_admin_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return dashboard_service.get_admin_dashboard(db)
