import email
from email.header import decode_header
from datetime import datetime
from email.utils import parsedate_to_datetime

def clean_text(text):
    if text:
        return text.strip()
    return ""

def parse_email(raw_email_bytes):
    """
    Parses raw email bytes into a dictionary of useful fields.
    """
    msg = email.message_from_bytes(raw_email_bytes)
    
    parsed_email = {
        "subject": "",
        "sender": "",
        "date": None,
        "body_text": "",
        "body_html": "",
        "message_id": "",
        "recipients": ""
    }

    # 1. Subject
    subject, encoding = decode_header(msg["Subject"])[0]
    if isinstance(subject, bytes):
        subject = subject.decode(encoding if encoding else "utf-8", errors="ignore")
    parsed_email["subject"] = clean_text(subject)

    # 2. Sender
    sender, encoding = decode_header(msg.get("From", ""))[0]
    if isinstance(sender, bytes):
        sender = sender.decode(encoding if encoding else "utf-8", errors="ignore")
    parsed_email["sender"] = clean_text(sender)

    # 3. Date
    date_str = msg.get("Date")
    if date_str:
        try:
            parsed_email["date"] = parsedate_to_datetime(date_str)
        except Exception:
            parsed_email["date"] = datetime.now() # Fallback

    # 4. Message-ID
    parsed_email["message_id"] = msg.get("Message-ID", "").strip()

    # 4.5 Threading Headers
    parsed_email["in_reply_to"] = msg.get("In-Reply-To", "").strip()
    parsed_email["references"] = msg.get("References", "").strip()

    # 5. Body
    if msg.is_multipart():
        for part in msg.walk():
            content_type = part.get_content_type()
            content_disposition = str(part.get("Content-Disposition"))

            try:
                body = part.get_payload(decode=True).decode()
            except:
                continue

            if content_type == "text/plain" and "attachment" not in content_disposition:
                parsed_email["body_text"] += body
            elif content_type == "text/html" and "attachment" not in content_disposition:
                parsed_email["body_html"] += body
    else:
        content_type = msg.get_content_type()
        try:
            body = msg.get_payload(decode=True).decode()
            if content_type == "text/plain":
                parsed_email["body_text"] = body
            elif content_type == "text/html":
                parsed_email["body_html"] = body
        except:
            pass
            
    return parsed_email
