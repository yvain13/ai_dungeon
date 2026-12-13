# Skill: AIUX Server Connect

> Reward from ServiceNow AI Dungeon, level 7. Video: https://www.youtube.com/watch?v=IeOlcPzmIVQ
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

The Lit.js widget connected to a ServiceNow server script, showing live records the user is allowed to see.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- The AIUX project with the Lit.js widget.

## Steps for the agent

1. Write a server script that the widget calls for its data.
2. Query records with GlideRecordSecure, so ACLs apply to the current user.
3. Handle dates with GlideDateTime and return clean values to the widget.
4. Wire the widget to the server script and replace the fallback data with live data.
5. Embed the live widget in the experience page.
6. Test with a user who lacks read access to some records and confirm they don't appear.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
