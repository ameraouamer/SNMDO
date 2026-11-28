from fastapi import APIRouter

from app.modules.users.router import router as users_router
from app.modules.declarations.router import router as declarations_router
from app.modules.reviews.router import router as reviews_router
from app.modules.dashboard.router import router as dashboard_router

api_router = APIRouter()

api_router.include_router(users_router)
api_router.include_router(declarations_router)
api_router.include_router(reviews_router)
api_router.include_router(dashboard_router)
