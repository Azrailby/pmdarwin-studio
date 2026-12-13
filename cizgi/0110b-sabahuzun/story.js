// Sabah Neden Akşamdan Daha Uzunsun? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA, Scientific American.
// PLAN:
// hook — sabah odası, genç duvardaki boy cetvelinin önünde, kafasının üstündeki işaret yukarı kayar "+1 CM"; "SABAH NEDEN AKŞAMDAN DAHA UZUNSUN?"
// disks — gün boyu yürüyen genç ("GÜN BOYU AYAKTA") → omurga modeli: diskler sıkışır, su damlaları dışarı; "DİSKLER SIKIŞIR"
// night — gece yatakta uyuyan genç → omurga: diskler yeniden şişer, damlalar geri; "GECE SU ÇEKER"
// astro — uzayda süzülen astronot, yanında boy çubuğu uzar; "UZAYDA BİRKAÇ CM UZUN"
// you — cetvelin önünde düşünen genç "SEN BOYUNU NE ZAMAN ÖLÇTÜN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 21, CTA_Y = 0.068;

const NAMES = ["hook", "disks", "night", "astro", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SPX = 40, SP = 200;
let R = {};

function rulerTex(E) {
  return canvasTex(E, 256, 1024, (c, w, h) => {
    c.fillStyle = "#fff6d8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2a2a3a"; c.fillStyle = "#2a2a3a"; c.font = "900 40px sans-serif"; c.textAlign = "left"; c.textBaseline = "middle";
    // 240 cm → 1024 px ; 120..240 cm görünür (y: 0 = 240 cm)
    for (let cm = 120; cm <= 240; cm++) { const y = (240 - cm) / 120 * h; const L = cm % 10 === 0 ? 90 : cm % 5 === 0 ? 60 : 30; c.lineWidth = cm % 10 === 0 ? 5 : 3; c.beginPath(); c.moveTo(0, y); c.lineTo(L, y); c.stroke(); if (cm % 10 === 0 && cm < 240) c.fillText(String(cm + 10), 105, y); }
    c.strokeStyle = "#c08a3a"; c.lineWidth = 10; c.strokeRect(0, 0, w, h);
  });
}
function makeSpine(E) {
  const g = E.group(null, [0, -50, 0]), bone = E.mat("#efe4cc"), disc = E.mat("#5ab0e8");
  g.userData.v = []; g.userData.d = []; g.userData.drops = [];
  for (let i = 0; i < 5; i++) { const v = E.group(g, [0, 0, 0]); E.box(0.6, 0.26, 0.45, bone, [0, 0, 0], { parent: v, center: true }); E.box(0.14, 0.22, 0.4, bone, [0, -0.02, -0.38], { parent: v, center: true }); g.userData.v.push(v); }
  for (let i = 0; i < 4; i++) g.userData.d.push(E.cyl(0.27, 0.27, 0.16, disc, [0, 0, 0], { parent: g, center: true, seg: 18 }));
  for (let i = 0; i < 8; i++) { const m = E.sphere(0.045, E.flat("#7ac8ff"), [0, 0, 0], { parent: g, seg: 8 }); m.userData.noink = true; g.userData.drops.push(m); }
  return g;
}
// q: 0 = dolu disk, 1 = sıkışmış ; dr: damla ilerlemesi (0..1, + dışarı)
function setSpine(sp, q, dr) {
  const vh = 0.26, dh = 0.16 * (1 - 0.55 * q); let y = 0;
  for (let i = 0; i < 5; i++) { sp.userData.v[i].position.y = y + vh / 2; y += vh; if (i < 4) { const d = sp.userData.d[i]; d.scale.set(1 + 0.12 * q, 1 - 0.55 * q, 1 + 0.12 * q); d.position.y = y + dh / 2; y += dh; } }
  sp.userData.drops.forEach((m, i) => { const di = i % 4, s = i < 4 ? 1 : -1, d = sp.userData.d[di]; const r = 0.28 + 0.5 * dr; m.visible = dr > 0.02 && dr < 0.98; m.position.set(s * r, d.position.y + 0.04 * Math.sin(i), 0.05 * (i % 3 - 1)); });
}

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.grass("#5a8a4a"), 600, 0.25, [0, -0.04, 0]);
  R.room = S.room({ x: 0, z: -1, w: 6, d: 4, h: 3.2, wall: T.wallpaper("#cfe0f0", "#b8d0e8"), floor: T.planks("#b9824f"), door: false, window: true });
  E.plane(0.5, 2.0, E.flat("#ffffff", { map: rulerTex(E) }), [-0.15, 1.2 + 1.0, -2.94], { noShadow: true });
  R.mark = E.box(0.7, 0.04, 0.06, E.mat("#e03a3a"), [-0.15, 2.0, -2.9]);
  // yatak (gece)
  R.bed = E.group(null, [3.5, 0, 0]);
  E.box(1.3, 0.45, 2.3, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [0, 0, -1.6], { parent: R.bed });
  E.box(1.25, 0.22, 0.5, E.mat("#f4f0e8"), [0, 0.45, -2.5], { parent: R.bed });
  E.box(1.32, 0.32, 1.75, E.mat("#4a6ab0"), [0, 0.45, -1.2], { parent: R.bed });
  R.street = E.group(null, [-40, 0, 0]);
  S.row(-55, -25, -9, { seed: 4 }); for (let i = 0; i < 4; i++) S.tree(-52 + i * 8, -6, { s: 0.9 });
  E.box(40, 0.05, 6, E.mat("#9a9aa2"), [-40, -0.02, -2]);
  // omurga sahnesi
  R.spine = makeSpine(E);
  E.plane(14, 10, E.flat("#1a2a4a"), [SPX, 3, -3], { noShadow: true });
  E.actor("gen", { skin: "#f0c8a0", shirt: "#f08a3a", pants: "#3a4a6a", hair: "spiky", hairCol: "#4a2a1a", seed: 1102 });
  E.actor("astro", { skin: "#f0c8a0", shirt: "#f2f2f2", jacket: "#e8e8ea", pants: "#e0e0e4", hair: "short", hairCol: "#6a4a2a", seed: 1103 });
  R.stars = []; for (let i = 0; i < 120; i++) { const m = E.sphere(0.1, E.flat("#ffffff", { fog: false }), [-30 + hsh(i, 6) * 60, SP - 10 + hsh(i, 7) * 30, -30 - hsh(i, 8) * 5], { seg: 5 }); m.userData.noink = true; R.stars.push(m); }
  R.earth = E.sphere(20, E.flat("#2a6ad0"), [8, SP - 24, -30], { seg: 36 }); R.earth.userData.noink = true;
}

function reset() { hide(R.spine); R.ground.visible = true; R.earth.visible = false; R.stars.forEach((m) => (m.visible = false)); R.mark.position.y = 1.88; }
const HOOK_CAM = { pos: [0.35, 1.9, 2.6], look: [0.05, 1.35, -3], fov: 50 };
const hookOv = (a = 1) => all(line("SABAH NEDEN", 310, "#ffffff", 120, a), line("AKŞAMDAN DAHA UZUNSUN?", 430, ACC, 92, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t, stz) => {
    A.push({ id: "gen", pos: [0.05, 0, -2.5], st: stz(1102, { face: "wow", arms: "point" }) });
    const up = pm(t / 60); R.mark.position.y = 1.86 + 0.07 * X.smooth(X.span(up, 0.1, 0.5));
    FX.push({ kind: "sparkle", t: pm(t / 20), pos: [0.35, 2.35, -2.6], size: 0.3 });
  };
  const spineShot = (q, dr, f0, f1) => {
    R.ground.visible = false; put(R.spine, SPX, 0.2, 0, 0.5, 1); setSpine(R.spine, q, dr);
    cam = E.camAt(f, [{ f: f0, pos: [SPX + 0.4, 1.5, 4.4], look: [SPX, 1.05, 0], fov: 50 }, { f: f1, pos: [SPX + 0.2, 1.4, 3.9], look: [SPX, 1.05, 0], fov: 50 }]);
    focusPt = [SPX, 1.1, 0];
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.9, 2.2], look: [0.05, 1.35, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.8, -2.5];
      overlay = all(hookOv(1), line("+1 CM", 1400, "#3ad06a", 150, X.back(X.span(f, WF(E, 4) - 3, WF(E, 4) + 8))));
      break;
    }
    case "disks": {
      const S2 = sw(5) - 3; // "omurlarının"
      if (f < S2) {
        const t = X.span(f, sh.f0, S2);
        A.push({ id: "gen", pos: [-40 + 1.2 - 2.4 * t, 0, -2], st: st(1102, { face: "neutral", arms: "hang", legs: "walk", phase: f / 14 }), yaw: 0 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [-40 + 0.6, 1.9, 2.4], look: [-40, 1.3, -2], fov: 50 }, { f: S2, pos: [-40 - 0.6, 1.9, 2.4], look: [-40 - 0.6, 1.3, -2], fov: 50 }]);
        A[0].yaw = undefined;
        focusPt = [-40, 1.6, -2];
        overlay = all(line("GÜN BOYU", 310, "#ffffff", 120, X.span(f, sh.f0 + 2, sh.f0 + 8)), line("AYAKTA · YÜRÜYEREK", 430, ACC, 96, X.span(f, sw(2) - 3, sw(2) + 5)));
      } else {
        const q = X.smooth(X.span(f, sw(9) - 6, sw(9) + 14)), dr = X.span(f, sw(11) - 6, sw(13) + 4);
        spineShot(q, dr, S2, sh.f1);
        overlay = all(line("DİSKLER SIKIŞIR", 310, "#ffffff", 110, X.span(f, S2 + 2, S2 + 8)), line("SIVI AZALIR", 430, "#7ac8ff", 110, X.span(f, sw(11) - 3, sw(11) + 5)), arrow2d(540, 560, 540, 700, "#ff7a5a", q * (1 - X.span(f, sw(12), sw(12) + 8))));
      }
      break;
    }
    case "night": {
      const S2 = sw(4) - 3; // "diskler"
      if (f < S2) {
        light = NIGHTX(X);
        A.push({ id: "gen", pos: [3.5, -0.42, -2.3], st: st(1102, { face: "sleep", arms: "hang", blink: 0 }), blob: false });
        FX.push({ kind: "zzz", t: pm(f / 40), pos: [3.9, 1.5, -2.4], size: 0.5 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [3.5, 2.0, 1.4], look: [3.5, 0.6, -2.4], fov: 50 }, { f: S2, pos: [3.5, 1.9, 1.0], look: [3.5, 0.6, -2.4], fov: 50 }]);
        focusPt = [3.5, 0.9, -2.3];
        overlay = all(tint("#0a1440", 0.25), line("GECE YATINCA", 310, "#ffffff", 120, X.span(f, sh.f0 + 2, sh.f0 + 8)));
      } else {
        const q = 1 - X.smooth(X.span(f, sw(5), sw(9))), dr = 1 - X.span(f, S2, sw(6));
        spineShot(q, dr, S2, sh.f1);
        overlay = all(line("DİSKLER SU ÇEKER", 310, "#7ac8ff", 104, X.span(f, S2 + 2, S2 + 8)), line("ESKİ HÂLİNE DÖNER", 430, "#3ad06a", 96, X.span(f, sw(7) - 3, sw(7) + 5)));
      }
      break;
    }
    case "astro": {
      R.ground.visible = false; light = SPACEX(X); R.earth.visible = true; R.stars.forEach((m) => (m.visible = true));
      A.push({ id: "astro", pos: [-0.25, SP - 0.4 + 0.1 * Math.sin(f / 15), -2], st: st(1103, { face: "wow", arms: "up", legs: "walk", phase: 0.25 }), roll: 0.08 * Math.sin(f / 22), blob: false });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, SP + 1.4, 2.8], look: [0, SP + 0.6, -3], fov: 50 }, { f: sh.f1, pos: [0.1, SP + 1.4, 2.3], look: [0, SP + 0.6, -3], fov: 50 }]);
      focusPt = [0, SP + 1, -2];
      const g = X.smooth(X.span(f, sw(4), sw(6)));
      overlay = all(line("ASTRONOTLAR UZAYDA", 310, "#ffffff", 96, X.span(f, sh.f0 + 2, sh.f0 + 8)), line("BİRKAÇ CM UZAR", 430, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 5)), growBar(g, X.span(f, sh.f0 + 4, sh.f0 + 10)));
      break;
    }
    case "you": {
      A.push({ id: "gen", pos: [0.05, 0, -2.5], st: st(1102, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [0.6, 2.5, -2.5], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.2], look: [0.05, 1.35, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.9, 1.9], look: [0.05, 1.35, -3], fov: 50 }]);
      focusPt = [0, 1.8, -2.5];
      overlay = all(line("SEN BOYUNU", 310, "#ffffff", 120), line("NE ZAMAN ÖLÇTÜN?", 435, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "gen", pos: [0.05, 0, -2.5], st: st(1102, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 1.9], look: [0.05, 1.35, -3], fov: 50 }, { f: LOOP, pos: [0.35, 1.9, 2.4], look: [0.05, 1.35, -3], fov: 50 }]);
        focusPt = [0, 1.8, -2.5];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.8, -2.5];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// boy çubuğu (2D): Dünya'da / Uzayda
const growBar = (g0, a) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  const base = 1500 * k, H = 380 * k;
  [["DÜNYA", 150, 0, "#8a93ad"], ["UZAY", 930, g0, ACC]].forEach(([t, x, gg, col]) => {
    const hh = H + gg * 70 * k; g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x * k - 70 * k, base - hh - 20 * k, 140 * k, hh + 90 * k, 18 * k); g.fill();
    g.fillStyle = col; g.fillRect(x * k - 40 * k, base - hh, 80 * k, hh); g.fillStyle = "#fff"; g.font = FONT(900, 36 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, x * k, base + 40 * k);
  });
  g.restore();
};

// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
const NIGHTX = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.8, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#060a24", bot: "#24305a", fog: "#1a2040", fogNear: 40, fogFar: 160, card: "#e0e4ff", sat: 1.05, warm: -0.02, con: 1.06, vig: 0.4 });
const SPACEX = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -60, el: 20, sky: "#8890c0", ground: "#202030", hemiI: 0.7, amb: 0.25, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.08, vig: 0.45 });
// ölçü çubuğu (alt kart bölgesi): lv 0..1, etiket, renk eşikleri
const meter = (title, lv, a = 1, txt = null, cols = ["#ff4a3a", "#ffc23a", "#3ad06a"]) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1385 * k, bw = 800 * k, bh = 64 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x - 30 * k, y - 70 * k, bw + 60 * k, bh + 100 * k, 22 * k); g.fill();
  g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x, y - 32 * k);
  g.fillStyle = "#2a2a3a"; g.beginPath(); g.roundRect(x, y, bw, bh, 14 * k); g.fill();
  const c = lv > 0.6 ? cols[2] : lv > 0.35 ? cols[1] : cols[0]; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, Math.max(20 * k, bw * Math.max(0, Math.min(1, lv))), bh, 14 * k); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText(txt ?? ("%" + Math.round(lv * 100)), x + bw - 16 * k, y + bh / 2 + 2 * k); g.restore();
};
// konuşma balonu (x,y: 1080 tabanlı)
const bubble = (txt, a, x = 540, y = 420, fg = "#c0302a", size = 70) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.78); const tw = g.measureText(txt).width; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-tw / 2 - 40 * k, -s * 0.86 * k, tw + 80 * k, s * 1.72 * k, 40 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30 * k, s * 0.84 * k); g.lineTo(-70 * k, s * 1.7 * k); g.lineTo(10 * k, s * 0.84 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// büyük sayaç/sayı (ör. "8:20")
const bigNum = (txt, y, col, size, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore(); };
// ok (2D, ekranda): x0,y0 → x1,y1 (1080 tabanlı)
const arrow2d = (x0, y0, x1, y1, col, a = 1, wd = 18) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = INKC; g.fillStyle = col; g.lineCap = "round";
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 46; for (const [lw, c] of [[wd + 10, INKC], [wd, col]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x1 - Math.cos(ang) * L * 0.6) * k, (y1 - Math.sin(ang) * L * 0.6) * k); g.stroke(); }
  g.beginPath(); g.moveTo(x1 * k, y1 * k); g.lineTo((x1 - Math.cos(ang - 0.5) * L) * k, (y1 - Math.sin(ang - 0.5) * L) * k); g.lineTo((x1 - Math.cos(ang + 0.5) * L) * k, (y1 - Math.sin(ang + 0.5) * L) * k); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INKC; g.stroke(); g.restore(); };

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
