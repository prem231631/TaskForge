# TaskForge

**A full-stack team collaboration and task management platform.**

TaskForge is a web-based application that helps teams organize their work through collaborative workspaces, task management, Kanban boards, notifications, and activity tracking.

It features a React frontend, a FastAPI backend, and a PostgreSQL database, with authentication and workspace-based access control.

<p align="center">
  <strong>Live Application</strong><br />
  <a href="https://taskforge-fawn.vercel.app">https://taskforge-fawn.vercel.app</a>
</p>

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Security](#security)

---

## Features

### Authentication and Account Security
- User registration and login
- Email verification
- Resend verification email
- JWT-based authentication
- Protected application routes
- Password security and account management

### Workspace Management
- Create and manage workspaces
- Workspace membership management
- Workspace-based access control
- Owner-specific management permissions

### Task Management
- Create, view, update, and delete tasks
- Organize tasks within workspaces
- Kanban board interface
- Drag-and-drop task organization
- Task status and priority management
- Task filtering, sorting, and pagination

**Task statuses**
- `todo`
- `in_progress`
- `done`

**Task priorities**
- `low`
- `medium`
- `high`

### Collaboration
- Personal notifications
- Unread notification counts
- Notification read-status management
- Workspace activity history

### User Experience
- Dashboard overview
- Profile management
- Light and dark themes
- Responsive application layout
- Dedicated authentication and dashboard layouts

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Routing | React Router |
| Drag and Drop | dnd-kit |
| HTTP Client | Axios |
| Icons | Lucide React |
| Styling | CSS |
| Backend | Python, FastAPI |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Database | PostgreSQL 16 |
| Authentication | JWT, Argon2 password hashing |
| Rate Limiting | SlowAPI |
| Email Delivery | Resend API |
| Containerization | Docker, Docker Compose |
| Backend Testing | Pytest, HTTPX |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Neon |

---

## Architecture

TaskForge follows a separated frontend and backend architecture.

```text
                 ┌──────────────────────┐
                 │      React UI        │
                 │   React + Vite       │
                 └──────────┬───────────┘
                            │
                            │ HTTP / REST API
                            ▼
                 ┌──────────────────────┐
                 │     FastAPI API      │
                 │ Authentication       │
                 │ Workspaces           │
                 │ Tasks                │
                 │ Notifications        │
                 │ Activity             │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │     PostgreSQL       │
                 │   SQLAlchemy ORM     │
                 └──────────────────────┘
```

The backend exposes REST API endpoints, while the frontend communicates with those endpoints through Axios.

Alembic manages database schema migrations.

---

## Project Structure

```text
TaskForge/
│
├── backend/
│   ├── alembic/
│   │   └── versions/
│   │
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   ├── alembic.ini
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── routes/
│   │
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Git
- Docker Desktop
- Docker Compose

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd TaskForge
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Configure Environment Variables

Create your local environment file from the example:

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

Open `.env` and configure the required values.

Docker Compose requires these variables:

- `POSTGRES_PASSWORD`
- `DOCKER_DATABASE_URL`

The current `.env.example` does not include `DOCKER_DATABASE_URL`, so add it manually.

Example format:

```env
DOCKER_DATABASE_URL=postgresql+psycopg://taskforge_user:YOUR_PASSWORD@db:5432/taskforge_db
```

Use the same database username, password, and database name configured in the other PostgreSQL variables.

Keep your actual `.env` file private. Never commit secrets or production credentials.

### 3. Create the Docker Volume

The Compose configuration uses an external PostgreSQL volume.

Create it before starting the services:

```bash
docker volume create taskforge_taskforge_postgres_data
```

### 4. Build and Start the Application

```bash
docker compose up --build -d
```

Check the running containers:

```bash
docker compose ps
```

### 5. Run Database Migrations

Apply the database migrations:

```bash
docker compose exec backend alembic upgrade head
```

### 6. Access the Application

| Service | Local URL |
|---|---|
| Frontend | http://localhost:8082 |
| Backend API | http://localhost:8001 |
| Swagger API Docs | http://localhost:8001/docs |
| ReDoc | http://localhost:8001/redoc |
| Health Check | http://localhost:8001/health |

To stop the application:

```bash
docker compose down
```

The PostgreSQL data volume is retained when containers are stopped.

---

## Environment Variables

The root `.env.example` defines the main application and database configuration.

| Variable | Purpose |
|---|---|
| `APP_NAME` | Application name |
| `APP_ENV` | Application environment |
| `DEBUG` | Debug configuration |
| `POSTGRES_DB` | PostgreSQL database name |
| `POSTGRES_USER` | PostgreSQL username |
| `POSTGRES_PASSWORD` | PostgreSQL password |
| `POSTGRES_HOST` | Database host |
| `POSTGRES_PORT` | Database port |
| `BACKEND_HOST` | Backend host configuration |
| `BACKEND_PORT` | Backend port configuration |
| `DATABASE_URL` | Database connection URL |
| `JWT_SECRET_KEY` | JWT signing secret |
| `JWT_ALGORITHM` | JWT signing algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Access-token lifetime |
| `VITE_API_BASE_URL` | Frontend API base URL |
| `DOCKER_DATABASE_URL` | Database URL used by the Docker backend |

For production email verification, configure the Resend API credentials and sender address in the backend hosting environment. Configure the frontend base URL and allowed origins to match the deployed application.

Never publish actual API keys, database credentials, or JWT secrets.

---

## API Documentation

TaskForge provides a REST API powered by FastAPI.

### Main API Areas

| Area | Responsibilities |
|---|---|
| Authentication | Registration, login, account information, email verification |
| Workspaces | Workspace creation, retrieval, and membership management |
| Tasks | Task CRUD, filtering, sorting, and pagination |
| Notifications | Notification retrieval and read-status management |
| Activity | Workspace activity history |
| Health | Application availability checks |

### Authentication Flow

1. Register an account using `POST /auth/register`.
2. Verify the account through the email verification flow.
3. Log in using `POST /auth/login`.
4. Use the returned access token for protected API requests.
5. Access authenticated endpoints using a Bearer token.

### Interactive Documentation

FastAPI automatically generates API documentation:

- Swagger UI: `/docs`
- ReDoc: `/redoc`
- OpenAPI schema: `/openapi.json`

For the deployed backend, visit:

https://taskforge-backend-ovkw.onrender.com/docs

---

## Testing

The backend includes automated tests covering core application functionality.

Test coverage areas include:

- Authentication
- Password security
- Workspace management
- Task management
- Task filtering and pagination
- Notifications
- Notification events
- Activity history
- CORS configuration
- Rate limiting
- Exception handling
- Security headers

### Run Backend Tests

From the backend directory:

```bash
python -m pytest tests -v
```

The latest recorded test run completed with:

**131 passed, 9 warnings.**

---

## Deployment

TaskForge uses separate hosting services for the frontend, backend, and database.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| PostgreSQL Database | Neon |
| Email Delivery | Resend |

### Live Links

- **Application:** https://taskforge-fawn.vercel.app
- **Backend API:** https://taskforge-backend-ovkw.onrender.com
- **API Documentation:** https://taskforge-backend-ovkw.onrender.com/docs

---

## Security

Security considerations implemented in TaskForge include:

- JWT-based authentication
- Argon2 password hashing
- Protected API endpoints
- Workspace membership authorization
- Rate limiting
- CORS configuration
- Centralized exception handling
- Security response headers
- Environment-based configuration
- Email verification

Sensitive configuration values are kept outside the source code.

---

## Project Status

**Deployed and functional.**

TaskForge has a deployed frontend and backend, a hosted PostgreSQL database, and an automated backend test suite.

---

## License

No license has been specified yet. All rights remain with the repository owner unless a license is added.