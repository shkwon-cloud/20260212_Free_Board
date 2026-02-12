from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import List, Optional

class CommentBase(BaseModel):
    author: str
    content: str

class CommentCreate(CommentBase):
    password: str

class Comment(CommentBase):
    id: int
    post_id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class PostBase(BaseModel):
    title: str
    content: str
    author: str

class PostCreate(PostBase):
    password: str

class PostUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    password: str # Required for verification

class Post(PostBase):
    id: int
    view_count: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)

class PostDetail(Post):
    comments: List[Comment] = []
