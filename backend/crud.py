from sqlalchemy.orm import Session
import models, schemas
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password):
    return pwd_context.hash(password)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

# Post CRUD
def get_posts(db: Session, skip: int = 0, limit: int = 15, search: str = None):
    query = db.query(models.Post)
    if search:
        query = query.filter(
            (models.Post.title.contains(search)) | (models.Post.content.contains(search))
        )
    return query.order_by(models.Post.created_at.desc()).offset(skip).limit(limit).all()

def get_post(db: Session, post_id: int):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if post:
        post.view_count += 1
        db.commit()
        db.refresh(post)
    return post

def create_post(db: Session, post: schemas.PostCreate):
    hashed_password = get_password_hash(post.password)
    db_post = models.Post(
        title=post.title,
        content=post.content,
        author=post.author,
        password=hashed_password
    )
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

def update_post(db: Session, post_id: int, post: schemas.PostUpdate):
    db_post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not db_post:
        return None
    if not verify_password(post.password, db_post.password):
        return "invalid_password"
    
    if post.title:
        db_post.title = post.title
    if post.content:
        db_post.content = post.content
    
    db.commit()
    db.refresh(db_post)
    return db_post

def delete_post(db: Session, post_id: int, password: str):
    db_post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not db_post:
        return None
    if not verify_password(password, db_post.password):
        return "invalid_password"
    
    db.delete(db_post)
    db.commit()
    return True

# Comment CRUD
def create_comment(db: Session, post_id: int, comment: schemas.CommentCreate):
    hashed_password = get_password_hash(comment.password)
    db_comment = models.Comment(
        post_id=post_id,
        author=comment.author,
        content=comment.content,
        password=hashed_password
    )
    db.add(db_comment)
    db.commit()
    db.refresh(db_comment)
    return db_comment

def delete_comment(db: Session, comment_id: int, password: str):
    db_comment = db.query(models.Comment).filter(models.Comment.id == comment_id).first()
    if not db_comment:
        return None
    if not verify_password(password, db_comment.password):
        return "invalid_password"
    
    db.delete(db_comment)
    db.commit()
    return True
