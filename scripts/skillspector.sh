#!/usr/bin/env bash
# Installs (if needed) and runs NVIDIA SkillSpector, a static/LLM scanner
# for AI agent skill vulnerabilities (https://github.com/NVIDIA/SkillSpector).
#
# Usage:
#   scripts/skillspector.sh [scan-target] [-- <extra skillspector args>]
#
# Defaults to scanning the repository root with --no-llm (no API key
# required). Pass a different target (directory, git URL, zip, or file)
# as the first argument.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="${1:-$REPO_ROOT}"
shift || true
EXTRA_ARGS=("$@")

if ! command -v skillspector >/dev/null 2>&1; then
  echo "skillspector not found, installing via uv..."
  if ! command -v uv >/dev/null 2>&1; then
    echo "uv not found, installing uv first..."
    curl -LsSf https://astral.sh/uv/install.sh | sh
    export PATH="$HOME/.local/bin:$PATH"
  fi
  uv tool install git+https://github.com/NVIDIA/skillspector.git
  export PATH="$HOME/.local/bin:$PATH"
fi

echo "Scanning: $TARGET"
skillspector scan "$TARGET" --no-llm "${EXTRA_ARGS[@]}"
