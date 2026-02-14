from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from db.database import get_db
from models import Email, EmailAccount
from schemas import EmailResponse
from utils.categorizer import categorize_email_content

router = APIRouter(
    prefix="/emails",
    tags=["Emails"]
)


from utils.smtp_sender import send_email_via_smtp
from schemas import SendEmailRequest

@router.post("/send", status_code=200)
async def send_email(
    request: SendEmailRequest,
    user_id: str = Query(..., description="User ID"),
    db: Session = Depends(get_db)
):
    # 1. Get Account
    account = db.query(EmailAccount).filter(EmailAccount.id == request.account_id, EmailAccount.user_id == user_id).first()
    if not account:
        raise HTTPException(status_code=404, detail="Email account not found")
    
    # 2. Send via SMTP
    try:
        send_email_via_smtp(account, request.to, request.subject, request.body, request.is_html)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")
    
    return {"message": "Email sent successfully"}

@router.get("", response_model=list[EmailResponse])
async def get_emails(
    user_id: str, # In prod this comes from auth
    skip: int = 0,
    limit: int = 50,
    folder: str = "INBOX",
    category: Optional[str] = None,
    priority: Optional[str] = None,
    account_id: Optional[int] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Email, EmailAccount.email.label("account_email")).join(EmailAccount).filter(
        Email.user_id == user_id, 
        Email.folder == folder
    )

    if category:
        query = query.filter(Email.category == category)
    
    if priority:
        query = query.filter(Email.priority == priority)

    if account_id:
        query = query.filter(Email.email_account_id == account_id)
        
    # Order by date desc
    results = query.order_by(Email.date.desc()).offset(skip).limit(limit).all()
    
    # Map results to schema (FastAPI does this partially but we need to flatten the joined result)
    emails = []
    for email, account_email in results:
        email_dict = email.__dict__
        email_dict["account_email"] = account_email
        emails.append(email_dict)
    
    return emails

@router.get("/{email_id}", response_model=EmailResponse)
async def get_email_detail(
    email_id: int,
    user_id: str,
    db: Session = Depends(get_db)
):
    result = db.query(Email, EmailAccount.email.label("account_email")).join(EmailAccount).filter(
        Email.id == email_id,
        Email.user_id == user_id
    ).first()
    
    if not result:
        raise HTTPException(status_code=404, detail="Email not found")
        
    email, account_email = result
    email_dict = email.__dict__
    email_dict["account_email"] = account_email
    return email_dict

@router.get("/{email_id}/thread", response_model=list[EmailResponse])
async def get_email_thread(
    email_id: int,
    user_id: str,
    db: Session = Depends(get_db)
):
    # 1. Get the reference email
    ref_email = db.query(Email).filter(Email.id == email_id, Email.user_id == user_id).first()
    if not ref_email:
        raise HTTPException(status_code=404, detail="Email not found")
        
    # 2. Use thread_id if available (Strong linking)
    # 2. Use thread_id if available (Strong linking)
    emails = []
    if ref_email.thread_id:
        emails = db.query(Email, EmailAccount.email.label("account_email")).join(EmailAccount).filter(
            Email.user_id == user_id,
            Email.thread_id == ref_email.thread_id
        ).order_by(Email.date.asc()).all()

    # 3. Fallback: If thread_id yielded insufficient results (<= 1), try Subject-based linking
    # This handles cases where headers are broken or "Sent" emails are missing
    if len(emails) <= 1:
        subject = ref_email.subject or ""
        prefixes = ["re:", "fwd:", "fw:"]
        clean_subject = subject.lower()
        for prefix in prefixes:
            if clean_subject.startswith(prefix):
                clean_subject = clean_subject[len(prefix):].strip()
        
        # Ensure subject is long enough to avoid false positives (e.g. "Hi")
        if len(clean_subject) > 3:
            subject_emails = db.query(Email, EmailAccount.email.label("account_email")).join(EmailAccount).filter(
                Email.user_id == user_id,
                Email.subject.ilike(f"%{clean_subject}%")
            ).order_by(Email.date.asc()).all()
            
            # If subject search found more emails, use it
            # Logic: If 'emails' has 1 (itself) and 'subject_emails' has > 1, use subject_emails.
            # We strictly prefer the set with MORE context.
            if len(subject_emails) > len(emails):
                emails = subject_emails

    # flatten result
    result_emails = []
    for email, account_email in emails:
        email_dict = email.__dict__
        email_dict["account_email"] = account_email
        result_emails.append(email_dict)
        
    return result_emails


@router.post("/{email_id}/categorize", response_model=EmailResponse)
async def categorize_email(
    email_id: int,
    user_id: str,
    db: Session = Depends(get_db)
):
    email = db.query(Email).filter(Email.id == email_id, Email.user_id == user_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    
    # Run categorization
    # Use body_text if available, else standard body
    content = email.body_text if email.body_text else (email.body_html or "")
    
    category = await categorize_email_content(email.subject, content)
    
    # Update DB
    email.category = category
    db.commit()
    db.refresh(email)
    
    # Need to return with account_email to match schema
    account = db.query(EmailAccount).filter(EmailAccount.id == email.email_account_id).first()
    email_dict = email.__dict__
    email_dict["account_email"] = account.email if account else "unknown"
    
    return email_dict

from utils.prioritizer import prioritize_email_content

@router.post("/{email_id}/prioritize", response_model=EmailResponse)
async def prioritize_email(
    email_id: int,
    user_id: str,
    db: Session = Depends(get_db)
):
    email = db.query(Email).filter(Email.id == email_id, Email.user_id == user_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    
    # Run prioritization
    content = email.body_text if email.body_text else (email.body_html or "")
    
    priority = await prioritize_email_content(email.sender, email.subject, content)
    
    # Update DB
    email.priority = priority
    db.commit()
    db.refresh(email)
    
    # Need to return with account_email to match schema
    account = db.query(EmailAccount).filter(EmailAccount.id == email.email_account_id).first()
    email_dict = email.__dict__
    email_dict["account_email"] = account.email if account else "unknown"
    
    return email_dict

from utils.reply_generator import generate_reply_suggestions

@router.post("/{email_id}/suggestions", response_model=list[str])
async def get_email_suggestions(
    email_id: int,
    user_id: str,
    db: Session = Depends(get_db)
):
    email = db.query(Email).filter(Email.id == email_id, Email.user_id == user_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    
    # Run reply generation
    content = email.body_text if email.body_text else (email.body_html or "")
    
    suggestions = await generate_reply_suggestions(email.sender, email.subject, content)
    
    return suggestions


@router.delete("/{email_id}", status_code=204)
async def delete_email(
    email_id: int,
    user_id: str = Query(..., description="User ID"),
    db: Session = Depends(get_db)
):
    email = db.query(Email).filter(Email.id == email_id, Email.user_id == user_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
        
    if email.folder != "TRASH":
        # Soft delete: Move to TRASH
        email.folder = "TRASH"
        db.commit()
    else:
        # Hard delete: Remove from DB
        db.delete(email)
        db.commit()
    
    return None
