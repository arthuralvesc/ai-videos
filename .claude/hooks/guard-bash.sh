#!/usr/bin/env bash
# .claude/hooks/guard-bash.sh  (PreToolUse em Bash)
CMD=$(jq -r '.tool_input.command // empty')
if echo "$CMD" | grep -Eq 'git push .*(--force|-f)( |$)|\.env|prisma (db push|migrate reset)( |$)'; then
  echo "Blocked by the harness: '$CMD'. See AGENTS.md, section Forbidden." >&2
  echo "Migration: use npx prisma generate and npx prisma migrate dev." >&2
  exit 2
fi
exit 0