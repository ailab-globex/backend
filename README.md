# globex backend

Made-up backend for the AI-Lab sandbox spike, customer "Globex". No real data and no secrets.

- `docker compose up`: Postgres and the API on port 3000 (`/api/health`, `/api/hello`, `/api/orders`).
- `npm install && npm test`: a Testcontainers test against a throwaway Postgres; needs Docker.

The database password in `compose.yaml` is a local placeholder for a throwaway container.
