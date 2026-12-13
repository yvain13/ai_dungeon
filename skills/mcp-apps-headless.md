# Skill: MCP Apps Headless

> Reward from ServiceNow AI Dungeon, level 10. Video: https://www.youtube.com/watch?v=dRBy5IBVDEo
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

Headless ServiceNow workflows with MCP Apps: interactive forms, charts and approvals rendered inside the chat, each user acting with their own permissions.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- The MCP Gateway from the MCP Gateway Setup skill, connected to Claude Desktop or Claude Code.

## Steps for the agent

1. Explain what an MCP App is: a sandboxed HTML interface the chat client renders inside the conversation.
2. Open a change request form in chat, pre-filled from what I described, and submit it.
3. Show a live chart of open incidents by priority.
4. Raise an approval in chat and wait for my confirmation before anything changes: human in the loop.
5. Repeat one action as a second user with fewer roles and show that per-user security limits what they can do.
6. List every record created or changed, with links.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
