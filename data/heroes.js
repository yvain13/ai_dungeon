/*
 * "Which dungeon hero are you?": the 12 roles and the personality quiz.
 *
 * Each answer gives 2 points to its first role and 1 point to its second.
 * The role with most points wins; a tie goes to the role picked most recently.
 * After changing questions, run  node tools/check_heroes.js --write  to recompute
 * how often each role comes up (HERO_ODDS below, shown on the card).
 * Art: assets/heroes/<id>.webp. After changing names, traits or art, run
 * node tools/build_hero_pages.js
 */
window.HEROES = [
  { id: "hero", name: "Hero", job: "All-rounder", color: "#3F8F2A", trait: "Runs toward the P1 while everyone else mutes the channel.", move: "Weekend Sacrifice" },
  { id: "guild-master", name: "Guild Master", job: "Architect", color: "#2F5FA8", trait: "Has a map for this. And a map of the maps.", move: "Whiteboard of Destiny" },
  { id: "rearguard", name: "Rearguard", job: "Support & operations", color: "#35664A", trait: "You slept well because they didn't.", move: "Eternal Night Watch" },
  { id: "heavy-knight", name: "Heavy Knight", job: "Security & access", color: "#6B7280", trait: "The answer is no. Submit a request to hear it again.", move: "ACL Shield Wall" },
  { id: "shrine-maiden", name: "Shrine Maiden", job: "CMDB & data guardian", color: "#B83232", trait: "Can sense a duplicate record from three rooms away.", move: "Ritual of Deduplication" },
  { id: "priest", name: "Priest", job: "ITSM healer", color: "#A87A1E", trait: "Has never raised their voice on a bridge call.", move: "Blessing of the Closed Ticket" },
  { id: "hunter", name: "Hunter", job: "Tester & bug tracker", color: "#7A5A2A", trait: "Works on your machine? They'll find where it doesn't.", move: "Catch Every Bug" },
  { id: "mage", name: "Mage", job: "AI agent builder", color: "#6A3FA0", trait: "Taught a spirit to do the work. Now debugging the spirit.", move: "Summon Helpful Agent" },
  { id: "blacksmith", name: "Blacksmith", job: "Developer", color: "#B4531F", trait: "Heard \"can we buy it?\" and lit the forge anyway.", move: "Midnight Deploy Hammer" },
  { id: "rogue", name: "Rogue", job: "Automation expert", color: "#454B57", trait: "Spent six hours automating a six-minute job. No regrets.", move: "Vanish Before Stand-up" },
  { id: "bard", name: "Bard", job: "Analyst, trainer & storyteller", color: "#94660A", trait: "Turned a requirements workshop into a standing ovation.", move: "Demo of a Thousand Claps" },
  { id: "summoner", name: "Summoner", job: "Integrations & MCP", color: "#1F8080", trait: "Knows every kingdom's API and which one is lying.", move: "Open Portal: 200 OK" }
];

window.HERO_QUIZ = [
  { q: "A P1 incident lands at 4:55 on Friday. You...", a: [
    ["Jump on it. Weekend cancelled.", "hero", "rearguard"],
    ["Open the bridge call and keep everyone calm.", "priest", "bard"],
    ["Check which change went in on Thursday.", "hunter", "shrine-maiden"],
    ["Build a flow so it fixes itself next time.", "rogue", "blacksmith"] ] },
  { q: "You find 4,000 duplicate CIs in the CMDB. You...", a: [
    ["Clean them all up. By dawn.", "shrine-maiden", "priest"],
    ["Build an AI agent to sort them out.", "mage", "rogue"],
    ["Turn it into a legendary demo story.", "bard", "hero"],
    ["Lock down who can create CIs.", "heavy-knight", "hunter"] ] },
  { q: "Someone wants the admin role in production. \"Just for five minutes.\"", a: [
    ["No. And no to the next question too.", "heavy-knight", "rearguard"],
    ["Raise a request, get approval, then we talk.", "priest", "guild-master"],
    ["Fine, but I'm watching the audit log.", "rearguard", "hunter"],
    ["Automate it: access that expires in five.", "rogue", "mage"] ] },
  { q: "Pick your favourite ServiceNow weapon.", a: [
    ["App Engine Studio and an empty scoped app.", "blacksmith", "hero"],
    ["Integration Hub and a pile of API keys.", "summoner", "mage"],
    ["Automated tests and a grudge against bugs.", "hunter", "shrine-maiden"],
    ["A slide deck that gets actual applause.", "bard", "guild-master"] ] },
  { q: "Your boss wants \"something with AI\" in ServiceNow by Monday.", a: [
    ["Open AI Agent Studio and build an agent.", "mage", "summoner"],
    ["Ask which process it should improve first.", "guild-master", "heavy-knight"],
    ["Say yes, then work it out on the way.", "hero", "bard"],
    ["Code it by hand tonight. Add the AI later.", "blacksmith", "rogue"] ] },
  { q: "It's ServiceNow upgrade night. Where are you?", a: [
    ["Watching the instance until sunrise.", "rearguard", "priest"],
    ["Testing the one thing nobody tested.", "hunter", "blacksmith"],
    ["Asleep. My scheduled jobs have got this.", "rogue", "summoner"],
    ["In the war room, running the upgrade plan.", "guild-master", "hero"] ] },
  { q: "ServiceNow and Jira won't sync. Both teams blame each other.", a: [
    ["Build the integration myself. Done by lunch.", "summoner", "blacksmith"],
    ["Agree which system owns which data.", "shrine-maiden", "guild-master"],
    ["Get both teams laughing in one workshop.", "bard", "priest"],
    ["Check the integration user's access first.", "heavy-knight", "rearguard"] ] },
  { q: "The incident queue is finally empty. You...", a: [
    ["Check the monitoring. It's too quiet.", "rearguard", "shrine-maiden"],
    ["Teach an AI agent to fill in my timesheet.", "mage", "summoner"],
    ["Build that app nobody has asked for yet.", "blacksmith", "heavy-knight"],
    ["Go looking for the next P1.", "hero", "bard"] ] }
];

/* picks: one answer index per question. Returns the winning role id. */
window.scoreHero = function (picks) {
  const pts = {}, last = {};
  picks.forEach(function (p, i) {
    const a = window.HERO_QUIZ[i].a[p];
    pts[a[1]] = (pts[a[1]] || 0) + 2;
    pts[a[2]] = (pts[a[2]] || 0) + 1;
    last[a[1]] = i + 1;
  });
  return Object.keys(pts).sort(function (x, y) { return pts[y] - pts[x] || (last[y] || 0) - (last[x] || 0) || (x < y ? -1 : 1); })[0];
};

/* Share of all answer combinations (4^8 = 65,536) that lead to each role, in percent.
   Written by  node tools/check_heroes.js --write  */
window.HERO_ODDS = {"hero":12.5,"guild-master":4.8,"rearguard":12.5,"heavy-knight":7.9,"shrine-maiden":5.3,"priest":3.3,"hunter":7.7,"mage":10.8,"blacksmith":13,"rogue":6.8,"bard":10.4,"summoner":5};
