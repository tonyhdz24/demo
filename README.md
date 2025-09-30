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

- Backend runs at [http://localhost:8000](http://localhost:8000)  
- Frontend runs at [http://localhost:3000](http://localhost:3000)

---

## ✅ Continuous Integration

- On every **push** or **PR to `main`**, GitHub Actions will:
  - Build backend & frontend
  - Run tests
- Workflow file: `.github/workflows/ci.yml`

Check results in the **Actions** tab on GitHub.

---

## 📂 Project Structure

``` text
Backend/                    # Python backend code
Frontend/                   # TypeScript frontend code
build.sh                    # Build backend + frontend
test.sh                     # Run tests
clean.sh                    # Remove artifacts
docker-compose.yml
.github/workflows/ci.yml    # GitHub Actions workflow
```
