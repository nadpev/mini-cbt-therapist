from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from ..database import get_session
from ..models import Entry, EntryCreate, EntryRead
from ..deps import get_current_user
from ..models import User

router = APIRouter()

@router.post("", response_model=EntryRead, status_code=201)
def create_entry(entry_in: EntryCreate, session: Session = Depends(get_session), user: User = Depends(get_current_user)):
    entry = Entry(**entry_in.model_dump(), user_id=user.id)
    session.add(entry)
    session.commit()
    session.refresh(entry)
    return entry

@router.get("", response_model=List[EntryRead])
def list_entries(
    limit: int = 50,
    offset: int = 0,
    session: Session = Depends(get_session),
    user: User = Depends(get_current_user),
):
    q = select(Entry).where(Entry.user_id == user.id).order_by(Entry.created_at.desc()).limit(limit).offset(offset)
    rows = session.exec(q).all()
    return rows

@router.delete("/{entry_id}", status_code=204)
def delete_entry(entry_id: int, session: Session = Depends(get_session), user: User = Depends(get_current_user)):
    entry = session.exec(select(Entry).where(Entry.user_id == user.id, Entry.id == entry_id)).first()
    if not entry:
        raise HTTPException(status_code=404, detail="Not found")
    session.delete(entry)
    session.commit()
    return
