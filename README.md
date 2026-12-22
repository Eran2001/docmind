# DocMind

**Ask questions about your own documents and get answers you can verify.**

DocMind lets you upload PDFs, Word files, text, Markdown or web pages into collections, then chat with them in plain language.
The AI answers **only from your documents** and cites the exact page and passage behind every claim. If your documents don't
contain the answer, it says so instead of guessing.

It is a full-stack AI project (retrieval-augmented generation, "RAG"): three services that work together.

## What problem it solves

People have a lot of documents (policies, contracts, manuals, research papers, meeting notes) and waste time hunting for one answer
inside them. Keyword search misses answers that use different words. A general chatbot doesn't know your files, and when it doesn't
know, it can invent a confident answer with no way to check it.

DocMind searches your documents by meaning **and** by keyword, hands the best passages to the AI model, and makes it answer from
those passages only, with citations you can open.

## Who it's for

- **Small businesses and HR teams:** staff ask the handbook instead of messaging HR.
- **Support teams:** answers from product manuals and FAQs, with the page to quote to a customer.
- **Students and researchers:** ask questions across papers and see which paper said what.
- **Freelancers and consultants:** query a client's contracts, briefs and reports.
- **Finance or legal admins:** find clauses and figures across long documents.

## How a customer uses it

1. **Create a collection**, a folder for one topic (for example "HR policies").
2. **Add documents:** drag in PDFs, Word files, text or Markdown, or paste a web page address. Wait for each one to say Ready.
3. **Ask questions**, then follow-ups ("what about contractors?").
4. **Check the source:** click a citation to read the exact passage and page.
5. **Optional:** rate answers, and run an eval set (test questions with known answers) to see whether quality improves or drops
   after you change documents or settings.

Don't want to sign up first? **Try the demo** on the public site gives you a private sandbox with sample documents
(5 questions and 1 upload; changing the account and creating or deleting collections are switched off).

## What it isn't (yet)

- One person per account: collections can't be shared with a team, and there are no company roles.
- Upload only: no Google Drive, Notion, email or Slack import, and no sync.
- Limits: 20 MB per file and 50 documents per collection. Scanned PDFs without text won't work (there is no OCR).
- Answer quality depends on the model you configure: a small local model (Ollama `llama3.2`) is decent, a stronger one is better.

## The monorepo

One repo, four apps. Each has its own `package.json` (or `pyproject.toml`) and lock file, and there are no npm workspaces: the root
`package.json` only passes commands down. One root `.env` feeds all of them.

| App | Folder | Stack | Job |
| --- | --- | --- | --- |
| App | `apps/app` | React 19, Vite, TypeScript, Cloudflare Kumo, TanStack Router and Query, Zustand | The product: sign-in, collections, uploads, chat with citations, evals, usage |
| Site | `apps/web` | React, TanStack Start (prerendered to static HTML) | The public website. It makes no API calls: every button opens the app |
| API | `apps/api` | NestJS, Postgres + pgvector, Redis | Users, data and auth; background jobs; chat orchestration. The only service with a database |
| AI | `apps/ai` | Python, FastAPI | Parsing, chunking, embeddings, model calls, judging. Internal and stateless |

The browser only talks to the API; the API talks to the AI service with an internal key. Each app has its own README with the
details (endpoints, configuration, decisions). `CLAUDE.md` holds the rules for working in the repo, `docs/commands.md` the
everyday commands, and `docs/deploy.md` the deploy guide. `deploy/` holds the Docker stack, the Caddy config and the server scripts,
and `brand/` the logo kit.

## Run it locally

You need Node 22+, Docker, and [uv](https://docs.astral.sh/uv/) for Python. For answers you also need a model: a local one through
[Ollama](https://ollama.com) (`ollama pull llama3.2`), or an OpenAI key (see `.env.example`).

```bash
npm run install:all          # installs every app
cp .env.example .env         # set JWT_SECRET and INTERNAL_API_KEY (openssl rand -hex 32), and the model settings

npm run dev                  # Postgres + Redis, AI service, API, worker, app and site
npm run db:migrate && npm run db:seed    # in another terminal, once: tables and the sample data used by "Try the demo"
```

Open http://localhost:5180 for the app and http://localhost:5181 for the public site. The API is on `:4000` and the AI service
on `:8000`. `INTERNAL_API_KEY` is read from the one root `.env`, so the API and the AI service always match.

## Quality checks

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and pull request:

- **API:** typecheck, lint, tests against real Postgres and Redis, build.
- **AI service:** ruff, mypy, pytest.
- **App:** typecheck, unit tests, build.
- **Site:** build (it prerenders every page, and fails if one breaks) and typecheck.
- **End to end:** a real browser drives the whole stack (app, API, worker, Postgres, Redis) against a fake AI service, through
  sign-up, sign-in, a wrong password, and the full journey: create a collection, upload a document, ask a question and open the citation.
  It needs no model keys.

## Deploy with Docker

`deploy/docker-compose.prod.yml` runs the whole stack: Postgres (pgvector), Redis, the AI service, the API, the worker, the app and the
site, plus an optional Caddy proxy for HTTPS. The site is served on `DOMAIN`, and the app and the API share `APP_DOMAIN`, so the
refresh cookie and CORS just work. The database, Redis and the AI service stay on the private network, and migrations run
automatically before the API and worker start.

The full guide, with the server setup and automatic deploys from the `production` branch, is in [docs/deploy.md](docs/deploy.md).

```bash
cd deploy
cp .env.prod.example .env.prod        # fill in the secrets (openssl rand -hex 32)
docker compose --env-file .env.prod -f docker-compose.prod.yml up -d --build
```
