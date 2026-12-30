# ServiceNow AI Dungeon

A free, single-page learning game for ServiceNow developers. Twelve hand-picked videos from [@aibytusharm](https://www.youtube.com/@aibytusharm), in the order that builds up best, on a cozy pixel-farm roadmap. Each level has a 5-question concept quiz (source: [`docs/quiz.md`](docs/quiz.md)). Clear a level to open its chest: a real, widely used agent skill you can install in Claude Code or another coding agent.

| Step | Topic | Video | Skill in the chest |
| --- | --- | --- | --- |
| 1 | RAG | [ServiceNow RAG done right](https://www.youtube.com/watch?v=aHZj6dDN1Fk) | [Graphify](https://github.com/Graphify-Labs/graphify) |
| 2 | SDK | [SDK setup for Claude Code, Copilot, Cursor & Windsurf](https://www.youtube.com/watch?v=DUTutpMFGWs) | [ServiceNow SDK skill](https://github.com/ServiceNow/sdk) |
| 3 | MCP | [Connect Claude AI agents to ServiceNow MCP](https://www.youtube.com/watch?v=irP6hd_uW88) | [mcp-builder](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) (Anthropic) |
| 4 | AIUX 1/5 | [AIUX/LUX course: setup](https://www.youtube.com/watch?v=2ZlCQjZm24g) | [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (Anthropic) |
| 5 | AIUX 2/5 | [AIUX/LUX course: build experience](https://www.youtube.com/watch?v=cVMBqYo0A3o) | [Figma skills](https://www.figma.com/community/ai-skills?resource_type=skills) |
| 6 | AIUX 3/5 | [AIUX/LUX course: build a Lit.js widget](https://www.youtube.com/watch?v=Z6BR1xqPh3A) | [web-artifacts-builder](https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder) (Anthropic) |
| 7 | AIUX 4/5 | [AIUX/LUX course: connect to server](https://www.youtube.com/watch?v=IeOlcPzmIVQ) | [Trail of Bits skills](https://github.com/trailofbits/skills) |
| 8 | LUX Lab | [LUX Lab: multi-agent portals](https://www.youtube.com/watch?v=jDap5-uh194) | [Superpowers](https://github.com/obra/superpowers) |
| 9 | MCP Gateway | [MCP App quick setup with the MCP Gateway](https://www.youtube.com/watch?v=0INPpNzyJn0) | [ServiceNow MCP Gateway](https://github.com/yvain13/Servicenow-mcp-gateway) (by @aibytusharm) |
| 10 | MCP Apps | [Automate ServiceNow without the UI using MCP Apps](https://www.youtube.com/watch?v=dRBy5IBVDEo) | [Document skills](https://github.com/anthropics/skills) (Anthropic: PDF, Word, Excel, PowerPoint) |
| 11 | AI Agents 1/2 | [AI agents: concepts and an AI Agent Studio demo](https://www.youtube.com/watch?v=txvxvC4BuaY) | [Bingeflix build pack](https://github.com/yvain13/yt-aibytusharM-Materials/tree/main/ai-agents) (zip download) |
| 12 | AI Agents 2/2 (final boss) | [Build Bingeflix: a movie-recommender agent and portal](https://www.youtube.com/watch?v=Yy3umEeVO5k) | The Hero showcase |
| Side quest | Homework: add a "Surprise me" section to Bingeflix | Share your GitHub link | [Canva skills](https://github.com/canva-sdks/canva-skills) |

The page is a roadmap spine, like the playlist infographic: **Start → Learn (steps 1–3) → Explore (4–8) → Execute (9–10) → Build (11–12) → ServiceNow AI FDE**, with cards alternating left and right of the spine. The skill vault shows compact tiles; tap one for its details, install command and a link to read it first.

> **Disclaimer:** apart from the ServiceNow MCP Gateway, these are third-party skills and plugins made by other people and companies (Anthropic, ServiceNow, Figma, Canva, Trail of Bits and others), not by this project or @aibytusharm. Skills can run commands and act on your behalf. Read each one's files and README carefully before you install or run it, and try it on a developer instance first.

Edit them in `SKILLS` in [`data/levels.js`](data/levels.js); a level points at one with `skill: "<id>"`, and `GAME_CONFIG.projectSkill` picks the side-quest reward.

## Hero showcase

Clearing Step 12 opens the Hero showcase: projects other players built, each with a link to its GitHub repo.

- Players submit with the **Submit your project** button, or **Share it in the showcase** after claiming the homework. Both open the issue form in [`.github/ISSUE_TEMPLATE/showcase.yml`](.github/ISSUE_TEMPLATE/showcase.yml), which tags the issue `submission`.
- A maintainer reviews it and adds the **`showcase`** label. Only issues with that label appear in the game, read live from the GitHub API, so nothing shows up unreviewed.
- Create both labels once in the repo: **Issues → Labels → New label**: `submission` and `showcase`.
- You can also add entries by hand in [`data/showcase.js`](data/showcase.js).
- The GitHub API allows 60 unauthenticated requests an hour per visitor, plenty for one page load. If it's unreachable, the hand-added entries still show.

## Which hero are you?

The button beside the title opens an 8-question personality quiz with 12 results. Players can add a nickname and a few numbers, then download a card or share it.

- Questions, roles and scoring are in [`data/heroes.js`](data/heroes.js); the art is in `assets/heroes/`.
- After changing questions run `node tools/check_heroes.js --write`. It recomputes the "Only X% of quiz paths" number on the card and warns if a role is almost impossible to get.
- Then run `node tools/build_hero_pages.js` to rebuild the share pages and link previews in `hero/` (needs Playwright).
- The percentage is about answer combinations, not players: the site collects no data. The brag numbers are self-reported, and the card says so.

## How it plays

- **All 12 levels sit on one page, one row each**: the video thumbnail on one side, its reward chest on the other, rows zigzagging left and right. There are no locks: play them in any order.
- **Click a level** to open a popup with two ways to clear it:
  - **Training:** watch the video in the popup. Only seconds you actually play count, so skipping ahead doesn't. At **90%** the chest opens.
  - **Monsters:** answer 5 questions. A wrong answer shows a hint and a link to that moment in the video. Try again until the monster falls.
- **Chest:** each clear unlocks a skill and gives **+10 hero levels** (1 level cleared = Hero LV 10, 2 = LV 20, and so on).
- **Elf guide:** click the elf by the fence for tips. A cottage sits on the horizon on wide screens.
- **Side quest:** ship a project and share its GitHub link for a **+10 LV bonus** and the Canva skills.
- Clear all 12 to earn the rank **ServiceNow AI FDE**.

Progress is saved in your browser (`localStorage`, key `aiDungeon.v1`). Use **Export/Import** at the bottom of the page to move between devices.

## Edit the content

Everything lives in [`data/levels.js`](data/levels.js): video IDs, titles, questions, timestamps and skills. No build step.

- Quiz questions live in [`docs/quiz.md`](docs/quiz.md). After editing it, run `python3 tools/build_quiz.py` to write them into `data/levels.js`. Answer options are shuffled on screen, and each explanation shows after a correct answer.
- Add `Timestamp: m:ss` under a question to make a wrong answer link to that moment in the video.
- Quiz style: short questions on one concept, four options of similar length, and a one-line explanation. The build script warns when the correct answer is the longest option, when text runs long, or when answers pile up on one letter.

## Run locally

The YouTube player needs the page served over http(s), not opened as a file:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

Repo **Settings → Pages → Deploy from a branch → `main` / root**. The site goes live at https://yvain13.github.io/ai_dungeon/.

## Honest limits

Quiz answers are public in the repo, and progress can be edited in `localStorage`. That's fine: the chest is a pointer to a good skill, not a lock, and nothing is certified.
