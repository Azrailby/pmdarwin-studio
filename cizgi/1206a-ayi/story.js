// Ayıyla karşılaşma — PMDARWIN (Barış anlatıcı sesi). Kaynak: NPS Bear Attacks. Kan/yara yok.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "q", "depends", "grizzly", "playdead", "black", "prey", "fight", "final"];
const INKC = "#14140e", ACC = "#ffcf4a", CARDBG = "rgba(20,26,16,.88)", SUBC = "#e4f0d0";
let R = {};

function makeBear(E, col, snoutCol, hump) {
  const g = E.group(null, [0, -50, 0]), M = E.mat(col), Sn = E.mat(snoutCol), K = E.mat("#120c10");
  E.sphere(0.72, M, [0, 1.0, 0], { parent: g, seg: 22, scale: [1.5, 0.82, 0.88] });
  if (hump) E.sphere(0.42, M, [0.5, 1.45, 0], { parent: g, seg: 16, scale: [1.1, 0.8, 1] });
  const head = E.group(g, [1.15, 1.25, 0]);
  E.sphere(0.42, M, [0, 0, 0], { parent: head, seg: 20 });
  E.sphere(0.2, Sn, [0.36, -0.08, 0], { parent: head, seg: 14, scale: [1.4, 0.85, 0.95] });
  E.sphere(0.075, K, [0.63, -0.03, 0], { parent: head, seg: 10 });
  for (const s of [-1, 1]) {
    E.sphere(0.13, M, [-0.05, 0.36, s * 0.26], { parent: head, seg: 10 });
    E.sphere(0.06, E.mat("#ffffff"), [0.3, 0.12, s * 0.2], { parent: head, seg: 8 });
    E.sphere(0.035, K, [0.34, 0.12, s * 0.21], { parent: head, seg: 8 });
  }
  g.userData.legs = [];
  for (const [x, z] of [[0.62, 0.34], [0.62, -0.34], [-0.62, 0.34], [-0.62, -0.34]]) {
    const p = E.group(g, [x, 0.9, z]);
    E.cyl(0.2, 0.17, 0.9, M, [0, -0.9, 0], { parent: p, seg: 12 });
    E.sphere(0.2, M, [0.06, -0.86, 0], { parent: p, seg: 10, scale: [1.3, 0.6, 1] });
    g.userData.legs.push(p);
  }
  g.userData.head = head;
  return g;
}
// k: 0 dur, 1 koş; ph: adım
function bearPose(b, x, z, yaw, ph = 0, k = 0, rear = 0, s = 1) {
  put(b, x, 0, z, yaw, s); b.rotation.z = rear;
  b.userData.legs.forEach((l, i) => { const front = i < 2; l.rotation.set(0, 0, k * 0.65 * Math.sin(ph * 6.283 + (i % 2) * 3.14 + (front ? 0 : 1.6)) + (front ? -rear * 0.9 : 0)); });
  b.userData.head.position.y = 1.25 + k * 0.06 * Math.sin(ph * 12.56);
  b.userData.head.rotation.z = -rear * 0.6;
}
function makeProne(E) { // yüzüstü yatan yürüyüşçü (3B), baş +x
  const g = E.group(null, [0, -50, 0]), J = E.mat("#3f7a4a"), P = E.mat("#b89a6a"), Sk = E.mat("#f0c8a0"), B = E.mat("#e0782a");
  E.box(0.95, 0.3, 0.5, J, [0.05, 0.02, 0], { parent: g });
  for (const s of [-1, 1]) E.box(0.95, 0.2, 0.2, P, [-0.9, 0.02, s * 0.12], { parent: g });
  for (const s of [-1, 1]) E.box(0.2, 0.14, 0.18, E.mat("#4a3a2a"), [-1.45, 0.02, s * 0.12], { parent: g });
  E.sphere(0.21, Sk, [0.72, 0.2, 0], { parent: g, seg: 16 });
  E.sphere(0.215, E.mat("#c23b3b"), [0.7, 0.26, 0], { parent: g, seg: 16, scale: [1, 0.75, 1] });
  E.box(0.55, 0.3, 0.42, B, [-0.05, 0.3, 0], { parent: g });
  for (const s of [-1, 1]) { const a = E.box(0.5, 0.13, 0.14, J, [0.5, 0.42, s * 0.2], { parent: g, center: true }); a.rotation.set(s * 0.5, 0, 0.35); E.sphere(0.09, Sk, [0.62, 0.42, s * 0.07], { parent: g, seg: 10 }); }
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5f8a42"), 600, 0.25, [0, -0.02, 0]);
  E.box(2.4, 0.02, 60, E.mat("#ffffff", { map: T.dirt("#9a7a52") }), [0, -0.01, -20], { texel: 0.4 });
  S.mountains({ z: -170, col: "#7d8fb4" }); S.hills({ z: -80, col: "#4f7a3a" }); S.clouds({ y: 34 });
  const pos = [[-3, -5], [3.2, -6], [-4.5, -9], [4.6, -11], [-2.8, -13], [2.6, -15], [-5.5, -3], [5.5, -4], [-3.6, -18], [3.8, -20], [-6, -12], [6.5, -8], [-2.4, 3], [2.8, 4]];
  pos.forEach(([x, z], i) => S.tree(x, z, { type: "pine", s: 1.4 + (i % 3) * 0.3, col: "#2f6a3a" }));
  for (let i = 0; i < 6; i++) S.bush(-2.2 + (i % 2) * 4.4, -2 - i * 2.5, 0.8, "#3f7a3a");
  R.brown = makeBear(E, "#7a4a26", "#c49a6a", true);
  R.black = makeBear(E, "#1e1c22", "#b8906a", false);
  R.cub = makeBear(E, "#7a4a26", "#c49a6a", false);
  R.brown2 = makeBear(E, "#7a4a26", "#c49a6a", true);
  R.black2 = makeBear(E, "#1e1c22", "#b8906a", false);
  R.prone = makeProne(E);
  const hk = { skin: "#f0c8a0", shirt: "#3f7a4a", jacket: "#3f7a4a", pants: "#b89a6a", shoes: "#4a3a2a", hat: "cap", hatCol: "#c23b3b", hair: "short", hairCol: "#3a2a1a", seed: 21 };
  E.actor("hiker", hk);
}

function reset() { hide(R.brown, R.black, R.cub, R.brown2, R.black2, R.prone); }

const HOOK_CAM = { pos: [0.35, 1.5, 4.4], look: [-0.15, 1.2, -4], fov: 46 };
function hookScene(E, lf, A, FX) {
  const z = -5.6 + lf * 0.05;
  bearPose(R.brown, -0.25, z, -Math.PI / 2, lf / 16, 1);
  A.push({ id: "hiker", pos: [0.68, 0, 1.75], scale: 0.9, st: { face: "scared", arms: [[40, 70], [40, 70]], look: -0.8, blink: 0, bob: 0, tilt: 0, headTilt: 0, sweat: 1 } });
  FX.push({ kind: "dust", pos: [-0.35, 0.3, z - 1.2], size: 1.2, t: ((lf % 20) + 20) % 20 / 20 });
}
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.font = FONT(900, 64 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 26 * k, y * k - 46 * k, tw + 52 * k, 92 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };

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
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.35, 1.5, 4.0], look: [-0.15, 1.2, -4], fov: 46 }], { creep: 0 });
      shake(0, 0.02, 60); focusPt = [0, 0, -2];
      overlay = hookQ("AYI SALDIRIRSA", "ÖLÜ TAKLİDİ?");
      break;
    }
    case "q": {
      const p = X.span(f, sh.f0, sw(1));
      put(R.prone, 0, 0, -0.6, -Math.PI / 2, 1);
      bearPose(R.brown, -0.5, -4.2 + p * 1.0, -Math.PI / 2 + 0.3, f / 30, 0.4);
      FX.push({ kind: "question", pos: [0.55, 1.0, -0.3], size: 0.55 * X.back(X.span(f, sw(5) - 4, sw(5) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 4.6, 2.4], look: [0, 0.2, -2.0], fov: 46 }, { f: sh.f1, pos: [0.25, 4.3, 2.0], look: [0, 0.2, -2.0], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(line("ÖLÜ TAKLİDİ", 330, "#ffffff", 110), line("KURTARIR MI?", 450, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "depends": {
      bearPose(R.brown, -1.0, -1.2, -Math.PI / 2 + 0.35, 0, 0);
      bearPose(R.black, 1.0, -1.2, -Math.PI / 2 - 0.35, 0, 0);
      R.brown.userData.head.rotation.y = 0.2 * Math.sin(f / 14); R.black.userData.head.rotation.y = -0.2 * Math.sin(f / 15);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.3, 6.4], look: [0, 1.0, -1.2], fov: 46 }, { f: sh.f1, pos: [0, 2.0, 5.6], look: [0, 1.0, -1.2], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = all(tag("BOZ AYI", 300, 560, "#8a5a2e", X.span(f, sh.f0, sh.f0 + 8)), tag("KARA AYI", 780, 560, "#2a2830", X.span(f, sh.f0 + 6, sh.f0 + 14)), line("HANGİ AYI?", 340, ACC, 120));
      break;
    }
    case "grizzly": {
      const rear = 0.75 * X.smooth(X.span(f, sw(5) - 6, sw(5) + 6)); // "saldırır"
      bearPose(R.brown, -0.4, -1.4, -Math.PI / 2 + 0.6, 0, 0, rear);
      bearPose(R.cub, -1.4, -2.4, -Math.PI / 2 + 0.9, f / 40, 0.2, 0, 0.5);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.6, 4.4], look: [-0.5, 1.4, -1.5], fov: 46 }, { f: sh.f1, pos: [0.5, 1.5, 3.7], look: [-0.5, 1.6, -1.5], fov: 46 }]);
      shake(sw(5), 0.04, 10); focusPt = [-0.5, 0, -1.5];
      overlay = all(line("BOZ AYI", 330, "#e0a060", 120), card("Saldırısı çoğunlukla savunma", "yavrusunu / yiyeceğini korur, tehdidi savuşturur"));
      break;
    }
    case "playdead": {
      put(R.prone, 0, 0, -0.6, -Math.PI / 2, 1);
      const p = X.span(f, sh.f0, sh.f1);
      bearPose(R.brown, -0.6 - p * 0.5, -3.7 - p * 1.6, -Math.PI / 2 + 0.5 + p * 2.0, f / 30, p > 0.6 ? 0.5 : 0.05);
      R.brown.userData.head.rotation.z = p < 0.6 ? -0.35 + 0.1 * Math.sin(f / 5) : 0;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 4.6, 2.4], look: [0, 0.2, -2.0], fov: 46 }, { f: sh.f1, pos: [0.3, 4.3, 2.0], look: [0, 0.2, -2.0], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(tint("#5a3a1a", 0.06), bullets(["YÜZÜSTÜ YAT", "ELLERİNLE ENSENİ KORU", "KIPIRDAMA"], 330, [X.span(f, sw(0) - 2, sw(0) + 6), X.span(f, sw(2) - 2, sw(2) + 6), X.span(f, sw(5) - 2, sw(5) + 6)]), card("Boz ayıda:", "ayı tehdit kalmadığını görünce çoğu zaman gider"));
      break;
    }
    case "black": {
      const p = X.smooth(X.span(f, sh.f0, sh.f1));
      bearPose(R.black, 1.4 - p * 1.0, -2.6 + p * 0.6, -Math.PI / 2 - 0.9 + 0.6 * p, f / 18, 0.8 * (1 - p));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.2, 4.2], look: [0.4, 1.1, -2], fov: 46 }, { f: sh.f1, pos: [0.15, 1.2, 3.6], look: [0.2, 1.2, -2], fov: 46 }]);
      focusPt = [0, 0, -1.6]; light = ["day", "golden", 0.3];
      overlay = all(line("KARA AYI", 330, "#ffffff", 120), stampTxt("FARKLI", 520, "#d02a2a", 130, X.span(f, sw(3) - 2, sw(3) + 6)));
      break;
    }
    case "prey": {
      const p = X.span(f, sh.f0, sh.f1);
      put(R.prone, 0, 0, -0.6, -Math.PI / 2, 1);
      bearPose(R.black, -0.35, -4.4 + p * 1.0, -Math.PI / 2 + 0.25, f / 28, 0.35);
      R.black.userData.head.rotation.z = -0.25;
      FX.push({ kind: "cross", pos: [0.75, 0.8, -0.6], size: 0.5 * X.back(X.span(f, sw(2) - 2, sw(2) + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 4.5, 2.4], look: [0, 0.3, -2.1], fov: 46 }, { f: sh.f1, pos: [0.3, 4.1, 2.0], look: [0, 0.3, -2.1], fov: 46 }]);
      focusPt = [0, 0, 0]; light = ["day", "golden", 0.4];
      overlay = all(tint("#3a0a0a", 0.08 * p), line("SENİ AV SANABİLİR", 330, "#ff6a5a", 100, X.span(f, sw(4) - 3, sw(4) + 5)), note("ÖLÜ TAKLİDİ YAPMA", X.span(f, sw(2), sw(2) + 8), 540, 1480));
      break;
    }
    case "fight": {
      const p = X.span(f, sh.f0, sh.f1), shout = f > sw(2) - 2;
      A.push({ id: "hiker", pos: [0.5, 0, 0.9], scale: 1.0 + 0.12 * X.smooth(X.span(f, sw(0), sw(2))), st: st(21, { face: shout ? "angry" : "determined", arms: "up", talk: shout ? E.talk(f, sw(2) - 2, sh.f1) : 0, look: -0.7 }) });
      bearPose(R.black, -1.0 - p * 0.3, -2.0 - p * 1.8, -Math.PI / 2 + 0.6, -f / 30, 0.3);
      if (shout) FX.push({ kind: "lines", pos: [1.0, 1.7, 0.9], size: 0.6, t: (f % 12) / 12 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.5, 4.8], look: [-0.15, 1.2, -1.2], fov: 46 }, { f: sh.f1, pos: [0.5, 1.45, 4.3], look: [-0.15, 1.2, -1.2], fov: 46 }]);
      shake(sw(2), 0.03, 12); focusPt = [0, 0, -0.5]; light = ["day", "golden", 0.3];
      overlay = all(bullets(["BÜYÜK GÖRÜN", "BAĞIR", "GEREKİRSE SAVAŞ"], 330, [X.span(f, sw(2) - 4, sw(2) + 4), X.span(f, sw(4) - 2, sw(4) + 6), X.span(f, sw(6) - 2, sw(6) + 6)]), card("Kara ayıda:", "ölü taklidi yapma, karşı koy"));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        bearPose(R.brown, -1.0, -1.2, -Math.PI / 2 + 0.35, 0, 0);
        bearPose(R.black, 1.0, -1.2, -Math.PI / 2 - 0.35, 0, 0);
        const a1 = X.back(X.span(f, sw(5) - 3, sw(5) + 6)), a2 = X.back(X.span(f, sw(7) - 3, sw(7) + 6)); // "kurtarır", "hayatına"
        FX.push({ kind: "check", pos: [-1.0, 2.25, -1.0], size: 0.8 * a1 }, { kind: "cross", pos: [1.0, 2.25, -1.0], size: 0.8 * a2 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.1, 5.8], look: [0, 1.1, -1.2], fov: 46 }, { f: LOOP, pos: [0, 2.0, 5.2], look: [0, 1.1, -1.2], fov: 46 }]);
        focusPt = [0, 0, -1];
        overlay = all(tag("YAT", 300, 640, "#2f9a4a", a1), tag("SAVAŞ", 780, 640, "#c0302a", a2), line("AYNI HAREKET", 340, ACC, 120));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.35, 1.5, 4.0], look: [-0.15, 1.2, -4], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -2];
        overlay = hookQ("AYI SALDIRIRSA", "ÖLÜ TAKLİDİ?", back);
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
