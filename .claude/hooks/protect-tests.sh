#!/usr/bin/env bash
#PreToolUse para Edit|Write
set -euo pipefail
input=$(cat)
file=$(jq -r '.tool_input.file_path // empty' <<<"$input")

if [[ -f "$CLAUDE_PROJECT_DIR/.claude/tests-locked" && "$file" =~ \.(spec|test)\.(ts|tsx)$ ]]; then
  echo "Tests locked in this stage. Implement the code for the existing tests to pass. If a test is failing, stop and explain the reason." >&2
  exit 2   
fi
exit 0