#!/bin/bash

# Setup script for thumbnail-generator project
# Usage: bash setup.sh

set -e

echo "🚀 Setting up AI YouTube Thumbnail Generator..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check for Python
echo -e "${BLUE}[1/6]${NC} Checking Python installation..."
if ! command -v python3 &> /dev/null; then
    echo "Python 3 is not installed. Please install Python 3.9+"
    exit 1
fi
PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
echo -e "${GREEN}✓${NC} Python $PYTHON_VERSION found"

# Check for Node.js
echo -e "${BLUE}[2/6]${NC} Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 16+"
    exit 1
fi
NODE_VERSION=$(node --version)
echo -e "${GREEN}✓${NC} Node.js $NODE_VERSION found"

# Setup backend
echo -e "${BLUE}[3/6]${NC} Setting up backend..."
cd backend
python3 -m venv venv

# Activate venv based on OS
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

pip install --upgrade pip
pip install -r requirements.txt
echo -e "${GREEN}✓${NC} Backend setup complete"
cd ..

# Setup frontend
echo -e "${BLUE}[4/6]${NC} Setting up frontend..."
cd frontend
npm install
echo -e "${GREEN}✓${NC} Frontend setup complete"
cd ..

# Setup environment files
echo -e "${BLUE}[5/6]${NC} Creating environment files..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${GREEN}✓${NC} Created .env from .env.example"
else
    echo -e "${GREEN}✓${NC} .env already exists"
fi

if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
fi

# Create necessary directories
echo -e "${BLUE}[6/6]${NC} Creating directories..."
mkdir -p backend/generated_images backend/logs
echo -e "${GREEN}✓${NC} Directories created"

echo ""
echo -e "${GREEN}✨ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Edit .env and add your OpenAI API key"
echo "2. Start backend:  cd backend && source venv/bin/activate && python main.py"
echo "3. Start frontend: cd frontend && npm run dev"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:8000"
