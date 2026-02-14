from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from db.database import get_db
from models import EmailAccount, Email
from schemas import EmailAccountCreate, EmailAccountResponse
from security import encrypt_password
from utils.email_fetcher import fetch_account_emails
from utils.categorizer import categorize_email_content
from utils.prioritizer import prioritize_email_content
from utils.vector_store import vector_store_manager
import asyncio

router = APIRouter(
    prefix="/email-accounts",
    tags=["Email Accounts"]
)

@router.post("", response_model=EmailAccountResponse)
async def create_email_account(account: EmailAccountCreate, db: Session = Depends(get_db)):
    # 1. Check if account already exists for this user (optional, but good practice)
    # For simplicity, we allow adding multiple, but maybe check email uniqueness per user
    existing_account = db.query(EmailAccount).filter(
        EmailAccount.user_id == account.user_id,
        EmailAccount.email == account.email
    ).first()
    
    if existing_account:
        raise HTTPException(status_code=400, detail="Email account already connected.")

    # 2. Encrypt password
    encrypted_pwd = encrypt_password(account.password)

    # 3. Determine provider (simple logic)
    provider = "Other"
    if "gmail" in account.imap_server.lower():
        provider = "Gmail"
    elif "outlook" in account.imap_server.lower() or "office365" in account.imap_server.lower():
        provider = "Outlook"
    elif "yahoo" in account.imap_server.lower():
        provider = "Yahoo"

    # 4. Create DB object
    db_account = EmailAccount(
        user_id=account.user_id,
        email=account.email,
        imap_server=account.imap_server,
        username=account.username,
        password_encrypted=encrypted_pwd,
        provider=provider
    )
    
    db.add(db_account)
    db.commit()
    db.refresh(db_account)
    
    return db_account

@router.get("", response_model=list[EmailAccountResponse])
async def get_email_accounts(user_id: str, db: Session = Depends(get_db)):
    # In a real app, user_id would come from the verified Token in headers.
    # Here we accept it as a query param for simplicity as per requirements.
    accounts = db.query(EmailAccount).filter(EmailAccount.user_id == user_id).all()
    return accounts





from utils.thread_manager import ThreadManager

@router.post("/{account_id}/fetch")
async def fetch_emails(account_id: int, db: Session = Depends(get_db)):
    account = db.query(EmailAccount).filter(EmailAccount.id == account_id).first()
    if not account:
        raise HTTPException(status_code=404, detail="Email account not found")
    
    fetched_emails = fetch_account_emails(account, folders_to_sync=["INBOX", "SENT", "TRASH", "DRAFTS"], limit=5)
    
    total_fetched = len(fetched_emails)
    new_count = 0
    emails_to_index = []
    
    # Initialize Thread Manager
    thread_manager = ThreadManager(db)

    for email_data in fetched_emails:
        # Check if exists (Optimization)
        existing = db.query(Email).filter(Email.message_id == email_data["message_id"]).first()
        if existing:
            # Check if folder needs updating (e.g. was INBOX, now detected as SENT)
            new_folder = email_data.get("folder")
            if new_folder and existing.folder != new_folder:
                print(f"Updating folder for {existing.id}: {existing.folder} -> {new_folder}")
                existing.folder = new_folder
                db.commit()
            continue
            
        # Determine Thread ID
        thread_id = thread_manager.get_thread_id(
            email_data.get("message_id"),
            email_data.get("in_reply_to"),
            email_data.get("references")
        )
        email_data["thread_id"] = thread_id

        # Auto-categorize & Prioritize (ONLY FOR INBOX)
        folder = email_data.get("folder", "INBOX")
        if folder == "INBOX":
            try:
                content = email_data.get("body_text") or email_data.get("body_html") or ""
                subject = email_data.get("subject") or ""
                category = await categorize_email_content(subject, content)
                email_data["category"] = category
                
                # Auto-prioritize
                priority = await prioritize_email_content(email_data.get("sender", ""), subject, content)
                email_data["priority"] = priority
                
                # Rate Limiting
                await asyncio.sleep(4)

            except Exception as e:
                print(f"Error auto-categorizing/prioritizing email: {e}")
                email_data["category"] = "Uncategorized"
                email_data["priority"] = "Medium"
        else:
                # For Sent/Trash/Drafts, skip LLM
                email_data["category"] = folder.title() 
                email_data["priority"] = "Normal"

        # Try to insert
        try:
            new_email = Email(
                user_id=account.user_id,
                email_account_id=account.id,
                **email_data
            )
            db.add(new_email)
            db.commit() # Commit individually to get ID
            db.refresh(new_email)
            new_count += 1
            
            # Add to list for batch indexing
            emails_to_index.append({
                "id": new_email.id,
                "subject": new_email.subject,
                "sender": new_email.sender,
                "body": new_email.body_text or new_email.body_html or "",
                "date": new_email
            })
            
        except IntegrityError:
            db.rollback()
            continue
        except Exception as e:
            db.rollback()
            print(f"Error saving email: {e}")
            continue

    # Batch Indexing
    if emails_to_index:
        try:
            print(f"Indexing {len(emails_to_index)} new emails...")
            vector_store_manager.add_emails(emails_to_index)
        except Exception as vs_e:
            print(f"Error adding to vector store: {vs_e}")
    
    return {"message": "Fetch complete", "fetched": total_fetched, "new": new_count}

@router.delete("/{account_id}")
async def delete_email_account(account_id: int, user_id: str = Depends(get_db) , db: Session = Depends(get_db)): # user_id should be verified in real app
    # Fetch account
    account = db.query(EmailAccount).filter(EmailAccount.id == account_id).first()
    if not account:
        raise HTTPException(status_code=404, detail="Email account not found")
        
    # Optional: Verify user_id matches account.user_id if we had auth middleware active
    # if account.user_id != user_id:
    #     raise HTTPException(status_code=403, detail="Not authorized")
        
    # Delete emails associated with this account (Cascade delete usually handles this if configured, but explicit is safe)
    db.query(Email).filter(Email.email_account_id == account_id).delete()
    
    # Delete Account
    db.delete(account)
    db.commit()
    
    return {"message": "Account disconnected successfully"}

