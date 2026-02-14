import imaplib
import email
from models import EmailAccount
from security import decrypt_password
from utils.email_parser import parse_email

def get_sent_folder_name(mail):
    """
    Attempts to identify the 'Sent' folder from the IMAP folder list.
    """
    try:
        status, folders = mail.list()
        if status != "OK":
            return "Sent" # Fallback
        
        folders_list = [f.decode() for f in folders]
        
        # Common names for Sent folder
        common_names = ["Sent", "Sent Items", "Sent Mail", "[Gmail]/Sent Mail", "[Gmail]/Sent"]
        
        for name in common_names:
            for folder_str in folders_list:
                # IMAP list response format: (\HasNoChildren) "/" "FolderName"
                if f'"{name}"' in folder_str or f' {name}' in folder_str.replace('"', ''):
                     # Extract simple name if possible, or return the likely match
                     parts = folder_str.split(' "')
                     if len(parts) > 1:
                         return parts[-1].strip('"')
                     return name

        # Better approach: check for specific flags if available, or just heuristic string matching
        for folder_raw in folders_list:
             if "Sent" in folder_raw or "sent" in folder_raw.lower():
                 # Parse out the name "Folder Name"
                 parts = folder_raw.split(' "')
                 if len(parts) > 1:
                     name = parts[-1].strip('"')
                     # specific checks
                     if name in common_names:
                         return name
                     if "sent" in name.lower():
                         return name
        
        return "Sent" # Default fallback
    except Exception as e:
        print(f"Error finding sent folder: {e}")
        return "Sent"

def get_trash_folder_name(mail):
    """
    Attempts to identify the 'Trash' folder from the IMAP folder list.
    """
    try:
        status, folders = mail.list()
        if status != "OK":
            return "Trash"
        
        folders_list = [f.decode() for f in folders]
        common_names = ["Trash", "Bin", "Deleted Items", "[Gmail]/Trash", "[Gmail]/Bin"]
        
        for name in common_names:
            for folder_str in folders_list:
                if f'"{name}"' in folder_str or f' {name}' in folder_str.replace('"', ''):
                     parts = folder_str.split(' "')
                     if len(parts) > 1:
                         return parts[-1].strip('"')
                     return name
        
        # Heuristic check
        for folder_raw in folders_list:
             if "trash" in folder_raw.lower() or "bin" in folder_raw.lower() or "deleted" in folder_raw.lower():
                 parts = folder_raw.split(' "')
                 if len(parts) > 1:
                     return parts[-1].strip('"')
        
        return "Trash"
    except Exception:
        return "Trash"

def get_drafts_folder_name(mail):
    """
    Attempts to identify the 'Drafts' folder.
    """
    try:
        status, folders = mail.list()
        if status != "OK":
            return "Drafts"
        
        folders_list = [f.decode() for f in folders]
        common_names = ["Drafts", "Draft", "[Gmail]/Drafts"]
        
        for name in common_names:
            for folder_str in folders_list:
                if f'"{name}"' in folder_str or f' {name}' in folder_str.replace('"', ''):
                     parts = folder_str.split(' "')
                     if len(parts) > 1:
                         return parts[-1].strip('"')
        
        for folder_raw in folders_list:
             if "draft" in folder_raw.lower():
                 parts = folder_raw.split(' "')
                 if len(parts) > 1:
                     return parts[-1].strip('"')
        
        return "Drafts"
    except Exception:
        return "Drafts"

def fetch_account_emails(account: EmailAccount, folders_to_sync: list = ["INBOX", "SENT", "TRASH", "DRAFTS"], limit: int = 5):
    """
    Connects to IMAP *once*, and iterates through requested folders to fetch emails.
    Returns a unified list of parsed emails, each tagged with its logical folder ('INBOX', 'SENT', etc.)
    """
    fetched_emails = []
    try:
        print(f"Connecting to IMAP server: {account.imap_server}...")
        mail = imaplib.IMAP4_SSL(account.imap_server)
        
        print(f"Logging in as {account.email}...")
        password = decrypt_password(account.password_encrypted)
        mail.login(account.email, password)
        print("Login successful.")

        # Detect folder mapping once
        folder_mapping = {}
        if "SENT" in folders_to_sync:
            folder_mapping["SENT"] = get_sent_folder_name(mail)
        if "TRASH" in folders_to_sync:
            folder_mapping["TRASH"] = get_trash_folder_name(mail)
        if "DRAFTS" in folders_to_sync:
            folder_mapping["DRAFTS"] = get_drafts_folder_name(mail)
        if "INBOX" in folders_to_sync:
            folder_mapping["INBOX"] = "INBOX"
            
        # Iterate and Fetch
        for logical_folder in folders_to_sync:
            target_folder = folder_mapping.get(logical_folder, logical_folder)
            
            print(f"Selecting {logical_folder} ('{target_folder}')...")
            
            # Try selecting with quotes first (standard)
            status, data = mail.select(f'"{target_folder}"')
            if status != "OK":
                 # Fallback: try without quotes
                 status, data = mail.select(target_folder)
            
            if status != "OK":
                print(f"Failed to select {target_folder}, skipping.")
                continue
                
            # Search
            status, messages = mail.search(None, "ALL")
            if status != "OK" or not messages[0]:
                print(f"No emails found in {logical_folder}.")
                continue
                
            email_ids = messages[0].split()
            print(f"Found {len(email_ids)} emails in {logical_folder}.")
            
            # Fetch latest
            latest_email_ids = email_ids[-limit:]
            
            for e_id in reversed(latest_email_ids):
                status, msg_data = mail.fetch(e_id, "(RFC822)")
                if status != "OK":
                    continue
                    
                for response_part in msg_data:
                    if isinstance(response_part, tuple):
                        try:
                            raw_email = response_part[1]
                            parsed_email = parse_email(raw_email)
                            parsed_email["folder"] = logical_folder
                            
                            # Ensure Message-ID exists
                            if not parsed_email.get("message_id"):
                                # Generate synthetic ID for drafts or emails without ID
                                # Use IMAP ID (e_id) and account ID to be unique
                                synthetic_id = f"synthetic-{account.id}-{logical_folder}-{e_id.decode()}@mailbuddy.local"
                                parsed_email["message_id"] = synthetic_id
                                print(f"Generated synthetic ID for {logical_folder} email: {synthetic_id}")

                            fetched_emails.append(parsed_email)
                        except Exception as e:
                            print(f"Error parsing email {e_id} in {logical_folder}: {e}")

        mail.close()
        mail.logout()
        print(f"Total fetched: {len(fetched_emails)}")
        return fetched_emails
        
    except Exception as e:
        if "InvalidToken" in str(e) or "ciphers" in str(e):
             print(f"CRITICAL ERROR: Encryption key mismatch for {account.email}.")
        else:
             print(f"Error fetching emails for {account.email}: {e}")
        import traceback
        traceback.print_exc()
        return []
