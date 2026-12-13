# Skill: Secure RAG

> Reward from ServiceNow AI Dungeon, level 1. Video: https://www.youtube.com/watch?v=aHZj6dDN1Fk
> Draft written from the video's summary: check each step against the video before you rely on it.

## What it builds

Retrieval-Augmented Generation built natively on ServiceNow AI Search, so an AI agent answers from your knowledge base without leaking restricted articles.

## Before you start

- A ServiceNow personal developer instance (PDI). Never run this against production.
- A coding agent (Claude Code, GitHub Copilot, Cursor or Windsurf) open in a project folder.
- Instance credentials kept in a local config or secret store, never in git.
- AI Search available on the instance, and a knowledge base with a few test articles, some restricted by user criteria.

## Steps for the agent

1. List the knowledge bases and articles the agent should answer from, and which are restricted by user criteria.
2. Set up semantic indexing for those sources in AI Search.
3. Choose a chunking strategy: split articles into focused passages that still make sense on their own.
4. Configure a search profile that searches only those sources.
5. Make sure retrieval runs as the asking user, so user criteria and ACLs filter results before the model sees them.
6. Test with two users: one who may read a restricted article and one who may not. Confirm the second never gets it, even when asking directly.
7. Check answers against the source articles, and report any answer that isn't grounded in a retrieved passage.

## Now ask

- Show me where each piece was created on my instance.
- Explain each piece and why it is there.
- Change one thing, then show me the difference.
