# Skill: AIUX Lit Widget

> Reward from ServiceNow AI Dungeon, level 6. Video: https://www.youtube.com/watch?v=Z6BR1xqPh3A
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

A reusable Lit.js web component for AIUX, described with AI metadata and styled safely inside the Shadow DOM.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- The AIUX project with an experience page.

## Steps for the agent

1. Create a new Lit.js widget component.
2. Add AI metadata decorators such as @name and @server, and mark whether it can be used in chat.
3. Declare the widget's inputs as static properties.
4. Give it fallback data so it renders before live data is connected.
5. Scope its CSS to the Shadow DOM so styles don't leak in or out.
6. Place the widget on the experience page and confirm it renders with the fallback data.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
