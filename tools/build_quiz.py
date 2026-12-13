#!/usr/bin/env python3
"""Build the game's quiz questions from docs/quiz.md into data/levels.js.

Usage: python3 tools/build_quiz.py

docs/quiz.md has one "## Video N: ..." section per level, in level order,
each with five "### Question" blocks:

    question text
    * A) ... (four options, A to D)
    Correct Answer: B
    Explanation: ...
    Timestamp: 4:05      (optional: where a wrong answer's link jumps to)

Each level's `questions: [...]` array in data/levels.js is replaced.
It also warns about quiz tells: the right answer being the longest option,
long wordy options, and correct answers piling up on one letter.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUIZ = ROOT / "docs" / "quiz.md"
LEVELS = ROOT / "data" / "levels.js"


def parse(md):
    videos = []
    for vid_block in re.split(r"^## Video \d+:.*$", md, flags=re.M)[1:]:
        questions = []
        for qb in re.split(r"^### Question \d+\s*$", vid_block, flags=re.M)[1:]:
            lines = [l.strip() for l in qb.strip().splitlines() if l.strip()]
            text, options, answer, explain, ts = [], [], None, "", None
            for l in lines:
                m = re.match(r"^\*\s*([A-D])\)\s*(.+)$", l)
                if m:
                    options.append(m.group(2))
                elif l.startswith("Correct Answer:"):
                    answer = "ABCD".index(l.split(":", 1)[1].strip()[0])
                elif l.startswith("Explanation:"):
                    explain = l.split(":", 1)[1].strip()
                elif l.startswith("Timestamp:"):
                    mm, ss = l.split(":", 1)[1].strip().split(":")
                    ts = int(mm) * 60 + int(ss)
                elif not options:
                    text.append(l)
            if len(options) != 4 or answer is None or not text:
                sys.exit("Could not read a question near: " + qb.strip()[:80])
            q = {"q": " ".join(text), "options": options, "answer": answer, "explain": explain}
            if ts is not None:
                q["timestamp"] = ts
            questions.append(q)
        videos.append(questions)
    return videos


def to_js(questions):
    out = []
    for q in questions:
        out.append("      " + json.dumps(q, ensure_ascii=False))
    return "    questions: [\n" + ",\n".join(out) + "\n    ]"


def check(videos):
    """Warn about quiz tells: the right answer being the longest option, or piling up on one letter."""
    warnings, counts = [], {k: 0 for k in "ABCD"}
    n = 0
    for v, qs in enumerate(videos, 1):
        for q in qs:
            n += 1
            counts["ABCD"[q["answer"]]] += 1
            lens = [len(o) for o in q["options"]]
            right = lens[q["answer"]]
            if right == max(lens) and lens.count(right) == 1:
                warnings.append(f"Q{n} (video {v}): the correct answer is the longest option")
            if any(len(o) > 70 for o in q["options"]) or len(q["q"]) > 110:
                warnings.append(f"Q{n} (video {v}): question or option is long, keep it short")
    expected = n / 4
    for k, c in counts.items():
        if abs(c - expected) > max(2, n * 0.1):
            warnings.append(f"Answer {k} is correct {c} times out of {n}, spread answers out")
    print("Correct answers per letter: " + ", ".join(f"{k} {c}" for k, c in counts.items()))
    for w in warnings:
        print("WARNING: " + w)
    return warnings


def main():
    videos = parse(QUIZ.read_text(encoding="utf-8"))
    check(videos)
    js = LEVELS.read_text(encoding="utf-8")
    blocks = list(re.finditer(r"    questions: \[\n.*?\n    \]", js, flags=re.S))
    if len(blocks) != len(videos):
        sys.exit(f"levels.js has {len(blocks)} levels but quiz.md has {len(videos)} videos")
    for m, qs in reversed(list(zip(blocks, videos))):
        js = js[:m.start()] + to_js(qs) + js[m.end():]
    LEVELS.write_text(js, encoding="utf-8")
    print(f"Wrote {sum(len(v) for v in videos)} questions for {len(videos)} levels.")


if __name__ == "__main__":
    main()
