from collections import Counter, defaultdict
from datetime import datetime
from typing import List, Dict, Any
from statistics import mean

def summarize(entries: List[dict]) -> Dict[str, Any]:
    if not entries:
        return {
            "avg_mood": 0.0,
            "days_logged": 0,
            "streak_days": 0,
            "tag_counts": {},
            "mood_by_day": [],
            "suggestions": ["Start logging your mood to see insights ❤️"]
        }
    # Group mood by date (UTC date string)
    mood_by_date = defaultdict(list)
    for e in entries:
        dt = e["created_at"]
        if isinstance(dt, str):
            dt = datetime.fromisoformat(dt.replace("Z", "+00:00"))
        date_key = dt.date().isoformat()
        mood_by_date[date_key].append(e["mood"])

    mood_by_day = sorted(
        [{"date": d, "avg_mood": round(mean(v), 2), "count": len(v)} for d, v in mood_by_date.items()],
        key=lambda x: x["date"]
    )
    avg_mood_all = round(mean([e["mood"] for e in entries]), 2)
    days_logged = len(mood_by_day)

    # Streak (consecutive days ending today)
    dates_sorted = [datetime.fromisoformat(d["date"]) for d in [ {"date": x["date"]} for x in mood_by_day ]]
    streak = 0
    if dates_sorted:
        today = dates_sorted[-1]
        prev = today
        streak = 1
        for d in reversed(dates_sorted[:-1]):
            if (prev.date() - d.date()).days == 1:
                streak += 1
                prev = d
            else:
                break

    # Tag counts
    tags = []
    for e in entries:
        tags.extend(e.get("tags") or [])
    tag_counts = dict(Counter(tags).most_common(10))

    # Lightweight suggestion engine
    suggestions = []
    if avg_mood_all <= 2.5:
        suggestions.append("Try a 3–5 minute box breathing exercise.")
    if "work" in tag_counts:
        suggestions.append("Consider a 25-minute focus block with a short walk afterwards.")
    if "sleep" in tag_counts:
        suggestions.append("Set a consistent bedtime and reduce screens 1 hour before sleep.")
    if streak >= 3:
        suggestions.append(f"Nice streak of {streak} days! Keep going.")
    if not suggestions:
        suggestions.append("Great work logging — review your tags to spot patterns.")

    return {
        "avg_mood": avg_mood_all,
        "days_logged": days_logged,
        "streak_days": streak,
        "tag_counts": tag_counts,
        "mood_by_day": mood_by_day,
        "suggestions": suggestions
    }
