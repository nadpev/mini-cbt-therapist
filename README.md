# Mini CBT Coach — Privacy‑First Journaling & Insights

A minimal cognitive behavioral therapy (CBT) journaling app. Log your mood and short notes,
then get simple, private insights: trends, frequent tags, and gentle suggestions.

> ⚠️ This app is **not** a medical device and does not provide medical advice.

## ✨ Features (MVP)
- Email/password auth (JWT)
- Journal entries with mood (1–5), note, tags
- Insights: mood trend, top tags, journaling streaks
- Local-first friendly (SQLite by default)
- Simple, clean UI (React + Tailwind)

## 🧱 Tech Stack
- **Frontend:** React + Vite + TypeScript + Tailwind + Recharts
- **Backend:** FastAPI + SQLModel (SQLite) + Passlib + python-jose
- **Packaging:** Docker (api & web) + docker-compose

## 🚀 Quick Start (Local Dev without Docker)

### 1) Backend
```bash
cd api
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# Copy env example and edit as needed
cp .env.example .env

# Run DB migrations (create tables) automatically on first start
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend
```bash
cd web
npm install
cp .env.example .env
npm run dev  # starts Vite dev server at http://localhost:5173
```

### 3) Login/Register
- Open http://localhost:5173
- Create an account on the Register page
- Start journaling on the Journal page
- See Insights on the Insights page

## 🐳 One-Command Run (Docker)

```bash
docker-compose up --build
```
- Frontend: http://localhost:5173
- Backend:  http://localhost:8000
- API docs: http://localhost:8000/docs

## 🧪 Basic Endpoints
- `POST /auth/register` — create user
- `POST /auth/login` — get JWT
- `GET /me` — current user
- `POST /entries` — create entry
- `GET /entries` — list entries
- `GET /insights/summary` — computed insights

## 🔐 Environment
See `.env.example` files in `/api` and `/web`. For dev you can keep defaults.

## 📦 Project Structure
```
mini-cbt-coach/
  README.md
  docker-compose.yml
  api/
    app.py
    database.py
    models.py
    auth.py
    deps.py
    routers/
      auth.py
      entries.py
      insights.py
    services/
      analytics.py
    requirements.txt
    .env.example
  web/
    index.html
    package.json
    tsconfig.json
    vite.config.ts
    tailwind.config.js
    postcss.config.js
    .env.example
    src/
      main.tsx
      App.tsx
      styles.css
      lib/api.ts
      lib/auth.ts
      components/
        Navbar.tsx
        MoodPicker.tsx
        EntryCard.tsx
        Loading.tsx
      pages/
        Login.tsx
        Register.tsx
        Journal.tsx
        Insights.tsx
  infra/
    Dockerfile.api
    Dockerfile.web
```

## 🗺️ Roadmap
- [ ] Export PDF of monthly summary
- [ ] Client-side encryption for notes
- [ ] Reminders & streaks widget
- [ ] Offline-first with service worker

## 📝 License
MIT
