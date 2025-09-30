#!/usr/bin/env bash
set -e

echo "=== Building Backend (Python) ==="
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
deactivate
cd ..

echo "=== Building Frontend (TypeScript) ==="
cd frontend
npm install
npm run build
cd ..

echo "Build complete."
