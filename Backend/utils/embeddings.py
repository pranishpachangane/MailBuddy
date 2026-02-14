import os
from langchain_google_genai import GoogleGenerativeAIEmbeddings

def get_embeddings_service():
    """
    Returns the Google Generative AI Embeddings service.
    """
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY not found in environment variables")
    
    
    print(f"DEBUG: Embeddings Service using API Key starting with: {api_key[:4]}...")

    # Using the working embedding model found by user
    embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001", google_api_key=api_key)
    return embeddings
