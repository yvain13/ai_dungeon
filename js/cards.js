/* "Which dungeon hero are you?": quiz, brag numbers and the shareable card.
   Everything stays in this browser; the card is drawn on a canvas. */
(function () {
  const $ = (id) => document.getElementById(id);
  const HEROES = window.HEROES, QUIZ = window.HERO_QUIZ, ODDS = window.HERO_ODDS;
  const SITE = "https://yvain13.github.io/ai_dungeon/";
  const W = 1080, H = 1350; // 4:5, the tallest image LinkedIn shows in full
  const STATS = [
    { id: "impl", ribbon: "#2F5FA8", label: "Implementations", say: ["implementation", "implementations"] },
    { id: "certs", ribbon: "#B83232", label: "Certifications", say: ["certification", "certifications"] },
    { id: "agents", ribbon: "#6A3FA0", label: "Agents & skills built", card: "Agents & skills", say: ["AI agent or skill built", "AI agents and skills built"] },
    { id: "golives", ribbon: "#B4531F", label: "Go-lives survived", card: "Go-lives survived", say: ["go-live survived", "go-lives survived"] }
  ];
  const modal = $("heroModal"), body = $("hqBody");
  const role = (id) => HEROES.find((h) => h.id === id);
  const toast = (m) => window.gameToast(m);
  let picks = [];

  function tier(id) { const o = ODDS[id]; return o <= 5.5 ? "Legendary" : o <= 8 ? "Epic" : "Rare"; }
  function level(years) { return Math.max(1, Math.min(100, Math.round(years * 5))); } // 20 years = LV 100
  function cleared() { return window.LEVELS.filter((l) => window.Store.isCleared(l.id)).length; }
  function el(tag, props, kids) {
    const n = Object.assign(document.createElement(tag), props || {});
    (kids || []).forEach((k) => n.append(k));
    return n;
  }
  function head(tag, title) { $("hqTag").textContent = tag; $("hqTitle").textContent = title; }
  function show(nodes) {
    body.replaceChildren(...nodes);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    $("hqTitle").focus({ preventScroll: true });
  }

  function refresh() { $("heroQuiz").textContent = window.Store.state.hero ? "My hero card" : "Which hero are you?"; }

  /* ---------- quiz ---------- */
  function intro() {
    head("8 questions · 1 minute", "Meet your ServiceNow hero");
    show([
      el("img", { className: "hq-banner", src: "hero/og/all.jpg", alt: "Which ServiceNow hero are you? Portraits of the 12 heroes.", width: 1200, height: 630 }),
      el("p", { className: "hq-intro", textContent: "Answer as your real work self. Get your hero and a card to show off." }),
      el("div", { className: "hq-actions center" }, [el("button", { type: "button", className: "btn", textContent: "Begin quiz", onclick: start })])
    ]);
  }
  function start() { picks = []; ask(); }
  function ask() {
    const i = picks.length, q = QUIZ[i];
    head("Question " + (i + 1) + " of " + QUIZ.length, q.q);
    const segs = el("div", { className: "segs hq-segs" }, QUIZ.map((_, k) => el("span", { className: k < i ? "done" : k === i ? "on" : "" })));
    segs.setAttribute("aria-hidden", "true");
    const order = q.a.map((_, k) => k).sort(() => Math.random() - 0.5);
    const answers = el("div", { className: "answers" }, order.map((k) =>
      el("button", { type: "button", textContent: q.a[k][0], onclick: () => { picks.push(k); if (picks.length < QUIZ.length) ask(); else form(window.scoreHero(picks)); } })));
    const nodes = [segs, answers];
    if (i) nodes.push(el("div", { className: "hq-actions" }, [el("button", { type: "button", className: "link-btn", textContent: "Back one question", onclick: () => { picks.pop(); ask(); } })]));
    show(nodes);
  }

  /* ---------- brag numbers ---------- */
  function form(roleId) {
    const old = window.Store.state.hero || {}, h = role(roleId);
    head("You are the " + h.name, "Now add your bragging rights");
    const field = (id, label, props, wide) => el("label", { className: wide ? "wide" : "", textContent: label }, [el("input", Object.assign({ name: id, autocomplete: "off" }, props))]);
    const num = (v, max) => ({ type: "number", inputMode: "numeric", min: 0, max: max, step: 1, value: v == null ? "" : v });
    const f = el("form", { className: "hq-form" }, [
      field("name", "Nickname (optional)", { type: "text", maxLength: 18, value: old.name || "" }),
      field("years", "Years on ServiceNow", num(old.years, 40)),
      ...STATS.map((s) => field(s.id, s.label, num(old.stats && old.stats[s.id], 999))),
      el("p", { className: "hq-note wide", textContent: "Each number becomes a medal: 5 earns two stars, 10 earns three. Leave anything blank to keep it off your card. Numbers only: no employer, client or email. Nothing leaves your browser." }),
      el("div", { className: "hq-actions wide" }, [el("button", { type: "submit", className: "btn", textContent: "Reveal my card" })])
    ]);
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = (id) => { const v = f.elements.namedItem(id).value; return v === "" ? null : Math.floor(Number(v)); };
      const stats = {};
      STATS.forEach((s) => { if (n(s.id) != null) stats[s.id] = n(s.id); });
      window.Store.setHero({ role: roleId, name: f.elements.namedItem("name").value.trim(), years: n("years"), stats: stats });
      refresh();
      reveal();
    });
    show([f]);
  }

  /* ---------- card ---------- */
  function loadImage(src) {
    return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  }
  function fit(ctx, text, max, size, weight, family) { // largest size that fits on one line
    do { ctx.font = weight + " " + size + "px " + family; size -= 2; } while (ctx.measureText(text).width > max && size > 14);
  }
  function wrap(ctx, text, max) {
    const lines = [""];
    text.split(" ").forEach((w) => {
      const t = (lines[lines.length - 1] + " " + w).trim();
      if (ctx.measureText(t).width > max && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t;
    });
    return lines;
  }

  function polygon(c, pts, fill) {
    c.beginPath(); pts.forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill();
  }
  function star(c, x, y, r, fill) {
    polygon(c, Array.from({ length: 10 }, (_, k) => {
      const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.45 : r;
      return [x + q * Math.cos(a), y + q * Math.sin(a)];
    }), fill);
  }
  /* A gold rosette: ribbon tails, scalloped coin with the number and stars, and a name banner. */
  function medal(c, m, x, y, maxW) {
    const R = 72, INK = "#3B2414", FONT = "Nunito, sans-serif";
    const disc = (r, fill) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); };
    const shade = (px, py, w, h) => { c.fillStyle = "rgba(0, 0, 0, .28)"; c.fillRect(px, py, w, h); };
    [-1, 1].forEach((d) => { // tails
      const tail = (g) => [[x + d * (6 - g), y + 40], [x + d * (50 + g), y + 40], [x + d * (66 + g), y + 142 + g], [x + d * 43, y + 126 + g], [x + d * (22 - g), y + 142 + g]];
      polygon(c, tail(4), INK); polygon(c, tail(0), m.ribbon);
    });
    // scalloped edge
    const edge = (r, bump, fill) => { for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; c.beginPath(); c.arc(x + r * Math.cos(a), y + r * Math.sin(a), bump, 0, 7); c.fillStyle = fill; c.fill(); } };
    edge(R - 8, 15, INK); disc(R, INK); edge(R - 8, 11, "#E09A1B"); disc(R - 4, "#E09A1B");
    const gold = c.createLinearGradient(x - R, y - R, x + R, y + R);
    [[0, "#FFF3B0"], [0.35, "#FFD54F"], [0.7, "#F2B134"], [1, "#D98E12"]].forEach(([o, k]) => gold.addColorStop(o, k));
    disc(R - 10, "#9A5F0B"); disc(R - 13, gold);
    c.save(); c.beginPath(); c.arc(x, y, R - 13, 0, 7); c.clip(); // shine
    polygon(c, [[x - 62, y + 22], [x + 22, y - 62], [x + 42, y - 62], [x - 62, y + 42]], "rgba(255, 255, 255, .28)");
    c.restore();
    c.textAlign = "center"; c.fillStyle = INK;
    fit(c, m.n, 98, 60, 800, FONT); c.fillText(m.n, x, y + (m.stars ? 13 : 20));
    for (let k = 0; k < m.stars; k++) star(c, x + (k - (m.stars - 1) / 2) * 24, y + 34, 11, "#8A4B08");
    // name banner
    fit(c, m.label, maxW - 24, 25, 800, FONT);
    const w = c.measureText(m.label).width + 24, by = y + 78;
    c.fillStyle = INK; c.fillRect(x - w / 2 - 4, by - 4, w + 8, 46);
    c.fillStyle = m.ribbon; c.fillRect(x - w / 2, by, w, 38); shade(x - w / 2, by + 33, w, 5);
    c.fillStyle = "#FFF"; c.fillText(m.label, x, by + 26);
  }

  async function draw(canvas, me) {
    const h = role(me.role), HEAD = '"Pixelify Sans", Nunito, sans-serif', TEXT = "Nunito, sans-serif";
    const [img] = await Promise.all([
      loadImage("assets/heroes/" + h.id + ".webp"),
      ...["600 40px 'Pixelify Sans'", "700 40px Nunito", "800 40px Nunito"].map((x) => document.fonts.load(x).catch(() => {}))
    ]);
    canvas.width = W; canvas.height = H;
    const c = canvas.getContext("2d");
    const box = (x, y, w, hh, fill) => { c.fillStyle = fill; c.fillRect(x, y, w, hh); };
    c.textBaseline = "alphabetic";

    // wooden frame, coloured band, parchment
    box(0, 0, W, H, "#3B2414"); box(12, 12, W - 24, H - 24, "#9A6431"); box(12, 12, W - 24, 10, "#C98A4B");
    box(36, 36, W - 72, H - 72, "#3B2414"); box(44, 44, W - 88, H - 88, "#FFF4DA");
    box(44, 44, W - 88, 136, h.color);
    [[18, 18], [W - 34, 18], [18, H - 34], [W - 34, H - 34]].forEach(([x, y]) => box(x, y, 16, 16, "#F2B134"));

    // name and level
    const lv = me.years == null ? "" : "LV " + level(me.years);
    c.fillStyle = "#FFF"; c.textAlign = "right"; c.font = "800 72px " + TEXT; // Nunito, because the pixel font's 5 reads as S and its B as G
    const lvW = lv ? c.measureText(lv).width + 40 : 0;
    if (lv) c.fillText(lv, W - 76, 138);
    c.textAlign = "left";
    fit(c, h.name, W - 152 - lvW, 72, 800, TEXT); c.fillText(h.name, 76, me.name ? 116 : 122);
    const sub = me.name ? me.name + " · " + h.job : h.job;
    fit(c, sub, W - 152 - lvW, 30, 700, TEXT); c.fillText(sub, 76, 160);

    // art, cropped to keep the face and hands
    const ax = 76, ay = 204, aw = W - 152, ah = 650, sw = img.width, sh = sw * ah / aw;
    box(ax - 8, ay - 8, aw + 16, ah + 16, "#3B2414");
    c.imageSmoothingQuality = "high";
    c.drawImage(img, 0, img.height * 0.1, sw, sh, ax, ay, aw, ah);
    const t = tier(h.id).toUpperCase();
    c.font = "600 34px " + HEAD; const tw = c.measureText(t).width + 40;
    box(ax, ay + ah - 60, tw, 60, "#3B2414"); c.fillStyle = "#FFE27A"; c.fillText(t, ax + 20, ay + ah - 19);

    // move and trait
    let y = 916;
    c.fillStyle = h.color; fit(c, "Special move: " + h.move, aw, 40, 800, TEXT); c.fillText("Special move: " + h.move, ax, y);
    c.fillStyle = "#3B2414"; c.font = "700 30px " + TEXT;
    wrap(c, h.trait, aw).slice(0, 2).forEach((l) => { y += 40; c.fillText(l, ax, y); });

    // brag medals; dungeon progress is a fifth one once a step is cleared
    const medals = STATS.filter((s) => me.stats[s.id] != null).map((s) => {
      const n = me.stats[s.id];
      return { n: String(n), label: s.card || s.label, ribbon: s.ribbon, stars: n >= 10 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0 };
    });
    const done = cleared(), all = window.LEVELS.length;
    if (done) medals.push({ n: done + "/" + all, label: "Dungeon steps", ribbon: "#3F8F2A", stars: done === all ? 3 : done * 2 >= all ? 2 : 1 });
    const slot = Math.min(260, aw / Math.max(1, medals.length));
    medals.forEach((m, i) => medal(c, m, W / 2 + (i - (medals.length - 1) / 2) * slot, 1064, slot - 10));

    // honest rarity, small print
    c.textAlign = "center"; c.fillStyle = h.color;
    c.font = "800 32px " + TEXT; c.fillText("Only " + ODDS[h.id] + "% of quiz paths lead to the " + h.name, W / 2, 1248);
    c.fillStyle = "#7A5C44"; c.font = "700 21px " + TEXT;
    c.fillText("Community fan project by @aibytusharm. Numbers are self-reported.", W / 2, 1288);
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", h.name + " card" + (lv ? ", " + lv : "") + (medals.length ? ": " + medals.map((m) => m.n + " " + m.label).join(", ") : ""));
  }

  function pageUrl(me) { return SITE + "hero/" + me.role + ".html"; }
  function caption(me) {
    const h = role(me.role);
    const brag = STATS.filter((s) => me.stats[s.id] > 0).map((s) => me.stats[s.id] + " " + s.say[me.stats[s.id] === 1 ? 0 : 1]);
    return "I'm the " + h.name + (me.years == null ? "" : ", LV " + level(me.years)) + ", in the ServiceNow AI Dungeon.\n" +
      h.trait + "\n\n" + (brag.length ? "My bragging rights: " + brag.join(", ") + ".\n\n" : "") +
      "Which hero are you? 8 questions, 1 minute: " + pageUrl(me) + "\n\n#ServiceNow #AI";
  }
  function copyCaption(me) {
    const text = caption(me), ask = () => window.prompt("Copy your caption:", text);
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => toast("Caption copied. Paste it in your post!"), ask);
    ask();
    return Promise.resolve();
  }

  async function reveal() {
    const me = window.Store.state.hero, h = me && role(me.role);
    if (!h) return intro();
    head(tier(h.id) + " card", "You are the " + h.name + "!");
    const canvas = el("canvas", { className: "hq-canvas", width: W, height: H });
    const link = (text, fn) => el("button", { type: "button", className: "link-btn", textContent: text, onclick: fn });
    const btn = (text, soft, fn) => el("button", { type: "button", className: "btn" + (soft ? " soft" : ""), textContent: text, onclick: fn, disabled: true });
    let file = null;
    const save = () => {
      const a = el("a", { href: URL.createObjectURL(file), download: file.name });
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    };
    const share = btn("Share", false, () => navigator.share({ files: [file], text: caption(me) }).catch(() => {}));
    share.hidden = true;
    const download = btn("Download card", false, save);
    // LinkedIn web links open in the phone's browser and only carry a link preview.
    // The share sheet hands the card itself to the LinkedIn app.
    let sheet = false;
    const linkedin = btn("Post on LinkedIn", true, () => {
      copyCaption(me);
      if (sheet) return navigator.share({ files: [file], text: caption(me) }).catch(() => {});
      save();
      window.open("https://www.linkedin.com/feed/?shareActive=true", "_blank", "noopener");
    });
    const note = el("p", { className: "hq-note" });
    show([canvas,
      el("div", { className: "hq-actions center" }, [share, download, linkedin]),
      note,
      el("div", { className: "hq-actions center" }, [link("Copy caption", () => copyCaption(me)), link("Edit numbers", () => form(me.role)), link("Retake the quiz", start)])
    ]);
    try {
      await draw(canvas, me);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
      file = new File([blob], "servicenow-dungeon-" + me.role + ".png", { type: "image/png" });
      share.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
      if (!share.hidden) download.classList.add("soft");
      sheet = !share.hidden && window.matchMedia("(pointer: coarse)").matches;
      note.textContent = sheet
        ? "\"Post on LinkedIn\" copies your caption and opens your phone's share menu. Pick LinkedIn there, then paste the caption if it's missing."
        : "\"Post on LinkedIn\" saves your card, copies your caption and opens LinkedIn. Add the card as a photo, then paste the caption.";
      [share, download, linkedin].forEach((b) => { b.disabled = false; });
    } catch (e) {
      canvas.replaceWith(el("p", { className: "hq-note", textContent: "Your card couldn't be drawn. Check your connection, then open it again." }));
    }
  }

  /* ---------- wiring ---------- */
  const open = () => (window.Store.state.hero ? reveal() : intro());
  $("heroQuiz").addEventListener("click", open);
  $("hqClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  window.HeroCards = { refresh, draw, caption };
  refresh();
  if (location.hash === "#hero-quiz") open(); // links from the hero pages
})();
