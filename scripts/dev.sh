#!/usr/bin/env bash
# Starts everything for local development with one command (`npm run dev`): Postgres and Redis (Docker),
# the database tables and sample data, the AI service, the API, the worker, the product app and the public site.
# Ctrl+C stops the services. Postgres and Redis keep running in Docker (`npm run infra:down` stops them).
set -u
cd "$(dirname "$0")/.."

[ -f .env ] || { echo "No .env yet. Run: cp .env.example .env (then set JWT_SECRET and INTERNAL_API_KEY)"; exit 1; }
for dir in apps/api apps/app apps/web; do
  [ -d "$dir/node_modules" ] || { echo "==> Installing everything (first run)"; npm run install:all || exit 1; break; }
done

cleanup() {
  trap - INT TERM EXIT
  echo; echo "Stopping all services..."
  # Everything started below belongs to this script's process group.
  kill 0 2>/dev/null
  wait 2>/dev/null
}
trap cleanup INT TERM EXIT

# Run a command in the background, prefixing every log line with a name.
run() {
  local name=$1; shift
  ("$@") 2>&1 | sed -u "s/^/[$name] /" &
}

echo "==> Postgres and Redis"
npm --prefix apps/api run infra:up || { echo "Postgres or Redis did not start. If a port is taken, set POSTGRES_PORT / REDIS_PORT and the URLs in .env."; exit 1; }

echo "==> Database tables and sample data"
npm run db:migrate || exit 1
npm run db:seed >/dev/null 2>&1 || echo "(the sample data was not added; run npm run db:seed to see why)"

echo "==> Starting the services"
run ai     npm run dev:ai
sleep 3
run api    npm run dev:api
run worker npm run dev:worker
run app    npm run dev:app
run web    npm run dev:web

echo
echo "  App   http://localhost:5180   (try demo@docmind.dev / demo1234)"
echo "  Site  http://localhost:5181"
api_port=$(grep -E '^API_PORT=' .env | cut -d= -f2-)
echo "  API   http://localhost:${api_port:-4000}/api/v1/health"
echo

wait
