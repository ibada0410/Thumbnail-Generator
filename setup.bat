@echo off
REM Setup script for Windows

setlocal enabledelayedexpansion

echo.
echo 🚀 Setting up AI YouTube Thumbnail Generator...
echo.

REM Check Python
echo [1/6] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed or not in PATH
    echo Please install Python 3.9+ from https://python.org
    pause
    exit /b 1
)
python --version
echo.

REM Check Node.js
echo [2/6] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed or not in PATH
    echo Please install Node.js 16+ from https://nodejs.org
    pause
    exit /b 1
)
node --version
echo.

REM Setup backend
echo [3/6] Setting up backend...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
pip install --upgrade pip
pip install -r requirements.txt
echo Backend setup complete
cd ..
echo.

REM Setup frontend
echo [4/6] Setting up frontend...
cd frontend
call npm install
echo Frontend setup complete
cd ..
echo.

REM Setup environment files
echo [5/6] Creating environment files...
if not exist .env (
    copy .env.example .env
    echo Created .env from .env.example
) else (
    echo .env already exists
)
if not exist backend\.env (
    copy backend\.env.example backend\.env
)
echo.

REM Create directories
echo [6/6] Creating directories...
if not exist backend\generated_images mkdir backend\generated_images
if not exist backend\logs mkdir backend\logs
echo Directories created
echo.

echo ✨ Setup complete!
echo.
echo Next steps:
echo 1. Edit .env and add your OpenAI API key
echo 2. Start backend:  cd backend ^& venv\Scripts\activate ^& python main.py
echo 3. Start frontend: cd frontend ^& npm run dev
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:8000
echo.
pause
