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
    $("heroSegs").innerHTML = segsHtml(LEVELS.length, clearedCount(), "done");
    $("heroSegs").setAttribute("aria-label", clearedCount() + " of " + LEVELS.length + " levels cleared");
    $("rank").textContent = rank();
    $("skillCount").textContent = clearedCount() + "/" + LEVELS.length;
    if (bump) {
      const el = document.querySelector(".hero-level");
      el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    }
  }

  /* ================= Toast ================= */
  let toastTimer;
  window.gameToast = toast; // also used by js/cards.js
  function toast(msg, ms) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), ms || 2600);
  }

  /* ================= The spine ================= */
  const PHASES = window.PHASES || [];
  const SKILLS = window.SKILLS || [];
  function titleText(l) { return l.pre + l.hl + l.post; }
  function titleHtml(l) { return esc(l.pre) + '<span class="hl">' + esc(l.hl) + "</span>" + esc(l.post); }
  function stepTag(l) { return "Step " + l.id + " of " + LEVELS.length + " · " + l.tag; }
  function segsHtml(n, upTo, cls) {
    let h = "";
    for (let k = 0; k < n; k++) h += '<span class="' + (k < upTo ? cls : "") + '"></span>';
    return h;
  }
  function skill(id) { return SKILLS.find((p) => p.id === id) || { id: id, name: id, power: "", desc: "", by: "", url: "#", install: [] }; }
  function skillLevel(id) { return LEVELS.find((l) => l.skill === id); }
  function installHtml(sk) { return "<code>" + sk.install.map(esc).join("<br>") + "</code>"; }
  function byLine(sk) { return "By " + esc(sk.by) + (sk.own ? " · made for this channel" : " · third-party"); }

  function pill(cls, html) {
    const li = document.createElement("li");
    li.className = "spine-pill " + cls;
    li.innerHTML = html;
    return li;
  }

  function renderMap() {
    const list = $("rows");
    list.innerHTML = "";
    list.appendChild(pill("start", "Start"));
    let lastPhase = null;

    LEVELS.forEach((lvl, i) => {
      if (lvl.phase !== lastPhase) {
        const ph = PHASES.find((p) => p.name === lvl.phase);
        list.appendChild(pill("phase", esc(lvl.phase) + (ph ? "<small>" + esc(ph.line) + "</small>" : "")));
        lastPhase = lvl.phase;
      }
      const st = Store.state.levels[lvl.id] || {};
      const sk = skill(lvl.skill);
      const li = document.createElement("li");
      li.className = "step " + (i % 2 === 0 ? "l" : "r") + (st.cleared ? " cleared" : "") + (lvl.boss ? " boss" : "");

      const watchedPct = st.duration ? Math.min(1, (st.watched || []).length / st.duration) : 0;
      const status = st.cleared
        ? "✓ Cleared by " + (st.path === "video" ? "video" : "quiz")
        : watchedPct > 0 ? "Watched " + Math.round(watchedPct * 100) + "%" : "";

      li.innerHTML =
        '<div class="card">' +
          '<button type="button" class="thumb-btn" data-index="' + i + '" data-tab="train" aria-label="Watch: ' + esc(titleText(lvl)) + '">' +
            '<span class="thumb"><img loading="lazy" alt="" src="' + thumbUrl(lvl.videoId) + '" onerror="this.parentNode.classList.add(\'noimg\')">' +
            '<span class="play" aria-hidden="true">' + (st.cleared ? "✓" : "▶") + "</span>" +
            (watchedPct > 0 && !st.cleared ? '<span class="watched" style="width:' + watchedPct * 100 + '%"></span>' : "") +
            "</span></button>" +
          '<div class="row-info">' +
            '<p class="tag">' + esc(lvl.tag) + "</p>" +
            '<h2 class="row-title">' + titleHtml(lvl) + "</h2>" +
            '<p class="row-desc">' + esc(lvl.desc) + "</p>" +
            '<div class="row-actions">' +
              '<button type="button" class="btn sm" data-index="' + i + '" data-tab="train">▶ Watch</button>' +
              '<button type="button" class="btn sm soft" data-index="' + i + '" data-tab="quiz">⚔ Quiz</button>' +
              (status ? '<span class="status">' + status + "</span>" : "") +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="node" aria-hidden="true">' + (st.cleared ? "✓" : lvl.id) + "</div>" +
        '<div class="aside">' +
          '<div class="stage">' + esc(lvl.phase) + "</div>" +
          '<div class="stage-sub">Step ' + lvl.id + " of " + LEVELS.length + (lvl.boss ? " · final boss" : "") + "</div>" +
          '<button type="button" class="reward" data-index="' + i + '" data-tab="' + (st.cleared ? "chest" : "train") + '" aria-label="Reward skill: ' + esc(sk.name) + (st.cleared ? ", collected" : ", not yet earned") + '">' +
            '<span class="r-chest"></span><span>' +
            '<span class="r-pu">' + esc(sk.power) + "</span>" +
            '<span class="r-name">' + esc(sk.name) + "</span>" +
            '<span class="r-sub">' + (st.cleared ? "Open the chest" : "+" + CFG.levelsPerClear + " LV reward") + "</span>" +
          "</span></button>" +
        "</div>";
      li.querySelector(".r-chest").replaceWith(Sprites.make(st.cleared ? "chestOpen" : "chest"));
      li.querySelectorAll("button[data-index]").forEach((b) =>
        b.addEventListener("click", () => openLevel(i, b.dataset.tab)));
      list.appendChild(li);
    });

    const won = clearedCount() === LEVELS.length;
    list.appendChild(pill("finish" + (won ? " won" : ""),
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>' +
      (won ? "You're a ServiceNow AI FDE" : "Finish: ServiceNow AI FDE")));
    renderPowerups();
    renderShowcase();
  }

  function skillState(p) {
    const lvl = skillLevel(p.id);
    const isQuest = !lvl && p.id === CFG.projectSkill;
    const open = lvl ? Store.isCleared(lvl.id) : isQuest ? !!Store.state.project : true;
    return { lvl: lvl, open: open, how: lvl ? "Clear Step " + lvl.id : "Ship a project" };
  }
  function skillNote(s) {
    return s.own
      ? "<strong>Open-source tool.</strong> Read its README and try it on a developer instance before real data."
      : "<strong>Third-party skill.</strong> Made by " + esc(s.by) + ", not by this game or @aibytusharm. Skills can run commands for you: read its files and README carefully before you install or run it.";
  }

  function renderPowerups() {
    const ul = $("powerups");
    if (!ul) return;
    ul.innerHTML = "";
    const order = (p) => { const l = skillLevel(p.id); return l ? l.id : 99; };
    SKILLS.filter((p) => !p.kind).sort((x, y) => order(x) - order(y)).forEach((p) => {
      const st = skillState(p);
      const li = document.createElement("li");
      li.innerHTML =
        '<button type="button" class="pu ' + (st.open ? "unlocked" : "locked") + '" aria-haspopup="dialog">' +
          '<span class="pu-icon" aria-hidden="true">' + esc(p.icon) + "</span>" +
          '<span class="pu-text"><span class="power">' + esc(p.power.replace(/^Power of /, "")) + "</span>" +
          '<span class="pu-name">' + esc(p.name) + "</span>" +
          '<span class="pu-state">' + (st.open ? "✓ Unlocked" : "🔒 " + st.how) + "</span></span>" +
        "</button>";
      li.firstChild.addEventListener("click", () => openSkill(p));
      ul.appendChild(li);
    });
  }

  function openSkill(p) {
    const st = skillState(p);
    $("sdIcon").textContent = p.icon;
    $("sdPower").textContent = p.power;
    $("sdName").textContent = p.name;
    $("sdBy").innerHTML = byLine(p);
    $("sdDesc").textContent = p.desc;
    $("sdInstall").innerHTML = installHtml(p);
    $("sdNote").innerHTML = skillNote(p);
    const act = $("sdActions");
    if (st.open) {
      act.innerHTML = '<a class="btn" href="' + esc(p.url) + '" target="_blank" rel="noopener">Read it first</a>';
    } else if (st.lvl) {
      act.innerHTML = '<span class="pu-lock">🔒 ' + st.how + ' to unlock</span><button type="button" class="btn">Go to Step ' + st.lvl.id + "</button>";
      act.querySelector("button").addEventListener("click", () => { $("skillModal").close(); openLevel(LEVELS.indexOf(st.lvl), "train"); });
    } else {
      act.innerHTML = '<span class="pu-lock">🔒 Ship a project to unlock</span><button type="button" class="btn">Go to side quest</button>';
      act.querySelector("button").addEventListener("click", () => {
        $("skillModal").close();
        $("quest").scrollIntoView({ behavior: "smooth", block: "center" });
        $("questUrl").focus({ preventScroll: true });
      });
    }
    $("skillModal").showModal();
  }
  $("sdClose").addEventListener("click", () => $("skillModal").close());
  $("skillModal").addEventListener("click", (e) => { if (e.target === $("skillModal")) $("skillModal").close(); });

  function thumbUrl(id) { return "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg"; }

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

    $("mKicker").textContent = stepTag(cur);
    $("mTitle").innerHTML = titleHtml(cur);
    const promise = $("mPromise");
    promise.textContent = cur.desc;
    if (st.cleared) {
      promise.insertAdjacentHTML("beforeend",
        ' · <span class="cleared-flag">✓ Cleared</span> <button type="button" class="link-btn" id="reopenChest">Open chest</button>');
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
      if (!cur) return;
      const t = Math.floor(player.getCurrentTime());
      const dur = Math.floor(player.getDuration() || 0);
      const st = Store.level(cur.id);
      const known = st.duration || 0;
      // While an ad plays, YouTube reports the ad's own (shorter) length and time.
      // So the video's length only ever grows, and ticks that report a shorter
      // length than we already know are ads: they don't count as watching.
      if (dur > known) st.duration = dur;
      else if (known && dur && dur < known - 2) return;
      if (!dur || t > st.duration) return;
      watched.add(t);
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
    // minClearSeconds: a pre-roll ad can look like a whole short video, so a level
    // only clears by watching once a real-length video has been seen.
    if (pct >= goal && !st.cleared && dur >= (CFG.minClearSeconds || 0)) {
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
  // progress: skulls for normal levels, a health bar for the boss
  function updateSkulls() {
    const qs = cur.questions;
    const sk = $("skulls");
    sk.className = cur.boss ? "hpbar" : "skulls";
    sk.innerHTML = qs.map((_, i) => cur.boss
      ? '<span class="' + (i < quiz.slain ? "gone" : "") + '"></span>'
      : '<span class="' + (i < quiz.slain ? "slain" : "") + '">' + MONSTER_ICON + "</span>").join("");
    sk.setAttribute("aria-label", (cur.boss ? "Boss health: " + (qs.length - quiz.slain) + " of " + qs.length : quiz.slain + " of " + qs.length + " monsters slain"));
  }

  function renderQuiz() {
    const qs = cur.questions;
    const done = quiz.idx >= qs.length;

    updateSkulls();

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
    $("qText").innerHTML = rich(q.q);
    $("feedback").textContent = "";
    $("feedback").className = "feedback";
    const box = $("answers");
    box.innerHTML = "";
    // shuffle the options each time, so the right answer isn't always in the same spot
    const order = q.options.map((_, i) => i);
    for (let k = order.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [order[k], order[j]] = [order[j], order[k]];
    }
    order.forEach((i, pos) => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = "<b>" + String.fromCharCode(65 + pos) + ".</b> " + rich(q.options[i]);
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
      flash($("heroFighter"), "attack");
      setTimeout(() => flash($("monsterFighter"), "hit"), 150);
      quiz.slain++;
      quiz.idx++;
      quiz.missed = false;
      const last = quiz.idx >= cur.questions.length;
      fb.className = "feedback good";
      fb.innerHTML =
        "<strong>" + (cur.boss ? (last ? "The boss falls!" : "Direct hit! The boss staggers.") : "Monster slain!") + "</strong>" +
        (q.explain ? '<span class="explain">' + rich(q.explain) + "</span>" : "") +
        '<button type="button" class="btn sm" id="nextMonster">' + (last ? "Open the chest →" : "Next monster →") + "</button>";
      updateSkulls();
      const next = $("nextMonster");
      next.focus({ preventScroll: true });
      next.addEventListener("click", () => {
        if (!cur) return;
        if (last) {
          if (cur.boss) flash(modal, "shake");
          const first = Store.clear(cur.id, "quiz");
          renderQuiz();
          setTimeout(() => showChest(first, "quiz"), cur.boss ? 500 : 150);
        } else {
          renderQuiz();
          $("panelQuiz").scrollIntoView({ block: "start", behavior: "smooth" });
        }
      });
    } else {
      btn.classList.add("wrong");
      btn.disabled = true;
      quiz.missed = true;
      flash($("monsterFighter"), "shrug");
      fb.className = "feedback bad";
      const hasTs = typeof q.timestamp === "number";
      fb.innerHTML = "<strong>It shrugs off the hit.</strong> Think about it again and pick another answer, or " +
        '<button type="button" id="hintSeek">' + (hasTs ? "watch this part (" + fmt(q.timestamp) + ")" : "review the video") + "</button>.";
      $("hintSeek").addEventListener("click", () => { selectTab("train"); if (hasTs) seekTo(q.timestamp); });
    }
  }

  /* Escape text, then show `code` spans as <code>. */
  function rich(t) { return esc(t).replace(/`([^`]+)`/g, "<code>$1</code>"); }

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

    const s = skill(cur.skill);
    $("skillPower").textContent = s.power;
    $("skillName").textContent = s.name;
    $("skillBy").innerHTML = byLine(s);
    $("skillBuilds").textContent = s.desc;
    $("skillInstall").innerHTML = installHtml(s);
    $("skillNote").innerHTML = skillNote(s);
    const link = $("skillLink");
    link.href = s.url;
    link.removeAttribute("download");
    link.target = "_blank";
    link.onclick = null;
    if (s.kind === "download") {
      link.textContent = "Download the build pack";
      $("skillFolder").hidden = false;
      $("skillFolder").href = s.folder;
      $("skillNote").innerHTML = "<strong>Homework:</strong> build it, then add a <b>Surprise me</b> section to Bingeflix. Share your GitHub link in the side quest below for +" + CFG.projectBonus + " LV.";
    } else if (s.kind === "showcase") {
      link.textContent = "Open the showcase";
      link.target = "";
      link.onclick = (e) => { e.preventDefault(); closeLevel(); $("showcase").scrollIntoView({ behavior: "smooth", block: "start" }); };
      $("skillFolder").hidden = true;
      $("skillNote").innerHTML = "<strong>Unlocked:</strong> the community showcase. See what other heroes built, then add yours.";
    } else {
      link.textContent = "Read it first";
      $("skillFolder").hidden = true;
    }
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
        setTimeout(() => toast("ALL " + LEVELS.length + " LEVELS CLEARED! You are a ServiceNow AI FDE.", 5000), 900);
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

  /* Another tab saved progress: fold it in and redraw. */
  Store.onChange = () => {
    if (cur) (Store.level(cur.id).watched || []).forEach((t) => watched.add(t));
    renderMap();
    renderHud();
    renderQuest();
    if (window.HeroCards) window.HeroCards.refresh();
  };

  /* ================= Scenery: cottage and elf guide ================= */
  $("cottage").appendChild(Sprites.make("house"));
  $("elf").appendChild(Sprites.make("elf"));
  const ELF_TIPS = [
    "Hi, hero! Pick any level, in any order.",
    "Watch 90% of a video and its chest opens.",
    "Or beat the 5 quiz monsters instead.",
    "Every chest holds a real skill. Read it before you install it!",
    "Ship your homework for +10 LV and the Canva skills.",
    "Step 11's chest holds the Bingeflix build pack. Your homework: a Surprise me shelf!",
    "Clear Step 12 to open the community showcase.",
    "Clear all " + LEVELS.length + " steps to become a ServiceNow AI FDE."
  ];
  let elfTip = 0, elfTimer;
  $("elf").addEventListener("click", () => {
    const b = $("elfBubble");
    b.textContent = ELF_TIPS[elfTip++ % ELF_TIPS.length];
    b.hidden = false;
    $("elf").classList.remove("hop"); void $("elf").offsetWidth; $("elf").classList.add("hop");
    clearTimeout(elfTimer);
    elfTimer = setTimeout(() => { b.hidden = true; }, 4200);
  });

  /* ================= Side quest ================= */
  /* ================= Community showcase ================= */
  const SC = CFG.showcase || {};
  function submitUrl(repoUrl) {
    return "https://github.com/" + SC.repo + "/issues/new?template=" + encodeURIComponent(SC.template) +
      "&title=" + encodeURIComponent("[Showcase] My Bingeflix Surprise me") + (repoUrl ? "&repo=" + encodeURIComponent(repoUrl) : "");
  }
  function safeUrl(u) { return /^https:\/\/[^\s"'<>]+$/.test(u || "") ? u : ""; }

  // An issue form body looks like "### Label\n\nvalue\n\n### Label\n\nvalue".
  function formField(body, label) {
    const part = String(body || "").split(/^### /m).find((x) => x.toLowerCase().startsWith(label.toLowerCase()));
    if (!part) return "";
    const v = part.slice(part.indexOf("\n")).trim();
    return v === "_No response_" ? "" : v;
  }

  let showcaseItems = null; // null: not loaded yet
  function loadShowcase() {
    if (showcaseItems) return Promise.resolve(showcaseItems);
    const curated = window.SHOWCASE || [];
    const api = "https://api.github.com/repos/" + SC.repo + "/issues?state=all&per_page=60&labels=" + encodeURIComponent(SC.label);
    return fetch(api, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => [])
      .then((issues) => {
        const fromIssues = (Array.isArray(issues) ? issues : []).filter((i) => !i.pull_request).map((i) => ({
          title: String(i.title || "").replace(/^\[Showcase\]\s*/i, ""),
          author: i.user && i.user.login,
          avatar: i.user && i.user.avatar_url,
          repo: formField(i.body, "Project repository"),
          demo: formField(i.body, "Demo"),
          about: formField(i.body, "What you built")
        }));
        showcaseItems = curated.concat(fromIssues).filter((x) => safeUrl(x.repo));
        return showcaseItems;
      });
  }

  function renderShowcase() {
    const box = $("showcaseBody");
    if (!box) return;
    const lvl = skillLevel("showcase");
    const open = !lvl || Store.isCleared(lvl.id);
    $("showcase").classList.toggle("locked", !open);
    $("showcaseSubmit").href = submitUrl(Store.state.project && Store.state.project.url);
    if (!open) {
      box.innerHTML = '<div class="sc-lock"><span class="pu-lock">🔒 Clear Step ' + lvl.id + " to open the showcase</span>" +
        '<button type="button" class="btn sm" id="scGo">Go to Step ' + lvl.id + "</button></div>";
      $("scGo").addEventListener("click", () => openLevel(LEVELS.indexOf(lvl), "train"));
      return;
    }
    if (!showcaseItems) box.innerHTML = '<p class="sc-empty">Loading the showcase…</p>';
    loadShowcase().then((items) => {
      if (!items.length) {
        box.innerHTML = '<p class="sc-empty">No projects yet. Be the first hero in the showcase!</p>';
        return;
      }
      box.innerHTML = '<ul class="sc-grid">' + items.map((x) =>
        '<li class="sc-card">' +
          '<div class="sc-top">' +
            (safeUrl(x.avatar) ? '<img class="sc-avatar" alt="" loading="lazy" src="' + esc(x.avatar) + '">' : '<span class="sc-avatar" aria-hidden="true">★</span>') +
            "<div><h3>" + esc(x.title || "Untitled project") + "</h3>" +
            (x.author ? '<span class="by">by @' + esc(x.author) + "</span>" : "") + "</div></div>" +
          (x.about ? '<p class="sc-about">' + esc(x.about) + "</p>" : "") +
          '<div class="sc-links"><a class="btn sm" href="' + esc(x.repo) + '" target="_blank" rel="noopener">Code on GitHub</a>' +
          (safeUrl(x.demo) ? '<a class="btn sm soft" href="' + esc(x.demo) + '" target="_blank" rel="noopener">Demo</a>' : "") +
          "</div></li>").join("") + "</ul>";
    });
  }

  function renderQuest() {
    const p = Store.state.project;
    $("quest").classList.toggle("done", !!p);
    $("questForm").hidden = !!p;
    const done = $("questDone");
    done.hidden = !p;
    if (p) {
      done.innerHTML = "✓ Bonus claimed for <a href=\"" + esc(p.url) + "\" target=\"_blank\" rel=\"noopener\">" + esc(p.url.replace("https://github.com/", "")) +
        '</a> · <a class="btn sm" href="' + esc(submitUrl(p.url)) + '" target="_blank" rel="noopener">Share it in the showcase</a>' +
        ' <button type="button" class="link-btn" id="questChange">Change link</button>';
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
    renderPowerups();
    renderShowcase();
    if (first) toast("PROJECT SHIPPED! +" + CFG.projectBonus + " LV bonus");
  });

  /* ================= Toolbar ================= */
  function shareText() {
    const skills = LEVELS.filter((l) => Store.isCleared(l.id));
    return "I'm Hero LV " + heroLevel() + " (" + rank() + ") in ServiceNow AI Dungeon: " +
      skills.length + "/" + LEVELS.length + " AI skills collected" + (Store.state.project ? " and a project shipped" : "") +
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
  $("rows").addEventListener("keydown", (e) => {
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
  function refreshAll() { renderMap(); renderHud(); renderQuest(); if (window.HeroCards) window.HeroCards.refresh(); }

  Sprites.draw($("heroSprite"), "hero");
  $("channelLink").href = CFG.channelUrl;
  applySettings();
  refreshAll();
})();
