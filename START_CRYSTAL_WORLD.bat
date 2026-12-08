
@echo off
title CRYSTAL WORLD - Project Launcher

echo ========================================
echo       CRYSTAL WORLD PROJECT
echo ========================================
echo.

echo Starting Django Backend...
start "CRYSTAL WORLD - BACKEND" cmd /k "cd /d C:\Users\Admin\Desktop\CRYSTAL\BACKEND\pro1 && call venv\Scripts\activate.bat && python manage.py runserver 127.0.0.1:8000"

timeout /t 3 /nobreak >nul

echo Starting React Frontend...
start "CRYSTAL WORLD - FRONTEND" cmd /k "cd /d C:\Users\Admin\Desktop\CRYSTAL\FRONTEND && npm run dev -- --host 127.0.0.1 --port 5173 --strictPort"

timeout /t 5 /nobreak >nul

echo Opening CRYSTAL WORLD...
start "" http://localhost:5173

echo.
echo CRYSTAL WORLD started.
