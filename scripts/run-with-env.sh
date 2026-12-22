#!/usr/bin/env bash
# Runs a command inside an app folder with the repo's one root .env loaded.
# Usage: bash scripts/run-with-env.sh apps/api npm run start:dev
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
dir="$1"; shift
if [ -f "$root/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$root/.env"
  set +a
fi
cd "$root/$dir"
exec "$@"
