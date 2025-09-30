#!/usr/bin/env bash
set -e

echo "=== Testing Backend (Python) ==="
cd backend
source venv/bin/activate || python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
pytest --maxfail=1 --disable-warnings -q
deactivate
cd ..

echo "=== Testing Frontend (TypeScript) ==="
cd frontend
npm install
npm test -- --watchAll=false
cd ..

echo "Tests complete."
