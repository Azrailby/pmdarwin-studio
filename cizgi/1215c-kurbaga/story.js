// Altın zehirli ok kurbağası — PMDARWIN (Barış anlatıcı sesi). Kaynak: Smithsonian National Zoo; AmphibiaWeb.
// Görsel güvenlik: ok/silah çizilmez (avcı yalnız düz bir çubuk tutar); ölüm yalnız sembolik (sönen simgeler).
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "reach", "dont", "name", "poison", "hunters", "twist", "bugs", "zoo"];
const INKC = "#0c1408", ACC = "#ffd24a", CARDBG = "rgba(10,24,10,.88)", SUBC = "#e0f0d0";
const ZX = 50; // hayvanat bahçesi teraryumu
const FR = [0.0, 0.92, -0.6]; // ormandaki kurbağa yeri (yaprak üstü)
let R = {};

function makeFrog(E) {
  const g = E.group(null, [0, -50, 0]), Y = E.mat("#ffc81a"), D = E.mat("#111111");
  E.sphere(0.1, Y, [0, 0.07, 0], { parent: g, seg: 20, scale: [1, 0.7, 1.2] });
  E.sphere(0.07, Y, [0, 0.1, 0.09], { parent: g, seg: 16, scale: [1.2, 0.8, 1] });
  for (const s of [-1, 1]) { E.sphere(0.03, Y, [s * 0.05, 0.15, 0.1], { parent: g, seg: 10 }); E.sphere(0.017, D, [s * 0.058, 0.16, 0.122], { parent: g, seg: 8 });
    E.sphere(0.03, Y, [s * 0.1, 0.03, -0.06], { parent: g, seg: 10, scale: [1.2, 0.6, 1.6] }); E.sphere(0.02, Y, [s * 0.08, 0.02, 0.1], { parent: g, seg: 8, scale: [1, 0.6, 1.4] }); }
  return g;
}
function makeLeaf(E, x, y, z, s, col, rot = 0) { const m = E.sphere(1, E.mat(col), [x, y, z], { seg: 16, scale: [0.9 * s, 0.05 * s, 0.45 * s] }); m.rotation.y = rot; return m; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#2f5a2a"), 600, 0.25, [0, -0.02, 0]);
  makeLeaf(E, 0, 0.88, -0.6, 0.5, "#3a8a3a", 0.3); E.cyl(0.02, 0.03, 0.9, E.mat("#2a5a22"), [0.05, 0, -0.55], { seg: 6 });
  for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 1.2 + (i % 5) * 0.7; makeLeaf(E, Math.cos(a) * r, 0.2 + (i % 4) * 0.45, -1.5 + Math.sin(a) * r * 0.6 - 1, 0.6 + (i % 3) * 0.3, ["#2f7a2f", "#3a8a34", "#286a28", "#4a9a3a"][i % 4], a); }
  for (let i = 0; i < 9; i++) { const x = -6 + i * 1.6, z = -6 - (i % 3) * 2; E.cyl(0.25, 0.35, 9, E.mat("#4a3a24"), [x, 0, z], { seg: 10 }); E.sphere(2.2, E.mat(["#1f5a22", "#2a6a2a", "#235f24"][i % 3]), [x, 8.5, z], { seg: 12, scale: [1, 0.7, 1] }); }
  for (let i = 0; i < 6; i++) E.cyl(0.015, 0.015, 6, E.mat("#3a6a2a"), [-2 + i * 0.9, 1.5, -3 - (i % 2)], { seg: 5 });
  // teraryum (ZX)
  E.box(12, 4, 0.3, E.mat("#e8e0d0", { map: T.plaster("#e8e0d0") }), [ZX, 0, -2.5]); E.box(12, 0.05, 8, E.mat("#b8a888"), [ZX, 0, 0]);
  E.box(1.8, 0.9, 1.0, E.mat("#6a4a2a", { map: T.wood("#6a4a2a") }), [ZX, 0, -1.2]);
  E.box(1.6, 0.06, 0.85, E.mat("#5a7a3a"), [ZX, 0.9, -1.2]);
  const gl = E.box(1.62, 0.9, 0.86, E.flat("#bfe6ff", { transparent: true, opacity: 0.18 }), [ZX, 0.96, -1.2]); gl.userData.noink = true;
  E.box(1.66, 0.04, 0.9, E.mat("#2a2a2a"), [ZX, 1.86, -1.2]);
  makeLeaf(E, ZX - 0.4, 1.0, -1.3, 0.3, "#3a8a3a", 0.5);
  R.frog = makeFrog(E);
  R.bugs = []; for (let i = 0; i < 10; i++) { const b = E.group(null, [0, -50, 0]); E.sphere(0.018, E.mat("#2a1a10"), [0, 0.018, 0], { parent: b, seg: 8, scale: [1.6, 1, 1] }); E.sphere(0.012, E.mat("#2a1a10"), [0.03, 0.02, 0], { parent: b, seg: 6 }); R.bugs.push(b); }
  R.crickets = []; for (let i = 0; i < 5; i++) { const c = E.sphere(0.03, E.mat("#a87a3a"), [0, -50, 0], { seg: 8, scale: [1.8, 0.8, 0.8] }); R.crickets.push(c); }
  R.stick = E.cyl(0.008, 0.008, 0.7, E.mat("#9a7a4a"), [0, -50, 0], { seg: 6, center: true });
  R.glow = E.sphere(0.2, E.flat("#ffe04a", { transparent: true, opacity: 0.25 }), [0, -50, 0], { seg: 16 }); R.glow.userData.noink = true;
  E.actor("kasif", { skin: "#f2cfae", shirt: "#c8b080", jacket: "#8a7a4a", pants: "#5a4a30", hat: "fedora", hatCol: "#a08050", hair: "short", hairCol: "#3a2414", seed: 152 });
  E.actor("avci", { skin: "#a8704a", shirt: "#c84a2a", pants: "#5a3a20", hair: "short", hairCol: "#1a1a1a", seed: 153 });
  E.actor("bakici", { skin: "#e9c3a0", shirt: "#3a7a4a", pants: "#3a3a3a", hat: "cap", hatCol: "#3a7a4a", hair: "short", hairCol: "#5a3a20", seed: 154 });
}

function reset() { hide(R.frog, R.stick, R.glow); R.bugs.forEach((b) => (b.position.y = -50)); R.crickets.forEach((c) => (c.position.y = -50)); }
const pm = (x) => ((x % 1) + 1) % 1;
function frogAt(x, y, z, yaw = 0, s = 1, f = 0) { put(R.frog, x, y, z, yaw, s); R.frog.scale.y = s * (1 + 0.05 * Math.sin(f / 5)); }

const HOOK_CAM = { pos: [0.3, 1.25, 0.5], look: [0.1, 1.05, -0.8], fov: 46 };
function hookScene(E, lf, A) {
  frogAt(...FR, 0.2, 1, lf);
  A.push({ id: "kasif", pos: [0.45, 0, -1.7], st: { face: "wow", arms: "reach", look: -0.4, blink: 0, bob: 0, tilt: 0, headTilt: 0 }, flip: true });
}
const forest = (a = 0.12) => tint("#0a2a10", a);
// 10 kişilik simge sırası (sembolik): n tanesi gri
const people = (n, gray, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a;
  for (let i = 0; i < n; i++) { const x = (160 + (i % 5) * 190) * k, y = (1380 + Math.floor(i / 5) * 170) * k, gr = i < gray; g.fillStyle = gr ? "#8a8a8a" : "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 5 * k;
    g.beginPath(); g.arc(x, y - 50 * k, 26 * k, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.roundRect(x - 34 * k, y - 18 * k, 68 * k, 80 * k, 26 * k); g.fill(); g.stroke(); }
  g.restore(); };
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 50 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 22 * k, y * k - 40 * k, tw + 44 * k, 80 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  const endOf = (k) => Math.round(E.words[Math.min(k, E.words.length - 1)].e * E.fps);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.27, 1.22, 0.3], look: [0.1, 1.05, -0.8], fov: 46 }], { creep: 0 });
      focusPt = FR;
      overlay = all(forest(), hookQ("ALTIN KURBAĞAYA", "DOKUNSAN NE OLUR?"));
      break;
    }
    case "reach": {
      const p = X.smooth(X.span(f, sh.f0, sh.f1));
      frogAt(...FR, 0.2, 1, f);
      A.push({ id: "kasif", pos: [0.45 - 0.15 * p, 0, -1.2 + 0.2 * p], st: st(152, { face: "happy", arms: "reach", look: -0.5 }), flip: true });
      FX.push({ kind: "question", pos: [-0.15, 2.4, -1.1], size: 0.18 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.9, 1.5, 1.4], look: [0.1, 1.1, -0.8], fov: 48 }, { f: sh.f1, pos: [-0.8, 1.45, 1.1], look: [0.1, 1.1, -0.8], fov: 48 }]);
      focusPt = [0, 1, -0.7];
      overlay = all(forest(), line("ELİNİ UZATIR MISIN?", 330, "#ffffff", 110));
      break;
    }
    case "dont": {
      frogAt(...FR, 0.2, 1, f);
      A.push({ id: "kasif", pos: [0.3, 0, -1.0], st: st(152, { face: "shock", arms: "up", look: -0.5 }), flip: true });
      FX.push({ kind: "cross", pos: [0.0, 1.3, -0.55], size: 0.25 * X.back(X.span(f, sh.f0 + 1, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.8, 1.45, 1.0], look: [0.1, 1.15, -0.8], fov: 48 }, { f: sh.f1, pos: [-0.75, 1.42, 0.9], look: [0.1, 1.15, -0.8], fov: 48 }]);
      focusPt = [0, 1, -0.7]; const s = E.shake(f, sh.f0 + 2, 0.03, 8); cam.pos = cam.pos.map((v, i) => v + s[i]);
      overlay = all(forest(), stampTxt("UZATMA!", 420, "#d02a2a", 150, X.span(f, sh.f0, sh.f0 + 7)));
      break;
    }
    case "name": {
      const B2 = endOf(SW[sh.i] + 4) + 6;
      frogAt(...FR, 0.2 + (f > B2 ? 0.6 : 0), 1, f);
      cam = f < B2 ? E.camAt(f, [{ f: sh.f0, pos: [0.45, 1.3, 0.55], look: [0, 1.02, -0.6], fov: 46 }, { f: B2, pos: [0.4, 1.27, 0.4], look: [0, 1.02, -0.6], fov: 46 }])
        : E.camAt(f, [{ f: B2, pos: [-1.0, 1.15, -0.3], look: [0, 1.0, -0.6], fov: 46 }, { f: sh.f1, pos: [-0.9, 1.15, -0.05], look: [0, 1.0, -0.6], fov: 46 }]);
      focusPt = FR;
      overlay = all(forest(0.08), line("ALTIN ZEHİRLİ", 330, ACC, 120), line("OK KURBAĞASI", 450, "#ffffff", 120), card("Phyllobates terribilis", "Kolombiya yağmur ormanları"));
      break;
    }
    case "poison": {
      frogAt(...FR, 0.2, 1, f); put(R.glow, FR[0], FR[1] + 0.08, FR[2], 0, 1 + 0.15 * Math.sin(f / 4));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.3, 0.4], look: [0, 1.05, -0.6], fov: 44 }, { f: sh.f1, pos: [0.1, 1.27, 0.25], look: [0, 1.05, -0.6], fov: 44 }]);
      focusPt = FR;
      overlay = all(forest(), line("DERİSİNDEKİ ZEHİR", 330, "#ffffff", 110), line("10 YETİŞKİNE YETER", 450, "#ff6a4a", 110, X.span(f, sw(2) - 3, sw(2) + 5)), people(10, Math.round(10 * X.span(f, sw(3), sw(5) + 10)), X.span(f, sw(2) - 2, sw(2) + 6)));
      break;
    }
    case "hunters": {
      frogAt(...FR, 0.2, 1, f);
      const p = X.smooth(X.span(f, sw(4), sw(7)));
      put(R.stick, -0.25 + 0.15 * p, 1.12 - 0.08 * p, -0.55, 0, 1); R.stick.rotation.set(0, 0, 1.1);
      A.push({ id: "avci", pos: [-0.75, 0, -1.0], st: st(153, { face: "determined", arms: "reach", look: 0.6 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.45, 1.2], look: [-0.3, 1.1, -0.8], fov: 48 }, { f: sh.f1, pos: [0.5, 1.4, 0.95], look: [-0.25, 1.1, -0.8], fov: 48 }]);
      focusPt = [-0.2, 1, -0.7];
      overlay = all(forest(), line("YERLİ AVCILAR", 330, "#ffffff", 120), line("OK UÇLARINA SÜRERDİ", 450, ACC, 100, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "twist": {
      frogAt(...FR, -0.3, 1, f);
      FX.push({ kind: "question", pos: [0.15, 1.18, -0.6], size: 0.12 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, 1.12, 0.15], look: [0, 0.98, -0.6], fov: 40 }, { f: sh.f1, pos: [-0.25, 1.1, 0.02], look: [0, 0.98, -0.6], fov: 40 }]);
      focusPt = FR;
      overlay = all(forest(0.1), line("AMA İŞİN", 330, "#ffffff", 120), line("TUHAFI ŞU", 450, ACC, 130));
      break;
    }
    case "bugs": {
      frogAt(...FR, 0.6, 1, f);
      R.bugs.forEach((b, i) => { const t = pm(f / 60 + i / 10), a = i * 0.63; const r = 0.45 * (1 - t) + 0.06; put(b, FR[0] + Math.cos(a) * r, FR[1] - 0.005, FR[2] + Math.sin(a) * r * 0.45, -a + Math.PI, 1); b.visible = t < 0.92; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 1.5, 0.45], look: [0, 0.94, -0.6], fov: 44 }, { f: sh.f1, pos: [0.25, 1.45, 0.3], look: [0, 0.94, -0.6], fov: 44 }]);
      focusPt = FR;
      overlay = all(forest(0.08), line("ZEHRİ KENDİ ÜRETMEZ", 330, "#ffffff", 100), line("BÖCEKLERDEN TOPLAR", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 5)));
      break;
    }
    case "zoo": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        frogAt(ZX + 0.1, 0.93, -1.1, 0.4, 1, f);
        R.crickets.forEach((c, i) => { c.position.set(ZX - 0.5 + i * 0.25, 0.95, -0.95 - (i % 2) * 0.2); c.rotation.y = i; });
        A.push({ id: "bakici", pos: [ZX + 0.95, 0, -0.6], st: st(154, { face: "happy", arms: "point", look: -0.6 }), flip: true });
        FX.push({ kind: "check", pos: [ZX + 0.1, 1.55, -0.6], size: 0.3 * X.back(X.span(f, sw(7) - 3, sw(7) + 6)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [ZX + 0.3, 1.6, 2.2], look: [ZX + 0.3, 1.2, -1.0], fov: 50 }, { f: LOOP, pos: [ZX + 0.25, 1.4, 0.8], look: [ZX + 0.15, 1.05, -1.1], fov: 48 }]);
        focusPt = [ZX, 1, -1.2]; light = "interior";
        overlay = all(line("HAYVANAT BAHÇESİNDE", 330, "#ffffff", 100), line("TAMAMEN ZARARSIZ", 450, "#6aff8a", 110, X.span(f, sw(7) - 3, sw(7) + 5)), tag("FARKLI BÖCEKLER", 540, 1460, "#a87a3a", X.span(f, sw(3) - 2, sw(3) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.27, 1.22, 0.3], look: [0.1, 1.05, -0.8], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = FR;
        overlay = all(forest(), hookQ("ALTIN KURBAĞAYA", "DOKUNSAN NE OLUR?", back));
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
