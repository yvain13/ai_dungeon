/* Tiny pixel sprites drawn in code, so the game needs no image files.
   Each sprite is a grid of palette letters; "." is transparent. */
(function () {
  const PAL = {
    k: "#140f1c", // outline
    w: "#f4efe6", // white
    s: "#f0c8a0", // skin
    H: "#9aa3b5", h: "#6b7386", // helmet
    P: "#3f8f45", p: "#2a6531", // ranger-green tunic
    Y: "#f2b134", // gold
    B: "#4a3a2a", // boots
    S: "#cfd6e2", // sword
    G: "#5fd16b", g: "#3a9c4a", // slime
    R: "#e2474b", r: "#9c2a33", // red
    V: "#8a5cc9", v: "#5b3a8c", // bat
    E: "#d9dde6", e: "#9aa0ad", // bone / ghost
    O: "#c8792e", o: "#7e4719", // wood
    L: "#ffe27a"  // light
  };

  const SPRITES = {
    hero: [
      "................",
      ".....kkkkkk.....",
      "....kHHHHHHk....",
      "....kHhhhhHk....",
      "....kskssksk....",
      "....kssssssk...k",
      ".....kkkkkk...kS",
      "...kPPPPPPPPk.kS",
      "..kPPpPPPPpPPkkS",
      "..kskPPPPPPksYk.",
      "..kskYYYYYYk.k..",
      "....kPPPPPPk....",
      "....kpPkkPpk....",
      "....kBBk.kBBk...",
      "....kBBk.kBBk...",
      "....kkkk.kkkk..."
    ],
    slime: [
      "................",
      "................",
      "................",
      "................",
      "......kkkk......",
      "....kkGGGGkk....",
      "...kGGwGGGGGk...",
      "..kGGwGGGGGGGk..",
      "..kGGkwGGkwGGk..",
      "..kGGkkGGkkGGk..",
      ".kGGGGGGGGGGGGk.",
      ".kGGGGGkkGGGGGk.",
      ".kgGGGGGGGGGGgk.",
      ".kggGGGGGGGGggk.",
      "..kkkkkkkkkkkk..",
      "................"
    ],
    bat: [
      "................",
      "................",
      "................",
      "k..............k",
      "kk....k..k....kk",
      "kVk...kkkk...kVk",
      "kVVk.kVVVVk.kVVk",
      "kVVVkVwVVwVkVVVk",
      "kVvVVVkVVkVVVvVk",
      ".kvVVVVVVVVVVvk.",
      ".kvvVVVwwVVVvvk.",
      "..kvk.kVVk.kvk..",
      "...k...kk...k...",
      "................",
      "................",
      "................"
    ],
    skull: [
      "................",
      "....kkkkkkkk....",
      "...kEEEEEEEEk...",
      "..kEEEEEEEEEEk..",
      "..kEEEEEEEEEEk..",
      "..kEkkkEEkkkEk..",
      "..kEkRkEEkRkEk..",
      "..kEkkkEEkkkEk..",
      "..kEEEEkkEEEEk..",
      "...kEEEEEEEEk...",
      "....kEkEkEkk....",
      "....kkkkkkkk....",
      "......kEEk......",
      "....kEEEEEEk....",
      "...kEekEEkeEk...",
      "...kkk.kk.kkk..."
    ],
    ghost: [
      "................",
      ".....kkkkkk.....",
      "....kEEEEEEk....",
      "...kEEEEEEEEk...",
      "..kEEEEEEEEEEk..",
      "..kEEkkEEkkEEk..",
      "..kEEkkEEkkEEk..",
      "..kEEEEEEEEEEk..",
      "..kEEEEkkEEEEk..",
      "..kEEEEkkEEEEk..",
      "..kEEEEEEEEEEk..",
      "..kEEEEEEEEEEk..",
      "..keEEEEEEEEek..",
      "..kEkEEkkEEkEk..",
      "..kk.kk..kk.kk..",
      "................"
    ],
    boss: [
      "..Y..Y..Y..Y....",
      "..YkYYkYYkYY....",
      "..kYYYYYYYYYk...",
      ".kRRRRRRRRRRRk..",
      "kRRRRRRRRRRRRRk.",
      "kRRkkkRRRkkkRRk.",
      "kRRkLkRRRkLkRRk.",
      "kRRkkkRRRkkkRRk.",
      "kRRRRRRkRRRRRRk.",
      "kRrRRRkkkRRRrRk.",
      ".kRRwkwkwkwRRk..",
      ".kRRkwkwkwkRRk..",
      "..kRRRRRRRRRk...",
      "...kkrRRRrkk....",
      ".....kkkkk......",
      "................"
    ],
    chest: [
      "................",
      "................",
      "................",
      "................",
      "..kkkkkkkkkkkk..",
      ".kOOOOOOOOOOOOk.",
      ".kOooooooooooOk.",
      ".kOOOOOOOOOOOOk.",
      ".kkkkkkYYkkkkkk.",
      ".kOOOOOYYOOOOOk.",
      ".kOOOOOkkOOOOOk.",
      ".kOooooooooooOk.",
      ".kOOOOOOOOOOOOk.",
      ".kOOOOOOOOOOOOk.",
      ".kkkkkkkkkkkkkk.",
      "................"
    ],
    chestOpen: [
      "..kkkkkkkkkkkk..",
      ".kOOOOOOOOOOOOk.",
      ".kOooooooooooOk.",
      ".kOOOOOOOOOOOOk.",
      ".kkkkkkkkkkkkkk.",
      ".kLLLLLLLLLLLLk.",
      ".kLLYLLLLLLYLLk.",
      ".kkkkkkkkkkkkkk.",
      ".kOOOOOYYOOOOOk.",
      ".kOOOOOYYOOOOOk.",
      ".kOOOOOkkOOOOOk.",
      ".kOooooooooooOk.",
      ".kOOOOOOOOOOOOk.",
      ".kOOOOOOOOOOOOk.",
      ".kkkkkkkkkkkkkk.",
      "................"
    ]
  };

  /** Draw a sprite onto a canvas element; CSS scales it with pixelated rendering. */
  function draw(canvas, name) {
    const rows = SPRITES[name] || SPRITES.slime;
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 16, 16);
    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const c = PAL[row[x]];
        if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); }
      }
    });
    canvas.dataset.sprite = name;
  }

  function make(name, cls) {
    const c = document.createElement("canvas");
    c.className = "sprite " + (cls || "");
    c.setAttribute("aria-hidden", "true");
    draw(c, name);
    return c;
  }

  window.Sprites = { draw, make };
})();
