# Skill: AIUX Experience Page

> Reward from ServiceNow AI Dungeon, level 5. Video: https://www.youtube.com/watch?v=cVMBqYo0A3o
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

A custom AIUX experience page built from scratch, styled, translated and reachable from the sidebar.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- The AIUX starter project from the AIUX Setup skill, running locally.

## Steps for the agent

1. Explain how an AIUX page maps to Service Portal on the instance.
2. Create a new page component using the @customElement decorator.
3. Lay out the page and style it with Tailwind CSS and DaisyUI.
4. Move all visible text into i18n so it can be translated.
5. Register the page in the sidebar navigation.
6. Run it locally, open the page from the sidebar, and confirm the styles and text load.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
