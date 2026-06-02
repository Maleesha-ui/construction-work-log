# Construction Site Work Log

A simple construction work log web application built with React + TypeScript, Express, and MongoDB.

## Stack

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- API client: Axios

## Why This Stack

**React + TypeScript + Vite**
- React provides a component-based architecture perfect for building interactive UIs
- TypeScript adds type safety, catching errors at compile time and improving code maintainability
- Vite offers fast development server and optimized production builds with modern tooling

**Express**
- Simple, lightweight, and widely-used Node.js framework
- Minimal boilerplate allows quick API development
- Extensive middleware ecosystem and community support
- Perfect for RESTful APIs with straightforward routing

**MongoDB + Mongoose**
- Flexible document schema ideal for evolving data models
- NoSQL approach simplifies data storage for this use case
- Mongoose provides schema validation and easy-to-use API for database operations
- Good performance for read-heavy applications like work logs

**Docker Compose**
- Ensures consistent development and production environments
- Simplifies deployment with containerization
- Easy orchestration of multiple services (frontend, backend, database)
- Volume persistence guarantees data survives container restarts

## Features

- List work log entries with date, work type, volume, unit, and performer
- Add new work entries with validation
- Delete entries
- Edit existing entries
- Filter entries by date range and sort by date
- Data stored in MongoDB

## Local setup

1. Install dependencies

```powershell
cd backend
npm install
cd ..\frontend
npm install
```

2. Create a backend `.env` file from the example

```powershell
copy ..\backend\.env.example ..\backend\.env
```

3. Start MongoDB locally or use Docker Compose.

4. Start backend and frontend

```powershell
cd backend
npm run dev
```

In a second terminal:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:4173` in your browser. The frontend talks to the backend API at `http://localhost:5000/api`.

## End-to-end tests

Install Playwright browsers:

```powershell
cd frontend
npx playwright install
```

Then run:

```powershell
npm run test:e2e
```

This test suite opens the app, adds an entry, verifies it appears, and deletes it.

## Docker Compose setup

To start the database, backend, and frontend together:

```powershell
docker compose up --build
```

Then open `http://localhost:4173` in your browser.

## API endpoints

- `GET /api/work-entries` — list entries, supports `?from=YYYY-MM-DD&to=YYYY-MM-DD&sort=latest|oldest`
- `POST /api/work-entries` — create a new entry
- `PUT /api/work-entries/:id` — update an entry
- `DELETE /api/work-entries/:id` — delete an entry

## Notes

- The project uses MongoDB for persistent storage.
- Frontend and backend are separate projects inside `frontend/` and `backend/`.
- The code is written in TypeScript on the frontend and organized with clear API services and reusable components.
