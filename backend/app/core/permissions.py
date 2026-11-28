from enum import Enum
from typing import List, TYPE_CHECKING
from fastapi import HTTPException, status

if TYPE_CHECKING:
    from app.modules.users.models import User


class UserRole(str, Enum):
    ADMIN = "admin"
    DIRECTOR = "director"
    HYGIENIST = "hygienist"
    SERVICE = "service"


class RoleChecker:
    def __init__(self, allowed_roles: List[UserRole]):
        self.allowed_roles = allowed_roles

    def __call__(self, user: "User") -> bool:
        if user.role not in self.allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have enough permissions to perform this action",
            )
        return True
