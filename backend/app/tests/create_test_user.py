#!/usr/bin/env python3
"""
Seed script to create a test user in the database.

Test credentials:
- Email: test@example.com
- Password: testpassword123
- Role: admin
"""

import sys
from pathlib import Path

# Add parent directory to path to import app modules
sys.path.insert(0, str(Path(__file__).parent.parent))

from app.database import SessionLocal
from app.core.security import get_password_hash
from app.models.user import User, UserRole
import uuid


def create_test_user():
    """Create a test user if it doesn't exist."""
    db = SessionLocal()
    
    try:
        # Check if test user already exists
        existing_user = db.query(User).filter(User.email == "test@example.com").first()
        
        if existing_user:
            print("✓ Test user already exists!")
            print(f"  Email: test@example.com")
            print(f"  Name: {existing_user.full_name}")
            print(f"  Role: {existing_user.role.value}")
            return
        
        # Create test user
        test_user = User(
            id=uuid.uuid4(),
            email="test@example.com",
            full_name="Test User",
            hashed_password=get_password_hash("testpassword123"),
            role=UserRole.admin,
            is_active=True,
        )
        
        db.add(test_user)
        db.commit()
        db.refresh(test_user)
        
        print("✓ Test user created successfully!")
        print(f"  Email: test@example.com")
        print(f"  Password: testpassword123")
        print(f"  Name: {test_user.full_name}")
        print(f"  Role: {test_user.role.value}")
        print(f"  ID: {test_user.id}")
        
    except Exception as e:
        print(f"✗ Error creating test user: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    print("Creating test user...")
    create_test_user()