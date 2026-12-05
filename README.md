# Qualivis

Visual analysis of the structure and code quality of component-based web applications (React),
based on *Visually Analyzing the Structure and Code Quality of Component-based Web Applications*
(Tarner, van den Bongard, Beck, VISSOFT 2021).

Live: https://jonas0204.github.io/qualivis/ (state of `rewrite/react`)

> Work in progress. Docs, roadmap and status live in [docs](docs/README.md).
> AI agents start with [AGENTS.md](AGENTS.md).

## Requirements

- Node.js 24 (`.node-version`)
- pnpm 12 (pinned via `packageManager`; npm and yarn are not used)
- Windows or macOS

## Commands

| Command | Purpose |
|---|---|
| `pnpm install` | install dependencies (exact versions, 3-day minimum release age) |
| `pnpm check` | lint (Biome), type check (TypeScript), unused code (knip), tests (Vitest) |
| `pnpm format` | format and fix with Biome |
| `pnpm test:snapshots` | only the snapshot tests of the test projects |
| `pnpm test:update` | rewrite the snapshot files of the test projects after an intended change (review the diff) |
| `pnpm knip` | only the search for unused code and dependencies |
| `pnpm dev` | start the app |
| `pnpm start` | build the app and serve the production build (faster than `pnpm dev`, e.g. for demos) |
| `pnpm showcase` | start the showcase of the basic UI components (http://127.0.0.1:5174) |

## Repository layout

| Path | Content |
|---|---|
| `docs/` | foundations, roadmap, status |
| `packages/core/` | analysis core `@qualivis/core` |
| `apps/web/` | React app |
| `common-components/` | basic UI components with light and dark mode ([common-components/README.md](common-components/README.md)) |
| `AGENTS.md` | entry point for AI agents (Claude Code, GitHub Copilot) |
| `testdata/` | fixtures and snapshots ([testdata/README.md](testdata/README.md)) |
| `tools/` | development tools (Node version check, fixture generator) |
| `patches/` | pnpm patches for the escomplex packages |
