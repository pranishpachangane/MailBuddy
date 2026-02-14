
import uuid
from sqlalchemy.orm import Session
from models import Email

class ThreadManager:
    def __init__(self, db: Session):
        self.db = db

    def get_thread_id(self, message_id: str, in_reply_to: str, references: str) -> str:
        """
        Determines the thread_id for an email based on its headers.
        Returns an existing thread_id if a parent is found, or a new UUID.
        """
        # 1. Check In-Reply-To (Direct Parent)
        if in_reply_to:
            parent_email = self.db.query(Email).filter(Email.message_id == in_reply_to).first()
            if parent_email and parent_email.thread_id:
                return parent_email.thread_id
        
        # 2. Check References (Any Ancestor)
        if references:
            # References are usually space-separated message-ids
            ref_ids = references.split()
            # Check in reverse order (most recent ancestor first)
            for ref_id in reversed(ref_ids):
                # Clean up brackets if present (sometimes <msgid>)
                clean_ref_id = ref_id.strip()
                parent_email = self.db.query(Email).filter(Email.message_id == clean_ref_id).first()
                if parent_email and parent_email.thread_id:
                    return parent_email.thread_id

        # 3. No match found -> Start new thread
        return str(uuid.uuid4())
