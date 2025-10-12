#!/usr/bin/env bash
set -e

echo "=== Building Backend (Python) ==="
cd backend

# Ensure venv creation always finishes before activation
echo "Creating virtual environment..."
python -m venv venv
if [ ! -d "venv/bin" ]; then
  echo "❌ Virtual environment creation failed"
  exit 1
fi

source venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
deactivate
cd ..

echo "=== Building Frontend (TypeScript) ==="
cd frontend
npm install
npm run build
cd ..

echo "Build complete."
