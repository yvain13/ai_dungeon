// Works out how often each role comes up over every possible set of answers.
// Usage: node tools/check_heroes.js           check that HERO_ODDS is up to date
//        node tools/check_heroes.js --write   recompute HERO_ODDS in data/heroes.js
global.window = {};
const fs = require("fs"), path = require("path");
const file = path.join(__dirname, "../data/heroes.js");
require(file);
const ids = window.HEROES.map((h) => h.id), quiz = window.HERO_QUIZ;
quiz.forEach((q) => q.a.forEach((a) => a.slice(1).forEach((r) => { if (!ids.includes(r)) throw new Error("Unknown role " + r); })));

const total = 4 ** quiz.length, odds = Object.fromEntries(ids.map((id) => [id, 0]));
for (let c = 0; c < total; c++) odds[window.scoreHero(quiz.map((_, i) => Math.floor(c / 4 ** i) % 4))]++;
ids.forEach((id) => { odds[id] = Math.round(1000 * odds[id] / total) / 10; console.log(id.padEnd(15), odds[id] + "%"); });

if (process.argv.includes("--write")) {
  const src = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, src.replace(/window\.HERO_ODDS = \{.*\};/, () => "window.HERO_ODDS = " + JSON.stringify(odds) + ";"));
  console.log("Updated data/heroes.js");
} else if (JSON.stringify(odds) !== JSON.stringify(window.HERO_ODDS)) {
  console.error("HERO_ODDS is out of date: run with --write"); process.exit(1);
}
if (ids.some((id) => odds[id] < 3)) { console.error("A role comes up in under 3% of answer paths."); process.exit(1); }
