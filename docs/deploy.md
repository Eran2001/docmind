# DocMind: deploy guide

One repo, one Docker stack: the app (`apps/app`), the public site (`apps/web`), the API and worker (`apps/api`) and the AI service (`apps/ai`).
`deploy/docker-compose.prod.yml` runs them with Postgres (pgvector), Redis and an optional Caddy proxy for HTTPS.
Everything also runs without Docker for development (`npm run dev` starts it all locally); this file is only about deploying.
Run every command below from the `deploy/` folder.

## Two separate databases (don't mix them up)

| | Dev (`npm run dev`) | Docker stack (`docker-compose.prod.yml`) |
|---|---|---|
| Postgres container | `docmind-dev-postgres` | `docmind-postgres-1` |
| On your Mac | port 5432 | not published |
| Data | your real accounts and collections | starts empty |
| Uploaded files | `apps/api/storage` | Docker volume `docmind_storage` |

The Docker stack publishes the app on 3000, the site on 3001 and the API on 4000 (set `API_PORT` in `.env.prod` for another port). Dev uses 5180, 5181 and 4000, so stop dev, or change `API_PORT`, before running both.

## 1. Try it on your machine first

```bash
cp .env.prod.example .env.prod
```

Fill in `.env.prod`:

```
POSTGRES_PASSWORD=<openssl rand -hex 32>
JWT_SECRET=<openssl rand -hex 32>
INTERNAL_API_KEY=<openssl rand -hex 32>
OPENAI_API_KEY=<your key>
DOMAIN=localhost
APP_DOMAIN=localhost
TRUST_PROXY=false
```

For a local trial the stack is used without the proxy, so the app is at http://localhost:3000 and talks to the API on the same
host. The app is built against `https://$APP_DOMAIN/api/v1`, so for a trial that works in a browser, build it with a plain-HTTP
address instead: `docker compose ... build --build-arg VITE_API_URL=http://localhost:4000/api/v1 app`.

Optional, chat on your Mac's Ollama instead of OpenAI (embeddings still use the OpenAI key):

```
LLM_BASE_URL=http://host.docker.internal:11434/v1
LLM_API_KEY=ollama
LLM_MODEL=llama3.2
LLM_FAST_MODEL=llama3.2
```

Then:

```bash
docker compose --env-file .env.prod -f docker-compose.prod.yml up -d --build
```

Open http://localhost:3000 (the app) or http://localhost:3001 (the public site), and register a NEW account (the database is empty).
Stop: `docker compose --env-file .env.prod -f docker-compose.prod.yml down` (add `-v` to wipe its data).
Always pass `--env-file .env.prod`; without it Compose reads nothing and fails on the missing secrets.

## 2. Deploy to a server (one small VPS + HTTPS)

Two addresses: `DOMAIN` is the public site, and `APP_DOMAIN` is the app and the API together (Caddy, see `Caddyfile`, sends `/api/v1`
to the API and everything else to the app). The app and the API share an address, so the refresh cookie and CORS just work.
You don't need to buy a domain: use the sslip.io names below.

1. **Server.** Ubuntu VPS, 2 GB RAM or more (Hetzner, DigitalOcean, Lightsail, about $6-12/mo). In its firewall open ports 22, 80 and 443.
   Install Docker: `curl -fsSL https://get.docker.com | sh`.
2. **Addresses.** With a domain: add A records for `DOMAIN` and `APP_DOMAIN` (for example `docmind.example.com` and
   `app.docmind.example.com`) to the server's IP. Without one: use the IP with dashes + `.sslip.io` (IP `203.0.113.7` becomes
   `203-0-113-7.sslip.io` for the site and `app.203-0-113-7.sslip.io` for the app). It is free and Caddy gets HTTPS certificates for both.
3. **Set the server up once** (as your normal user, not root):
   `curl -fsSL https://raw.githubusercontent.com/Eran2001/docmind-monorepo/production/deploy/setup-server.sh | bash`
   It installs Docker and clones this repo to `/opt/docmind`. Log out and back in once so the docker group applies.
4. **Fill in `/opt/docmind/deploy/.env.prod`** (`nano /opt/docmind/deploy/.env.prod`):
   - fresh secrets: `POSTGRES_PASSWORD`, `JWT_SECRET`, `INTERNAL_API_KEY` (`openssl rand -hex 32` each) and `OPENAI_API_KEY`
   - `DOMAIN=<site address>` and `APP_DOMAIN=<app address>` (no `https://`)
   - `TRUST_PROXY=true` (Caddy sits in front, so rate limits see the real client IP)
   - Chat models: defaults are OpenAI `gpt-5` / `gpt-5-mini` (costs tokens). The server has no Ollama, so DELETE the `LLM_BASE_URL` / `llama3.2` lines.
5. **First deploy:** `/opt/docmind/deploy/deploy.sh`. It pulls the `production` branch, builds, starts everything with HTTPS and waits for the health check. Open `https://<site address>` and `https://<app address>`.
6. **Make yourself admin** (after registering in the app):
   ```bash
   docker compose --env-file .env.prod -f docker-compose.prod.yml exec postgres psql -U docmind -d docmind -c "update users set role='admin' where email='you@example.com'"
   ```
   Then sign out and back in.

## Branches and automatic deploys

One GitHub repo (account Eran2001): `docmind`. It has `development` (default, where you work and push directly) and `production`
(protected: no direct push, only a PR from `development` with CI green).

```
work + push on development ──PR──▶ production ──auto──▶ GitHub Actions "Deploy" ──SSH──▶ /opt/docmind/deploy/deploy.sh on the server
```

`deploy.sh` brings the repo to `production` and rebuilds the stack. You can also run it by hand on the server, or trigger "Deploy" from the Actions tab.

**One-time: the deploy key and secrets.**
1. On your Mac: `ssh-keygen -t ed25519 -f ~/deploy_key -N "" -C docmind-deploy`
2. Put the PUBLIC key on the server: `ssh-copy-id -i ~/deploy_key.pub <user>@<server>` (or append it to `~/.ssh/authorized_keys` there).
3. In the repo (Settings → Secrets and variables → Actions) add `DEPLOY_HOST` (server IP or name), `DEPLOY_USER` (the SSH user) and `DEPLOY_SSH_KEY` (the whole PRIVATE key file). Or: `gh secret set DEPLOY_SSH_KEY -R Eran2001/docmind-monorepo < ~/deploy_key`.
4. Delete the private key from your Mac afterwards (or keep it somewhere safe). Never commit it.

Until `DEPLOY_HOST` exists, the Deploy workflow just prints a notice and succeeds, so merging before the server exists is harmless.

## Day-to-day on the server

- Update: `git pull`, then the same `up -d --build` command.
- Logs: `docker compose --env-file .env.prod -f docker-compose.prod.yml logs -f api worker ai`.
- Health: `curl https://<app address>/api/v1/health` shows db / redis / ai as `up`.
- Uploads stuck in Queued: check the worker and AI logs.
- Changing `DOMAIN` or `APP_DOMAIN` means rebuilding the app and site images (`up -d --build`): the addresses are baked into their bundles.
- Backups: the database is in volume `docmind_pgdata`, uploaded files in `docmind_storage`. Back up both, for example
  `docker run --rm -v docmind_pgdata:/d -v "$PWD":/b alpine tar czf /b/pgdata.tgz -C /d .` (same for `docmind_storage`).
- Old `.doc` files need LibreOffice in the AI image: set `WITH_LIBREOFFICE=true` in `.env.prod` and rebuild (adds ~500 MB).

## Rules

- Never commit `.env.prod` (it is in `.gitignore`) and never paste its contents anywhere.
- Only Caddy (80/443) is public. The app, site and API ports are bound to localhost, and Postgres, Redis and the AI service are not published at all.
- The AI service is internal: it is only reachable from the API with the `X-Internal-Key` header.
- `INTERNAL_API_KEY` is shared by the API and the AI service; both get it from the same `.env.prod`, so they always match.

## Not verified yet

- The app and site images build and serve correctly (checked on a Mac, including the 404 and single-page fallbacks), and the Caddyfile and compose file validate. The whole stack has not been brought up through Docker with a real model, and the Caddy proxy has not been run against a real certificate on a real server.
