from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from db.database import get_db
import models
import schemas

router = APIRouter(
    prefix="/categories",
    tags=["Categories"]
)

@router.get("", response_model=List[schemas.CategoryResponse])
async def get_categories(user_id: str, db: Session = Depends(get_db)):
    categories = db.query(models.Category).filter(models.Category.user_id == user_id).all()
    # If no categories exist for user, create defaults
    if not categories:
        defaults = [
            {"name": "Personal", "color": "#3B82F6", "is_default": True}, # Blue
            {"name": "Work", "color": "#EF4444", "is_default": True},     # Red
            {"name": "Newsletter", "color": "#10B981", "is_default": True}, # Green
            {"name": "Spam", "color": "#6B7280", "is_default": True},       # Gray
            {"name": "Other", "color": "#F59E0B", "is_default": True},      # Amber
        ]
        new_cats = []
        for cat in defaults:
            db_cat = models.Category(
                user_id=user_id,
                name=cat["name"],
                color=cat["color"],
                is_default=cat["is_default"]
            )
            db.add(db_cat)
            new_cats.append(db_cat)
        db.commit()
        for cat in new_cats:
            db.refresh(cat)
        return new_cats
        
    return categories

@router.post("", response_model=schemas.CategoryResponse)
async def create_category(category: schemas.CategoryCreate, user_id: str, db: Session = Depends(get_db)):
    # Check if exists
    existing = db.query(models.Category).filter(
        models.Category.user_id == user_id,
        models.Category.name == category.name
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Category already exists")
    
    db_cat = models.Category(
        user_id=user_id,
        name=category.name,
        color=category.color,
        is_default=False
    )
    db.add(db_cat)
    db.commit()
    db.refresh(db_cat)
    return db_cat

@router.put("/{category_id}", response_model=schemas.CategoryResponse)
async def update_category(category_id: int, category: schemas.CategoryUpdate, user_id: str, db: Session = Depends(get_db)):
    db_cat = db.query(models.Category).filter(
        models.Category.id == category_id,
        models.Category.user_id == user_id
    ).first()
    
    if not db_cat:
        raise HTTPException(status_code=404, detail="Category not found")
        
    if db_cat.is_default:
        raise HTTPException(status_code=400, detail="Cannot edit default categories")
        
    db_cat.name = category.name
    db_cat.color = category.color
    db.commit()
    db.refresh(db_cat)
    return db_cat

@router.delete("/{category_id}")
async def delete_category(category_id: int, user_id: str, db: Session = Depends(get_db)):
    db_cat = db.query(models.Category).filter(
        models.Category.id == category_id,
        models.Category.user_id == user_id
    ).first()
    
    if not db_cat:
        raise HTTPException(status_code=404, detail="Category not found")
        
    if db_cat.is_default:
        raise HTTPException(status_code=400, detail="Cannot delete default categories")
    
    db.delete(db_cat)
    db.commit()
    return {"message": "Category deleted"}
