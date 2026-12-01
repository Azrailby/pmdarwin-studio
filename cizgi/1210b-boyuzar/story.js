// Uzayda boy uzaması — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA Twins Study (2019, Science). Astronot temsilî karakter.
export const meta = { fps: 30 };
const BEGEN_KELIME = 29, CTA_Y = 0.068;

const NAMES = ["hook", "kelly", "grow", "spine", "joy", "squeeze", "final"];
const INKC = "#0c1020", ACC = "#ffd24a", CARDBG = "rgba(10,16,36,.88)", SUBC = "#d6e2ff";
const SY = 200, SX = 100, HX = -40, PX = 40;
let R = {};

function rulerTex(E) {
  return canvasTex(E, 256, 1024, (c, w, h) => {
    c.fillStyle = "#fff6dc"; c.fillRect(0, 0, w, h); c.fillStyle = "#2a2a3a";
    for (let i = 0; i <= 100; i++) { const y = h - (i / 100) * h, L = i % 10 === 0 ? 120 : i % 5 === 0 ? 80 : 40; c.fillRect(0, y - 2, L, 4); if (i % 10 === 0 && i) { c.font = "bold 44px sans-serif"; c.fillText(String(100 + i), 130, y + 16); } }
  });
}
function makeStation(E) {
  const g = E.group(null, [SX, SY, -6]), W = E.mat("#e8eaee"), P = E.mat("#2a4a9a", { emissive: "#0a1a4a", glow: 0.3 }), G = E.mat("#c8a84a");
  E.box(9, 0.25, 0.25, E.mat("#b8bcc4"), [0, 0, 0], { parent: g, center: true });
  for (const x of [-4, -2.6, 2.6, 4]) for (const s of [-1, 1]) E.box(1.2, 0.04, 3.2, P, [x, 0, s * 1.8], { parent: g, center: true });
  for (let i = 0; i < 3; i++) { const m = E.cyl(0.45, 0.45, 1.8, W, [0, 0, 0], { parent: g, seg: 16, center: true }); m.rotation.x = Math.PI / 2; m.position.set(-0.9 + i * 0.9, 0, 0); }
  const n = E.cyl(0.5, 0.5, 2.2, G, [0, 0, 0], { parent: g, seg: 16, center: true }); n.rotation.z = Math.PI / 2; n.position.set(0, -0.5, 0);
  return g;
}
function makeSpine(E) {
  const g = E.group(null, [PX, 0, -1]); g.userData.v = []; g.userData.d = [];
  for (let i = 0; i < 8; i++) {
    const v = E.group(g, [0, 0, 0]); E.cyl(0.42, 0.42, 0.28, E.mat("#efe6d2"), [0, 0, 0], { parent: v, seg: 20, center: true }); E.box(0.18, 0.22, 0.5, E.mat("#e4d8c0"), [0, 0, -0.42], { parent: v, center: true });
    g.userData.v.push(v);
    if (i < 7) { const d = E.cyl(0.36, 0.36, 1, E.mat("#6ab4e8", { emissive: "#1a4a7a", glow: 0.3 }), [0, 0, 0], { parent: g, seg: 20, center: true }); g.userData.d.push(d); }
  }
  return g;
}
// omurga: açıklık (disk kalınlığı) o
function spine(o) { const S = R.spine, vh = 0.28, dh = 0.08 + 0.12 * o; let y = 0.6; S.userData.v.forEach((v, i) => { v.position.y = y + vh / 2; y += vh; if (i < 7) { const d = S.userData.d[i]; d.scale.set(1, dh, 1); d.position.y = y + dh / 2; y += dh; } }); return y; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  // yıldızlı gök (uzay)
  const stars = canvasTex(E, 1024, 512, (c, w, h) => { c.fillStyle = "#050818"; c.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; c.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2.5); } });
  const sky = E.sphere(80, E.flat("#ffffff", { map: stars, side: E.THREE.BackSide, fog: false }), [SX, SY, 0], { seg: 32 }); sky.userData.noink = true; sky.castShadow = false;
  R.earth = E.sphere(30, E.mat("#2a6ac8", { map: E.T.water("#2a6ac8") }), [SX, SY - 38, -20], { seg: 48 });
  R.station = makeStation(E);
  // istasyon içi (x=0, y=SY)
  const mod = E.cyl(1.7, 1.7, 9, E.flat("#8a94a6", { side: E.THREE.BackSide }), [0, SY + 1.4, -2], { seg: 24, center: true }); mod.rotation.x = Math.PI / 2; mod.userData.noink = true;
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const p = E.box(0.7, 0.5, 0.05, E.mat(["#3a4a5a", "#e8c84a", "#4a8ac8", "#d8dce4"][i % 4]), [Math.cos(a) * 1.55, SY + 1.4 + Math.sin(a) * 1.55, -3.2], { center: true }); p.lookAt(0, SY + 1.4, -3.2); }
  for (let i = 0; i < 4; i++) E.box(0.4, 0.3, 0.3, E.mat(["#e84a3a", "#ffd23a", "#4ab07a", "#ffffff"][i]), [-0.9 + i * 0.6, SY + 2.6, -4.5], { center: true });
  R.ruler = E.plane(0.5, 2.0, E.mat("#ffffff", { map: rulerTex(E) }), [0.75, SY + 1.0, -1.25], {});
  // Dünya'da oda (boy cetveli)
  S.room({ x: HX, w: 7, d: 5, h: 3.8, wall: T.wallpaper("#f4e4c8", "#ecd8b4", "dots"), floor: T.planks("#b07a4a"), window: true, door: true });
  R.ruler2 = E.plane(0.5, 2.0, E.mat("#ffffff", { map: rulerTex(E) }), [HX + 0.55, 1.0, -2.4], {});
  // omurga stüdyosu
  S.room({ x: PX, w: 7, d: 5, h: 4, wall: T.wallpaper("#1a2238", "#161d30", "dots"), floor: T.tiles("#1a2030", "#141a28", 6), window: false, door: false });
  R.spine = makeSpine(E);
  E.actor("astro", { skin: "#f2cfae", shirt: "#2a4a8a", pants: "#3a3a44", shoes: "#1a1a1a", hair: "short", hairCol: "#8a8a8a", seed: 101 });
  E.actor("astroS", { skin: "#f2cfae", shirt: "#e8eaee", jacket: "#e8eaee", pants: "#e8eaee", shoes: "#8a8a8a", hat: "helmet", hatCol: "#ffffff", hair: "short", hairCol: "#8a8a8a", seed: 103 });
}

function reset() {}
// cetvel yanında boy çizgisi: dy (m)
const mark = (txt, y, a = 1, col = ACC) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 10 * k; g.setLineDash([24 * k, 14 * k]);
  g.beginPath(); g.moveTo(200 * k, y * k); g.lineTo(900 * k, y * k); g.stroke(); g.setLineDash([]); g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.font = FONT(900, 70 * k); g.textAlign = "right";
  g.strokeText(txt, 900 * k, y * k - 20 * k); g.fillText(txt, 900 * k, y * k - 20 * k); g.restore(); };
const days = (n, a = 1, px = 820) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = px * k, y = 640 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x - 140 * k, y - 120 * k, 280 * k, 240 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#2a5ad0"; g.fillRect(x - 136 * k, y - 116 * k, 272 * k, 64 * k); g.fillStyle = "#ffffff"; g.font = FONT(900, 40 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("GÜN", x, y - 84 * k);
  g.fillStyle = INKC; g.font = FONT(900, 100 * k); g.fillText(String(n), x, y + 40 * k); g.restore(); };
const arrows = (p, dir, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = dir < 0 ? "#ff6a4a" : "#6ad0ff";
  for (const x of [250, 830]) for (let i = 0; i < 3; i++) { const y = (560 + i * 220 + (dir < 0 ? 1 : -1) * ((p * 220) % 220)) * k; g.beginPath(); if (dir < 0) { g.moveTo(x * k, y + 50 * k); g.lineTo(x * k - 40 * k, y - 20 * k); g.lineTo(x * k + 40 * k, y - 20 * k); } else { g.moveTo(x * k, y - 50 * k); g.lineTo(x * k - 40 * k, y + 20 * k); g.lineTo(x * k + 40 * k, y + 20 * k); } g.fill(); } g.restore(); };

const HOOK_CAM = { pos: [0.1, SY + 1.6, 2.4], look: [0.1, SY + 1.55, -2], fov: 50 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "astro", pos: [-0.05, SY + 0.05 + 0.08 * Math.sin(lf / 14), -1.1], roll: 0.06 * Math.sin(lf / 20), blob: false, st: { face: "grin", arms: "up", look: 0.3, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  FX.push({ kind: "sparkle", pos: [0.65, SY + 2.0, -1.0], size: 0.25, t: ((lf % 24) + 24) % 24 / 24 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.station.rotation.y = f * 0.0015;

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, SY + 1.6, 2.0], look: [0.1, SY + 1.55, -2], fov: 50 }], { creep: 0 });
      focusPt = [0, SY + 1, -1];
      overlay = all(hookQ("UZAYDA 1 YIL", "BOYUN UZAR MI?"), mark("+5 cm?", 600, 1));
      break;
    }
    case "kelly": {
      const b1 = sw(4) - 3;
      if (f < b1) {
        R.earth.rotation.y = f * 0.001;
        cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 3, SY + 2.0, 8], look: [SX, SY - 0.5, -6], fov: 50 }, { f: b1, pos: [SX + 1.5, SY + 1.4, 5.5], look: [SX, SY - 0.3, -6], fov: 50 }]);
        light = "day"; focusPt = [SX, SY, -6];
        overlay = all(line("ASTRONOT", 330, "#ffffff", 120), line("UZAY İSTASYONU", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 5)), card("Scott Kelly", "NASA ikizler çalışması"));
      } else { // sessiz ara: istasyon içinde süzülme, gün sayacı
        A.push({ id: "astro", pos: [-0.2 + 0.12 * Math.sin(f / 30), SY + 0.3 + 0.12 * Math.sin(f / 18), -1.4], roll: 0.25 * Math.sin(f / 25), blob: false, st: st(101, { face: "happy", arms: "wave", phase: f / 20 }) });
        cam = E.camAt(f, [{ f: b1, pos: [0.4, SY + 1.4, 2.4], look: [0, SY + 1.3, -2], fov: 50 }, { f: sh.f1, pos: [0.2, SY + 1.5, 2.0], look: [0, SY + 1.3, -2], fov: 50 }]);
        focusPt = [0, SY + 1, -1.4];
        overlay = all(line("1 YIL", 330, "#ffffff", 140), days(Math.round(365 * X.span(f, b1, sh.f1 - 4)), 1, 250));
      }
      break;
    }
    case "grow": {
      const up = X.smooth(X.span(f, sw(1), sw(4)));
      A.push({ id: "astro", pos: [HX - 0.15, 0, -1.8], scale: 1 + 0.05 * up, st: st(101, { face: up > 0.5 ? "wow" : "happy", arms: "hang" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.1, 1.7, 1.4], look: [HX + 0.1, 1.5, -2], fov: 46 }, { f: sh.f1, pos: [HX + 0.1, 1.7, 1.0], look: [HX + 0.1, 1.5, -2], fov: 46 }]);
      focusPt = [HX, 0, -1.8];
      overlay = all(line("DÖNÜNCE", 330, "#ffffff", 120), mark("+5 cm", 640, up), card("Yaklaşık 5 cm", "bir yıl uzayda kaldıktan sonra"));
      break;
    }
    case "spine": {
      const o = X.smooth(X.span(f, sw(5), sw(8)));
      const top = spine(o); R.spine.rotation.y = 0.4 + f * 0.004;
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX + 0.4, 2.4, 5.8], look: [PX, 2.3, -1], fov: 46 }, { f: sh.f1, pos: [PX + 0.3, 2.4, 5.4], look: [PX, 2.3, -1], fov: 46 }]);
      focusPt = [PX, 1.5, -1]; void top;
      overlay = all(line("YERÇEKİMİ YOK", 330, "#ffffff", 110), line("DİSKLER AÇILIR", 450, "#6ad0ff", 120, X.span(f, sw(5) - 3, sw(5) + 5)), arrows(f / 40, 1, X.span(f, sw(5), sw(5) + 8)));
      break;
    }
    case "joy": {
      const sad = f > sw(2) - 3;
      A.push({ id: "astro", pos: [HX, 0, -1.4], st: st(101, { face: sad ? "nervous" : "laugh", arms: sad ? "hang" : "cheer" }) });
      if (!sad) FX.push({ kind: "stars", pos: [HX, 2.1, -1.3], size: 0.5, t: (f % 24) / 24 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.3, 1.6, 1.8], look: [HX, 1.4, -1.4], fov: 46 }, { f: sh.f1, pos: [HX + 0.2, 1.55, 1.5], look: [HX, 1.4, -1.4], fov: 46 }]);
      focusPt = [HX, 0, -1.4];
      overlay = all(line("AMA...", 330, ACC, 140, X.span(f, sw(0) - 2, sw(0) + 5)), days(1 + Math.round(2 * X.span(f, sw(3) + 20, sh.f1 - 10)), X.span(f, sw(3) + 12, sw(3) + 20)));
      break;
    }
    case "squeeze": {
      const o = 1 - X.smooth(X.span(f, sw(5), sw(8)));
      spine(o); R.spine.rotation.y = 0.4 + f * 0.004;
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX - 0.4, 2.4, 5.6], look: [PX, 2.3, -1], fov: 46 }, { f: sh.f1, pos: [PX - 0.3, 2.2, 5.0], look: [PX, 2.0, -1], fov: 46 }]);
      shake(sw(8), 0.02, 10); focusPt = [PX, 1.5, -1];
      overlay = all(line("BİRKAÇ GÜN SONRA", 330, "#ffffff", 100), line("YERÇEKİMİ SIKIŞTIRIR", 450, "#ff8a6a", 96, X.span(f, sw(5) - 3, sw(5) + 5)), arrows(f / 40, -1, X.span(f, sw(5), sw(5) + 8)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const down = X.smooth(X.span(f, sw(2), sw(5)));
        A.push({ id: "astro", pos: [HX - 0.15, 0, -1.8], scale: 1.05 - 0.05 * down, st: st(101, { face: down > 0.5 ? "sad" : "nervous", arms: down > 0.5 ? "shrug" : "hang" }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.1, 1.7, 1.2], look: [HX + 0.1, 1.5, -2], fov: 46 }, { f: LOOP, pos: [HX + 0.1, 1.7, 1.5], look: [HX + 0.1, 1.5, -2], fov: 46 }]);
        focusPt = [HX, 0, -1.8];
        overlay = all(line("ESKİ BOYUNA", 330, "#ffffff", 120), line("GERİ DÖNDÜ", 450, ACC, 120, X.span(f, sw(4) - 3, sw(4) + 5)), mark("+5 cm", 640 + 40 * down, 1 - down, "#ff8a6a"));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.1, SY + 1.6, 2.0], look: [0.1, SY + 1.55, -2], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, SY + 1, -1];
        overlay = all(hookQ("UZAYDA 1 YIL", "BOYUN UZAR MI?", back), mark("+5 cm?", 600, back));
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
