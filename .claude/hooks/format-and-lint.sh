#!/usr/bin/env bash
# .claude/hooks/format-and-lint.sh  (PostToolUse in Edit|Write)
set -uo pipefail
FILE=$(jq -r '.tool_input.file_path // empty')
case "$FILE" in
  *.ts|*.tsx) ;;
  *) exit 0 ;;
esac
npx prettier --write "$FILE" >/dev/null 2>&1
if ! OUT=$(npx oxlint --type-aware --max-warnings=0 "$FILE" 2>&1); then
  echo "oxlint failed in $FILE. Fix it before proceeding:" >&2
  echo "$OUT" >&2
  exit 2
fi
exit 0