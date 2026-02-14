
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db.database import get_db
from models import Email

router = APIRouter(
    prefix="/threads",
    tags=["Threads"]
)

@router.get("/{thread_id}")
async def get_thread_emails(thread_id: str, db: Session = Depends(get_db)):
    """
    Returns all emails belonging to a specific thread, sorted by date.
    """
    emails = db.query(Email).filter(
        Email.thread_id == thread_id
    ).order_by(Email.date.asc()).all()
    
    if not emails:
        raise HTTPException(status_code=404, detail="Thread not found")
        
    return emails
