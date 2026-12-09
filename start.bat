@echo off
where node >nul 2>&1
if errorlevel 1 (
  echo Error: Node.js is required on PATH to run IdeaForge Local.
  pause
  exit /b 1
)
echo Starting Smart Business Idea Generator...
echo.
start /B node server.js
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:3000
echo Server is running. Close this window to stop.
pause
