#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:3000/api/v1/confessions}"
DELETE_TOKEN="${DELETE_TOKEN:-supersecret123}"

created_response=$(curl -fsS -X POST "$BASE_URL" \
  -H 'Content-Type: application/json' \
  -d '{"text":"Refactored endpoint smoke test","category":"bug"}')
created_id=$(printf '%s' "$created_response" | node -e "let input=''; process.stdin.on('data', chunk => input += chunk); process.stdin.on('end', () => process.stdout.write(String(JSON.parse(input).id)))")

curl -fsS "$BASE_URL" | grep -q '"count":1'
curl -fsS "$BASE_URL/$created_id" | grep -q 'Refactored endpoint smoke test'
curl -fsS "$BASE_URL/category/bug" | grep -q 'Refactored endpoint smoke test'

if curl -sS -o /dev/null -w '%{http_code}' -X DELETE "$BASE_URL/$created_id" | grep -q '^403$'; then
  :
else
  echo 'Expected unauthorized delete to return 403' >&2
  exit 1
fi

curl -fsS -X DELETE "$BASE_URL/$created_id" -H "x-delete-token: $DELETE_TOKEN" | grep -q '"msg":"ok"'
echo 'Smoke test passed: create, list, lookup, category, authorization, and delete.'
