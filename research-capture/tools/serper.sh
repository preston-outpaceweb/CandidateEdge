#!/usr/bin/env bash
# Serper.dev search/news tool for research-capture runs.
# Mirrors the production "discovery" layer (OD-3) so trace tool-calls map 1:1.
#
# Usage:
#   tools/serper.sh search "query" [num]
#   tools/serper.sh news   "query" [num]
#
# Requires: SERPER_API_KEY in the environment (see .env.example).
set -euo pipefail

MODE="${1:-}"
QUERY="${2:-}"
NUM="${3:-10}"

if [[ -z "${SERPER_API_KEY:-}" ]]; then
  echo "ERROR: SERPER_API_KEY not set (see research-capture/.env.example)" >&2
  exit 1
fi
if [[ -z "$MODE" || -z "$QUERY" ]]; then
  echo "Usage: serper.sh <search|news> \"query\" [num]" >&2
  exit 2
fi

case "$MODE" in
  search) ENDPOINT="https://google.serper.dev/search" ;;
  news)   ENDPOINT="https://google.serper.dev/news" ;;
  *) echo "ERROR: mode must be 'search' or 'news'" >&2; exit 2 ;;
esac

PAYLOAD="$(python3 -c 'import json,sys; print(json.dumps({"q": sys.argv[1], "num": int(sys.argv[2])}))' "$QUERY" "$NUM")"

curl -sS --max-time 30 -X POST "$ENDPOINT" \
  -H "X-API-KEY: ${SERPER_API_KEY}" \
  -H "Content-Type: application/json" \
  -d "$PAYLOAD"
echo
