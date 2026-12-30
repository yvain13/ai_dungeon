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
  { id: "hunter", name: "Hunter", job: "Tester & bug tracker", color: "#7A5A2A", trait: "Works on your machine? They will find the machine where it doesn't.", move: "Repro Steps of Doom" },
  { id: "mage", name: "Mage", job: "AI agent builder", color: "#6A3FA0", trait: "Taught a spirit to do the work. Now debugging the spirit.", move: "Summon Helpful Agent" },
  { id: "blacksmith", name: "Blacksmith", job: "Developer", color: "#B4531F", trait: "Heard \"can we buy it?\" and lit the forge anyway.", move: "Midnight Deploy Hammer" },
  { id: "rogue", name: "Rogue", job: "Automation expert", color: "#454B57", trait: "Spent six hours automating a six-minute job. No regrets.", move: "Vanish Before Stand-up" },
  { id: "bard", name: "Bard", job: "Analyst, trainer & storyteller", color: "#C08A12", trait: "Turned a requirements workshop into a standing ovation.", move: "Demo of a Thousand Claps" },
  { id: "summoner", name: "Summoner", job: "Integrations & MCP", color: "#1F8080", trait: "Knows every kingdom's API and which one is lying.", move: "Open Portal: 200 OK" }
];

window.HERO_QUIZ = [
  { q: "A P1 dragon lands at 4:55 on Friday. You...", a: [
    ["Grab a sword. Weekend cancelled.", "hero", "rearguard"],
    ["Open a bridge call and pass around tea.", "priest", "bard"],
    ["Ask who changed the dragon on Thursday.", "hunter", "shrine-maiden"],
    ["Write a flow so dragons close themselves.", "rogue", "blacksmith"] ] },
  { q: "You find 4,000 duplicate goblins in the CMDB.", a: [
    ["Cleanse them. All of them. By dawn.", "shrine-maiden", "priest"],
    ["Train an AI goblin to sort the goblins.", "mage", "rogue"],
    ["Write a ballad: \"Goblin (Copy) (Final) (2)\".", "bard", "hero"],
    ["Lock the door. Then ask who left it open.", "heavy-knight", "hunter"] ] },
  { q: "A stranger wants the admin role. \"Just for five minutes.\"", a: [
    ["No. And no to the next question too.", "heavy-knight", "rearguard"],
    ["Right form, right approver, then we talk.", "priest", "guild-master"],
    ["Let them in, then follow them with a lantern.", "rearguard", "hunter"],
    ["Hand over a magic ring that expires in five.", "rogue", "mage"] ] },
  { q: "Choose your weapon.", a: [
    ["A hammer and an empty scoped app.", "blacksmith", "hero"],
    ["A portal to every other kingdom's API.", "summoner", "mage"],
    ["A magnifying glass and a grudge.", "hunter", "shrine-maiden"],
    ["A slide deck that gets actual applause.", "bard", "guild-master"] ] },
  { q: "The king wants \"something with AI\" by Monday.", a: [
    ["Summon an agent and teach it manners.", "mage", "summoner"],
    ["Draw the map first. Which king? What for?", "guild-master", "heavy-knight"],
    ["Say yes, then work it out on the way.", "hero", "bard"],
    ["Forge it by hand tonight. Label it later.", "blacksmith", "rogue"] ] },
  { q: "It's upgrade night. Where are you?", a: [
    ["On the wall until sunrise, just in case.", "rearguard", "priest"],
    ["Testing the one thing nobody tested.", "hunter", "blacksmith"],
    ["Asleep. The scheduled jobs have got this.", "rogue", "summoner"],
    ["In the war room, moving tiny flags around.", "guild-master", "hero"] ] },
  { q: "Two kingdoms refuse to talk to each other.", a: [
    ["Open a portal between them. Talk now.", "summoner", "blacksmith"],
    ["Give them one clean list of who owns what.", "shrine-maiden", "guild-master"],
    ["Get them singing the same song by lunch.", "bard", "priest"],
    ["Guard the bridge and log every crossing.", "heavy-knight", "rearguard"] ] },
  { q: "The dungeon is finally quiet. You...", a: [
    ["Oil the hinges nobody else remembers.", "rearguard", "shrine-maiden"],
    ["Teach a small spirit to do your timesheet.", "mage", "summoner"],
    ["Forge something new. Quiet is suspicious.", "blacksmith", "heavy-knight"],
    ["Go looking for the next dragon.", "hero", "bard"] ] }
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
