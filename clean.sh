#!/usr/bin/env bash
set -e

echo "=== Cleaning Backend ==="
rm -rf backend/__pycache__ backend/*.egg-info backend/venv

echo "=== Cleaning Frontend ==="
rm -rf frontend/node_modules frontend/dist

echo "=== Cleaning Global Artifacts ==="
rm -rf .pytest_cache coverage htmlcov

echo "Clean complete."
