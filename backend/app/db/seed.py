import os
import sys
from pathlib import Path
from datetime import datetime, timezone, timedelta

# Ensure backend directory is in sys.path
backend_dir = str(Path(__file__).resolve().parent.parent.parent)
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.db.base import Base
from app.db.session import engine, SessionLocal
from app.core.security import get_password_hash
from app.core.permissions import UserRole
from app.modules.users.models import Service, User
from app.modules.declarations.models import Declaration, DeclarationHistory, DeclarationStatus


def seed_database():
    print("Creating tables on database...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        existing_admin = db.query(User).filter(User.email == "admin@snmdo.dz").first()
        if existing_admin:
            print("Database already contains seed data. Skipping.")
            return

        print("Seeding hospital services...")
        urgences = Service(name="Service des Urgences", is_active=True)
        pediatrie = Service(name="Service de Pédiatrie", is_active=True)
        infectieux = Service(name="Service des Maladies Infectieuses", is_active=True)
        db.add_all([urgences, pediatrie, infectieux])
        db.commit()
        db.refresh(urgences)
        db.refresh(pediatrie)
        db.refresh(infectieux)

        print("Seeding users for all 4 roles...")
        service_user = User(
            full_name="Dr. Karim Benali",
            email="urgences@snmdo.dz",
            password_hash=get_password_hash("UserPassword123!"),
            role=UserRole.SERVICE,
            service_id=urgences.id,
            is_active=True,
        )

        hygienist_user = User(
            full_name="Dr. Sarah Mansouri",
            email="hygiene@snmdo.dz",
            password_hash=get_password_hash("HygienistPassword123!"),
            role=UserRole.HYGIENIST,
            is_active=True,
        )

        director_user = User(
            full_name="Dr. Amine Taleb",
            email="directeur@snmdo.dz",
            password_hash=get_password_hash("DirectorPassword123!"),
            role=UserRole.DIRECTOR,
            is_active=True,
        )

        admin_user = User(
            full_name="Dr. Yacine Admin",
            email="admin@snmdo.dz",
            password_hash=get_password_hash("AdminPassword123!"),
            role=UserRole.ADMIN,
            is_active=True,
        )

        db.add_all([service_user, hygienist_user, director_user, admin_user])
        db.commit()
        db.refresh(service_user)
        db.refresh(hygienist_user)

        print("Seeding initial declarations...")
        now = datetime.now(timezone.utc)

        # 1. Approved Measles declaration
        dec1 = Declaration(
            declaration_code="DEC-2026-0001",
            service_id=urgences.id,
            created_by=service_user.id,
            disease_code="MEASLES",
            disease_name="Rougeole",
            patient_identifier="PAT-ALG-1044",
            status=DeclarationStatus.APPROVED,
            clinical_data={
                "age": "6",
                "gender": "M",
                "onset_date": (now - timedelta(days=5)).strftime("%Y-%m-%d"),
                "hospitalized": True,
                "symptoms": ["fever", "rash", "cough"],
            },
            epidemiological_data={
                "wilaya": "Alger",
                "commune": "Bab El Oued",
                "contact_with_case": "yes",
                "vaccinated": "no",
            },
            submitted_at=now - timedelta(days=4),
            reviewed_by=hygienist_user.id,
            reviewed_at=now - timedelta(days=2),
            review_notes="Sérologie IgM positive confirmée par l'Institut Pasteur.",
        )

        # 2. Submitted Meningitis declaration waiting in Triage Queue
        dec2 = Declaration(
            declaration_code="DEC-2026-0002",
            service_id=urgences.id,
            created_by=service_user.id,
            disease_code="MENINGITIS",
            disease_name="Méningite à méningocoque",
            patient_identifier="PAT-ALG-2091",
            status=DeclarationStatus.SUBMITTED,
            clinical_data={
                "age": "24",
                "gender": "F",
                "onset_date": (now - timedelta(days=1)).strftime("%Y-%m-%d"),
                "hospitalized": True,
                "symptoms": ["fever", "meningeal"],
            },
            epidemiological_data={
                "wilaya": "Alger",
                "commune": "Sidi M'Hamed",
                "contact_with_case": "unknown",
                "vaccinated": "yes",
            },
            submitted_at=now - timedelta(hours=6),
        )

        # 3. Draft Typhoid declaration
        dec3 = Declaration(
            declaration_code="DEC-2026-0003",
            service_id=urgences.id,
            created_by=service_user.id,
            disease_code="TYPHOID",
            disease_name="Fièvre Typhoïde",
            patient_identifier="PAT-ALG-3388",
            status=DeclarationStatus.DRAFT,
            clinical_data={
                "age": "32",
                "gender": "M",
                "onset_date": now.strftime("%Y-%m-%d"),
                "hospitalized": False,
                "symptoms": ["fever", "diarrhea"],
            },
            epidemiological_data={
                "wilaya": "Alger",
                "commune": "Hussein Dey",
                "contact_with_case": "no",
                "vaccinated": "no",
            },
        )

        db.add_all([dec1, dec2, dec3])
        db.commit()

        # Add initial audit history
        h1 = DeclarationHistory(
            declaration_id=dec1.id,
            changed_by=service_user.id,
            to_status=DeclarationStatus.SUBMITTED,
            notes="Soumission électronique par Dr. Karim Benali",
        )
        h2 = DeclarationHistory(
            declaration_id=dec1.id,
            changed_by=hygienist_user.id,
            from_status=DeclarationStatus.SUBMITTED,
            to_status=DeclarationStatus.APPROVED,
            notes="Validation et confirmation du cas par le Bureau d'Hygiène.",
        )
        h3 = DeclarationHistory(
            declaration_id=dec2.id,
            changed_by=service_user.id,
            to_status=DeclarationStatus.SUBMITTED,
            notes="Soumission pour instruction urgente.",
        )
        db.add_all([h1, h2, h3])
        db.commit()

        print("Database successfully seeded with realistic MDO surveillance data!")

    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
