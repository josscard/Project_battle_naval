@echo off
start cmd /k "cd backend && uvicorn main:app --reload"
timeout /t 3
start cmd /k "cd frontend && npm run dev"
timeout /t 2
start http://localhost:3000
