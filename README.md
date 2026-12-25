# 200 TOUSI Command Center

Control plane for the 25 TOUSI agents: agent status, assigned tasks, stats and logs.

Express REST API backend with a JSON file store (`data.json`, auto-created with seed data on first run). No external database required. The frontend in `public/` is served by the same server.

## Run

```bash
npm install
npm start
```

The server listens on `process.env.PORT` (default `3000`). Open `http://localhost:3000` for the frontend.

## API Endpoints

- `GET /health` - health check
- `GET /api/agents` - list all 25 seeded TOUSI agents (supports `?status=`)
- `GET /api/agents/:id` - get one agent
- `PATCH /api/agents/:id/status` - set agent status: online, offline, busy, idle
- `GET /api/tasks` - list tasks, newest first (supports `?status=` and `?agentId=`)
- `POST /api/tasks` - create task (title required; optional agentId assignment, status, priority)
- `GET /api/tasks/:id` - get one task
- `PUT /api/tasks/:id` - update task
- `PATCH /api/tasks/:id` - partially update task, for example reassign or change status
- `DELETE /api/tasks/:id` - delete task
- `GET /api/stats` - total agents, agents online, agents by status, tasks by status, total logs
- `GET /api/logs` - list logs, newest first (supports `?level=`, `?agentId=`, `?limit=`)
- `POST /api/logs` - add log entry (message required; level: info, warn, error, debug)

## Notes

- Task status values: pending, in-progress, done, failed. Priority values: low, medium, high, critical.
- Responses use `{ "data": ... }` on success and `{ "error": "..." }` with a proper HTTP status code on failure.
- `data.json` and `node_modules` are gitignored. Delete `data.json` to reset to seed data.

Built by MITHAIGHAR TOUFIQ
