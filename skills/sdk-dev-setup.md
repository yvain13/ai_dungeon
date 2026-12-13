# Skill: SDK Dev Setup

> Reward from ServiceNow AI Dungeon, level 2. Video: https://www.youtube.com/watch?v=DUTutpMFGWs
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

A local ServiceNow development setup with VS Code, Node.js and the ServiceNow SDK, plus a custom AI Agent Management app secured with ACLs and deployed to your PDI.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.

## Steps for the agent

1. Check that VS Code and a current LTS version of Node.js are installed. Install what is missing.
2. Install the ServiceNow SDK and confirm the CLI runs.
3. Authenticate the SDK against the PDI.
4. Install the official ServiceNow AI skills for this coding agent.
5. Create a new scoped app: AI Agent Management, with a table to track agents (name, owner, purpose, status).
6. Add ACLs so only the right roles can read and write the table.
7. Build the app and deploy it to the PDI with the SDK.
8. Open the app on the instance and confirm the table, records and ACLs behave as expected.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
