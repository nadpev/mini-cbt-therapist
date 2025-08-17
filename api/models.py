from datetime import datetime
from typing import Optional, List
from sqlmodel import SQLModel, Field, Relationship
from pydantic import EmailStr

class UserBase(SQLModel):
    email: EmailStr = Field(index=True, unique=True)
    name: str

class User(UserBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    hashed_password: str
    entries: List["Entry"] = Relationship(back_populates="user")

class UserPublic(UserBase):
    id: int

class UserCreate(SQLModel):
    email: EmailStr
    name: str
    password: str

class Token(SQLModel):
    access_token: str
    token_type: str = "bearer"

class EntryBase(SQLModel):
    mood: int = Field(ge=1, le=5, description="1-5")
    note: str
    tags: List[str] = []

class Entry(EntryBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow, index=True)
    user_id: int = Field(foreign_key="user.id")
    user: Optional[User] = Relationship(back_populates="entries")

class EntryCreate(EntryBase):
    pass

class EntryRead(EntryBase):
    id: int
    created_at: datetime

class InsightsSummary(SQLModel):
    avg_mood: float
    days_logged: int
    streak_days: int
    tag_counts: dict
    mood_by_day: list
    suggestions: list
