# base44_code — Local dev instructions

This workspace contains a small demo app (a simplified, partial snapshot) with a minimal backend and frontend scaffold added so you can run and explore the app locally.

Structure overview
- backend/ — minimal Express API serving the JSON files in `/entities` and a mock LLM endpoint
- frontend/ — Vite + React demo app that calls the backend APIs
- entities/ — JSON data files used by the backend

Quick start (Windows PowerShell)

1) Start the backend (in one terminal)

```powershell
cd d:\base44_code\backend
npm install
npm run dev
```

2) Start the frontend (in a second terminal)

```powershell
cd d:\base44_code\frontend
npm install
npm run dev
```

The frontend dev server runs on port 5173/5174 by default (Vite). The frontend talks to the backend at http://localhost:4000 by default.

If you want a single-step start script you can run each of the above in separate terminals or add your preferred task runner.
