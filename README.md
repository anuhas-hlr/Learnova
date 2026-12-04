# Learnova

**Learn Smarter. Grow Further.**

AI-powered educational platform for school and university students (English and Sinhala support).

## Project Structure

- `frontend/` — React + TypeScript + Vite + Tailwind CSS
- `backend/` — Python + FastAPI + Pydantic

## Phase 1 Local Setup

### Backend
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```powershell
cd frontend
npm install
npm run dev
```
