/* Progress is saved in this browser only, under one localStorage key. */
(function () {
  const KEY = "aiDungeon.v1";

  function blank() {
    return { levels: {}, project: null, settings: { reduceMotion: false } };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const data = JSON.parse(raw);
      return Object.assign(blank(), data, { settings: Object.assign(blank().settings, data.settings) });
    } catch (e) {
      return blank();
    }
  }

  let state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }

  function level(id) {
    if (!state.levels[id]) state.levels[id] = { cleared: false, path: null, date: null, watched: [] };
    return state.levels[id];
  }

  window.Store = {
    get state() { return state; },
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
    setWatched(id, secondsSet) { level(id).watched = Array.from(secondsSet); save(); },
    setProject(url) { state.project = url ? { url, date: new Date().toISOString() } : null; save(); },
    reset() { state = blank(); save(); },
    exportText() { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); },
    importText(text) {
      const data = JSON.parse(decodeURIComponent(escape(atob(text.trim()))));
      if (!data || typeof data.levels !== "object") throw new Error("Not a save");
      state = Object.assign(blank(), data);
      save();
    }
  };
})();
