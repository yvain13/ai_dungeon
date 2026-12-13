# Skill: Connect MCP

> Reward from ServiceNow AI Dungeon, level 3. Video: https://www.youtube.com/watch?v=irP6hd_uW88
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

Claude connected to your ServiceNow instance through the Model Context Protocol, and an understanding of what happens on each call.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- Claude Desktop or Claude Code installed.

## Steps for the agent

1. Explain the pieces in this setup: the MCP host (the Claude app), the MCP client inside it, and the MCP server that talks to ServiceNow.
2. Configure an MCP server for the PDI in the host's MCP settings.
3. Set up authentication so the server acts as the signed-in user, with that user's roles, not as an admin.
4. Restart the host and confirm the capability handshake succeeded and the ServiceNow tools are listed.
5. Run a read-only tool call, such as listing my open incidents, and show the request and result.
6. Explain the path the call took: model → client → server → ServiceNow API → back.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
