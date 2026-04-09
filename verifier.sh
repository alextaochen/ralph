#!/bin/bash
# Completion verifier for Ralph loop
# Receives output on stdin, returns 0 if complete, 1 if not

verify_completion() {
  local output
  output=$(cat)

  if echo "$output" | grep -q "<promise>COMPLETE</promise>"; then
    return 0
  fi
  return 1
}

# When sourced, run immediately on any input
if [ -n "$1" ]; then
  echo "$1" | verify_completion
fi
