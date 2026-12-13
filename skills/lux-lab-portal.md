# Skill: LUX Lab Portal

> Reward from ServiceNow AI Dungeon, level 8. Video: https://www.youtube.com/watch?v=jDap5-uh194
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

An AI-native portal in the LUX Lab desktop app where several agents plan and check each other against hard constraints.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- The LUX Lab desktop app, and access to a model: Claude, Gemini, Codex or a local Ollama model.

## Steps for the agent

1. Pick a planning use case with hard limits, such as a trip with a budget or a project team with a deadline.
2. Create a planning agent that drafts the plan.
3. Create a validator agent that checks the plan against the budget and timeline.
4. Loop: when the validator rejects a plan, send its reasons back to the planner until the plan passes or a retry limit is hit.
5. Build the portal page that shows the plan, the checks and the final result.
6. Run it with a tight budget and show how many rounds it took to pass.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
