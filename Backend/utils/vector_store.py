import os
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document
from .embeddings import get_embeddings_service

VECTOR_STORE_PATH = "faiss_index"

class VectorStoreManager:
    def __init__(self):
        self.embeddings = get_embeddings_service()
        self.vector_store = None
        self.load_index()

    def load_index(self):
        """
        Loads the FAISS index from disk if it exists, otherwise prepares to create a new one.
        """
        if os.path.exists(VECTOR_STORE_PATH):
            try:
                self.vector_store = FAISS.load_local(
                    VECTOR_STORE_PATH, 
                    self.embeddings, 
                    allow_dangerous_deserialization=True # Local file, safe to allow
                )
                print("Vector Store loaded from disk.")
            except Exception as e:
                print(f"Failed to load Vector Store: {e}. Creating new one.")
                self.vector_store = None
        else:
            print("No existing Vector Store found. A new one will be created upon adding documents.")

    def add_emails(self, emails: list[dict]):
        """
        Adds a list of emails to the vector store.
        emails: List of dicts with keys 'id', 'subject', 'body', 'sender', etc.
        """
        if not emails:
            return

        documents = []
        for email in emails:
            # Create a rich text representation for embedding
            page_content = f"Subject: {email.get('subject', '')}\nSender: {email.get('sender', '')}\nBody: {email.get('body', '')}"
            
            # Metadata to store with the vector for retrieval
            metadata = {
                "id": email.get('id'),
                "subject": email.get('subject', ''),
                "sender": email.get('sender', ''),
                "date": str(email.get('date', ''))
            }
            
            documents.append(Document(page_content=page_content, metadata=metadata))

        if self.vector_store is None:
            self.vector_store = FAISS.from_documents(documents, self.embeddings)
        else:
            self.vector_store.add_documents(documents)
        
        # Save to disk
        self.save_index()
        print(f"Added {len(documents)} emails to Vector Store.")

    def search_emails(self, query: str, k: int = 5):
        """
        Searches for emails similar to the query.
        """
        if self.vector_store is None:
            return []

        results = self.vector_store.similarity_search_with_score(query, k=k)
        
        # Format results
        formatted_results = []
        for doc, score in results:
            formatted_results.append({
                "id": doc.metadata.get("id"),
                "subject": doc.metadata.get("subject"),
                "sender": doc.metadata.get("sender"),
                "date": doc.metadata.get("date"),
                "score": float(score), # Lower score is better in FAISS (L2 distance), but usually we want relevance. 
                                     # For cosine similarity (which FAISS can do if normalized), higher is better.
                                     # Default FAISS is L2. 
                "snippet": doc.page_content[:200] + "..."
            })
            
        return formatted_results

    
    def is_empty(self):
        """
        Returns True if the vector store is empty, False otherwise.
        """
        if self.vector_store is None:
            return True
        return self.vector_store.index.ntotal == 0

    def save_index(self):
        """
        Saves the FAISS index to disk.
        """
        if self.vector_store:
            self.vector_store.save_local(VECTOR_STORE_PATH)

# Global instance
vector_store_manager = VectorStoreManager()
