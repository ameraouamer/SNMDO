from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass


# Import all models so that Base.metadata has all tables registered
# for Alembic migrations and database introspection.
# The try/except prevents circular import errors when models are loaded before base.
try:
    from app.modules.users.models import Service, User  # noqa: F401
    from app.modules.declarations.models import (  # noqa: F401
        Declaration,
        DeclarationHistory,
        DeclarationStatus,
    )
except ImportError:
    pass
