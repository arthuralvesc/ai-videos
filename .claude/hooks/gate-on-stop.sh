#!/usr/bin/env bash
# .claude/hooks/gate-on-stop.sh  (Stop)
# Runs `npm run check` in each project folder that has one (api, app).
# Exit 2 blocks Claude from stopping and feeds the failures back to it.
set -uo pipefail

INPUT=$(cat)
if [ "$(jq -r '.stop_hook_active // false' <<<"$INPUT")" = "true" ]; then
  exit 0   # já insistimos uma vez; deixa parar e você olha
fi

ROOT="${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel)}"
PROJECTS=(api app)
FAILED=0

for dir in "${PROJECTS[@]}"; do
  PKG="$ROOT/$dir/package.json"
  # Folder not created yet (e.g. app) or no check script: skip.
  [ -f "$PKG" ] || continue
  jq -e '.scripts.check' "$PKG" >/dev/null 2>&1 || continue

  if ! OUT=$(cd "$ROOT/$dir" && npm run -s check 2>&1); then
    FAILED=1
    echo "The gate (npm run check) failed in $dir/. Fix before stopping:" >&2
    echo "$OUT" | tail -40 >&2
    echo >&2
  fi
done

[ "$FAILED" -eq 1 ] && exit 2
exit 0
