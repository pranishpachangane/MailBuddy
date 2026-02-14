from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from db.database import get_db
from models import Email
from utils.vector_store import vector_store_manager

router = APIRouter(
    prefix="/search",
    tags=["Search"]
)

@router.get("", response_model=list[dict])
async def search_emails(
    query: str = Query(..., min_length=1, description="Natural language search query"),
    user_id: str = Query(..., description="User ID to filter results"),
    limit: int = Query(5, ge=1, le=20),
    threshold: float = Query(0.60, ge=0.0, le=1.0, description="Minimum relevance score (0-1)"),
    db: Session = Depends(get_db)
):
    """
    Performs a semantic search on emails using the vector store.
    """
    try:
        # Search the vector store
        # vector_store_manager is a global instance
        # Fetch slightly more to account for filtering
        results = vector_store_manager.search_emails(query, k=limit * 2)
        
        final_results = []
        for res in results:
            email_id = res.get("id")
            score = res.get("score") # FAISS L2 Distance (lower is better, >= 0)
            
            # Convert L2 distance to Relevance Score (0 to 1, higher is better)
            # 1 / (1 + score) is a common way to normalize distance
            relevance = 1 / (1 + score)
            
            # Filter low relevance results (Noise reduction)
            if relevance < threshold:
                continue

            # Fetch full email from DB to ensure it exists and belongs to the user
            email = db.query(Email).filter(Email.id == email_id, Email.user_id == user_id).first()
            
            if email:
                final_results.append({
                    "id": email.id,
                    "subject": email.subject,
                    "sender": email.sender,
                    "snippet": email.body_text[:200] if email.body_text else "",
                    "date": email.date,
                    "relevance_score": relevance
                })
        
        # Sort by relevance desc and limit
        final_results.sort(key=lambda x: x["relevance_score"], reverse=True)
        return final_results[:limit]

    except Exception as e:
        print(f"Search error: {e}")
        raise HTTPException(status_code=500, detail=f"Search failed: {str(e)}")
