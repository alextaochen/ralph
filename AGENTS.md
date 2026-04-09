# Ralph Agent Instructions

## Overview

Ralph is an autonomous AI agent loop that runs AI coding tools (Amp or Claude Code) repeatedly until all PRD items are complete. Each iteration is a fresh instance with clean context.

## Developing Ralph

### Flowchart (React + Vite + TypeScript)

```bash
cd flowchart
npm install
npm run dev      # Dev server with hot reload
npm run build    # Production build
npm run lint     # ESLint check
```

The flowchart is the only actual application code - an interactive React Flow visualization explaining how Ralph works.

### Scripts and Templates

- `ralph.sh` - Bash loop spawning AI instances (`--tool amp|claude`, defaults to amp)
- `prompt.md` / `CLAUDE.md` - Prompt templates for Amp / Claude Code
- `prd.json.example` - Example task format with `passes` tracking
- `skills/prd/` / `skills/ralph/` - Skill definitions (Markdown files)

### Running Ralph on Ralph

```bash
./ralph.sh [max_iterations]     # Amp (default)
./ralph.sh --tool claude [max]  # Claude Code
```

## Architecture

- `flowchart/` - React app (Vite, TypeScript, @xyflow/react)
- `ralph.sh` - Tool-agnostic loop; delegates to `prompt.md` (Amp) or `CLAUDE.md` (Claude Code)
- `skills/` - Portable skills for PRD generation and Ralph format conversion
- `.claude-plugin/` - Claude Code marketplace manifest

## Patterns

- Each iteration spawns a fresh AI instance with clean context
- Memory persists via git history, `progress.txt`, and `prd.json`
- Stories should be small enough to complete in one context window
- Always update AGENTS.md with discovered patterns for future iterations
