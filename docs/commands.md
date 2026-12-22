# DocMind: commands

Run everything from the `docmind` folder unless it says otherwise.

## Dev (your daily setup)

Install once: `npm run install:all`, then `cp .env.example .env` and fill it in (one root `.env` for every app).

### Everything at once

```bash
npm run dev
```

Starts Postgres + Redis (Docker), creates the tables and sample data, then starts the AI service, the API, the worker, the app and the public site. It installs the apps' packages on the first run. Ctrl+C stops the services (Postgres and Redis keep running: `npm run infra:down` stops them).
If your machine already uses port 5432 or 6379, set `POSTGRES_PORT` / `REDIS_PORT` and the two URLs in `.env`.
App: http://localhost:5180 · Site: http://localhost:5181 · API: http://localhost:4000 · AI: http://localhost:8000 (internal).

### Or one by one (one terminal each)

```bash
npm run infra:up      # Postgres + Redis
npm run dev:ai        # AI service
npm run dev:api       # API
npm run dev:worker    # processes uploaded documents; without it they stay "Queued"
npm run dev:app       # the product app
npm run dev:web       # the public site
```

Chat uses Ollama (`llama3.2`) by default, so make sure Ollama is running, or switch `LLM_*` in `.env` to OpenAI.

### Handy dev commands

```bash
npm run db:migrate     # apply new migrations to the dev database
npm run db:seed        # demo data (demo@docmind.dev / demo1234)
npm run typecheck      # app, site and API
npm test               # app unit tests, API tests, AI tests
npm run e2e            # Playwright end-to-end (needs Postgres + Redis running, no OpenAI key)
npm run build          # app and site
```

## Prod (Docker)

Setup once: `cd deploy && cp .env.prod.example .env.prod` and fill it in (see `docs/deploy.md`). Always pass `--env-file .env.prod`.
Dev and Docker both want the API port 4000, so stop `npm run dev` first, or set `API_PORT` in `.env.prod`.

### On your machine (trial)

```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml up -d --build
```

Open http://localhost:3000 (the app) or http://localhost:3001 (the site). It has its own empty database, so register a new account.

### On a server (with HTTPS)

```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml --profile proxy up -d --build
```

### Day-to-day

```bash
# status
docker compose --env-file .env.prod -f docker-compose.prod.yml ps

# logs
docker compose --env-file .env.prod -f docker-compose.prod.yml logs -f api worker ai

# stop (keeps data)
docker compose --env-file .env.prod -f docker-compose.prod.yml down

# stop and WIPE all data (database + uploads)
docker compose --env-file .env.prod -f docker-compose.prod.yml down -v

# make an account admin
docker compose --env-file .env.prod -f docker-compose.prod.yml exec postgres psql -U docmind -d docmind -c "update users set role='admin' where email='you@example.com'"
```

Add `--profile proxy` to the commands above when running on the server.
Health check: `curl http://localhost:4000/api/v1/health` (locally) or `curl https://<your-address>/api/v1/health` (server).

## Git flow (one repo)

The repo is `docmind-monorepo` (public, account Eran2001). It has `development` (default, push directly) and `production` (protected: PR only, CI must pass).

```bash
# daily work
git checkout development && git pull
git add . && git commit -m "..." && git push

# release: PR development -> production
gh pr create -B production -H development --fill
gh pr checks --watch      # wait for green
gh pr merge --merge       # merging triggers the Deploy workflow
```

`gh` needs `gh auth login` once. The same can be done in the GitHub UI.
CI runs on every push to `development` and every PR into `development` or `production`.
Never commit `.env`, `.env.prod` or any key. The root `.gitignore` already skips them.

## Server (not set up yet)

When you are ready, follow `docs/deploy.md` ("Deploy to a server" and "Branches and automatic deploys"). Until the `DEPLOY_HOST` secret exists, merging into `production` deploys nothing and the Deploy workflow just passes with a notice.

## How it all fits together (DevOps view)

Read this when you are ready to put it on a server. It explains what each piece does and in what order things happen.

### The pieces

| Piece | Where it lives | Job |
|---|---|---|
| App, site, API (+ worker), AI code | `apps/app`, `apps/web`, `apps/api`, `apps/ai`, each with its own `Dockerfile` | The product itself. Each app only knows how to build its own image. |
| `docker-compose.prod.yml` | `deploy/` | Wires everything into one stack: Postgres (pgvector), Redis, AI, migrate (runs once), API, worker, app, site, and Caddy (only with `--profile proxy`). |
| `Caddyfile` | `deploy/` | HTTPS and routing: the site on `DOMAIN`; on `APP_DOMAIN`, `/api/v1/*` goes to the API and everything else to the app. |
| `.env.prod` | ONLY on the server (and your Mac for trials), never in git | All secrets and the public addresses. Compose reads it with `--env-file .env.prod`. |
| `deploy.sh` | `deploy/`, runs on the server | Updates the repo to `production`, rebuilds, restarts, waits for the health check. |
| `setup-server.sh` | `deploy/`, run once on a new server | Installs Docker and clones `docmind-monorepo` to `/opt/docmind`. |
| `.github/workflows/ci.yml` | repo root | Tests on every push/PR: API, AI service, app, site, and the end-to-end run. |
| `.github/workflows/deploy.yml` | repo root | On a merge into `production`: SSH to the server and run `deploy.sh`. |

### What happens on a release

1. You merge a PR into `production`.
2. GitHub Actions starts the **Deploy** workflow.
3. It SSHes into the server (using the `DEPLOY_*` secrets) and runs `/opt/docmind/deploy/deploy.sh`.
4. `deploy.sh` takes a lock (one deploy at a time), then pulls `production`.
5. `docker compose ... --profile proxy up -d --build` rebuilds only what changed. The `migrate` container applies new database migrations first, then API, worker, app and site restart.
6. `deploy.sh` waits for `https://<APP_DOMAIN>/api/v1/health` and fails the workflow if the API doesn't come up within 5 minutes.

### Layout on the server

```
/opt/docmind                      <- the `docmind-monorepo` repo (production branch)
├── apps/{app,web,api,ai}/
└── deploy/
    ├── docker-compose.prod.yml, Caddyfile, deploy.sh, ...
    └── .env.prod                 <- secrets, created by hand, never in git
```

Docker volumes hold the data: `docmind_pgdata` (database), `docmind_storage` (uploaded files), `docmind_redisdata`, `docmind_caddy_data` (the HTTPS certificates). Only Caddy listens publicly (ports 80 and 443). Postgres, Redis and the AI service are never published.

### Secrets: what goes where

| Secret | Where it lives |
|---|---|
| `POSTGRES_PASSWORD`, `JWT_SECRET`, `INTERNAL_API_KEY`, `OPENAI_API_KEY` | `/opt/docmind/deploy/.env.prod` on the server only |
| `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY` | GitHub Actions secrets in the repo |
| The deploy key's public half | `~/.ssh/authorized_keys` on the server |

The repo is public, so nothing secret is ever committed. GitHub does not expose Actions secrets to workflows run from forks.

### If something goes wrong

- Deploy workflow red: open the run in the Actions tab; the last lines are `deploy.sh`'s output.
- Site down after a deploy: `cd /opt/docmind/deploy && docker compose --env-file .env.prod -f docker-compose.prod.yml --profile proxy ps` and `logs -f api worker ai`.
- Roll back: open a PR on GitHub that reverts the bad merge into `production` and merge it. (Editing the server by hand doesn't stick, because `deploy.sh` always resets to `origin/production`.)
- Database migrations only go forward. Back up the database volume before a release that changes the schema.
