// En kısa savaş (İngiltere–Zanzibar, 1896) — PMDARWIN (Barış anlatıcı sesi). Kaynak: Britannica – Anglo-Zanzibar War.
// Görsel güvenlik: silah/top namlusu çizilmez; ateş yalnız duman ve parlama, kimse yaralanmaz.
export const meta = { fps: 30 };
const BEGEN_KELIME = 24, CTA_Y = 0.068;

const NAMES = ["hook", "tea", "zanzibar", "sultan", "ultimatum", "fire", "collapse", "flag", "shortest", "film"];
const INKC = "#1a120c", ACC = "#ffcf3a", CARDBG = "rgba(30,20,12,.88)", SUBC = "#fff0d8";
const TX = 40; // taht odası
const TB = 12; // çay masası x
let R = {};

function makeShip(E, x, z, s = 1) {
  const g = E.group(null, [x, 0, z]); g.scale.setScalar(s);
  E.box(9, 1.4, 2.2, E.mat("#3a3a40"), [0, -0.3, 0], { parent: g }); E.box(9.2, 0.15, 2.3, E.mat("#8a1a1a"), [0, -0.35, 0], { parent: g });
  E.box(4, 1.0, 1.6, E.mat("#d8d4c8"), [0.5, 1.1, 0], { parent: g });
  for (const fx of [-0.3, 1.3]) E.cyl(0.3, 0.3, 1.8, E.mat("#c8a050"), [fx, 2.0, 0], { parent: g, seg: 12 });
  for (const mx of [-3, 3.2]) E.cyl(0.07, 0.07, 5, E.mat("#5a4a3a"), [mx, 1.1, 0], { parent: g, seg: 6 });
  return g;
}
function palm(E, x, z, s = 1) { const g = E.group(null, [x, 0, z]); const t = E.cyl(0.14 * s, 0.2 * s, 4 * s, E.mat("#8a6a42"), [0, 0, 0], { parent: g, seg: 8 }); t.rotation.z = 0.12;
  for (let i = 0; i < 7; i++) { const l = E.sphere(1.1 * s, E.mat(i % 2 ? "#3a8a3a" : "#2f7a32"), [0.45 * s, 4 * s, 0], { parent: g, seg: 10, scale: [1.4, 0.12, 0.38] }); l.position.set(Math.cos(i * 0.9) * 0.9 * s + 0.45 * s, 3.95 * s, Math.sin(i * 0.9) * 0.9 * s); l.rotation.y = -i * 0.9; l.rotation.z = -0.35; } return g; }
function flagTex(E) { return canvasTex(E, 256, 160, (g, w, h) => { g.fillStyle = "#c8201a"; g.fillRect(0, 0, w, h); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#e8d4a0"), 600, 0.2, [0, -0.02, 0]);
  E.box(300, 0.05, 140, E.mat("#2a8ac0", { emissive: "#1a5a90", glow: 0.15 }), [0, 0, -80]);
  // saray (z = -4 arka, deniz kenarı)
  const pal = E.group(null, [0, 0, -4]); R.pal = pal;
  E.box(10, 6, 4, E.mat("#f4ece0", { map: T.plaster("#f4ece0") }), [0, 0, 0], { parent: pal });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) E.box(1.0, 1.4, 0.08, E.mat("#3a4a5a"), [-3.6 + i * 1.8, 1.3 + j * 2.4, 2.02], { parent: pal });
  for (let i = 0; i < 4; i++) E.box(10.4, 0.25, 0.4, E.mat("#d8ccb8"), [0, 2.6, 2.1], { parent: pal });
  R.wing = E.group(pal, [4.2, 6, 0]); E.box(3, 3, 3.6, E.mat("#efe6d6", { map: T.plaster("#efe6d6") }), [0, 0, 0], { parent: R.wing }); E.box(3.3, 0.3, 3.9, E.mat("#c8bca8"), [0, 3, 0], { parent: R.wing });
  E.cyl(1.0, 1.0, 9, E.mat("#f4ece0"), [-4, 0, 0], { parent: pal, seg: 16 }); E.cone(1.2, 2, E.mat("#c8a050"), [-4, 9, 0], { parent: pal, seg: 16 });
  E.cyl(0.05, 0.05, 5, E.mat("#d8d8d8"), [-4, 11, 0], { parent: pal, seg: 6 });
  R.flag = E.plane(1.4, 0.85, E.mat("#ffffff", { map: flagTex(E), side: E.THREE.DoubleSide }), [-3.25, 15.3, 0], { parent: pal });
  for (let i = 0; i < 6; i++) palm(E, -9 + i * 3.6 + (i % 2), 2 + (i % 3), 1);
  R.ships = [makeShip(E, -14, -30, 1.2), makeShip(E, 4, -38, 1.1), makeShip(E, 20, -32, 1.2)];
  // balkon masası + çay (ön plan)
  E.box(1.4, 0.08, 0.9, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [TB + 0.6, 0.85, 3.6]); E.cyl(0.06, 0.06, 0.85, E.mat("#5a3a22"), [TB + 0.6, 0, 3.6], { seg: 8 });
  E.cyl(0.13, 0.13, 0.015, E.mat("#ffffff"), [TB + 0.5, 0.9, 3.6], { seg: 20 });
  E.cyl(0.05, 0.042, 0.13, E.mat("#ffffff", { transparent: true, opacity: 0.55 }), [TB + 0.5, 0.915, 3.6], { seg: 16 });
  R.tea = E.cyl(0.046, 0.04, 0.1, E.mat("#b8401a"), [TB + 0.5, 0.918, 3.6], { seg: 16 });
  E.cyl(0.012, 0.012, 0.16, E.mat("#d8d8d8"), [TB + 0.47, 0.95, 3.6], { seg: 6 }).rotation.z = 0.3;
  // taht odası (TX)
  S.room({ x: TX, w: 8, d: 6, h: 4, wall: T.wallpaper("#c84a3a", "#b83a2a", "diamond"), floor: T.carpet("#8a2a2a", "#e8c25a"), door: false, window: false });
  E.ground(T.stone("#9a9a96"), 30, 0.3, [TX, -0.03, 0]);
  E.box(1.4, 0.3, 1.2, E.mat("#c8a040"), [TX, 0, -2]); E.box(1.2, 0.5, 0.9, E.mat("#8a1a2a"), [TX, 0.3, -2]); E.box(1.2, 1.8, 0.2, E.mat("#c8a040"), [TX, 0.3, -2.45]);
  R.crown = E.group(null, [0, -50, 0]); E.cyl(0.16, 0.14, 0.14, E.mat("#f0c030", { emissive: "#ffb000", glow: 0.2 }), [0, 0, 0], { parent: R.crown, seg: 16 }); for (let i = 0; i < 6; i++) E.cone(0.04, 0.1, E.mat("#f0c030"), [Math.cos(i) * 0.14, 0.13, Math.sin(i) * 0.14], { parent: R.crown, seg: 6 });
  E.actor("sultan", { skin: "#a8704a", shirt: "#e8e0c8", jacket: "#2a6a4a", pants: "#e8e0c8", hat: "turban", hatCol: "#f4f0e4", beard: true, hair: "short", hairCol: "#1a1a1a", seed: 1931 });
  E.actor("amiral", { skin: "#f2cfae", shirt: "#ffffff", jacket: "#1a2a5a", pants: "#1a2a5a", hat: "police", hatCol: "#1a2a5a", moustache: true, hair: "short", hairCol: "#8a6a4a", seed: 1932 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.crown); R.wing.position.set(4.2, 6, 0); R.wing.rotation.set(0, 0, 0); R.flag.position.y = 15.3; R.flag.visible = true; R.tea.material.color.set("#b8401a"); }
const steam = (FX, f, a = 1) => { for (let i = 0; i < 3; i++) { const t = pm(f / 50 + i / 3); FX.push({ kind: "puff", pos: [TB + 0.5 + 0.03 * Math.sin(f / 9 + i), 1.02 + t * 0.35, 3.6], size: 0.12 * a * (0.6 + t), t: 0.2 + t * 0.6 }); } };
const timer = (txt, a = 1, sub = "") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(20,14,10,.88)"; g.beginPath(); g.roundRect(330 * k, 560 * k, 420 * k, 170 * k, 28 * k); g.fill();
  g.fillStyle = ACC; g.font = FONT(900, 92 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, 630 * k); if (sub) { g.fillStyle = "#fff"; g.font = FONT(800, 34 * k); g.fillText(sub, 540 * k, 700 * k); } g.restore(); };
const compare = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x0 = 130 * k, W = 820 * k; g.save(); g.globalAlpha = a;
  [["BİR FİLM ≈ 2 SAAT", 1, "#7ab0e0", 600], ["SAVAŞ ≈ 40 DAKİKA", 0.33, "#ff6a4a", 720]].forEach(([t, v, c, y]) => { g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(x0, y * k - 36 * k, W, 72 * k); g.fillStyle = c; g.fillRect(x0, y * k - 36 * k, W * v * p, 72 * k); g.strokeStyle = INKC; g.lineWidth = 6 * k; g.strokeRect(x0, y * k - 36 * k, W, 72 * k);
    g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.lineWidth = 9 * k; g.strokeText(t, x0 + 18 * k, y * k + 2 * k); g.fillText(t, x0 + 18 * k, y * k + 2 * k); }); g.restore(); };

// kanca: balkonda dumanı tüten çay, arkada saray ve gemiler
const HOOK_CAM = { pos: [TB + 0.55, 1.28, 4.75], look: [TB - 1.5, 1.4, -30], fov: 50 };
function hookScene(E, lf, FX) { steam(FX, lf); }
const hookOv = (a = 1) => all(hookQ("ÇAYIN SOĞUMADAN", "BİTEN SAVAŞ", a), note("38–45 DAKİKA", a, 780, 1090, "#ffffff", "#c8201a"));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [TB + 0.55, 1.28, 4.6], look: [TB - 1.5, 1.4, -30], fov: 50 }], { creep: 0 });
      focusPt = [TB + 0.5, 1, 3.6];
      overlay = hookOv();
      break;
    }
    case "tea": {
      steam(FX, f, 1 - 0.5 * X.span(f, sh.f0, sh.f1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [TB + 0.75, 1.1, 4.25], look: [TB + 0.5, 0.95, 3.6], fov: 44 }, { f: sh.f1, pos: [TB + 0.7, 1.08, 4.1], look: [TB + 0.5, 0.96, 3.6], fov: 44 }]);
      focusPt = [TB + 0.5, 0.95, 3.6];
      overlay = all(line("ÇAYIN SOĞUMADAN", 330, "#ffffff", 110), line("BİTTİ!", 450, "#ff5a3a", 150, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "zanzibar": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [6, 3, 16], look: [0, 5, -4], fov: 50 }, { f: sh.f1, pos: [3, 2.6, 13], look: [0, 5.5, -4], fov: 50 }]);
      focusPt = [0, 5, -4];
      overlay = all(line("1896", 330, ACC, 160), line("ZANZİBAR", 460, "#ffffff", 120, X.span(f, sw(5) - 3, sw(5) + 6)), card("DOĞU AFRİKA KIYISI", "sultanlık"));
      break;
    }
    case "sultan": {
      // taç yastıkta tek başına → yeni sultan tahta oturur
      const B = sw(3) - 3;
      put(R.crown, TX, 0.95, -1.75, f * 0.01, 1.4);
      if (f >= B) A.push({ id: "sultan", pos: [TX, 0.3, -1.8], st: st(1931, { face: "smug", arms: "hip", legs: "sit" }) });
      if (f >= B) R.crown.position.y = -50;
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX, 1.4, 1.2], look: [TX, 1.1, -2], fov: 48 }, { f: sh.f1, pos: [TX + 0.3, 1.5, 1.8], look: [TX, 1.3, -2], fov: 48 }]);
      focusPt = [TX, 1.2, -2];
      overlay = all(line(f < B ? "SULTAN ÖLDÜ" : "YERİNE GEÇEN:", 330, "#ffffff", 120), line("İNGİLTERE'NİN İSTEMEDİĞİ", 450, ACC, 95, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "ultimatum": {
      A.push({ id: "amiral", pos: [0.2, 0, 1.2], st: st(1932, { face: "angry", arms: "holdR", prop: { kind: "letter" }, talk: E.talk(f), look: 0.2 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.7, 4.4], look: [0.1, 1.6, 0], fov: 50 }, { f: sh.f1, pos: [0.5, 1.7, 3.8], look: [0.1, 1.6, 0], fov: 50 }]);
      focusPt = [0.2, 1.5, 1.2];
      overlay = all(line("İNGİLTERE", 330, "#ffffff", 120), timer("1 SAAT", X.span(f, sw(2) - 2, sw(2) + 6), "süre verdi"));
      break;
    }
    case "fire": {
      const t = (f - sh.f0);
      R.ships.forEach((s, i) => { const q = pm((t + i * 11) / 26); FX.push({ kind: "puff", pos: [s.position.x + 1, 3.0, s.position.z + 2], size: 7 * (0.4 + q), t: q }); });
      flash = 0.3 * Math.max(0, Math.sin(t / 26 * Math.PI * 2)) * X.span(f, sw(4), sw(4) + 4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [12, 3, 8], look: [4, 3, -32], fov: 50 }, { f: sh.f1, pos: [12, 3.2, 6], look: [4, 3, -32], fov: 50 }]);
      focusPt = [0, 3, -32];
      overlay = all(stampTxt("SÜRE DOLDU", 380, "#c8201a", 120, X.span(f, sh.f0 + 2, sh.f0 + 9), -0.06), line("GEMİLER ATEŞ AÇTI", 1100, "#ffffff", 90, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "collapse": {
      const B = sw(3) + 20, c = X.easeIn(X.span(f, sw(1), sw(3) + 6));
      R.wing.rotation.z = -c * 0.5; R.wing.position.y = 6 - c * 4.5; R.wing.position.x = 4.2 + c * 1.2;
      FX.push({ kind: "dust", pos: [5, 2 + c, -1.5], size: 6 * X.span(f, sw(2), sw(3) + 10), t: X.span(f, sw(2), sh.f1) });
      cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [6, 3.5, 14], look: [3, 5, -4], fov: 50 }, { f: B, pos: [5.5, 3.3, 12.5], look: [3, 5, -4], fov: 50 }])
        : E.camAt(f, [{ f: B, pos: [-6, 2.0, 10], look: [2, 4, -4], fov: 50 }, { f: sh.f1, pos: [-5, 2.0, 9], look: [2, 4, -4], fov: 50 }]);
      focusPt = [3, 4, -4];
      light = "dramatic";
      overlay = all(line("SARAYIN BİR KISMI", 330, "#ffffff", 110), line("ÇÖKTÜ", 450, "#ff6a3a", 150, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "flag": {
      R.wing.rotation.z = -0.5; R.wing.position.set(5.4, 1.5, 0);
      const d = X.smooth(X.span(f, sw(5), sw(7) + 4)); R.flag.position.y = 15.3 - d * 4.6;
      cam = E.camAt(f, [{ f: sh.f0, pos: [-3, 9, 8], look: [-4, 13, -4], fov: 48 }, { f: sh.f1, pos: [-3, 8, 7], look: [-4, 11.5, -4], fov: 48 }]);
      focusPt = [-4, 13, -4];
      overlay = all(timer("~40 DK", 1, "sonra"), line("BAYRAK İNDİ", 330, "#ffffff", 120, X.span(f, sw(6) - 3, sw(6) + 6)), line("SAVAŞ BİTTİ", 1100, ACC, 110, X.span(f, sw(8) - 3, sw(8) + 6)));
      break;
    }
    case "shortest": {
      R.wing.rotation.z = -0.5; R.wing.position.set(5.4, 1.5, 0); R.flag.position.y = 10.7;
      cam = E.camAt(f, [{ f: sh.f0, pos: [4, 2.6, 14], look: [0, 5, -4], fov: 50 }, { f: sh.f1, pos: [3, 2.6, 12], look: [0, 5, -4], fov: 50 }]);
      focusPt = [0, 5, -4];
      overlay = all(line("TARİHİN", 330, "#ffffff", 120), stampTxt("EN KISA SAVAŞI", 520, "#c8201a", 110, X.span(f, sh.f0 + 3, sh.f0 + 10), -0.06));
      break;
    }
    case "film": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      hookScene(E, f < LOOP ? f : f - (END - 1), FX);
      if (f < LOOP) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [TB + 0.9, 1.25, 5.0], look: [TB - 2, 1.8, -30], fov: 50 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [TB + 0.5, 1, 3.6];
        overlay = all(line("BİR FİLM KADAR", 330, "#ffffff", 110), line("BİLE SÜRMEDİ", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)), compare(X.smooth(X.span(f, sh.f0, sh.f0 + 20))));
      } else {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [TB + 0.5, 1, 3.6];
        overlay = all(hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- ortak: çekim zamanlaması + 2D katman (scripts/story_ortak.js — scripts/ortak_ekle.py ile eklenir) ----------
// story.js'de tanımlı olmalı: NAMES (cümle başına çekim adı), INKC, ACC, CARDBG, SUBC.
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["'”]?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) { SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]); SW.push(SW[SW.length - 1]); }
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const FONT = (wt, px) => `${wt} ${px}px CizgiFont, Nunito, sans-serif`;
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = FONT(wt, s * k); while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = FONT(wt, s * k); } return s; };
// büyük başlık satırı (y: 1080 genişliğe göre px; üst kenar ≥ 230 olmalı)
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.88 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
// alt bilgi kartı (y≈1390)
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub || " ", 30, k, w * 0.78, 700); const sw = g.measureText(sub || " ").width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k), ph = sub ? 112 : 80;
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, ph * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, ph * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = FONT(900, ts * k); g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + (sub ? 40 : 40) * k);
  if (sub) { g.font = FONT(700, ss * k); g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); } g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
// damga: büyükten oturur (p 0..1)
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => {
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.fillStyle = "rgba(255,255,255,.82)"; g.fillRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
// madde listesi (güvenlik adımları): items sırayla görünür; ps = her maddenin görünme oranı (0..1)
const bullets = (items, y0, ps, col = "#ffffff", bg = "rgba(14,20,30,.85)", size = 54) => (g, w) => {
  const k = w / 1080; g.save(); items.forEach((it, i) => { const p = Math.max(0, Math.min(1, ps[i] ?? 0)); if (p <= 0.01) return; const y = (y0 + i * size * 1.6) * k;
    g.globalAlpha = p; const s = fit(g, it, size, k, w * 0.74); const tw = g.measureText(it).width, x = w / 2 - tw / 2 - 40 * k + (1 - p) * 80 * k;
    g.fillStyle = bg; g.beginPath(); g.roundRect(x - 20 * k, y - s * k * 0.7, tw + 100 * k, s * k * 1.4, 18 * k); g.fill(); g.fillStyle = ACC; g.beginPath(); g.arc(x + 12 * k, y, 10 * k, 0, 7); g.fill();
    g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(it, x + 40 * k, y + 2 * k); }); g.restore();
};
// küçük köşe notu (ör. "BUNU DENEME")
const note = (txt, a, x = 790, y = 300, bg = "#fff27a", fg = "#c0202a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.rotate(0.05);
  g.font = FONT(900, 40 * k); const tw = g.measureText(txt).width; g.fillStyle = bg; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-tw / 2 - 30 * k, -42 * k, tw + 60 * k, 84 * k, 10 * k); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 3 * k); g.restore(); };
// iki satırlık kanca sorusu (kare 0)
const hookQ = (l1, l2, a = 1, c1 = "#ffffff", c2 = null, y = 330) => all(line(l1, y, c1, 96, a), line(l2, y + 115, c2 || ACC, 110, a));
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { if (!o) return; o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; t.userData = { c, draw }; return t; }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });
// döngü sonu: son kısımda kare 0'a dönüş oranı (0..1); LOOPF = başlangıç karesi
const loopStart = () => END - 21;

// CTA katmanı (beğen + takip et hatırlatması) — her story.js'ye kopyalanır.
// Kanal sahibinin isteği (28.11): videoda beğeni ve takip etmeyi hatırlatan hareketli öğeler, SES YOK, video uzamaz.
// Güncelleme (28.11 akşam, dongu_begen görevi): Beğen rozeti Takip et ile AYNI boyutta, en az 3 sn ekranda,
//   kalp 2 kez belirgin atar, girişte pop; iki rozet de daha yukarıda (başlık yazılarına binmez).
//   amip/mermi/einstein'daki eski kopyalar BİLEREK değiştirilmedi; bu sürüm sonraki videolar içindir.
//
// Kullanım (story.js içinde):
//   1) Bu dosyadaki ctaKatmani fonksiyonunu story.js'nin sonuna kopyala.
//   2) frame() dönüşünde overlay'i sar:
//        const ov = ...mevcut overlay ya da null...;
//        return { ..., overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } };
//   3) story.js'nin başında: const BEGEN_KELIME = <cümle sonu kelime indeksi>, CTA_Y = <0..1>;
//
// Zamanlama:
//   - BEĞEN: videonun ~%40–55'inde, bir cümle BİTTİKTEN hemen sonra; 3,4 sn ekranda.
//     BEGEN_KELIME = o cümlenin son kelimesinin indeksi (noktalı kelime). null verilirse kod
//     %40–55 aralığındaki, %47'ye en yakın cümle sonunu kendisi seçer.
//   - TAKİP ET: son cümle okunurken, sesin bitişinden 1,8 sn önce başlar, video sonuna kadar.
// Boyut: iki rozet de aynı hap (genişlik w*0.5, yükseklik h*0.055), aynı yazı boyu.
// Yerleşim: varsayılan CTA_Y = 0.068 → 1920'lik karede rozet ≈ 78–183 px (pop taşmasıyla ≈ 190 px'e kadar).
//   Overlay başlıklarının ÜST kenarı en az 230 px'te olmalı (120 punto başlık için taban çizgisi y ≥ 300).
//   Daha büyük (170+ punto) başlık/yıl varsa başlığı aşağı kaydır ya da CTA_Y'yi 0.06'ya indir.
//   Altyazı (%65), YouTube'un sağdaki butonları ve alttaki başlık alanı boş kalır.
// Marka logosu YOK: kalp ve zil simgesi kodla çizilir, YouTube logosu kullanılmaz.

function ctaKatmani(f, E, g, w, h, BEGEN_KELIME = null, CTA_Y = 0.068) {
  const fps = E.fps || 30;
  const ws = E.words || [];
  if (!ws.length) return;

  // BEĞEN kelimesi: verilmediyse %40–55 aralığında %47'ye en yakın cümle sonu
  let iLike = BEGEN_KELIME;
  if (iLike == null) {
    const T = ws[ws.length - 1].e;
    let best = null, bestD = 1e9;
    ws.forEach((wd, i) => {
      const r = wd.e / T;
      if (/[.!?…]$/.test(wd.w || "") && r >= 0.40 && r <= 0.55 && Math.abs(r - 0.47) < bestD) { best = i; bestD = Math.abs(r - 0.47); }
    });
    iLike = best != null ? best : Math.floor(ws.length * 0.47);
  }
  const likeStart = Math.round(ws[Math.min(iLike, ws.length - 1)].e * fps) + 2; // cümle bittikten hemen sonra
  const likeEnd = likeStart + Math.round(3.4 * fps); // en az 3 sn
  const voiceEnd = Math.round(ws[ws.length - 1].e * fps);
  const followStart = voiceEnd - Math.round(1.8 * fps);

  const pop = (t) => { // 0..1 → hafif taşan yay etkili ölçek (≈%9 büyüyüp oturur)
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return 1 - Math.cos(t * Math.PI * 2.5) * Math.exp(-t * 6);
  };
  const pill = (cx, cy, pw, ph, fill) => {
    const r = ph / 2;
    g.beginPath();
    g.moveTo(cx - pw / 2 + r, cy - ph / 2);
    g.arcTo(cx + pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2, r);
    g.arcTo(cx + pw / 2, cy + ph / 2, cx - pw / 2, cy + ph / 2, r);
    g.arcTo(cx - pw / 2, cy + ph / 2, cx - pw / 2, cy - ph / 2, r);
    g.arcTo(cx - pw / 2, cy - ph / 2, cx + pw / 2, cy - ph / 2, r);
    g.closePath();
    g.fillStyle = fill; g.fill();
    g.lineWidth = ph * 0.07; g.strokeStyle = "#1b1b1b"; g.stroke();
  };
  const heart = (x, y, s, col) => {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.beginPath();
    g.moveTo(0, 0.35);
    g.bezierCurveTo(-0.9, -0.25, -0.45, -0.95, 0, -0.45);
    g.bezierCurveTo(0.45, -0.95, 0.9, -0.25, 0, 0.35);
    g.fillStyle = col; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.restore();
  };
  const bell = (x, y, s, ang) => {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    g.beginPath();
    g.moveTo(-0.5, 0.35); g.quadraticCurveTo(-0.45, -0.55, 0, -0.6);
    g.quadraticCurveTo(0.45, -0.55, 0.5, 0.35); g.closePath();
    g.fillStyle = "#ffd23f"; g.fill(); g.lineWidth = 0.09; g.strokeStyle = "#1b1b1b"; g.stroke();
    g.beginPath(); g.arc(0, 0.45, 0.13, 0, Math.PI * 2); g.fill(); g.stroke();
    g.restore();
  };
  const label = (txt, x, y, size, col) => {
    // motor Nunito'yu "CizgiFont" adıyla yükler
    g.font = `900 ${size}px CizgiFont, Nunito, sans-serif`; g.textAlign = "left"; g.textBaseline = "middle";
    g.lineWidth = size * 0.12; g.strokeStyle = "#1b1b1b"; g.strokeText(txt, x, y);
    g.fillStyle = col; g.fillText(txt, x, y);
  };

  // İki rozet için ORTAK ölçüler
  const cy = h * CTA_Y, ph = h * 0.055, pw = w * 0.5;
  const iconX = -w * 0.17, textX = -w * 0.115, textSize = ph * 0.5;

  // BEĞEN — Takip et ile aynı boyut
  if (f >= likeStart && f < likeEnd) {
    const t = (f - likeStart) / fps;
    const out = Math.max(0, (f - (likeEnd - 8)) / 8); // son 8 karede küçülerek çık
    const s = pop(t / 0.5) * (1 - out);
    if (s > 0.01) {
      g.save(); g.translate(w / 2, cy); g.scale(s, s);
      pill(0, 0, pw, ph, "#ffffff");
      // kalp 2 kez belirgin atar (0,7 sn ve 1,4 sn), sonra hafif nabız
      const bump = (c) => Math.exp(-Math.pow((t - c) / 0.09, 2));
      const beat = 1 + 0.45 * bump(0.7) + 0.45 * bump(1.4) + 0.05 * Math.max(0, Math.sin(t * 6));
      heart(iconX, 0, ph * 0.5 * beat, "#e63946");
      label("Beğen", textX, ph * 0.04, textSize, "#1b1b1b");
      g.restore();
      // her atışta kalpten yükselen küçük kalpler
      [0.7, 1.4].forEach((c) => {
        for (let k = 0; k < 3; k++) {
          const tt = t - c - k * 0.12;
          if (tt > 0 && tt < 1.0) heart(w / 2 + iconX + (k - 1) * w * 0.035, cy - ph * 0.3 - tt * h * 0.05, ph * 0.28 * (1 - tt) * s, "#ff6b81");
        }
      });
    }
  }

  // TAKİP ET
  if (f >= followStart) {
    const t = (f - followStart) / fps;
    const s = pop(t / 0.5);
    g.save(); g.translate(w / 2, cy); g.scale(s, s);
    pill(0, 0, pw, ph, "#e63946");
    bell(iconX, 0, ph * 0.5, Math.sin(t * 14) * 0.35 * Math.exp(-t * 1.5)); // zil sallanır
    label("Takip et", textX, ph * 0.04, textSize, "#ffffff");
    g.restore();
  }
}
