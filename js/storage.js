/* Progress is saved in this browser only, under one localStorage key.
 *
 * Several tabs can have the game open at once, and each keeps its own copy in memory.
 * So a save never overwrites what is stored: it merges. Progress only grows (a cleared
 * level stays cleared, watched seconds are combined), and other tabs pick up changes
 * through the "storage" event. Only Reset and Import replace progress on purpose;
 * they stamp "since" so every tab knows to drop what it had from before.
 */
(function () {
  const KEY = "aiDungeon.v1";

  function blank() {
    return { since: 0, levels: {}, project: null, hero: null, settings: { reduceMotion: false } };
  }

  function normalise(data) {
    const s = Object.assign(blank(), data);
    s.settings = Object.assign(blank().settings, data && data.settings);
    s.levels = s.levels && typeof s.levels === "object" ? s.levels : {};
    return s;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? normalise(JSON.parse(raw)) : blank();
    } catch (e) {
      return blank();
    }
  }

  /* Fold `other` (what another tab saved) into `into` (this tab's copy). */
  function merge(into, other) {
    if ((other.since || 0) > (into.since || 0)) {
      // Another tab reset or imported after this tab's copy began: start from that.
      const settings = into.settings;
      Object.assign(into, normalise(other), { settings: settings });
      return into;
    }
    if ((other.since || 0) < (into.since || 0)) return into; // stale copy from before a reset
    Object.keys(other.levels).forEach((id) => {
      const b = other.levels[id];
      const a = into.levels[id];
      if (!a) { into.levels[id] = b; return; }
      if (b.cleared && !a.cleared) { a.cleared = true; a.path = b.path; a.date = b.date; }
      const seen = new Set(a.watched || []);
      (b.watched || []).forEach((t) => seen.add(t));
      a.watched = Array.from(seen);
      a.duration = Math.max(a.duration || 0, b.duration || 0) || undefined;
    });
    if (!into.project && other.project) into.project = other.project;
    if (other.hero && (!into.hero || (other.hero.at || 0) > (into.hero.at || 0))) into.hero = other.hero; // newest card wins
    return into;
  }

  let state = load();

  function write() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }
  function save() { merge(state, load()); write(); }

  function level(id) {
    if (!state.levels[id]) state.levels[id] = { cleared: false, path: null, date: null, watched: [] };
    return state.levels[id];
  }

  // Another tab saved: take its progress, then let the game redraw.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    merge(state, load());
    if (typeof window.Store.onChange === "function") window.Store.onChange();
  });

  window.Store = {
    get state() { return state; },
    onChange: null,
    level,
    save,
    isCleared: (id) => !!(state.levels[id] && state.levels[id].cleared),
    clear(id, path) {
      const l = level(id);
      const first = !l.cleared;
      if (first) { l.cleared = true; l.path = path; l.date = new Date().toISOString(); }
      save();
      return first;
    },
    setWatched(id, secondsSet) {
      const l = level(id);
      const seen = new Set(l.watched || []);
      secondsSet.forEach((t) => seen.add(t));
      l.watched = Array.from(seen);
      save();
    },
    setProject(url) { state.project = url ? { url, date: new Date().toISOString() } : null; save(); },
    setHero(hero) { state.hero = Object.assign({}, hero, { at: Date.now() }); save(); },
    reset() { state = blank(); state.since = Date.now(); write(); },
    exportText() { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); },
    importText(text) {
      const data = JSON.parse(decodeURIComponent(escape(atob(text.trim()))));
      if (!data || typeof data.levels !== "object") throw new Error("Not a save");
      state = normalise(data);
      state.since = Date.now();
      write();
    }
  };
})();
