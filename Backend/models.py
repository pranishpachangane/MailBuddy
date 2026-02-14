from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from db.database import Base

class EmailAccount(Base):
    __tablename__ = "email_accounts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)  # Firebase UID
    email = Column(String, unique=False, index=True)
    imap_server = Column(String)
    username = Column(String)
    password_encrypted = Column(String)
    provider = Column(String, nullable=True) # e.g. "Gmail", "Outlook", "Other"
    
    emails = relationship("Email", back_populates="account")



class Email(Base):
    __tablename__ = "emails"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    email_account_id = Column(Integer, ForeignKey("email_accounts.id"))
    
    subject = Column(String)
    sender = Column(String)
    recipients = Column(String) # Stored as JSON string or comma separated
    date = Column(DateTime)
    body_text = Column(Text)
    body_html = Column(Text)
    message_id = Column(String, unique=True, index=True)
    folder = Column(String, default="INBOX")
    category = Column(String, nullable=True)
    priority = Column(String, nullable=True)
    
    # Threading
    thread_id = Column(String, index=True, nullable=True)
    in_reply_to = Column(String, nullable=True)
    references = Column(Text, nullable=True)

    account = relationship("EmailAccount", back_populates="emails")


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    name = Column(String)
    color = Column(String) # Hex code
    is_default = Column(Boolean, default=False)
