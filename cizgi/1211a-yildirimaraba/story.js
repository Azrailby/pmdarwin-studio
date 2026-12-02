// Yıldırımda araba — PMDARWIN (Barış anlatıcı sesi). Kaynak: ABD Ulusal Hava Durumu Servisi (NWS) – Lightning Safety.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "safe", "yes", "tires", "air", "cm", "metal", "flow", "final"];
const INKC = "#0a0c18", ACC = "#ffd24a", CARDBG = "rgba(10,14,30,.88)", SUBC = "#d8e0ff";
const MX = 30;
let R = {};

function makeCar(E, col, roof = true) {
  const g = E.group(null, [0, -50, 0]), M = E.mat(col), Dk = E.mat("#1a1a1e"), Gl = E.mat("#c8d8e8");
  E.box(3.6, 0.75, 1.7, M, [0, 0.35, 0], { parent: g });
  E.box(0.9, 0.12, 1.5, M, [1.3, 1.1, 0], { parent: g });
  if (roof) {
    E.box(1.9, 0.1, 1.6, M, [-0.25, 1.85, 0], { parent: g });
    for (const [x, z] of [[0.68, 0.76], [0.68, -0.76], [-1.15, 0.76], [-1.15, -0.76]]) E.box(0.1, 0.75, 0.08, M, [x, 1.1, z], { parent: g });
  }
  E.box(0.06, 0.55, 1.5, Gl, [0.75, 1.1, 0], { parent: g }).rotation.z = -0.4;
  g.userData.wheels = [];
  for (const [x, z] of [[1.15, 0.85], [1.15, -0.85], [-1.15, 0.85], [-1.15, -0.85]]) { const w = E.cyl(0.38, 0.38, 0.28, Dk, [x, 0.38, z], { parent: g, seg: 18, center: true }); w.rotation.x = Math.PI / 2; g.userData.wheels.push(w); E.cyl(0.18, 0.18, 0.3, E.mat("#b8bcc4"), [x, 0.38, z], { parent: g, seg: 12, center: true }).rotation.x = Math.PI / 2; }
  for (const z of [0.55, -0.55]) E.sphere(0.12, E.mat("#fff6c0", { emissive: "#fff0a0", glow: 1.5 }), [1.8, 0.55, z], { parent: g, seg: 8 });
  return g;
}
function makeMoto(E) {
  const g = E.group(null, [0, -50, 0]), Dk = E.mat("#1a1a1e");
  for (const x of [0.75, -0.75]) { const w = E.cyl(0.38, 0.38, 0.14, Dk, [x, 0.38, 0], { parent: g, seg: 18, center: true }); w.rotation.x = Math.PI / 2; }
  E.box(1.2, 0.35, 0.35, E.mat("#d83a2a"), [0, 0.75, 0], { parent: g, center: true });
  E.box(0.5, 0.12, 0.3, Dk, [-0.25, 0.98, 0], { parent: g, center: true });
  E.cyl(0.03, 0.03, 0.7, E.mat("#b8bcc4"), [0.7, 0.6, 0], { parent: g, seg: 6 }).rotation.z = -0.4;
  return g;
}
// zikzak yıldırım (kutu parçaları)
function makeBolt(E) {
  const g = E.group(null, [0, -50, 0]), M = E.flat("#f4f8ff", { fog: false }); g.userData.seg = [];
  let x = 0, y = 0; const pts = [[0, 0]]; for (let i = 0; i < 9; i++) { x += (i % 2 ? 1 : -1) * (0.3 + (i % 3) * 0.2); y += 1.3; pts.push([x, y]); }
  for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.hypot(x1 - x0, y1 - y0); const b = E.box(0.09, L, 0.09, M, [(x0 + x1) / 2, (y0 + y1) / 2, 0], { parent: g, center: true }); b.rotation.z = -Math.atan2(x1 - x0, y1 - y0); b.userData.noink = true; }
  const glow = E.box(0.3, y, 0.05, E.flat("#8ab8ff", { transparent: true, opacity: 0.25, fog: false }), [x / 2, y / 2, -0.05], { parent: g, center: true }); glow.userData.noink = true;
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#3a5a3a"), 600, 0.25, [0, -0.02, 0]);
  S.street({ len: 120, width: 8, z: 0 }); S.hills({ z: -80, col: "#2a3a3a" });
  for (let i = 0; i < 6; i++) S.tree(-12 + i * 5, -7 - (i % 2) * 2, { s: 1.2, col: "#2a4a2a" });
  R.car = makeCar(E, "#2a6ad0"); R.conv = makeCar(E, "#e8a030", false); R.moto = makeMoto(E);
  R.bolt = makeBolt(E); R.bolt2 = makeBolt(E);
  R.sparks = []; for (let i = 0; i < 16; i++) { const s = E.sphere(0.035, E.flat("#bfe0ff", { fog: false }), [0, -50, 0], { seg: 8 }); s.userData.noink = true; R.sparks.push(s); }
  R.rain = []; for (let i = 0; i < 90; i++) { const d = E.box(0.012, 0.35, 0.012, E.flat("#a8c0e0", { transparent: true, opacity: 0.6 }), [0, -50, 0], { center: true }); d.userData.noink = true; d.castShadow = false; R.rain.push(d); }
  R.clouds = []; for (let i = 0; i < 6; i++) R.clouds.push(E.cloud(-14 + i * 6, 14 + (i % 2) * 2, -10, 1.6, i + 1));
  E.actor("surucu", { skin: "#f2cfae", shirt: "#e8e4da", jacket: "#3a3a4a", pants: "#2a2a3a", hair: "short", hairCol: "#3a2414", seed: 121 });
}

function reset() { hide(R.car, R.conv, R.moto, R.bolt, R.bolt2); R.sparks.forEach((s) => (s.position.y = -50)); }
function rain(f, cx, cz) { R.rain.forEach((d, i) => { const h = 6, y = h - (((i * 0.618 * h) + f * 0.35) % h); d.position.set(cx - 3 + ((i * 0.37) % 1) * 6, y, cz - 3 + ((i * 0.71) % 1) * 6); d.rotation.z = 0.15; }); }
function carAt(x, z, yaw = 0) { put(R.car, x, 0, z, yaw, 1); }
// yıldırım: dip noktası (x, y, z), ölçek
function bolt(b, x, y, z, s, f) { put(b, x, y, z, 0, s); b.visible = Math.sin(f * 2.1) > -0.6; }
// kıvılcım yolu: tavan → direk → gövde → yer
function sparks(f, x, z, p = 1) { const path = [[x - 0.2, 1.95, z + 0.8], [x + 0.68, 1.6, z + 0.8], [x + 0.75, 0.75, z + 0.86], [x + 1.4, 0.4, z + 0.86], [x + 1.5, 0.0, z + 0.9]];
  R.sparks.forEach((s, i) => { const t = ((((f / 22 + i / R.sparks.length) % 1) + 1) % 1) * p; const n = path.length - 1, u = t * n, k = Math.min(n - 1, Math.floor(u)), r = u - k, [a, b] = [path[k], path[k + 1]]; s.position.set(a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r, a[2] + (b[2] - a[2]) * r); s.scale.setScalar(1 + 0.5 * Math.sin(f + i)); }); }

const HOOK_CAM = { pos: [3.2, 2.0, 7.6], look: [0, 1.7, 0], fov: 50 };
function hookScene(E, lf, A, FX) {
  carAt(0, 0, 0.15); bolt(R.bolt, -0.3, 1.95, 0.1, 1, lf); rain(lf + 300, 1, 2); sparks(lf, 0, 0);
  A.push({ id: "surucu", pos: [-0.2, 0.25, 0.2], scale: 0.82, blob: false, st: { face: "scared", arms: "up", look: 0.3, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
}
const storm = (a = 0.22) => tint("#101830", a);
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 56 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 26 * k, y * k - 42 * k, tw + 52 * k, 84 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "dramatic", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const fl = (a) => a * Math.max(0, Math.sin(f * 2.1)) * (f % 37 < 6 ? 1 : 0.2);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [3.0, 1.95, 7.0], look: [0, 1.7, 0], fov: 50 }], { creep: 0 });
      focusPt = [0, 1, 0]; flash = fl(0.35);
      overlay = all(storm(), hookQ("YILDIRIM ARABAYA", "DÜŞERSE?"));
      break;
    }
    case "safe": {
      carAt(0, 0, 0.15); rain(f, 1, 2);
      A.push({ id: "surucu", pos: [-0.2, 0.25, 0.2], scale: 0.82, blob: false, st: st(121, { face: "nervous", arms: "hold", look: 0.4 }) });
      FX.push({ kind: "question", pos: [0.3, 2.4, 0.3], size: 0.35 * X.back(X.span(f, sh.f0 + 3, sh.f0 + 12)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.0, 1.5, 3.0], look: [-0.1, 1.3, 0], fov: 46 }, { f: sh.f1, pos: [0.9, 1.45, 2.6], look: [-0.1, 1.3, 0], fov: 46 }]);
      focusPt = [0, 1, 0];
      overlay = all(storm(), line("GÜVENDE MİSİN?", 330, ACC, 120));
      break;
    }
    case "yes": {
      carAt(0, 0, 0.15); rain(f, 1, 2);
      const but = f > sw(1) - 3;
      A.push({ id: "surucu", pos: [-0.2, 0.25, 0.2], scale: 0.82, blob: false, st: st(121, { face: but ? "think" : "happy", arms: but ? "chin" : "hold" }) });
      FX.push({ kind: "check", pos: [0.6, 2.4, 0.3], size: 0.35 * X.back(X.span(f, sw(0) - 2, sw(0) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 1.45, 2.6], look: [-0.1, 1.3, 0], fov: 46 }, { f: sh.f1, pos: [0.8, 1.45, 2.4], look: [-0.1, 1.3, 0], fov: 46 }]);
      focusPt = [0, 1, 0];
      overlay = all(storm(), line("EVET", 330, "#6aff8a", 150, X.span(f, sw(0) - 2, sw(0) + 5)), line("AMA SEBEP FARKLI", 460, ACC, 100, X.span(f, sw(1) - 2, sw(1) + 6)));
      break;
    }
    case "tires": {
      carAt(0, 0, 0); rain(f, 1.2, 1.5);
      R.car.userData.wheels.forEach((w) => (w.rotation.y = 0));
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.8, 0.9, 4.0], look: [1.0, 0.6, 0.85], fov: 46 }, { f: sh.f1, pos: [2.5, 0.85, 3.5], look: [1.0, 0.6, 0.85], fov: 46 }]);
      focusPt = [1.15, 0.4, 0.85];
      overlay = all(storm(0.18), line("LASTİKLER Mİ", 330, "#ffffff", 120), line("KORUYOR?", 450, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "air": {
      carAt(0, 0, 0.15); bolt(R.bolt, -0.3, 1.95, 0.1, 1.6, f); R.bolt.visible = true; rain(f, 1, 2);
      R.clouds.forEach((c, i) => c.position.set(-14 + i * 6, 17 + (i % 2) * 2, -6));
      cam = E.camAt(f, [{ f: sh.f0, pos: [3, 2.0, 16], look: [0, 6, -2], fov: 55 }, { f: sh.f1, pos: [3, 2.5, 20], look: [0, 8, -2], fov: 55 }]);
      focusPt = [0, 6, 0]; flash = fl(0.4);
      overlay = all(storm(0.15), line("KİLOMETRELERCE", 330, "#ffffff", 120), line("HAVAYI AŞAR", 450, "#8ad0ff", 120, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "cm": {
      carAt(0, 0, 0); rain(f, 1.2, 1.5);
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.2, 0.7, 3.2], look: [1.15, 0.5, 0.85], fov: 46 }, { f: sh.f1, pos: [2.0, 0.65, 2.9], look: [1.15, 0.5, 0.85], fov: 46 }]);
      focusPt = [1.15, 0.4, 0.85];
      overlay = all(storm(0.18), line("BİRKAÇ SANTİM LASTİK", 330, "#ffffff", 96), stampTxt("DURDURAMAZ", 560, "#d02a2a", 120, X.span(f, sw(3) - 2, sw(3) + 6)));
      break;
    }
    case "metal": {
      carAt(0, 0, 0.15); rain(f, 1, 2);
      A.push({ id: "surucu", pos: [-0.2, 0.25, 0.2], scale: 0.82, blob: false, st: st(121, { face: "happy", arms: "hold" }) });
      FX.push({ kind: "check", pos: [0.5, 2.5, 0.3], size: 0.35 * X.back(X.span(f, sw(4) - 2, sw(4) + 6)) });
      sparks(f, 0, 0, X.span(f, sw(4), sw(4) + 10));
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.6, 2.2, 4.6], look: [0, 1.1, 0], fov: 46 }, { f: sh.f1, pos: [2.2, 2.0, 4.0], look: [0, 1.1, 0], fov: 46 }]);
      focusPt = [0, 1, 0];
      overlay = all(storm(0.15), line("SENİ KORUYAN:", 330, "#ffffff", 110), line("METAL GÖVDE", 450, ACC, 130, X.span(f, sw(4) - 3, sw(4) + 5)));
      break;
    }
    case "flow": {
      carAt(0, 0, 0.15); bolt(R.bolt, -0.3, 1.95, 0.1, 1, f); rain(f, 1, 2); sparks(f, 0, 0);
      A.push({ id: "surucu", pos: [-0.2, 0.25, 0.2], scale: 0.82, blob: false, st: st(121, { face: "wow", arms: "hold" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.0, 1.4, 3.6], look: [0.4, 0.9, 0.3], fov: 46 }, { f: sh.f1, pos: [1.8, 1.3, 3.2], look: [0.5, 0.8, 0.3], fov: 46 }]);
      focusPt = [0.5, 0.8, 0.5]; flash = fl(0.25);
      overlay = all(storm(), line("DIŞ YÜZEYDEN", 330, "#ffffff", 120), line("YERE AKAR", 450, "#8ad0ff", 130, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.conv, MX - 1.0, 0, 0, 0.35, 0.55); put(R.moto, MX + 0.95, 0, 0.3, -0.5, 0.95); rain(f, MX, 2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 2.6, 9.0], look: [MX, 0.8, 0], fov: 50 }, { f: LOOP, pos: [MX, 2.4, 8.2], look: [MX, 0.9, 0], fov: 50 }]);
        focusPt = [MX, 0.5, 0];
        FX.push({ kind: "cross", pos: [MX - 1.0, 1.7, 0.2], size: 0.5 * X.back(X.span(f, sw(3) - 3, sw(3) + 6)) }, { kind: "cross", pos: [MX + 0.95, 1.6, 0.4], size: 0.5 * X.back(X.span(f, sw(5) - 3, sw(5) + 6)) });
        overlay = all(storm(0.18), line("GÜVENLİ DEĞİL", 330, "#ff6a5a", 120), tag("ÜSTÜ AÇIK ARAÇ", 300, 1460, "#c0602a", X.span(f, sw(3) - 2, sw(3) + 6)), tag("MOTOSİKLET", 790, 1460, "#c0302a", X.span(f, sw(5) - 2, sw(5) + 6)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [3.0, 1.95, 7.0], look: [0, 1.7, 0], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, 0];
        overlay = all(storm(), hookQ("YILDIRIM ARABAYA", "DÜŞERSE?", back));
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
