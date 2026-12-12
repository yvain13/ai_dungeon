# ServiceNow AI Dungeon

A free, single-page pixel-art game for ServiceNow developers. Ten dungeon levels, each tied to a video from [@aibytusharm](https://www.youtube.com/@aibytusharm). Clear a level to collect an AI skill file you can hand to your own coding agent.

## How it plays

- **All 10 levels sit on one page, one row each**: the video thumbnail on one side, its reward chest on the other, rows zigzagging left and right. There are no locks: play them in any order.
- **Click a level** to open a popup with two ways to clear it:
  - **Training:** watch the video in the popup. Only seconds you actually play count, so skipping ahead doesn't. At **90%** the chest opens.
  - **Monsters:** answer 5 questions. A wrong answer shows a hint and a link to that moment in the video. Try again until the monster falls.
- **Chest:** each clear gives you a skill file and **+10 hero levels** (1 level cleared = Hero LV 10, 2 = LV 20, and so on).
- **Side quest:** ship a project and share its GitHub link for a **+10 LV bonus**.
- Clear all 10 to earn the rank **ServiceNow AI FDE**.

Progress is saved in your browser (`localStorage`, key `aiDungeon.v1`). Use **Save → Export/Import** to move between devices.

## Edit the content

Everything lives in [`data/levels.js`](data/levels.js): video IDs, room names, questions, hints, timestamps and skill cards. No build step.

- Levels 6 to 10 currently **reuse the first five videos as placeholders** (`placeholder: true`).
- Questions, hints and timestamps are drafts: check each one against its video.
- Skill files in [`skills/`](skills) are stubs to fill in.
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
