#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$ROOT_DIR/.env.local"
EXAMPLE_FILE="$ROOT_DIR/.env.example"

cd "$ROOT_DIR"

if [[ ! -f "$ENV_FILE" ]]; then
  cp "$EXAMPLE_FILE" "$ENV_FILE"
  echo "Created .env.local from .env.example"
  echo "Fill Firebase values in .env.local before running the app."
else
  echo ".env.local already exists; leaving it unchanged."
fi

npm install
echo "Dependencies installed."
echo "Next steps: npm run lint && npm test && npm run dev"
