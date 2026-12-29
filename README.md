# CSE343 Lab 10 — Docker, Railway & GitHub Actions

A clean full-stack Task Manager (Express + MongoDB + React/Vite) built for **CSE343 Web Development — Lab 10**.

## Student Info
- **Name:** Tasneem Mohamed Shaban
- **ID:** 24P0443

## Features
- **Backend (`server/`)**: Express REST API with `/api/health` and `/api/todos` CRUD endpoints, reading `PORT` and `MONGO_URI` from environment variables and listening on `0.0.0.0`.
- **Docker**: `server/Dockerfile` containerizes the backend on port `5000`.
- **Docker Compose**: `compose.yaml` orchestrates `backend` + `mongo` (`mongo:7`) with persistent volume `mongo-data`.
- **Testing & CI**: Jest + Supertest `/api/health` test (`server/tests/app.test.js`) and GitHub Actions workflow (`.github/workflows/ci.yml`) running `npm ci`, `npm test`, and `docker build`.
- **Frontend (`client/`)**: React + Vite UI with `client/Dockerfile` (multi-stage build served with Nginx).

## Quick Start

### 1. Run Backend Container
```bash
cd server
docker build -t web-lab10-backend .
docker run -p 5000:5000 --env-file .env web-lab10-backend
```

### 2. Run Backend + MongoDB with Docker Compose
```bash
docker compose up --build
```

### 3. Run Tests
```bash
cd server
npm install
npm test
```
