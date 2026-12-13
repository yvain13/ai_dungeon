# Skill: MCP Gateway Setup

> Reward from ServiceNow AI Dungeon, level 9. Video: https://www.youtube.com/watch?v=0INPpNzyJn0
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

The open-source ServiceNow MCP Gateway running locally, signed in with OAuth and PKCE, connected to Claude Desktop.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- Node.js installed, and Claude Desktop.

## Steps for the agent

1. In ServiceNow, create an OAuth public client with PKCE for the gateway.
2. Start the ServiceNow MCP Gateway locally with npx, pointing at the PDI and the OAuth client.
3. Add the gateway to Claude Desktop's MCP configuration and restart Claude Desktop.
4. Sign in through the OAuth flow as a normal user, not an admin.
5. Create a test change request that needs approval.
6. Approve it from the chat, then confirm the approval on the instance.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
