"""
Backend - FastAPI Application

Available Endpoints:
    GET /                    - Welcome message
    GET /health              - Health check endpoint
    GET /api/random-quote    - Sample endpoint to connect Frontend and Backend (generates random quote using Gemini LLM)

To run this server:
    uvicorn main:app --reload

The server will start at: http://localhost:8000
API documentation will be available at: http://localhost:8000/docs

Setup:
    1. Install dependencies: pip install -r requirements.txt
    2. Get your Google API key from: https://makersuite.google.com/app/apikey
    3. Create a .env file in the Backend directory with: GOOGLE_API_KEY=your_api_key_here
    4. Run the server: uvicorn main:app --reload
"""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

from db.database import engine, Base
import models
from routers import email_accounts
from routers import emails
from routers import search
from routers import categories

# Initialize Database tables
Base.metadata.create_all(bind=engine)



app = FastAPI(title="Backend API", version="0.1.0")

# Enable CORS (Cross-Origin Resource Sharing)
# Enable CORS (Cross-Origin Resource Sharing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow ALL origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
# Include Routers
app.include_router(email_accounts.router)
app.include_router(emails.router)
app.include_router(search.router)
app.include_router(categories.router)

from utils.vector_store import vector_store_manager
from db.database import SessionLocal
import models

@app.on_event("startup")
async def startup_event():
    db = SessionLocal()
    try:
        # Check if vector store needs indexing
        if vector_store_manager.is_empty():
            print("Vector Store is empty. Indexing existing emails...")
            emails = db.query(models.Email).all()
            if emails:
                email_dicts = []
                for email in emails:
                    # Basic cleaning/truncated body
                    body = email.body_text or email.body_html or ""
                    email_dicts.append({
                        "id": email.id,
                        "subject": email.subject,
                        "sender": email.sender,
                        "body": body[:5000], 
                        "date": email.date
                    })
                vector_store_manager.add_emails(email_dicts)
            else:
                print("No emails found in database to index.")
        else:
            print("Vector Store loaded with existing index.")
    except Exception as e:
        print(f"Error during startup indexing: {e}")
    finally:
        db.close()

@app.get("/")
async def root():
    return {"message": "Hello from AI Interviewer Backend!"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# --- Other Endpoints ---

@app.post("/reset-db")
async def reset_database(user_id: str):
    """
    Clears all data for a specific user. Use with caution.
    """
    db = SessionLocal()
    try:
        # Delete emails first due to FK
        db.query(models.Email).filter(models.Email.user_id == user_id).delete()
        # Delete accounts
        db.query(models.EmailAccount).filter(models.EmailAccount.user_id == user_id).delete()
        # Delete categories? Maybe keep them.
        # db.query(models.Category).filter(models.Category.user_id == user_id).delete()
        
        db.commit()
        
        # Clear vector store if it's in memory or rebuild index?
        # For now, just clearing DB is enough. 
        # Ideally we should also clear vectors for this user.
        # vector_store_manager.delete_for_user(user_id) # Not implemented yet
        
        return {"status": "success", "message": "Database reset for user."}
    except Exception as e:
        db.rollback()
        return {"status": "error", "message": str(e)}
    finally:
        db.close()


    