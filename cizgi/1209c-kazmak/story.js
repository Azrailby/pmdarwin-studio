// Dünyanın içine kazmak — PMDARWIN (Barış anlatıcı sesi). Kaynak: Kola Superdeep Borehole (Britannica, Smithsonian).
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "q", "deepest", "name", "years", "heat", "soft", "final"];
const INKC = "#16100a", ACC = "#ffcf4a", CARDBG = "rgba(28,20,12,.88)", SUBC = "#f0e2cc";
const CX = 40, RX = -40, TOPY = 24, BOT = 6.3;
let R = {};

function makeDerrick(E) {
  const g = E.group(null, [RX, 0, -3]), M = E.mat("#c8462a"), Gr = E.mat("#8a8e96");
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = E.cyl(0.07, 0.07, 9.2, M, [x * 0.65, 4.5, z * 0.65], { parent: g, seg: 6, center: true }); l.rotation.set(-z * 0.075, 0, x * 0.075); }
  for (let i = 0; i < 6; i++) { const s = 1.3 - i * 0.18; for (const r of [0, Math.PI / 2]) { const b = E.box(s * 2, 0.07, 0.07, M, [0, 1 + i * 1.5, 0], { parent: g, center: true }); b.rotation.y = r; const b2 = E.box(s * 2, 0.07, 0.07, M, [0, 1 + i * 1.5, 0], { parent: g, center: true }); b2.rotation.y = r; b.position.z = s; b2.position.z = -s; if (r) { b.position.set(s, 1 + i * 1.5, 0); b2.position.set(-s, 1 + i * 1.5, 0); } } }
  E.box(4, 1.2, 3, Gr, [3, 0, 0.5], { parent: g }); E.box(4.2, 0.2, 3.2, E.mat("#5a5e66"), [3, 1.2, 0.5], { parent: g });
  return g;
}
function layersTex(E) {
  return canvasTex(E, 256, 1024, (c, w, h) => {
    const L = [[0, 0.03, "#4f8a3a"], [0.03, 0.12, "#8a5a32"], [0.12, 0.4, "#7a6a5a"], [0.4, 0.7, "#5e5650"], [0.7, 0.9, "#4a3e3a"], [0.9, 1, "#7a3a20"]];
    L.forEach(([a, b, col]) => { c.fillStyle = col; c.fillRect(0, a * h, w, (b - a) * h); });
    let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.12})`; c.beginPath(); c.arc(r() * w, 0.05 * h + r() * h * 0.95, 2 + r() * 6, 0, 7); c.fill(); }
  });
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5f9a42"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -80 }); S.clouds({ y: 34 });
  // bahçe
  S.building(-2.8, -5.5, { w: 4, d: 3.5, floors: 2, wall: "#f2d2a8", roof: "#c4553f" });
  S.fence(-5, 5, -3.2, { col: "#e8e0d0" });
  [[-4.6, -1.4], [4.4, -2.2]].forEach(([x, z]) => S.tree(x, z, { s: 1.1 }));
  R.hole = E.cyl(0.9, 0.9, 0.02, E.mat("#2a1a10"), [0, 0.01, -0.6], { seg: 28 }); R.hole.castShadow = false;
  E.cyl(1.25, 1.25, 0.02, E.mat("#7a5232"), [0, 0.0, -0.6], { seg: 28 }).castShadow = false;
  R.pile = E.sphere(0.6, E.mat("#7a5232", { map: T.dirt("#7a5232") }), [1.6, 0, -1.2], { seg: 12, scale: [1.4, 0.5, 1.1] });
  // kesit blok (yer kabuğu kesiti)
  R.block = E.box(9, TOPY, 2, E.mat("#ffffff", { map: layersTex(E) }), [CX, 0, -2], {});
  E.box(9.2, 0.25, 2.2, E.mat("#4f8a3a"), [CX, TOPY, -2], {});
  S.tree(CX - 3, -2.3, { s: 0.9 }); E.box(1.1, 0.9, 0.9, E.mat("#f2d2a8"), [CX + 2.5, TOPY + 0.25, -2.3], {});
  R.shaft = E.box(0.24, 1, 0.05, E.mat("#120c08"), [CX, TOPY, -0.97], { center: true });
  R.drill = E.box(0.08, 1, 0.06, E.mat("#d8dde4", { emissive: "#404850", glow: 0.2 }), [CX, TOPY, -0.94], { center: true });
  R.glow = E.sphere(0.6, E.mat("#ff7a2a", { emissive: "#ff4a00", glow: 1.4 }), [CX, -50, -1.0], { seg: 16 });
  // Rusya / Kola
  E.plane(60, 60, E.mat("#eef4f8"), [RX, 0.01, -4], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  R.derrick = makeDerrick(E);
  for (let i = 0; i < 5; i++) S.tree(RX - 8 + i * 4, -14 - (i % 2) * 3, { type: "pine", s: 1.3, col: "#3a5a4a" });
  E.actor("sen", { skin: "#f2cfae", shirt: "#e8a030", pants: "#3a4a6a", shoes: "#4a2a1a", hat: "cap", hatCol: "#2a6ab0", hair: "short", hairCol: "#3a2414", seed: 81 });
  E.actor("isci", { skin: "#f0c8a0", jacket: "#c84a2a", shirt: "#c84a2a", pants: "#2a2a3a", shoes: "#1a1a1a", hat: "hardhat", hatCol: "#ffd23a", hair: "short", hairCol: "#2a1a10", seed: 87 });
}

function reset() { R.glow.position.y = -50; R.shaft.scale.set(1, 0.01, 1); R.drill.scale.set(1, 0.01, 1); R.drill.rotation.z = 0; }
// kesitte delik: derinlik oranı d (0..1 → TOPY)
function bore(d, drill = false) { const L = Math.max(0.02, d * (TOPY - BOT)); R.shaft.scale.set(1, L, 1); R.shaft.position.y = TOPY - L / 2; if (drill) { R.drill.scale.set(1, L + 0.3, 1); R.drill.position.y = TOPY - L / 2 + 0.15; } }

const HOOK_CAM = { pos: [0.4, 1.7, 3.6], look: [0, 0.7, -0.6], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0, -0.55, -0.6], blob: false, st: { face: "determined", arms: "reach", look: 0.3, blink: 0, bob: 0, tilt: 0.12 * Math.sin(lf / 4), headTilt: 0 } });
  FX.push({ kind: "dust", pos: [0.55, 0.4, -0.5], size: 0.8, t: ((lf % 16) + 16) % 16 / 16 });
}
const depth = (txt, a = 1, col = "#ffffff") => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 880 * k, y = 640 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(16,10,6,.85)"; g.strokeStyle = "#ffffff"; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(x - 150 * k, y - 70 * k, 300 * k, 140 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = col; g.font = FONT(900, 70 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x, y + 4 * k); g.restore(); };
// Dünya kesiti (2B)
const earthCut = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, cx = 540 * k, cy = 980 * k, Rr = 400 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(8,10,20,.9)"; g.fillRect(0, 0, w, 1920 * k);
  [[1, "#5a7ad0"], [0.995, "#8a5a32"], [0.98, "#e0702a"], [0.55, "#f0a030"], [0.19, "#fff0a0"]].forEach(([r, col]) => { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, Rr * r, 0, 7); g.fill(); });
  g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.arc(cx, cy, Rr, 0, 7); g.stroke();
  g.strokeStyle = "#ffffff"; g.setLineDash([16 * k, 12 * k]); g.lineWidth = 6 * k; g.beginPath(); g.moveTo(cx, cy - Rr); g.lineTo(cx, cy); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#ff3a2a"; g.fillRect(cx - 9 * k, cy - Rr - 4 * k, 18 * k, Math.max(3 * k, Rr * 0.0019 * 4 * p)); // 12 km ≈ ‰1,9 (görünür olsun diye 4×)
  g.fillStyle = "#ffffff"; g.font = FONT(900, 44 * k); g.textAlign = "left"; g.fillText("← 12 km", cx + 24 * k, cy - Rr + 10 * k); g.fillText("6.371 km", cx + 24 * k, cy - Rr * 0.45); g.textAlign = "center"; g.fillText("MERKEZ", cx, cy + 70 * k); g.restore(); };
const thermo = (v, label, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 900 * k, y0 = 1150 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x - 28 * k, y0 - 420 * k, 56 * k, 420 * k, 28 * k); g.fill(); g.stroke(); g.beginPath(); g.arc(x, y0 + 26 * k, 54 * k, 0, 7); g.fillStyle = "#ff4a2a"; g.fill(); g.stroke();
  g.fillStyle = "#ff4a2a"; g.fillRect(x - 16 * k, y0 - 420 * k * v, 32 * k, 420 * k * v + 10 * k); g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.font = FONT(900, 64 * k); g.textAlign = "right"; g.strokeText(label, x - 60 * k, y0 - 420 * k * v); g.fillText(label, x - 60 * k, y0 - 420 * k * v); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.35, 1.8, 3.0], look: [0, 0.6, -0.6], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -0.6];
      overlay = all(hookQ("DÜNYANIN İÇİNE KAZSAN", "NE KADAR İNERSİN?"), depth("−1 m"));
      break;
    }
    case "q": {
      const p = X.smooth(X.span(f, sh.f0, sh.f1)), d = 0.02 + 0.5 * p;
      bore(d);
      A.push({ id: "sen", pos: [CX, TOPY - d * (TOPY - BOT) - 0.3, -0.9], scale: 0.45, blob: false, st: st(81, { face: "determined", arms: "up" }) });
      const cy = TOPY - d * (TOPY - BOT) + 1.2;
      cam = { pos: [CX + 0.4, cy, 5.5], look: [CX, cy - 1.0, -2], fov: 46 }; focusPt = [CX, cy, -1];
      overlay = all(line("NE KADAR", 330, "#ffffff", 120), line("İNEBİLİRSİN?", 450, ACC, 120), depth(`−${Math.round(5 + 900 * p * p)} m`));
      break;
    }
    case "deepest": {
      A.push({ id: "isci", pos: [RX + 1.6, 0, 0.2], st: st(87, { face: "happy", arms: "point", look: -0.5 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX + 2.5, 2.0, 8.5], look: [RX, 4.0, -3], fov: 50 }, { f: sh.f1, pos: [RX + 1.8, 2.4, 7.5], look: [RX, 4.4, -3], fov: 50 }]);
      focusPt = [RX, 0, -3]; light = ["day", "dramatic", 0.3];
      overlay = all(tint("#cfe0f0", 0.08), line("EN DERİN DELİK", 330, "#ffffff", 120), line("RUSYA", 450, ACC, 130, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "name": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX - 3, 1.2, 6], look: [RX, 5, -3], fov: 50 }, { f: sh.f1, pos: [RX - 2, 2.0, 5], look: [RX, 7, -3], fov: 50 }]);
      focusPt = [RX, 0, -3]; light = ["day", "dramatic", 0.3];
      overlay = all(tint("#cfe0f0", 0.08), stampTxt("KOLA SÜPER DERİN", 460, "#c8462a", 100, X.span(f, sw(1) - 2, sw(1) + 6)), card("Kola Süper Derin Sondajı", "Rusya · Kola Yarımadası"));
      break;
    }
    case "years": {
      const p = X.smooth(X.span(f, sh.f0, sw(7)));
      bore(p, true);
      const cy = TOPY / 2 + 1;
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX, TOPY - 3, 18], look: [CX, TOPY - 6, -2], fov: 50 }, { f: sh.f1, pos: [CX, cy, 34], look: [CX, cy, -2], fov: 50 }]);
      focusPt = [CX, cy, -2];
      overlay = all(line(`${Math.round(20 * X.span(f, sh.f0, sw(2) + 10))} YIL`, 330, "#ffffff", 120), depth(`−${(12.262 * p).toFixed(1).replace(".", ",")} km`, 1, ACC), card("12.262 metre", "insanların açtığı en derin delik"));
      break;
    }
    case "heat": {
      bore(1, true);
      R.glow.position.set(CX, BOT + 0.05, -1.0); R.glow.scale.setScalar(1 + 0.1 * Math.sin(f / 4));
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.3, BOT + 1.6, 5.0], look: [CX, BOT + 0.6, -1], fov: 46 }, { f: sh.f1, pos: [CX + 0.2, BOT + 1.3, 4.2], look: [CX, BOT + 0.5, -1], fov: 46 }]);
      focusPt = [CX, BOT, -1];
      const v = X.smooth(X.span(f, sw(1), sw(4)));
      overlay = all(tint("#ff5a1a", 0.12 * v), line("DİPTE", 330, "#ffffff", 120), thermo(0.2 + 0.7 * v, `${Math.round(30 + 150 * v)}°C`));
      break;
    }
    case "soft": {
      bore(1, true);
      const stuck = f > sw(5) - 3;
      R.glow.position.set(CX, BOT + 0.05, -1.0); R.glow.scale.set(1.3 + 0.25 * Math.sin(f / 5), 0.8 + 0.2 * Math.cos(f / 6), 1.2);
      R.drill.rotation.z = stuck ? 0.03 * Math.sin(f * 1.3) : 0;
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX - 0.4, BOT + 1.2, 4.0], look: [CX, BOT + 0.4, -1], fov: 46 }, { f: sh.f1, pos: [CX - 0.3, BOT + 1.1, 3.6], look: [CX, BOT + 0.4, -1], fov: 46 }]);
      shake(sw(5), 0.03, 16); focusPt = [CX, BOT, -1];
      overlay = all(tint("#ff5a1a", 0.1), line("KAYA HAMUR GİBİ", 330, ACC, 110), stampTxt("DURDU", 560, "#d02a2a", 140, X.span(f, sw(5) - 2, sw(5) + 6)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        bore(1, true);
        cam = { pos: [CX, TOPY / 2, 34], look: [CX, TOPY / 2, -2], fov: 50 }; focusPt = [CX, 10, -2];
        overlay = all(earthCut(X.span(f, sh.f0 + 6, sh.f0 + 30), X.span(f, sh.f0, sh.f0 + 8)), line("12 KM", 330, "#ffffff", 120), line("BİNDE 2 BİLE DEĞİL", 450, ACC, 100, X.span(f, sw(8) - 3, sw(8) + 5)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.35, 1.8, 3.0], look: [0, 0.6, -0.6], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.6];
        overlay = all(hookQ("DÜNYANIN İÇİNE KAZSAN", "NE KADAR İNERSİN?", back), depth("−1 m", back));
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
