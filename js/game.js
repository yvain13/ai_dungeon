/* ServiceNow AI Dungeon: map, level popup, training (video), monsters (quiz), chest. */
(function () {
  const CFG = window.GAME_CONFIG;
  const LEVELS = window.LEVELS;
  const $ = (id) => document.getElementById(id);
  const MONSTER_ICON = "💀";

  /* ================= Hero level ================= */
  function clearedCount() { return LEVELS.filter((l) => Store.isCleared(l.id)).length; }
  function heroLevel() {
    return clearedCount() * CFG.levelsPerClear + (Store.state.project ? CFG.projectBonus : 0);
  }
  function maxHeroLevel() { return LEVELS.length * CFG.levelsPerClear + CFG.projectBonus; }
  function rank() {
    const n = clearedCount();
    if (n === LEVELS.length) return "ServiceNow AI FDE";
    if (n >= 7) return "Architect";
    if (n >= 4) return "Builder";
    if (n >= 1) return "Apprentice";
    return "Novice";
  }

  function renderHud(bump) {
    const lv = heroLevel();
    $("heroLevel").textContent = lv;
    $("heroBarFill").style.width = (lv / maxHeroLevel()) * 100 + "%";
    $("heroBar").setAttribute("aria-valuenow", lv);
    $("heroBar").setAttribute("aria-valuemax", maxHeroLevel());
    $("rank").textContent = rank();
    $("skillCount").textContent = clearedCount() + "/" + LEVELS.length;
    if (bump) {
      const el = document.querySelector(".hero-level");
      el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    }
  }

  /* ================= Toast ================= */
  let toastTimer;
  function toast(msg, ms) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), ms || 2600);
  }

  /* ================= Map ================= */
  function renderMap() {
    const list = $("nodes");
    list.innerHTML = "";
    LEVELS.forEach((lvl, i) => {
      const st = Store.state.levels[lvl.id] || {};
      const li = document.createElement("li");
      li.className = "row" + (st.cleared ? " cleared" : "") + (lvl.boss ? " boss" : "");

      const watchedPct = st.duration ? Math.min(1, (st.watched || []).length / st.duration) : 0;
      const status = st.cleared
        ? "✓ Cleared by " + (st.path === "video" ? "video" : "quiz") + " · +" + CFG.levelsPerClear + " LV"
        : watchedPct > 0 ? "Watched " + Math.round(watchedPct * 100) + "% · 90% clears it" : "Watch 90% or beat the quiz";

      li.innerHTML =
        '<span class="medal" aria-hidden="true">' + (lvl.boss ? "BOSS" : lvl.id) + "</span>" +
        '<button type="button" class="thumb-btn" data-index="' + i + '" data-tab="train" aria-label="Watch level ' + lvl.id + ": " + esc(lvl.title) + '">' +
          '<span class="thumb"><img loading="lazy" alt="" src="' + thumbUrl(lvl.videoId) + '" onerror="this.parentNode.classList.add(\'noimg\')">' +
          '<span class="play" aria-hidden="true">' + (st.cleared ? "✓" : "▶") + "</span>" +
          (watchedPct > 0 && !st.cleared ? '<span class="watched" style="width:' + watchedPct * 100 + '%"></span>' : "") +
          "</span></button>" +
        '<div class="row-info">' +
          '<span class="node-room">' + (lvl.boss ? "Final boss · " : "Level " + lvl.id + " · ") + esc(lvl.room) + "</span>" +
          '<span class="node-title">' + esc(lvl.title) + "</span>" +
          '<span class="node-promise">' + esc(lvl.promise) + "</span>" +
          '<span class="node-status">' + status + "</span>" +
          '<div class="row-actions">' +
            '<button type="button" class="btn small" data-index="' + i + '" data-tab="train">▶ Watch</button>' +
            '<button type="button" class="btn small" data-index="' + i + '" data-tab="quiz">⚔ Quiz</button>' +
          "</div>" +
        "</div>" +
        '<button type="button" class="reward" data-index="' + i + '" data-tab="' + (st.cleared ? "chest" : "train") + '" aria-label="Reward: ' + esc(lvl.skill.name) + (st.cleared ? ", collected" : ", locked") + '">' +
          '<span class="r-chest"></span>' +
          '<span class="r-name">' + esc(lvl.skill.name) + "</span>" +
          '<span class="r-sub">' + (st.cleared ? "Open skill" : "Reward · +" + CFG.levelsPerClear + " LV") + "</span>" +
        "</button>";
      li.querySelector(".r-chest").replaceWith(Sprites.make(st.cleared ? "chestOpen" : "chest"));
      li.querySelectorAll("button[data-index]").forEach((b) =>
        b.addEventListener("click", () => openLevel(i, b.dataset.tab)));
      list.appendChild(li);
    });
    requestAnimationFrame(drawPath);
  }

  function thumbUrl(id) { return "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg"; }

  function drawPath() {
    const svg = $("pathSvg");
    const box = $("map").getBoundingClientRect();
    const pts = Array.from(document.querySelectorAll(".row .medal")).map((m) => {
      const r = m.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
    });
    let html = "";
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], my = (a.y + b.y) / 2;
      const done = Store.isCleared(LEVELS[i].id) && Store.isCleared(LEVELS[i + 1].id);
      html += '<path class="seg' + (done ? " done" : "") + '" d="M' + a.x + " " + a.y +
        " C" + a.x + " " + my + " " + b.x + " " + my + " " + b.x + " " + b.y + '"/>';
    }
    svg.innerHTML = html;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ================= YouTube API ================= */
  let ytReady = null;
  function loadYouTube() {
    if (ytReady) return ytReady;
    ytReady = new Promise((resolve, reject) => {
      if (window.YT && window.YT.Player) return resolve(window.YT);
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = () => reject(new Error("blocked"));
      document.head.appendChild(s);
      setTimeout(() => reject(new Error("timeout")), 10000);
    });
    ytReady.catch(() => { ytReady = null; });
    return ytReady;
  }

  /* ================= Level popup ================= */
  const modal = $("modal");
  let cur = null;          // current level object
  let player = null;       // YT.Player
  let watched = new Set(); // seconds actually played
  let tick = null;
  let lastSaved = 0;
  let quiz = null;         // { idx, missed, slain }
  let pendingSeek = null;

  function openLevel(i, tab) {
    cur = LEVELS[i];
    const st = Store.level(cur.id);
    watched = new Set(st.watched || []);
    quiz = { idx: 0, missed: false, slain: 0 };

    $("mKicker").textContent = (cur.boss ? "FINAL BOSS" : "LV " + cur.id) + " · " + cur.room + (cur.placeholder ? " · placeholder video" : "");
    $("mTitle").textContent = cur.title;
    const promise = $("mPromise");
    promise.textContent = cur.promise;
    if (st.cleared) {
      promise.insertAdjacentHTML("beforeend",
        ' · <span class="cleared-flag">✓ Cleared</span> <button type="button" class="btn small" id="reopenChest">Open chest</button>');
      $("reopenChest").addEventListener("click", () => showChest(false, st.path));
    }

    $("tabTrain").parentElement.hidden = false;
    $("panelChest").hidden = true;
    $("panelChest").classList.remove("open");
    buildRunes();
    updateWatch();
    renderQuiz();
    selectTab(tab === "quiz" ? "quiz" : "train");

    if (!modal.open) modal.showModal();
    startPlayer();
    if (tab === "chest" && st.cleared) showChest(false, st.path);
  }

  function closeLevel() {
    stopTracking();
    if (cur) Store.setWatched(cur.id, watched);
    if (player && player.destroy) { try { player.destroy(); } catch (e) {} }
    player = null;
    $("ytPlayer").replaceWith(Object.assign(document.createElement("div"), { id: "ytPlayer" }));
    if (modal.open) modal.close();
    cur = null;
    renderMap();
    renderHud();
  }

  function selectTab(which) {
    const train = which === "train";
    $("tabTrain").setAttribute("aria-selected", train);
    $("tabQuiz").setAttribute("aria-selected", !train);
    $("panelTrain").hidden = !train;
    $("panelQuiz").hidden = train;
    $("panelChest").hidden = true;
    if (!train && player && player.pauseVideo) { try { player.pauseVideo(); } catch (e) {} }
  }

  /* ---------- Training: watch tracking ---------- */
  function startPlayer() {
    const level = cur;
    loadYouTube().then((YT) => {
      if (cur !== level) return;
      player = new YT.Player("ytPlayer", {
        videoId: level.videoId,
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
        events: {
          onReady: () => {
            if (pendingSeek != null) { seekTo(pendingSeek); pendingSeek = null; }
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) startTracking(); else stopTracking();
          }
        }
      });
    }).catch(() => {
      $("ytPlayer").innerHTML = '<div class="video-error">The video player could not load here. ' +
        '<a href="https://www.youtube.com/watch?v=' + level.videoId + '" target="_blank" rel="noopener">Watch on YouTube</a>' +
        " or clear this level with the Monsters quiz.</div>";
    });
  }

  function startTracking() {
    if (tick) return;
    tick = setInterval(() => {
      if (!player || !player.getCurrentTime) return;
      const t = Math.floor(player.getCurrentTime());
      watched.add(t);
      const dur = Math.floor(player.getDuration() || 0);
      if (dur && cur) Store.level(cur.id).duration = dur;
      if (Date.now() - lastSaved > 5000 && cur) { Store.setWatched(cur.id, watched); lastSaved = Date.now(); }
      updateWatch();
    }, 250);
  }
  function stopTracking() { clearInterval(tick); tick = null; }

  function buildRunes() {
    const r = $("runes");
    r.innerHTML = "";
    for (let i = 0; i < 10; i++) {
      const s = document.createElement("span");
      if (i === 8) s.classList.add("goal");
      s.appendChild(document.createElement("i"));
      r.appendChild(s);
    }
  }

  function updateWatch() {
    if (!cur) return;
    const st = Store.level(cur.id);
    const dur = st.duration || 0;
    const pct = dur ? Math.min(1, watched.size / dur) : 0;
    const goal = CFG.watchThreshold;
    // runes fill toward the 90% goal: 9 runes = goal, the 10th = full video
    Array.from($("runes").children).forEach((s, i) => {
      const fill = Math.max(0, Math.min(1, (pct * 10) - i));
      s.firstChild.style.width = fill * 100 + "%";
      s.classList.toggle("full", fill >= 1);
    });
    const txt = $("watchText");
    if (st.cleared && st.path === "video") {
      txt.innerHTML = "<b>Watched " + Math.round(pct * 100) + "%</b>. This level is cleared.";
    } else if (!dur) {
      txt.innerHTML = "Press play. Only seconds you actually watch count. The door opens at <b>90%</b>.";
    } else {
      txt.innerHTML = "<b>Watched " + Math.round(pct * 100) + "%</b> · the door opens at 90%. Skipping ahead doesn't count.";
    }
    if (pct >= goal && !st.cleared) {
      Store.setWatched(cur.id, watched);
      if (player && player.pauseVideo) { try { player.pauseVideo(); } catch (e) {} }
      const first = Store.clear(cur.id, "video");
      showChest(first, "video");
    }
  }

  function seekTo(sec) {
    if (player && player.seekTo) { player.seekTo(sec, true); player.playVideo(); }
    else pendingSeek = sec;
  }

  /* ---------- Monsters: quiz ---------- */
  function renderQuiz() {
    const qs = cur.questions;
    const done = quiz.idx >= qs.length;

    // progress: skulls for normal levels, health bar for the boss
    const sk = $("skulls");
    sk.className = cur.boss ? "hpbar" : "skulls";
    sk.innerHTML = qs.map((_, i) => cur.boss
      ? '<span class="' + (i < quiz.slain ? "gone" : "") + '"></span>'
      : '<span class="' + (i < quiz.slain ? "slain" : "") + '">' + MONSTER_ICON + "</span>").join("");
    sk.setAttribute("aria-label", (cur.boss ? "Boss health: " + (qs.length - quiz.slain) + " of " + qs.length : quiz.slain + " of " + qs.length + " monsters slain"));

    const hf = $("heroFighter");
    if (!hf.firstChild) hf.appendChild(Sprites.make("hero"));
    const mf = $("monsterFighter");
    mf.innerHTML = "";
    mf.className = "fighter monster";
    if (!done) {
      mf.appendChild(Sprites.make(cur.monster, cur.boss ? "boss" : ""));
      flash(mf, "spawn");
    }

    if (done) return;
    const q = qs[quiz.idx];
    $("qCount").textContent = (cur.boss ? "Boss hit " : "Monster ") + (quiz.idx + 1) + " of " + qs.length;
    $("qText").textContent = q.q;
    $("feedback").textContent = "";
    $("feedback").className = "feedback";
    const box = $("answers");
    box.innerHTML = "";
    q.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = String.fromCharCode(65 + i) + ". " + opt;
      b.addEventListener("click", () => answer(i, b));
      box.appendChild(b);
    });
  }

  function answer(i, btn) {
    const q = cur.questions[quiz.idx];
    const fb = $("feedback");
    if (i === q.answer) {
      btn.classList.add("right");
      Array.from($("answers").children).forEach((b) => (b.disabled = true));
      fb.className = "feedback good";
      fb.textContent = cur.boss ? "Direct hit! The boss staggers." : "Monster slain!";
      flash($("heroFighter"), "attack");
      setTimeout(() => flash($("monsterFighter"), "hit"), 150);
      quiz.slain++;
      quiz.idx++;
      quiz.missed = false;
      setTimeout(() => {
        if (!cur) return;
        if (quiz.idx >= cur.questions.length) {
          if (cur.boss) flash(modal, "shake");
          const first = Store.clear(cur.id, "quiz");
          renderQuiz();
          setTimeout(() => showChest(first, "quiz"), cur.boss ? 500 : 150);
        } else renderQuiz();
      }, 750);
    } else {
      btn.classList.add("wrong");
      btn.disabled = true;
      quiz.missed = true;
      flash($("monsterFighter"), "shrug");
      fb.className = "feedback bad";
      fb.innerHTML = "It shrugs off the hit. Hint: " + esc(q.hint) +
        ' <button type="button" id="hintSeek">Watch this part (' + fmt(q.timestamp) + ")</button>";
      $("hintSeek").addEventListener("click", () => { selectTab("train"); seekTo(q.timestamp); });
    }
  }

  function fmt(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

  function flash(el, cls) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 800);
  }

  /* ---------- Chest ---------- */
  function showChest(firstClear, path) {
    stopTracking();
    $("tabTrain").parentElement.hidden = true;
    $("panelTrain").hidden = true;
    $("panelQuiz").hidden = true;
    const panel = $("panelChest");
    panel.hidden = false;
    panel.classList.remove("open");

    const holder = $("chestHolder");
    holder.innerHTML = "";
    const chest = Sprites.make("chest");
    holder.appendChild(chest);

    const s = cur.skill;
    $("skillName").textContent = s.name;
    $("skillBuilds").textContent = s.builds;
    $("skillLink").href = CFG.repoUrl ? CFG.repoUrl.replace(/\/$/, "") + "/blob/main/" + s.file : s.file;
    $("levelUp").textContent = firstClear
      ? "LEVEL UP! HERO LV " + heroLevel()
      : "Cleared by " + (path === "video" ? "video" : "quiz") + " · your skill";

    setTimeout(() => {
      Sprites.draw(chest, "chestOpen");
      panel.classList.add("open");
      sparkles(panel.querySelector(".chest-stage"));
    }, 450);

    if (firstClear) {
      renderHud(true);
      renderMap();
      if (clearedCount() === LEVELS.length) {
        setTimeout(() => toast("ALL 10 LEVELS CLEARED! You are a ServiceNow AI FDE.", 5000), 900);
      } else {
        setTimeout(() => toast("+" + CFG.levelsPerClear + " LV · Skill collected: " + s.name), 600);
      }
    }
    $("skillLink").focus({ preventScroll: true });
  }

  function sparkles(stage) {
    if (document.body.classList.contains("reduce-motion")) return;
    for (let i = 0; i < 14; i++) {
      const sp = document.createElement("span");
      sp.className = "sparkle";
      sp.style.left = 50 + (Math.random() * 40 - 20) + "%";
      sp.style.top = 50 + (Math.random() * 20) + "%";
      sp.style.animationDelay = Math.random() * 0.5 + "s";
      stage.appendChild(sp);
      setTimeout(() => sp.remove(), 2200);
    }
  }

  /* ================= Side quest ================= */
  function renderQuest() {
    const p = Store.state.project;
    $("quest").classList.toggle("done", !!p);
    $("questForm").hidden = !!p;
    const done = $("questDone");
    done.hidden = !p;
    if (p) {
      done.innerHTML = "✓ Bonus claimed for <a href=\"" + esc(p.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(p.url.replace("https://github.com/", "")) +
        '</a> · <button type="button" class="btn small" id="questChange">Change link</button>';
      $("questChange").addEventListener("click", () => {
        $("questUrl").value = p.url;
        $("questForm").hidden = false;
        done.hidden = true;
      });
    }
  }

  $("questForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const url = $("questUrl").value.trim();
    if (!/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/.test(url)) {
      toast("Use a GitHub repo link: https://github.com/you/project");
      return;
    }
    const first = !Store.state.project;
    Store.setProject(url);
    renderQuest();
    renderHud(first);
    if (first) toast("PROJECT SHIPPED! +" + CFG.projectBonus + " LV bonus");
  });

  /* ================= Toolbar ================= */
  function shareText() {
    const skills = LEVELS.filter((l) => Store.isCleared(l.id)).map((l) => l.skill.name);
    return "I'm Hero LV " + heroLevel() + " (" + rank() + ") in ServiceNow AI Dungeon: " +
      skills.length + "/10 AI skills collected" + (Store.state.project ? " and a project shipped" : "") +
      ". " + location.href.split("#")[0];
  }

  function copy(text, okMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast(okMsg), () => window.prompt("Copy this:", text));
    } else window.prompt("Copy this:", text);
  }

  $("btnShare").addEventListener("click", () => copy(shareText(), "Run copied. Paste it anywhere!"));
  $("btnExport").addEventListener("click", () => copy(Store.exportText(), "Save copied as text"));
  $("btnImport").addEventListener("click", () => {
    const t = window.prompt("Paste your exported save:");
    if (!t) return;
    try { Store.importText(t); applySettings(); refreshAll(); toast("Save imported"); }
    catch (e) { toast("That doesn't look like a save"); }
  });
  $("btnReset").addEventListener("click", () => {
    if (window.confirm("Reset all progress in this browser?")) { Store.reset(); applySettings(); refreshAll(); toast("Progress reset"); }
  });
  $("btnMotion").addEventListener("click", () => {
    Store.state.settings.reduceMotion = !Store.state.settings.reduceMotion;
    Store.save();
    applySettings();
  });
  function applySettings() {
    const on = !!Store.state.settings.reduceMotion;
    document.body.classList.toggle("reduce-motion", on);
    $("btnMotion").setAttribute("aria-pressed", on);
  }

  /* ================= Modal wiring ================= */
  $("mClose").addEventListener("click", closeLevel);
  $("chestBack").addEventListener("click", closeLevel);
  modal.addEventListener("cancel", (e) => { e.preventDefault(); closeLevel(); }); // Esc
  modal.addEventListener("click", (e) => { if (e.target === modal) closeLevel(); }); // backdrop
  $("tabTrain").addEventListener("click", () => selectTab("train"));
  $("tabQuiz").addEventListener("click", () => selectTab("quiz"));

  // Arrow keys move between levels on the map, following the path order.
  $("nodes").addEventListener("keydown", (e) => {
    const btn = e.target.closest("button[data-index]");
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") return; // let left/right stay inside a row
    if (!btn) return;
    const i = Number(btn.dataset.index);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = document.querySelector('.thumb-btn[data-index="' + Math.max(0, Math.min(LEVELS.length - 1, i + step)) + '"]');
    if (next) next.focus();
  });

  /* ================= Boot ================= */
  function refreshAll() { renderMap(); renderHud(); renderQuest(); }

  Sprites.draw($("heroSprite"), "hero");
  $("channelLink").href = CFG.channelUrl;
  applySettings();
  refreshAll();
  let rz;
  window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(drawPath, 100); });
  window.addEventListener("load", drawPath);
})();
