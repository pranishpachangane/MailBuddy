import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from models import EmailAccount
from security import decrypt_password

def get_smtp_server(imap_server: str) -> str:
    """
    Infers SMTP server from IMAP server.
    Simple heuristic: replace 'imap' with 'smtp'.
    """
    if "imap.gmail.com" in imap_server:
        return "smtp.gmail.com"
    if "outlook.office365.com" in imap_server:
        return "smtp.office365.com"
    
    # Generic fallback
    if "imap" in imap_server:
        return imap_server.replace("imap", "smtp")
    
    return imap_server # Hope for the best

def send_email_via_smtp(account: EmailAccount, to_email: str, subject: str, body: str, is_html: bool = False):
    """
    Sends an email using the account's credentials via SMTP.
    """
    smtp_server = get_smtp_server(account.imap_server)
    smtp_port = 587 # Standard TLS port
    
    print(f"Connecting to SMTP: {smtp_server}:{smtp_port} for {account.email}")
    try:
        msg = MIMEMultipart()
        msg['From'] = account.email
        msg['To'] = to_email
        msg['Subject'] = subject
        
        # Attach body
        mime_type = "html" if is_html else "plain"
        msg.attach(MIMEText(body, mime_type))
    
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        
        password = decrypt_password(account.password_encrypted)
        server.login(account.email, password)
        
        text = msg.as_string()
        server.sendmail(account.email, to_email, text)
        
        server.quit()
        print(f"Email sent successfully to {to_email}")
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        raise e
