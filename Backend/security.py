import os
from dotenv import load_dotenv
import base64

load_dotenv()

# Encryption Key Setup
ENCRYPTION_KEY = os.getenv("ENCRYPTION_KEY")

try:
    from cryptography.fernet import Fernet
    
    if not ENCRYPTION_KEY:
        # Generate a key if not present
        key = Fernet.generate_key()
        ENCRYPTION_KEY = key.decode()
        print(f"WARNING: ENCRYPTION_KEY not set in environment. Generated new key: {ENCRYPTION_KEY}")
        
        # Persist the key to .env file to prevent data loss on restart
        try:
            env_path = os.path.join(os.path.dirname(__file__), '.env')
            with open(env_path, "a") as f:
                f.write(f"\nENCRYPTION_KEY={ENCRYPTION_KEY}\n")
            print(f"SUCCESS: Persisted new ENCRYPTION_KEY to {env_path}")
        except Exception as e:
            print(f"ERROR: Failed to persist ENCRYPTION_KEY to .env: {e}")
    else:
        print("INFO: Loaded ENCRYPTION_KEY from environment.")
    
    cipher_suite = Fernet(ENCRYPTION_KEY.encode())

    def encrypt_password(password: str) -> str:
        return cipher_suite.encrypt(password.encode()).decode()

    def decrypt_password(encrypted_password: str) -> str:
        return cipher_suite.decrypt(encrypted_password.encode()).decode()

except ImportError:
    print("WARNING: 'cryptography' library not found or failed to load. Using Base64 as fallback for development.")
    
    def encrypt_password(password: str) -> str:
        return base64.b64encode(password.encode()).decode()

    def decrypt_password(encrypted_password: str) -> str:
        try:
            return base64.b64decode(encrypted_password.encode()).decode()
        except Exception as e:
            print(f"CRITICAL ERROR: Failed to decrypt password using fallback (Base64). The password might be encrypted with Fernet (cryptography lib) but the library is missing. Error: {e}")
            return "DECRYPTION_FAILED"

