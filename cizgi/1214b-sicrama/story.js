// Uykuda sıçramak (hipnik sıçrama) — PMDARWIN (Barış anlatıcı sesi). Kaynak: Sleep Foundation; American Academy of Sleep Medicine.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "alone", "most", "name", "muscles", "brain", "tree", "harmless", "final"];
const INKC = "#0a0c1e", ACC = "#ffd24a", CARDBG = "rgba(12,14,36,.88)", SUBC = "#d8dcff";
const TX = 80; // ağaç sahnesi
let R = {};

function makeBed(E, x, z, col = "#3a5ab0") {
  const g = E.group(null, [x, 0, z]);
  E.box(2.5, 0.42, 1.3, E.mat("#7a4a2a", { map: E.T.wood("#7a4a2a") }), [0, 0, 0], { parent: g });
  E.box(0.12, 1.1, 1.3, E.mat("#6a3a20"), [1.3, 0, 0], { parent: g });
  E.box(2.4, 0.16, 1.24, E.mat("#f4f0e6"), [0, 0.42, 0], { parent: g });
  E.box(0.5, 0.16, 0.8, E.mat("#ffffff"), [0.92, 0.58, 0], { parent: g });
  g.userData.blanket = E.box(1.55, 0.16, 1.3, E.mat(col), [-0.42, 0.56, 0.02], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#3a5a3a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 9, d: 7, h: 3.4, x: 0, z: 0, wall: T.wallpaper("#3a4270", "#323a64"), floor: T.planks("#6a4a32"), night: true, door: false });
  R.beds = [makeBed(E, 0, -1.4)];
  E.box(14, 0.04, 12, E.mat("#5a3a2a", { map: T.planks("#5a3a2a") }), [33.2, 0, -3]); E.box(14, 4, 0.2, E.mat("#323a64", { map: T.wallpaper("#3a4270", "#323a64") }), [33.2, 0, -8.2]);
  for (let i = 0; i < 8; i++) R.beds.push(makeBed(E, 30 + (i % 3) * 3.2, -1.4 - Math.floor(i / 3) * 2.4, ["#b03a4a", "#3a8a5a", "#c08a2a", "#6a4ab0"][i % 4]));
  E.box(0.6, 0.6, 0.5, E.mat("#8a5a36"), [-1.75, 0, -1.9]); // komodin
  R.lampG = E.sphere(0.16, E.mat("#ffe6a0", { emissive: "#ffd070", glow: 1.2 }), [-1.75, 0.82, -1.9], { seg: 12 });
  R.cup = E.cyl(0.11, 0.09, 0.2, E.mat("#ffffff"), [-1.6, 0.6, -1.7], { seg: 12 }); E.cyl(0.095, 0.095, 0.01, E.mat("#4a2a14"), [-1.6, 0.795, -1.7], { seg: 12 });
  // beyin
  R.brain = E.sphere(1, E.mat("#e89aa8"), [0, -50, 0], { seg: 24, scale: [1.25, 0.95, 1] });
  // ağaç
  E.box(30, 0.1, 30, E.mat("#2a4a2a"), [TX, 0, -6]);
  E.cyl(0.7, 0.9, 8, E.mat("#5a3a22"), [TX - 1.6, 0, -2.5], { seg: 12 });
  R.branch = E.cyl(0.22, 0.28, 4.2, E.mat("#6a4428"), [TX, 3.0, -2.2], { seg: 10, center: true }); R.branch.rotation.z = Math.PI / 2 - 0.08;
  for (let i = 0; i < 7; i++) E.sphere(1.6 + (i % 3) * 0.4, E.mat(["#2f6a2f", "#3a7a34", "#28602a"][i % 3]), [TX - 3 + i * 1.1, 6 + (i % 2) * 0.8, -3.5 - (i % 3)], { seg: 10 });
  for (let i = 0; i < 8; i++) S.tree(TX - 8 + i * 2.4, -9 - (i % 3) * 2, { s: 1.6, col: "#2a5a2a" });
  E.actor("sen", { skin: "#f2cfae", shirt: "#6aa0e0", pants: "#3a4a8a", hair: "short", hairCol: "#3a2414", seed: 12 });
  for (let i = 0; i < 8; i++) E.actor("u" + i, { skin: ["#f2cfae", "#c98f66", "#e9c3a0", "#8d5a3b"][i % 4], shirt: ["#e06a5a", "#6ac08a", "#e0c05a", "#9a7ae0"][i % 4], pants: "#3a3a5a", hair: ["short", "long", "bun", "spiky"][i % 4], hairCol: ["#3a2414", "#1a1a1a", "#7a4a20", "#2a1a10"][i % 4], seed: 30 + i });
  E.actor("ata", { skin: "#c98f66", shirt: "#7a5a3a", pants: "#5a4028", hair: "spiky", hairCol: "#2a1a10", seed: 66 });
}

function reset() { R.brain.position.y = -50; }
// yatakta yatan karakter (bed x,z), jolt 0..1
function sleeper(A, id, bx, bz, j, face = "sleep", extra = {}) {
  A.push({ id, pos: [bx - 1.05, 0.62 + 0.35 * j, bz + 0.45], roll: Math.PI / 2 - 0.55 * j, yaw: 0, blob: false, st: { face: j > 0.2 ? "shock" : face, arms: j > 0.2 ? "up" : "hang", blink: 0, bob: 0, tilt: 0, headTilt: 0, ...extra } });
}
// sıçrama eğrisi: t0'da ani, ~14 karede söner
const jolt = (f, t0) => { const t = f - t0; if (t < 0) return 0; return t < 3 ? t / 3 : Math.max(0, Math.exp(-(t - 3) / 6) * Math.cos((t - 3) / 3)); };

const HOOK_CAM = { pos: [0.1, 1.6, 2.6], look: [0, 0.85, -1.4], fov: 50 };
function hookScene(E, lf, A, FX) {
  const j = Math.max(0.85, jolt(lf, -2));
  sleeper(A, "sen", 0, -1.4, j);
  FX.push({ kind: "lines", pos: [-0.6, 1.4, -1.2], size: 0.7, rot: 0.6 }, { kind: "exclaim", pos: [0.55, 1.75, -1.3], size: 0.45 });
}
const nightT = (a = 0.28) => tint("#0a0e30", a);
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 50 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 22 * k, y * k - 40 * k, tw + 44 * k, 80 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      const j = jolt(f, sw(6) - 2);
      sleeper(A, "sen", 0, -1.4, f < sw(6) - 2 ? Math.max(0, 0.85 - f / 20) : j);
      if (f < 14 || f > sw(6) - 2 && f < sw(6) + 12) FX.push({ kind: "lines", pos: [-0.6, 1.4, -1.2], size: 0.7, rot: 0.6 }, { kind: "exclaim", pos: [0.55, 1.75, -1.3], size: 0.45 });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.2, 1.5, 2.2], look: [0, 0.85, -1.4], fov: 50 }], { creep: 0 });
      if (f >= sw(6) - 2) shake(sw(6) - 2, 0.06, 10);
      focusPt = [0, 0.8, -1.4];
      overlay = all(nightT(), hookQ("UYURKEN NEDEN", "SIÇRARSIN?"));
      break;
    }
    case "alone": {
      for (let i = 0; i < 3; i++) sleeper(A, "u" + i, 30 + i * 3.2, -1.4, jolt(f, sh.f0 + 4 + i * 9));
      cam = E.camAt(f, [{ f: sh.f0, pos: [33.2, 2.4, 6.4], look: [33.2, 0.8, -1.4], fov: 50 }, { f: sh.f1, pos: [33.2, 2.3, 5.8], look: [33.2, 0.8, -1.4], fov: 50 }]);
      focusPt = [33.2, 0.8, -1.4];
      overlay = all(nightT(0.2), line("YALNIZ", 330, "#ffffff", 130), line("DEĞİLSİN", 450, ACC, 130, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "most": {
      for (let i = 0; i < 8; i++) sleeper(A, "u" + i, 30 + (i % 3) * 3.2, -1.4 - Math.floor(i / 3) * 2.4, jolt(f, sh.f0 + ((i * 7) % 30)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [33.2, 4.2, 7.0], look: [33.2, 0.4, -3.4], fov: 50 }, { f: sh.f1, pos: [33.2, 5.4, 8.0], look: [33.2, 0.2, -3.6], fov: 50 }]);
      focusPt = [33.2, 0.5, -3.4];
      overlay = all(nightT(0.2), line("İNSANLARIN", 330, "#ffffff", 120), line("ÇOĞU YAŞIYOR", 450, ACC, 120, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "name": {
      sleeper(A, "sen", 0, -1.4, jolt(f, sh.f0 + 2));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.4, 1.9], look: [0.45, 1.0, -1.0], fov: 46 }, { f: sh.f1, pos: [0.5, 1.4, 1.6], look: [0.45, 1.0, -1.0], fov: 46 }]);
      shake(sh.f0 + 2, 0.05, 10); focusPt = [0.3, 0.9, -1.4];
      overlay = all(nightT(0.22), line("ADI:", 330, "#ffffff", 110), stampTxt("HİPNİK SIÇRAMA", 520, "#7a3ad0", 110, X.span(f, sw(1) - 2, sw(1) + 6)));
      break;
    }
    case "muscles": {
      const j = Math.max(jolt(f, sw(3) - 2), jolt(f, sw(3) + 40));
      sleeper(A, "sen", 0, -1.4, j * 0.6, "sleep", { legs: j > 0.3 ? "run" : "stand", phase: f / 8 });
      if (j > 0.2) FX.push({ kind: "lines", pos: [-0.9, 1.1, -1.0], size: 0.6, rot: -0.4 }, { kind: "burst", pos: [-1.1, 0.9, -1.0], size: 0.35 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.9, 2.6], look: [0.0, 0.8, -1.0], fov: 50 }, { f: sh.f1, pos: [0.1, 1.8, 2.3], look: [0.1, 0.8, -1.0], fov: 50 }]);
      focusPt = [-0.5, 0.8, -1.4];
      overlay = all(nightT(0.22), line("KASLAR ANİDEN", 330, "#ffffff", 120), line("KASILIR", 450, "#ff8a5a", 130, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "brain": {
      const p = X.back(X.span(f, sh.f0, sh.f0 + 12)), alarm = f > sw(6) - 2, blink = alarm && Math.floor(f / 5) % 2 === 0;
      R.brain.position.set(0.4, 2.2, -1.6); R.brain.scale.set(0.55 * p, 0.42 * p, 0.45 * p); R.brain.rotation.y = f * 0.02;
      sleeper(A, "sen", 0, -1.4, f > sw(9) - 2 ? jolt(f, sw(9) - 2) : 0);
      if (alarm) FX.push({ kind: "exclaim", pos: [0.9, 2.4, -1.4], size: 0.4 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.8, 2.6], look: [0.4, 1.5, -1.3], fov: 50 }, { f: sh.f1, pos: [0.4, 1.7, 2.2], look: [0.4, 1.45, -1.3], fov: 50 }]);
      focusPt = [0.1, 1.5, -1.5]; if (f >= sw(9) - 2) shake(sw(9) - 2, 0.05, 10);
      overlay = all(nightT(0.2), tint("#ff2a2a", blink ? 0.12 : 0), line("BEYİN SANIYOR:", 330, "#ffffff", 110), line("DÜŞÜYORUZ!", 450, "#ff6a5a", 130, X.span(f, sw(6) - 3, sw(6) + 5)), tag("GEVŞEME = DÜŞÜŞ?", 540, 1440, "#7a3ad0", X.span(f, sw(4) - 2, sw(4) + 6)));
      break;
    }
    case "tree": {
      const j = jolt(f, sw(5) - 2), sway = 0.04 * Math.sin(f / 12);
      R.branch.rotation.x = sway;
      A.push({ id: "ata", pos: [TX - 1.0, 3.15 + 0.3 * j, -1.85], roll: Math.PI / 2 - 0.5 * j, yaw: 0, blob: false, st: { face: j > 0.2 ? "shock" : "sleep", arms: j > 0.2 ? "up" : "hang", blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
      if (j > 0.2) FX.push({ kind: "exclaim", pos: [TX + 0.6, 4.4, -2.0], size: 0.45 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 0.4, 3.9, 2.4], look: [TX + 0.3, 3.4, -2.0], fov: 50 }, { f: sh.f1, pos: [TX + 0.4, 3.8, 1.9], look: [TX + 0.3, 3.4, -2.0], fov: 50 }]);
      light = "day"; focusPt = [TX, 3.2, -2.2]; if (j > 0.1) shake(sw(5) - 2, 0.05, 10);
      overlay = all(tint("#1a1030", 0.18), line("ATALARDAN KALMA", 330, "#ffffff", 110), line("BİR ALARM?", 450, ACC, 130, X.span(f, sw(5) - 3, sw(5) + 5)), card("Bir hipotez", "ağaçta uyurken düşmemek için uyandıran refleks"));
      break;
    }
    case "harmless": {
      sleeper(A, "sen", 0, -1.4, 0, "happy");
      FX.push({ kind: "check", pos: [0.6, 1.7, -1.3], size: 0.45 * X.back(X.span(f, sh.f0, sh.f0 + 8)) }, { kind: "zzz", pos: [0.9, 1.5, -1.4], size: 0.5, t: f / 30 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.7, 1.5, 2.0], look: [0.6, 0.95, -1.0], fov: 50 }, { f: sh.f1, pos: [0.7, 1.45, 1.8], look: [0.6, 0.95, -1.0], fov: 50 }]);
      focusPt = [0, 0.8, -1.4];
      overlay = all(nightT(0.2), line("ZARARSIZ", 330, "#6aff8a", 150));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        sleeper(A, "sen", 0, -1.4, Math.max(jolt(f, sw(1)), jolt(f, sw(3)), jolt(f, sw(6))), "nervous");
        cam = E.camAt(f, [{ f: sh.f0, pos: [-0.9, 1.5, 1.4], look: [-1.0, 0.8, -1.6], fov: 50 }, { f: LOOP, pos: [-0.2, 1.5, 2.2], look: [-0.2, 0.85, -1.4], fov: 50 }]);
        focusPt = [-1.2, 0.8, -1.6];
        overlay = all(nightT(0.22), line("SIKLAŞTIRAN", 330, "#ffffff", 120), bullets(["STRES", "YORGUNLUK", "GEÇ SAATTE KAHVE"], 1380, [X.span(f, sw(1) - 2, sw(1) + 6), X.span(f, sw(2) - 2, sw(2) + 6), X.span(f, sw(6) - 2, sw(6) + 6)]));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.2, 1.5, 2.2], look: [0, 0.85, -1.4], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0.8, -1.4];
        overlay = all(nightT(), hookQ("UYURKEN NEDEN", "SIÇRARSIN?", back));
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
