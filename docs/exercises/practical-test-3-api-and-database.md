# Practical Test 3 — REST API & Database Design Exercise

This standalone design document covers **sections 10.4 (Node.js & Backend)**, **10.5 (Databases)**, and **11 (Practical Test 3)** of [`React_Monorepo_Design_System_Engineering_Guide.md`](../../React_Monorepo_Design_System_Engineering_Guide.md) without adding an unnecessary runtime backend inside the Design System monorepo.

## 1. Domain & Entity Relationships (PostgreSQL)

Entities: `users`, `roles`, `user_roles` (many-to-many), `projects`, and `tasks`.

```mermaid
erDiagram
  USERS ||--o{ USER_ROLES : has
  ROLES ||--o{ USER_ROLES : grants
  USERS ||--o{ PROJECTS : owns
  PROJECTS ||--o{ TASKS : contains
  USERS ||--o{ TASKS : assigned_to

  USERS {
    uuid id PK
    text email UK
    text full_name
    text password_hash
    timestamptz created_at
  }
  ROLES {
    smallint id PK
    text name UK
  }
  USER_ROLES {
    uuid user_id PK, FK
    smallint role_id PK, FK
  }
  PROJECTS {
    uuid id PK
    uuid owner_id FK
    text name
    text status
    timestamptz created_at
  }
  TASKS {
    uuid id PK
    uuid project_id FK
    uuid assignee_id FK
    text title
    text status
    text priority
    timestamptz due_at
    timestamptz created_at
    timestamptz updated_at
  }
```

### Key Schema (Normalized to 3NF)

```sql
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  full_name text NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE roles (
  id smallint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE CHECK (name IN ('admin', 'editor', 'viewer'))
);

CREATE TABLE user_roles (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id smallint NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  PRIMARY KEY (user_id, role_id)
);

CREATE TABLE projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  name text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  assignee_id uuid REFERENCES users(id) ON DELETE SET NULL,
  title text NOT NULL CHECK (char_length(title) BETWEEN 2 AND 140),
  status text NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes matched to real query filters & sorts (each adds write overhead on INSERT/UPDATE)
CREATE INDEX idx_projects_owner_status ON projects (owner_id, status);
CREATE INDEX idx_tasks_project_status_created ON tasks (project_id, status, created_at DESC);
CREATE INDEX idx_tasks_assignee_status ON tasks (assignee_id, status) WHERE assignee_id IS NOT NULL;
```

### Example Queries (`INNER JOIN` vs `LEFT JOIN`)

```sql
-- Active tasks with assigned user name (LEFT JOIN keeps unassigned tasks)
SELECT t.id, t.title, t.status, p.name AS project_name, u.full_name AS assignee
FROM tasks t
INNER JOIN projects p ON p.id = t.project_id
LEFT JOIN users u ON u.id = t.assignee_id
WHERE t.project_id = $1
  AND ($2::text IS NULL OR t.status = $2)
ORDER BY t.created_at DESC
LIMIT $3 OFFSET $4;
```

### Transactions & ACID Example

Creating a project and assigning its initial task atomically:

```sql
BEGIN;
  INSERT INTO projects (owner_id, name) VALUES ($1, $2) RETURNING id;
  INSERT INTO tasks (project_id, assignee_id, title) VALUES ($3, $1, 'Initial setup');
COMMIT;
```

If either `INSERT` violates a constraint (or fails mid-way), `ROLLBACK` restores the previous consistent state (Atomicity & Consistency).

---

## 2. REST API Contract

| Method | Endpoint | Auth / Role | Purpose | Status Codes |
|---|---|---|---|---|
| `POST` | `/api/v1/auth/login` | Public | Verify credentials, issue short-lived token | `200`, `400`, `401`, `429` |
| `GET` | `/api/v1/projects` | Authenticated | List accessible projects (`page`, `pageSize`, `status`) | `200`, `401` |
| `POST` | `/api/v1/projects` | `admin` / `editor` | Create project (validated body) | `201`, `400`, `401`, `403` |
| `GET` | `/api/v1/projects/:id/tasks` | Project member | Filterable, paginated tasks (`status`, `priority`, `q`) | `200`, `401`, `403`, `404` |
| `POST` | `/api/v1/projects/:id/tasks` | `admin` / `editor` | Create task inside project | `201`, `400`, `401`, `403`, `404` |
| `PATCH` | `/api/v1/tasks/:id` | `admin` / `editor` | Partial update (status, priority, assignee) | `200`, `400`, `401`, `403`, `404` |
| `DELETE` | `/api/v1/tasks/:id` | `admin` | Remove task | `204`, `401`, `403`, `404` |

### Pagination & Validation Envelope

```json
{
  "data": [
    { "id": "…", "title": "Audit exports", "status": "in_progress", "priority": "high" }
  ],
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 42,
    "totalPages": 3
  }
}
```

### Consistent Error Shape (No Stack Traces in Production)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request payload.",
    "details": [{ "field": "title", "reason": "Must be between 2 and 140 characters." }],
    "requestId": "req_01J…"
  }
}
```

### Security & Middleware Checklist

- Input validation at the HTTP boundary (never trust TypeScript types at runtime).
- Parameterized SQL queries only (prevents SQL injection).
- `authentication` middleware verifies identity (`401`); `authorization` middleware checks role and resource ownership (`403`).
- Rate limiting (`429`), CORS allowlist, security headers, and secrets loaded strictly from environment variables.
