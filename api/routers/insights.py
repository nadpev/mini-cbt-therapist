from typing import List
from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from ..database import get_session
from ..models import Entry, InsightsSummary
from ..deps import get_current_user
from ..models import User
from ..services.analytics import summarize

router = APIRouter()

@router.get("/summary", response_model=InsightsSummary)
def insights_summary(session: Session = Depends(get_session), user: User = Depends(get_current_user)):
    rows = session.exec(select(Entry).where(Entry.user_id == user.id)).all()
    # Convert to dicts safe for analytics function
    data = []
    for r in rows:
        data.append({"mood": r.mood, "note": r.note, "tags": r.tags, "created_at": r.created_at.isoformat()})
    summary = summarize(data)
    return summary
