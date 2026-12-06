// Yeni yıla ilk giren yer: Kiritimati — PMDARWIN (Barış anlatıcı sesi). Kaynak: timeanddate.com; Kiribati hükümeti.
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "island", "turkey", "line", "split", "fix"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const IX = 0;           // ada (gece)
const HX = 40;          // Türkiye'de oda
const MX = 80;          // harita duvarı
const BX = 120;         // tarih çizgisi plajı (gündüz)
let R = {};

// harita: 165°D … 150°B (=210). t: 0 eski düz çizgi, 1 yeni kıvrık çizgi
function drawMap(c, w, h, t) {
  c.fillStyle = "#1e5aa8"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(255,255,255,.12)"; c.lineWidth = 2; for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(i * w / 6, 0); c.lineTo(i * w / 6, h); c.stroke(); } for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(0, i * h / 8); c.lineTo(w, i * h / 8); c.stroke(); }
  // stilize Kiribati: Gilbert batıda, Phoenix ve Line doğuda
  const groups = [[0.2, 0.2, "GILBERT"], [0.56, 0.76, "PHOENIX"], [0.78, 0.2, "LINE"]];
  c.textAlign = "center"; c.textBaseline = "middle";
  groups.forEach(([gx, gy, name]) => {
    const east = t < 0.5 && gx > 0.4, col = east ? "#7aff8a" : "#ff9a4a", x = gx * w, y = gy * h;
    for (let i = 0; i < 6; i++) { c.fillStyle = col; c.beginPath(); c.ellipse(x + ((i % 3) - 1) * 34, y + (Math.floor(i / 3) - 0.5) * 30, 15, 12, 0, 0, 7); c.fill(); c.strokeStyle = "#0e1220"; c.lineWidth = 4; c.stroke(); }
    c.fillStyle = "#ffffff"; c.font = "900 44px CizgiFont, Nunito, sans-serif"; c.fillText(name, x, y + 72);
    const day = east ? "PAZARTESİ" : "SALI"; c.font = "900 50px CizgiFont, Nunito, sans-serif"; c.lineWidth = 9; c.strokeStyle = "#0e1220"; c.strokeText(day, x, y - 70); c.fillStyle = col; c.fillText(day, x, y - 70);
  });
  c.fillStyle = "#ffd24a"; c.beginPath(); c.arc(0.78 * w + 70, 0.2 * h + 40, 16, 0, 7); c.fill(); c.strokeStyle = "#0e1220"; c.lineWidth = 4; c.stroke();
  c.font = "900 40px CizgiFont, Nunito, sans-serif"; c.fillStyle = "#ffe680"; c.lineWidth = 8; c.strokeText("KİRİTİMATİ ★", 0.72 * w, 0.2 * h + 130); c.fillText("KİRİTİMATİ ★", 0.72 * w, 0.2 * h + 130);
  // tarih çizgisi
  const bend = Math.max(0, Math.min(1, t)), lx = 0.38 * w, bx = lx + (0.965 * w - lx) * bend;
  c.strokeStyle = "#ff4a4a"; c.lineWidth = 10; c.setLineDash([26, 16]); c.beginPath();
  [[lx, 0], [lx, 0.07 * h], [bx, 0.07 * h], [bx, 0.92 * h], [lx, 0.92 * h], [lx, h]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
  c.fillStyle = "#ff8a8a"; c.font = "900 44px CizgiFont, Nunito, sans-serif"; c.lineWidth = 9; c.textAlign = "right"; [["TARİH", 0.6], ["ÇİZGİSİ", 0.645]].forEach(([tx, ty]) => { c.strokeText(tx, lx - 16, h * ty); c.fillText(tx, lx - 16, h * ty); }); c.textAlign = "center";
}
function clockTex(E, city, time, col) { return canvasTex(E, 512, 640, (c, w, h) => { c.fillStyle = "#f8f6f0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#0e1220"; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14); c.fillStyle = col; c.fillRect(7, 7, w - 14, 120); c.fillStyle = "#fff"; c.font = "900 64px CizgiFont, Nunito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(city, w / 2, 70); c.fillStyle = "#0e1220"; c.font = "900 150px CizgiFont, Nunito, sans-serif"; c.fillText(time, w / 2, 330); c.font = "800 52px CizgiFont, Nunito, sans-serif"; c.fillText("31 ARALIK", w / 2, 500); }); }

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.sand("#d8c08a"), 600, 0.25, [0, -0.03, 0]);
  // ---- gece adası ----
  E.plane(200, 120, E.mat("#ffffff", { map: (() => { const t = T.water("#14305a").clone(); t.needsUpdate = true; t.repeat.set(25, 15); return t; })() }), [IX, -0.01, -64], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (const [dx, dz, s] of [[-3, -3, 1], [3.2, -4, 1.2], [-5.5, -6, 0.9], [5.5, -2, 1]]) S.tree(IX + dx, dz, { type: "palm", s, col: "#2a6a3a" });
  for (const [dx, dz] of [[-1.8, -5], [1.6, -6.5]]) { E.box(1.6, 1.1, 1.4, E.mat("#b8905a", { map: T.planks("#b8905a") }), [IX + dx, 0, dz]); E.cone(1.3, 0.9, E.mat("#c8a858"), [IX + dx, 1.1, dz], { seg: 4 }).rotation.y = Math.PI / 4; }
  E.label(T.sign("2027", { bg: "#ffd24a", fg: "#d8303a", size: 220 }), 1.6, 0.6, [IX + 0.3, 2.1, -3.0], {});
  E.cyl(0.05, 0.05, 2.0, E.mat("#6a4a2a"), [IX + 0.3, 0, -3.05], { seg: 6 });
  R.lantern = []; for (let i = 0; i < 8; i++) R.lantern.push(E.sphere(0.09, E.mat(["#ffd24a", "#ff6a6a", "#6ad0ff"][i % 3], { emissive: ["#ffb020", "#ff3a3a", "#3aa0ff"][i % 3], glow: 1.2 }), [IX - 2.8 + i * 0.8, 2.6 - Math.sin(i / 7 * Math.PI) * 0.35, -4.2], { seg: 8 }));
  E.actor("ada1", { skin: "#8d5a3b", shirt: "#f0c040", pants: "#3a6ab0", hair: "short", hairCol: "#1a1010", seed: 3121 });
  E.actor("ada2", { skin: "#a8704a", shirt: "#e05a7a", dress: "#e05a7a", hair: "long", hairCol: "#1a1010", seed: 3122 });
  // ---- Türkiye'de oda ----
  S.room({ x: HX, z: -1, w: 7, d: 5, h: 3.4, wall: T.wallpaper("#f0e0c0", "#e4d0a8", "diamond"), floor: T.planks("#a8784a"), door: false, window: false });
  const sofa = E.group(null, [HX - 0.6, 0, -2.6]), sc = E.mat("#5a7a9a"); E.box(2.4, 0.5, 0.9, sc, [0, 0, 0], { parent: sofa }); E.box(2.4, 0.6, 0.2, sc, [0, 0.5, -0.35], { parent: sofa });
  R.trClock = E.label(clockTex(E, "TÜRKİYE", "13:00", "#d8303a"), 0.7, 0.875, [HX - 0.42, 1.95, -3.44], {});
  R.kiClock = E.label(clockTex(E, "KİRİTİMATİ", "00:00", "#2a8a5a"), 0.7, 0.875, [HX + 0.42, 1.95, -3.44], {});
  E.actor("turk", { skin: "#f0c8a0", shirt: "#3a8ad0", pants: "#3a3a4a", hair: "short", hairCol: "#3a2414", seed: 3123 });
  // ---- harita duvarı ----
  S.room({ x: MX, z: -1, w: 8, d: 5, h: 5, wall: T.wallpaper("#20283a", "#263048", "dots"), floor: T.planks("#2a3040"), door: false, window: false });
  R.mapTex = canvasTex(E, 768, 1024, (c, w, h) => drawMap(c, w, h, 0)); R.mapT = 0;
  E.plane(2.3, 3.07, E.flat("#ffffff", { map: R.mapTex }), [MX, 2.0, -3.4], { noShadow: true });
  // ---- tarih çizgisi plajı (gündüz) ----
  E.ground(T.sand("#ecd8a0"), 30, 0.3, [BX, -0.01, 0]);
  E.plane(60, 30, E.mat("#ffffff", { map: (() => { const t = T.water("#3aa0d8").clone(); t.needsUpdate = true; t.repeat.set(8, 4); return t; })() }), [BX, -0.005, -20], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 16; i++) E.box(0.06, 0.02, 0.35, E.mat("#d8303a"), [BX, 0.01, 1.5 - i * 0.5], {});
  for (const [dx, txt, bg] of [[-0.75, "SALI", "#ff9a4a"], [0.75, "PAZARTESİ", "#7aff8a"]]) { E.label(T.sign(txt, { bg, fg: "#0e1220", size: 150 }), 1.0, 0.32, [BX + dx, 2.05, -1.6], {}); E.cyl(0.04, 0.04, 2.0, E.mat("#6a4a2a"), [BX + dx, 0, -1.65], { seg: 6 }); }
  S.tree(BX - 3, -4, { type: "palm", s: 1 }); S.tree(BX + 3, -5, { type: "palm", s: 1.1 });
}

const pm = (x) => ((x % 1) + 1) % 1;
const NIGHT = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.9, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#050820", bot: "#2a2a5a", fog: "#141838", fogNear: 70, fogFar: 260, card: "#e0e0ff", sat: 1.12, warm: -0.02, con: 1.08, vig: 0.4 });
function reset() { R.trClock.visible = R.kiClock.visible = true; }
function setMap(t) { t = Math.round(t * 30) / 30; if (t !== R.mapT) { const d = R.mapTex.userData; drawMap(d.c.getContext("2d"), d.c.width, d.c.height, t); R.mapTex.needsUpdate = true; R.mapT = t; } }
function fireworks(FX, f, k = 1) { for (let i = 0; i < 5; i++) { const u = pm(f * 0.02 + i * 0.21); if (u < 0.55) FX.push({ kind: "burst", t: 0, pos: [IX - 4 + i * 2, 5 + (i % 3) * 1.6 + u * 1.5, -8 - (i % 2) * 2], size: k * (0.6 + u * 2.6), opt: { col: ["#ffd24a", "#ff6a8a", "#6ad0ff", "#9aff6a", "#c88aff"][i] }, rot: i + u * 2 }); } }
const party = (A, f, st) => { A.push({ id: "ada1", pos: [IX - 0.8, 0, -0.6], st: st(3121, { face: "laugh", arms: "cheer", legs: "walk", phase: f / 14 }) }); A.push({ id: "ada2", pos: [IX + 0.9, 0, -0.9], st: st(3122, { face: "grin", arms: "wave", phase: f / 20 }), flip: true }); };

const HOOK_CAM = { pos: [IX + 0.2, 1.3, 5.4], look: [IX, 2.6, -3], fov: 54 };
const hookOv = (a = 1) => hookQ("YENİ YILA İLK", "GİREN YER NERESİ?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = NIGHT(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const W1 = sw(2) - 3, W2 = sw(4) - 3; // "beklerken" → Türkiye; "bir köşesinde" → ada
      if (f < W1 || f >= W2) {
        party(A, f, st); fireworks(FX, f);
        cam = f < W1 ? E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: W1, pos: [IX + 0.2, 1.3, 5.1], look: [IX, 2.6, -3], fov: 54 }], { creep: 0 }) : E.camAt(f, [{ f: W2, pos: [IX - 0.5, 1.6, 6.5], look: [IX, 2.9, -3], fov: 54 }, { f: sh.f1, pos: [IX - 0.4, 1.5, 5.8], look: [IX, 2.9, -3], fov: 54 }]);
        focusPt = [IX, 1.2, -1];
        overlay = f < W1 ? hookOv() : all(line("YENİ YIL", 330, "#ffffff", 130), line("ÇOKTAN BAŞLADI!", 450, ACC, 125, X.span(f, sw(8) - 3, sw(8) + 6)));
      } else {
        light = "interior"; R.trClock.visible = R.kiClock.visible = false;
        A.push({ id: "turk", pos: [HX - 0.6, 0.12, -2.3], st: st(3123, { legs: "sit", face: "sleep", arms: "hip", headTilt: 8 }) });
        cam = E.camAt(f, [{ f: W1, pos: [HX - 0.4, 1.3, 1.6], look: [HX - 0.5, 0.75, -3], fov: 50 }, { f: W2, pos: [HX - 0.4, 1.3, 1.3], look: [HX - 0.5, 0.75, -3], fov: 50 }]);
        focusPt = [HX - 0.6, 1.2, -2.3];
        overlay = all(line("SEN YILBAŞINI", 330, "#ffffff", 120), line("BEKLERKEN…", 450, "#9ab8ff", 120));
      }
      break;
    }
    case "island": {
      const B = sw(9) + 12; // "yer." sonrası sessizlik: adanın geniş planı
      if (f < B) {
        light = "interior"; setMap(0);
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 2.5, 1.4], look: [MX, 2.5, -3.4], fov: 50 }, { f: B, pos: [MX + 0.45, 2.6, -0.2], look: [MX + 0.5, 2.6, -3.4], fov: 50 }]);
        focusPt = [MX, 2.2, -3.4];
        overlay = all(line("PASİFİK · KİRİBATİ", 330, "#ffffff", 110), line("KİRİTİMATİ ADASI", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)), card("YENİ YILA İLK GİREN YER", "UTC+14 saat dilimi", X.span(f, sw(5), sw(5) + 6)));
      } else {
        party(A, f, st); fireworks(FX, f, 1.2);
        cam = E.camAt(f, [{ f: B, pos: [IX + 6, 9, 14], look: [IX, 2, -3], fov: 54 }, { f: sh.f1, pos: [IX + 5, 8, 12], look: [IX, 2, -3], fov: 54 }]);
        focusPt = [IX, 1, -2];
        overlay = all(line("İLK GECE YARISI", 330, "#ffffff", 120), line("BURADA!", 450, ACC, 140));
      }
      break;
    }
    case "turkey": {
      light = "interior";
      A.push({ id: "turk", pos: [HX - 0.1, 0.12, -2.3], st: st(3123, { legs: "sit", face: "shock", arms: "shrug" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX, 1.75, 0.3], look: [HX, 1.75, -3.44], fov: 50 }, { f: sh.f1, pos: [HX, 1.75, 0.0], look: [HX, 1.75, -3.44], fov: 50 }]);
      focusPt = [HX - 0.2, 1.9, -3.4];
      overlay = all(line("TÜRKİYE'DEN", 330, "#ffffff", 120), line("TAM 11 SAAT ÖNCE", 460, "#ff7a5a", 120, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "line": {
      light = "interior"; setMap(0);
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 2.5, 1.4], look: [MX, 2.5, -3.4], fov: 50 }, { f: sh.f1, pos: [MX, 2.5, 1.15], look: [MX, 2.5, -3.4], fov: 50 }]);
      focusPt = [MX, 2.2, -3.4];
      overlay = all(line("BİR ZAMANLAR", 330, "#ffffff", 120), line("TARİH ÇİZGİSİNİN İKİ YANINDA", 450, "#ff8a8a", 85, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "split": {
      light = "day";
      const B = sw(4) - 3; // "diğer yarısı salı"
      A.push({ id: "ada2", pos: [BX - 0.6, 0, 0.2], st: st(3122, { face: f >= B ? "laugh" : "think", arms: f >= B ? "cheer" : "hip" }) });
      A.push({ id: "ada1", pos: [BX + 0.6, 0, 0.2], st: st(3121, { face: f < B ? "happy" : "shock", arms: f < B ? "wave" : "shrug", phase: f / 18 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 1.45, 5.6], look: [BX, 1.15, 0], fov: 52 }, { f: sh.f1, pos: [BX, 1.45, 5.1], look: [BX, 1.15, 0], fov: 52 }]);
      focusPt = [BX, 1.2, 0.2];
      overlay = all(line("YARISI PAZARTESİ", 330, "#7aff8a", 115), line("DİĞER YARISI SALI!", 450, "#ff9a4a", 115, X.span(f, B, B + 8)));
      break;
    }
    case "fix": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        light = "interior";
        const t = X.smooth(X.span(f, sw(6) - 4, sw(8) + 10)); setMap(t);
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 2.5, 1.4], look: [MX, 2.5, -3.4], fov: 50 }, { f: LOOP, pos: [MX, 2.5, 1.15], look: [MX, 2.5, -3.4], fov: 50 }]);
        focusPt = [MX, 2.2, -3.4];
        overlay = all(stampTxt("1995", 340, "#2a8a5a", 150, X.span(f, sw(0), sw(4) + 4), -0.06), line("BÜTÜN ÜLKE AYNI GÜNDE", 500, ACC, 100, X.span(f, sw(9) - 3, sw(9) + 6)));
      } else {
        party(A, 0, (s, o = {}) => ({ blink: 0, ...E.idle(0, s), ...o })); fireworks(FX, 0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [IX, 1.2, -1];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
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
