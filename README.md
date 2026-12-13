# ServiceNow AI Dungeon

A free, single-page learning game for ServiceNow developers. Ten hand-picked videos from [@aibytusharm](https://www.youtube.com/@aibytusharm), in the order that builds up best. Clear a level to collect an AI skill file you can hand to your own coding agent.

| Step | Topic | Video | Skill in the chest |
| --- | --- | --- | --- |
| 1 | RAG | [ServiceNow RAG done right](https://www.youtube.com/watch?v=aHZj6dDN1Fk) | `skills/secure-rag.md` |
| 2 | SDK | [SDK setup for Claude Code, Copilot, Cursor & Windsurf](https://www.youtube.com/watch?v=DUTutpMFGWs) | `skills/sdk-dev-setup.md` |
| 3 | MCP | [Connect Claude AI agents to ServiceNow MCP](https://www.youtube.com/watch?v=irP6hd_uW88) | `skills/connect-mcp.md` |
| 4 | AIUX 1/5 | [AIUX/LUX course: setup](https://www.youtube.com/watch?v=2ZlCQjZm24g) | `skills/aiux-setup.md` |
| 5 | AIUX 2/5 | [AIUX/LUX course: build experience](https://www.youtube.com/watch?v=cVMBqYo0A3o) | `skills/aiux-experience-page.md` |
| 6 | AIUX 3/5 | [AIUX/LUX course: build a Lit.js widget](https://www.youtube.com/watch?v=Z6BR1xqPh3A) | `skills/aiux-lit-widget.md` |
| 7 | AIUX 4/5 | [AIUX/LUX course: connect to server](https://www.youtube.com/watch?v=IeOlcPzmIVQ) | `skills/aiux-server-connect.md` |
| 8 | LUX Lab | [LUX Lab: multi-agent portals](https://www.youtube.com/watch?v=jDap5-uh194) | `skills/lux-lab-portal.md` |
| 9 | MCP Gateway | [MCP App quick setup with the MCP Gateway](https://www.youtube.com/watch?v=0INPpNzyJn0) | `skills/mcp-gateway-setup.md` |
| 10 | MCP Apps (final boss) | [Automate ServiceNow without the UI using MCP Apps](https://www.youtube.com/watch?v=dRBy5IBVDEo) | `skills/mcp-apps-headless.md` |

The look follows the "ServiceNow + AI" playlist infographic: lavender page, white cards, one purple accent, alternating rows.

## How it plays

- **All 10 levels sit on one page, one row each**: the video thumbnail on one side, its reward chest on the other, rows zigzagging left and right. There are no locks: play them in any order.
- **Click a level** to open a popup with two ways to clear it:
  - **Training:** watch the video in the popup. Only seconds you actually play count, so skipping ahead doesn't. At **90%** the chest opens.
  - **Monsters:** answer 5 questions. A wrong answer shows a hint and a link to that moment in the video. Try again until the monster falls.
- **Chest:** each clear gives you a skill file and **+10 hero levels** (1 level cleared = Hero LV 10, 2 = LV 20, and so on).
- **Side quest:** ship a project and share its GitHub link for a **+10 LV bonus**.
- Clear all 10 to earn the rank **ServiceNow AI FDE**.

Progress is saved in your browser (`localStorage`, key `aiDungeon.v1`). Use **Export/Import** at the bottom of the page to move between devices.

## Edit the content

Everything lives in [`data/levels.js`](data/levels.js): video IDs, room names, questions, hints, timestamps and skill cards. No build step.

- Questions and hints are written from each video's summary: check each one against its video. Answer options are shuffled on screen.
- Add a `timestamp` (seconds) to a question to make its hint jump to that moment in the video.
- Skill files in [`skills/`](skills) are drafts written from the same summaries.
- `repoUrl` in `GAME_CONFIG` points chest buttons at the skill files on GitHub.

## Run locally

The YouTube player needs the page served over http(s), not opened as a file:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

Repo **Settings → Pages → Deploy from a branch → `main` / root**. The site goes live at https://yvain13.github.io/ai_dungeon/.

## Honest limits

Skill files and quiz answers are public in the repo, and progress can be edited in `localStorage`. That's fine: the chest is a guide and a reward, not a lock, and nothing is certified.
