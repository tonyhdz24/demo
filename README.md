# Project Setup

This project has a **Python backend** and a **TypeScript frontend**.  
We now have build/test scripts, Docker support, and CI with GitHub Actions.

---

## 🚀 Local Development

### Requirements

- Python 3.11+
- Node.js 20+
- npm
- Docker + Docker Compose (for containerized runs)

### Install & Build

```bash
./build.sh
```

This will:

- Create a Python virtual environment and install backend dependencies
- Install frontend dependencies and build the production bundle

## 🧠 Activating the Backend Environment

After the build completes, activate your local Python environment for development:

```bash
source backend/venv/bin/activate
```

### Run Tests

```bash
./test.sh
```

This runs:

- `pytest` for backend tests
- `npm test` for frontend tests

### Clean Project

```bash
./clean.sh
```

This removes build artifacts, caches, and dependencies.

---

## 🐳 Running with Docker

We use Docker Compose to run the backend and frontend in containers.

```bash
# Build images
docker compose build

# Start services
docker compose up

# Stop services
docker compose down
```

- Frontend (React/Vite + Nginx) → <http://localhost:3000>
- Backend (FastAPI + Uvicorn) → <http://localhost:8000>
  - Health check: {"message": "Backend is running!"}
  - Docs: <http://localhost:8000/docs>

## ✅ Continuous Integration

- On every **push** or **PR to `main`**, GitHub Actions will:
  - Build backend & frontend
  - Run tests
- Workflow file: `.github/workflows/ci.yml`

Check results in the **Actions** tab on GitHub.

---

## 📂 Project Structure

``` text
backend/                    # FastAPI backend
  └── main.py               # Entry point
  └── requirements.txt      # Backend dependencies
frontend/                   # React + Vite frontend
  └── src/                  # Frontend source code
  └── pages/Dashboard.tsx   # Dashboard stub page
build.sh                    # Build backend + frontend
test.sh                     # Run tests
clean.sh                    # Remove artifacts
docker-compose.yml          # Docker services
.github/workflows/ci.yml    # GitHub Actions workflow

```

## 🔑 Environment Variables

This project uses a .env file at the root. Example:

- Backend settings
  - PYTHONUNBUFFERED=1

- Fedora / RHEL (SELinux fix for volume mounts)
  - SELINUX_FIX=:Z

By default, SELINUX_FIX can be left empty. Fedora users with SELinux should set SELINUX_FIX=:Z so volume mounts work correctly.

## 🗄️ Local Database Setup (PostgreSQL via Docker)

Each team member will run their own local Postgres instance using Docker Compose. This ensures everyone has an isolated environment with the same configuration.

1. Prerequisites

Docker and Docker Compose installed

.env file present in the project root (not committed to GitHub)

2. Create your .env file

Copy the example file and fill in your own credentials:

```bash
cp .env.example .env
## 🌐 Development Notes

Frontend routing is set up using React Router.

/ → Landing page

/dashboard → Dashboard stub

Backend currently has a health check route (/).

Future work:

Add authentication & user roles

Connect frontend dashboard to backend APIs

Expand CI tests to cover integration
