import sys
import os

# Add Backend root to path
sys.path.append(os.path.join(os.path.dirname(__file__), ".."))

from db.database import SessionLocal
import models
from sqlalchemy import text

def reset_accounts():
    db = SessionLocal()
    try:
        print("Clearing all email accounts and emails...")
        # Delete emails first (FK constraint)
        db.query(models.Email).delete()
        # Delete accounts
        db.query(models.EmailAccount).delete()
        # Delete categories
        db.query(models.Category).delete()
        db.commit()
        print("Successfully cleared emails, accounts, and categories. You can now re-add your account.")
    except Exception as e:
        db.rollback()
        print(f"Error resetting accounts: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    reset_accounts()
