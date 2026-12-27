# Brain.ai

Persist shared project hypotheses, failed attempts, fixes, and handoffs across coding agents via a zero-dependency TypeScript CLI and local read-only dashboard.

[GitHub](https://github.com/Ritabrata777/Brain.ai)

## Problem

When developers switch between coding tools mid-investigation, the next agent loses the trail of what failed, what passed, and why earlier approaches were abandoned.

Engineers and teams working across Claude Code, Cursor, Codex, and OpenCode who want shared, evidence-backed session handoffs.

## What I built

A local TypeScript CLI and read-only web dashboard (`127.0.0.1:4317`) backed by a shared Geniffy project space.

- Zero-dependency TypeScript CLI (`npm run brain -- doctor`, `start`, `save`) running on Node.js `24.10+` with no build step or local database.
- Structured attempt logging recording failed hypotheses, test evidence, and verified fixes per task name across agents.
- Cross-tool handoff retrieval so a fresh session in another editor resumes directly from prior decisions and changed files.
- Local read-only dashboard gated by a temporary terminal-printed dashboard code and an offline `npm test` suite using the included cart-rounding fixture.

## Architecture & implementation

- **CLI & Local Server** · Runs directly on Node.js `24.10+` TypeScript execution without external runtime packages, serving the read-only UI on `127.0.0.1:4317`.
- **Shared Memory Store** · Connects via `.env` (`BRAIN_SPACE`, `BRAIN_MEMBER`, `GENIFFY_API_KEY`) to a shared Geniffy project space with human approval enabled under Skills → Review.

## Challenges & tradeoffs

- **Zero runtime dependencies vs. framework conveniences** · Avoiding third-party runtime packages and build steps keeps installation trivial across developer machines, at the cost of implementing CLI parsing, auth gating, and HTTP serving directly on Node built-ins.
- **Shared space safety** · Using a scoped member key, local `.env` isolation, and human review approval prevents unreviewed agent writes from polluting shared team memory.

## Stack

- **Runtime & Language** · TypeScript, Node.js 24.10+
- **Storage & Sync** · Geniffy shared space, local read-only dashboard (`127.0.0.1:4317`)
