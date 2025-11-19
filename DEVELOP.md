# Developer Environment Setup

This guide explains how to set up and run the **FA25-16Proof** project locally for development and testing.

# ALL

Each teammate only needs to:
- Clone the repository. 
- Create a local .env file in project root using the .env.example file.
- Change Passwords accordingly in the newly created .env
- Run docker compose --env-file .env up -d --build.
- Develop and test entirely within Docker.


---

## 🧩 Global Settings

```bash
ENV=development
LOG_LEVEL=debug
TZ=America/Denver
```

---

## 🌐 Local Network Configuration

```bash
NETWORK_NAME=fa25net
NGINX_HTTP_PORT=8080
NGINX_HTTPS_PORT=8443
```

---

## 🐘 Local Backend Database

```bash
POSTGRES_USER=local_user
POSTGRES_PASSWORD=local_password
POSTGRES_DB=fa25_local
POSTGRES_HOST=db
POSTGRES_PORT=5432
```

## ⚙️ Backend Configuration

```
BACKEND_URL=http://localhost:8000
BACKEND_PORT=8000
```

## 🧱 Team Sandbox Backend (Optional Local Route)

```bash
TEAM_DB_USER=local_team
TEAM_DB_PASSWORD=local_team_pw
TEAM_DB_NAME=fa25_team_local
TEAM_DB_HOST=db
TEAM_DB_PORT=5432

TEAM_BACKEND_URL=http://localhost:8010
TEAM_BACKEND_PORT=8010
```
---

## 🖥️ Frontend Configuration

Create a `.env` file in the `frontend/` directory:

```bash
VITE_API_BASE_URL=http://localhost:8000
VITE_ENV=local
```

---

## 🚀 Run Commands (in order)


### Build and start all services (db, backend, frontend)
```bash
docker compose --env-file .env up -d --build
```

### View running containers

```bash
docker compose ps
```

### stop the stack cleanly

```bash
docker compose down
```


## 🧪 Verify Operation

- Backend → http://localhost:8000
- Frontend → http://localhost:3000
- Database → accessible inside Docker network as db:5432

---


## ⚙️ Running Alembic Migrations (Local Only)

Every developer can run Alembic migrations inside the backend container to ensure their schema matches the current models.

### 1️⃣ Enter the backend container

```bash
docker compose exec backend bash
```

### 2️⃣ Run migrations

```bash
alembic upgrade head
```

### 3️⃣ (Optional) Create a new migration if models changed
```bash
alembic revision --autogenerate -m "describe your schema change"
```
### 4️⃣ Exit the container
```bash
exit
```


## ✅ Quick Reset Commands

```bash
# Rebuild and refresh containers
docker compose down -v
docker compose --env-file .env up -d --build

# Inspect logs
docker compose logs -f backend
```

## Summary

| Service  | Port | Purpose           | Environment  |
| -------- | ---- | ----------------- | ------------ |
| Database | 5432 | Local Postgres    | Local Only   |
| Backend  | 8000 | FastAPI Backend   | Local        |
| Frontend | 3000 | React (Vite) App  | Local        |
| N8N      | —    | Remote Automation | Shared (AWS) |

---

## ⚠️ Additional Info

- All **Alembic upgrades for production** must be run by Sterling on AWS.  
- Developers should only run local migrations if testing schema changes.  
- Remote systems (n8n, AWS RDS, production backends) are **not part of local testing**.

## Admin Creation

```bash
curl -X POST "http://localhost:8000/auth/create-admin?email=YOUR_EMAIL&full_name=YOUR_NAME&password=YOUR_PASSWORD" \
  -H "secret: YOUR_ADMIN_CREATION_SECRET"
```
