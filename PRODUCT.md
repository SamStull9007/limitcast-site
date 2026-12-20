# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who use Claude Code, Codex, or Grok and need to know when a usage window will run out, limit new subagent work, or reduce the context loaded at session start.

## Product Purpose

Limitcast is a free, MIT-licensed Mac app and CLI with a status line and optional hooks. It uses local readings to forecast runout and reset times, offers an opt-in guard for new subagents, and identifies skills and MCP servers that can be trimmed. A useful first session produces a verified setup and a forecast or a concrete trim opportunity.

## Operating Context

Install with npm and run `limitcast onboard` for read-only checks. Use `doctor` to verify setup, `status` to inspect forecasts, and `trim` to estimate starting-context reductions. The CLI requires Node.js 22 or later on macOS, Linux, and Windows. Windows also requires Git for Windows.

## Capabilities and Constraints

- Forecasts estimate the runout at the current pace. Grok forecasting requires a configured dollar cap or opt-in weekly usage.
- Protection is opt-in and applies to new subagents. Trimming requires explicit apply and supports undo, as well as a keep-list for essentials.
- Limitcast reads logs locally and does not upload code or prompts. Optional phone or webhook notifications send notification text to a service the user chooses. Optional weekly usage sends the existing Grok login to grok.com for usage readings. Optional optimizer model calls use the authenticated Codex CLI, send allowlisted check commands, counts, and hashed identities, and consume the user's Codex allowance. All three are off by default.
- All features are available without an account, card, trial, subscription, or license key.

## Evidence on Hand

- The author's terminal recording is in [demo.mp4](demo.mp4). Sample commands and sample figures are labeled on the [homepage](index.html).
- The homepage reports observations from the author's machine. Attribute those results and distinguish forecast estimates, observed usage, and applied controls when describing them.
