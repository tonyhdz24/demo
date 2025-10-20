#!/usr/bin/env bash
set -e
echo "=== Building Backend ==="
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
deactivate
echo "=== Building Frontend ==="
cd ../frontend
npm install && npm run build
echo "Build complete."
