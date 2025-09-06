# Task GraphQL + .NET + React Spectrum + Relay + Docker Compose

This project is a full-stack example including:

- **Backend**: ASP.NET Core + HotChocolate GraphQL + EF Core (SQLite)
  - Schema-first GraphQL with `TaskItem` (id, title, description, status)
  - Queries: `getAllTasks`
  - Mutations: `createTask`, `updateTaskStatus`
- **Frontend**: React + Adobe React Spectrum + Relay
  - Add tasks via form
  - Toggle task status between Pending/Completed
  - Display all tasks
- **Docker**: Multi-service setup with Docker Compose

---

## Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose
- Optionally [.NET 9 SDK](https://dotnet.microsoft.com/) and [Node.js 18+](https://nodejs.org/) for local dev

---

## Running with Docker Compose

From the project root:

```bash
docker-compose up --build
```

Services:

- Backend GraphQL API: [http://localhost:5000/graphql](http://localhost:5000/graphql)
- Frontend UI: [http://localhost:3000](http://localhost:3000)

The SQLite database persists in a Docker volume (`tasks_data`).

---

## Local Development

### Backend

```bash
cd backend/TaskGraphql
dotnet restore
dotnet run
```

Runs on http://localhost:5000/graphql by default.

### Frontend

```bash
cd frontend
npm install
npm start
```

Runs on http://localhost:5173.

---

## Project Structure

```
backend/TaskGraphql   # ASP.NET Core + EF Core + GraphQL backend
frontend/             # React + Relay + Adobe React Spectrum frontend
docker-compose.yml    # Orchestration
```

---

## Next Steps

- Add **Relay compiler** for real artifact generation (`yarn relay`).
- Switch to **SQL Server** instead of SQLite if desired.
- Add authentication, pagination, and validation for production use.

