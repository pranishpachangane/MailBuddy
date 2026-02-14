from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class EmailAccountCreate(BaseModel):
    user_id: str
    email: str
    imap_server: str
    username: str
    password: str

class EmailAccountResponse(BaseModel):
    id: int
    user_id: str
    email: str
    imap_server: str
    username: str
    provider: Optional[str] = None

    class Config:
        from_attributes = True

class EmailResponse(BaseModel):
    id: int
    user_id: str
    subject: Optional[str] = None
    sender: Optional[str] = None
    date: Optional[datetime] = None
    body_text: Optional[str] = None
    body_html: Optional[str] = None
    folder: str
    content: Optional[str] = None # Deprecated, use body_text/html but keep for compat if needed
    category: Optional[str] = None
    priority: Optional[str] = None
    account_email: Optional[str] = None
    
    # Threading
    thread_id: Optional[str] = None
    in_reply_to: Optional[str] = None
    class Config:
        from_attributes = True

class SendEmailRequest(BaseModel):
    account_id: int
    to: str
    subject: str
    body: str
    is_html: Optional[bool] = False

class CategoryCreate(BaseModel):
    name: str
    color: str

class CategoryUpdate(BaseModel):
    name: str
    color: str

class CategoryResponse(BaseModel):
    id: int
    user_id: str
    name: str
    color: str
    is_default: bool

    class Config:
        from_attributes = True
