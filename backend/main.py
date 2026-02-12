from fastapi import FastAPI, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import crud, models, schemas, database
from database import engine, get_db
import uvicorn

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="OpenBoard API")

from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to OpenBoard API"}

# Posts
@app.get("/api/v1/posts", response_model=List[schemas.Post])
async def read_posts(
    page: int = 1,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    limit = 15
    skip = (page - 1) * limit
    return crud.get_posts(db, skip=skip, limit=limit, search=search)

@app.post("/api/v1/posts", response_model=schemas.Post)
async def create_post(post: schemas.PostCreate, db: Session = Depends(get_db)):
    return crud.create_post(db=db, post=post)

@app.get("/api/v1/posts/{id}", response_model=schemas.PostDetail)
async def read_post(id: int, db: Session = Depends(get_db)):
    db_post = crud.get_post(db, post_id=id)
    if db_post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    return db_post

@app.patch("/api/v1/posts/{id}", response_model=schemas.Post)
async def update_post(id: int, post: schemas.PostUpdate, db: Session = Depends(get_db)):
    result = crud.update_post(db=db, post_id=id, post=post)
    if result is None:
        raise HTTPException(status_code=404, detail="Post not found")
    if result == "invalid_password":
        raise HTTPException(status_code=403, detail="Invalid password")
    return result

@app.delete("/api/v1/posts/{id}")
async def delete_post(id: int, password: schemas.PostUpdate, db: Session = Depends(get_db)):
    # Reusing PostUpdate for password check
    result = crud.delete_post(db=db, post_id=id, password=password.password)
    if result is None:
        raise HTTPException(status_code=404, detail="Post not found")
    if result == "invalid_password":
        raise HTTPException(status_code=403, detail="Invalid password")
    return {"message": "Successfully deleted"}

# Comments
@app.post("/api/v1/posts/{id}/comments", response_model=schemas.Comment)
async def create_comment(id: int, comment: schemas.CommentCreate, db: Session = Depends(get_db)):
    return crud.create_comment(db=db, post_id=id, comment=comment)

@app.delete("/api/v1/comments/{id}")
async def delete_comment(id: int, password: schemas.CommentCreate, db: Session = Depends(get_db)):
    # Reusing CommentCreate for password check (actually we only need password)
    result = crud.delete_comment(db=db, comment_id=id, password=password.password)
    if result is None:
        raise HTTPException(status_code=404, detail="Comment not found")
    if result == "invalid_password":
        raise HTTPException(status_code=403, detail="Invalid password")
    return {"message": "Successfully deleted"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
