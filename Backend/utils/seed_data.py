from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Email
from db.database import SQLALCHEMY_DATABASE_URL
import random

engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def seed_data():
    db = SessionLocal()
    emails = db.query(Email).all()
    
    categories = ['Work', 'Personal', 'Urgent', 'Finance', 'Updates']
    priorities = ['High', 'Medium', 'Low', 'Normal']
    
    for email in emails:
        # Only update if null
        if not email.category:
            email.category = random.choice(categories)
        if not email.priority:
            email.priority = random.choice(priorities)
            
    db.commit()
    print(f"Updated {len(emails)} emails with random data.")
    db.close()

if __name__ == "__main__":
    seed_data()
