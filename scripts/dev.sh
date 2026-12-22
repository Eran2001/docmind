#!/usr/bin/env bash
# Starts everything for local development: Postgres and Redis (Docker), the AI service, the API, the worker,
# the product app and the public website. Ctrl+C stops all of them.
set -u
cd "$(dirname "$0")/.."

pids=()
cleanup() {
  trap - INT TERM EXIT
  echo; echo "Stopping all services..."
  for pid in "${pids[@]}"; do kill "$pid" 2>/dev/null; done
  pkill -P $$ 2>/dev/null
  wait 2>/dev/null
}
trap cleanup INT TERM EXIT

# Run a command, prefixing every log line with a name.
run() {
  local name=$1; shift
  ("$@") 2>&1 | sed -u "s/^/[$name] /" &
  pids+=($!)
}

npm --prefix apps/api run infra:up

run ai     npm run dev:ai
sleep 3
run api    npm run dev:api
run worker npm run dev:worker
run app    npm run dev:app
run web    npm run dev:web

wait
