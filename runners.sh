#!/bin/bash
# Runner abstraction for Ralph
# Each runner receives: prompt_file
# Each runner returns: output on stdout

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

run_amp() {
  local prompt_file="$1"
  cat "$prompt_file" | amp --dangerously-allow-all 2>&1
}

run_claude() {
  local prompt_file="$1"
  claude --dangerously-skip-permissions --print < "$prompt_file" 2>&1
}

run_opencode() {
  local prompt_file="$1"
  opencode run --attach "$prompt_file" 2>&1
}

run_runner() {
  local runner="$1"
  local prompt_file="$2"

  case "$runner" in
    amp)
      run_amp "$prompt_file"
      ;;
    claude)
      run_claude "$prompt_file"
      ;;
    opencode)
      run_opencode "$prompt_file"
      ;;
    *)
      echo "Error: Unknown runner '$runner'" >&2
      return 1
      ;;
  esac
}
