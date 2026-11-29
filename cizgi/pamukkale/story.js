// Pamukkale traverteni — PMDARWIN (Barış anlatıcı sesi)
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "stone", "wide", "under", "surface", "gel", "steps", "end"];
const INKC = "#2a2030", ACC = "#ffffff", CARDBG = "rgba(30,40,50,.86)", SUBC = "#d8fbff";
const TQ = "#4fd8e0", UX = 100, SX = 200, TX = -100, CX = 400;
let R = {};

function pool(E, x, y, z, r, parent) { // beyaz traverten havuzu + turkuaz su
  const g = E.group(parent || null, [x, y, z]);
  const rim = E.cyl(r, r * 1.05, 0.35, E.mat("#f7f9fa"), [0, -0.35, 0], { parent: g, seg: 24 }); rim.scale.z = 0.6;
  const w = E.cyl(r * 0.88, r * 0.88, 0.02, E.mat(TQ, { emissive: "#1a8a9a", glow: 0.25 }), [0, -0.02, 0.0], { parent: g, seg: 24 }); w.scale.z = 0.6;
  g.userData.water = w;
  return g;
}
function terraces(E, x0, z0, n = 6) {
  const out = [], wm = E.mat("#f4f7f8");
  for (let k = 1; k <= n; k++) {
    const hk = 0.3 + k * 0.42, zk = z0 - k * 1.0;
    E.box(8, hk, 1.0, wm, [x0, 0, zk]);
    for (let c = 0; c < 3; c++) out.push(pool(E, x0 - 1.6 + c * 1.6 + (k % 2) * 0.8 - 0.4, hk + 0.1, zk + 0.1, 0.8));
  }
  E.box(8, 0.3 + n * 0.42 + 0.3, 8, wm, [x0, 0, z0 - n * 1.0 - 4.5]);
  return out;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#9ab060"), 600, 0.25);
  S.hills({ z: -80, col: "#c8a878" }); S.clouds({ y: 30 });
  // ---- yamaç (x=0) ----
  R.pools = terraces(E, 0, -1, 6);
  R.flakes = []; for (let i = 0; i < 30; i++) R.flakes.push(E.sphere(0.035, E.mat("#ffffff", { emissive: "#ffffff", glow: 0.4 }), [0, -50, 0], { seg: 8 }));
  // ---- yer altı kesiti (x=UX) ----
  const lay = ["#c89a6a", "#a87a5a", "#8a6a5a", "#6a5a5a", "#5a4a4a"];
  lay.forEach((c, i) => E.box(6, 0.8, 0.3, E.mat(c, { map: T.stone(c) }), [UX, 3.2 - i * 0.8, -1.2]));
  E.box(6, 0.9, 0.3, E.mat("#ff7a2a", { emissive: "#ff4a0a", glow: 0.8 }), [UX, -0.6, -1.15]);
  E.box(6, 0.6, 0.3, E.mat("#f4f4f2"), [UX, 4.0, -1.2]);
  const path = []; for (let i = 0; i < 9; i++) path.push([UX - 0.6 + 0.35 * Math.sin(i * 0.9), 0.5 + i * 0.45]);
  R.upath = path;
  for (let i = 0; i < path.length - 1; i++) { const [a, b] = [path[i], path[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); const c = E.cyl(0.09, 0.09, L, E.mat("#5fb8e0"), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -1.0], { seg: 8, center: true }); c.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; }
  R.drops = []; for (let i = 0; i < 5; i++) R.drops.push(E.sphere(0.1, E.mat("#8fdcff", { emissive: "#3aa8e0", glow: 0.5 }), [0, -50, 0], { seg: 12 }));
  R.lime = []; for (let i = 0; i < 16; i++) { const d = E.sphere(0.04, E.mat("#ffffff"), [UX + 0.6 + (i % 4) * 0.35, 1.0 + Math.floor(i / 4) * 0.6, -1.0], { seg: 8 }); R.lime.push(d); }
  // ---- havuz yakın planı (x=SX) ----
  R.bigPool = pool(E, SX, 0.6, -0.8, 1.6);
  R.bubbles = []; for (let i = 0; i < 12; i++) { const b = E.sphere(0.05, E.mat("#e8fbff", { transparent: true, opacity: 0.8 }), [0, -50, 0], { seg: 10 }); b.userData.noink = true; R.bubbles.push(b); }
  R.co2 = []; for (let i = 0; i < 4; i++) R.co2.push(E.label(T.sign("CO2", { bg: "#ffffff", fg: "#1a6a8a", size: 200, w: 512, h: 256 }), 0.36, 0.18, [0, -50, 0]));
  R.gel = E.cyl(1.2, 1.2, 0.04, E.mat("#ffffff", { transparent: true, opacity: 0.75, emissive: "#e8f8ff", glow: 0.3 }), [SX, -50, -0.8], { seg: 24 }); R.gel.scale.z = 0.6;
  // ---- basamak oluşumu (x=TX) ----
  R.grow = []; for (let i = 0; i < 5; i++) { const b = E.group(null, [TX, 0, -0.4 - i * 0.75]); E.box(3.2, 0.4 * (i + 1), 0.75, E.mat("#f6f8fa"), [0, 0, 0], { parent: b }); E.box(2.8, 0.03, 0.55, E.mat(TQ), [0, 0.4 * (i + 1), 0], { parent: b }); R.grow.push(b); }
  { const m = E.sphere(4, E.mat("#f2f3f1"), [TX, 0, -9], { seg: 28 }); m.scale.set(1.3, 0.75, 0.6); }
  R.gdrops = []; for (let i = 0; i < 4; i++) R.gdrops.push(E.sphere(0.06, E.mat("#8fdcff", { emissive: "#3aa8e0", glow: 0.5 }), [0, -50, 0], { seg: 10 }));
  // ---- pamuk + kale (x=CX) ----
  R.castle = E.group(null, [CX, 0, -2]);
  const wm = E.mat("#f8f8f6");
  E.box(2.4, 1.6, 1, wm, [0, 0.9, 0], { parent: R.castle });
  for (const sx of [-1.3, 1.3]) { E.cyl(0.4, 0.45, 2.4, wm, [sx, 0.9, 0], { parent: R.castle, seg: 14 }); E.cone(0.5, 0.7, E.mat("#ffffff"), [sx, 3.3, 0], { parent: R.castle, seg: 14 }); }
  for (let i = 0; i < 5; i++) E.box(0.3, 0.3, 1, wm, [-1 + i * 0.5, 2.5, 0], { parent: R.castle });
  R.cotton = []; for (let i = 0; i < 9; i++) { const c = E.sphere(0.45 + (i % 3) * 0.15, E.mat("#ffffff"), [CX - 1.8 + (i % 5) * 0.9, 0.5 + Math.floor(i / 5) * 0.5, -0.8 + (i % 2) * 0.3], { seg: 14 }); R.cotton.push(c); }
  E.box(10, 0.4, 6, E.mat("#f0f2f2"), [CX, 0, -2]);
  // ---- turist (ölçek) ----
  E.actor("me", { skin: "#f2cfae", hair: "short", hairCol: "#3a2a20", shirt: "#ff7a5a", pants: "#3b5f8a", shoes: "#f2cfae", seed: 4 });
}

function reset() { hide(R.flakes, R.drops, R.bubbles, R.co2, R.gdrops); R.gel.position.y = -50; R.lime.forEach((d) => (d.visible = false)); R.grow.forEach((b) => (b.scale.y = 1)); R.castle.scale.setScalar(1); }

const HOOK_CAM = { pos: [0.3, 3.6, 4.6], look: [0.1, 2.2, -4], fov: 46 };
function hookScene(E, lf, A) {
  R.flakes.forEach((p, i) => { const q = ((((lf * 0.012 + i * 0.137) % 1) + 1) % 1); p.visible = true; p.position.set(-1.4 + (i * 0.41) % 2.9, 4.6 - q * 4, -1 - (i % 5) * 0.8); });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 3.4, 3.9], look: [0.1, 2.1, -4], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -4];
      overlay = all(tint("#ff9a6a", 0.06), line("KAR DEĞİL", 330, ACC, 150));
      break;
    }
    case "stone": {
      R.flakes.forEach((p, i) => { p.visible = true; p.scale.setScalar(0.45); p.position.set(-0.4 + (i * 0.13) % 0.9, 2.55 + ((i * 0.31) % 0.6), -3.2 + (i % 3) * 0.1); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 3.3, -1.6], look: [0.0, 2.3, -4.5], fov: 44 }, { f: sh.f1, pos: [0.1, 3.1, -2.2], look: [0.0, 2.3, -4.5], fov: 44 }]);
      focusPt = [0, 0, -4];
      overlay = stampTxt("TAŞ", 330, "#e63946", 180, X.span(f, sh.f0 + 2, sh.f0 + 10));
      break;
    }
    case "wide": {
      R.pools.forEach((p, i) => p.userData.water.material.color.set(TQ));
      for (let i = 0; i < 4; i++) FX.push({ kind: "puff", pos: [-1.6 + i * 1.1, 3.0 + (i % 2) * 0.5, -4 + (i % 2)], size: 0.8, t: ((f + i * 12) % 48) / 48 });
      A.push({ id: "me", pos: [0.8, 0.6 + 0.42 * 1, -1.0 - 1], scale: 0.8, st: st(4, { face: "wow", arms: "point" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 3.0, 6.5], look: [0.1, 2.0, -4], fov: 50 }, { f: sh.f1, pos: [0.3, 3.4, 5.5], look: [0.1, 2.1, -4], fov: 50 }]);
      focusPt = [0, 0, -3];
      overlay = card("Pamukkale · Denizli", "yamaçtan yüzyıllardır sıcak su akıyor");
      break;
    }
    case "under": {
      const P = R.upath;
      R.drops.forEach((d, i) => { const q = ((f - sh.f0) / 60 + i * 0.2) % 1, s = q * (P.length - 1), k = Math.min(P.length - 2, Math.floor(s)), u = s - k; d.visible = true; d.position.set(X.lerp(P[k][0], P[k + 1][0], u), X.lerp(P[k][1], P[k + 1][1], u), -0.85); });
      const pick = X.span(f, sw(5), sh.f1); // "kayalardaki"
      R.lime.forEach((d, i) => { d.visible = i / R.lime.length >= pick; });
      for (let i = 0; i < Math.floor(pick * 8); i++) FX.push({ kind: "sparkle", pos: [UX - 0.6 + 0.3 * Math.sin(i), 1.0 + i * 0.4, -0.8], size: 0.25, t: f / 10 + i });
      cam = E.camAt(f, [{ f: sh.f0, pos: [UX, 1.9, 4.6], look: [UX, 1.8, -1], fov: 48 }, { f: sh.f1, pos: [UX, 2.0, 4.1], look: [UX, 1.9, -1], fov: 48 }]);
      light = "day"; focusPt = [UX, 0, -1];
      overlay = all(card("Yerin altında", "sıcak su kayalardaki kireci çözer"), line("SICAK", 1280, "#ffb070", 80, X.span(f, sh.f0, sh.f0 + 10)));
      break;
    }
    case "surface": {
      R.bubbles.forEach((b, i) => { const q = ((f + i * 7) % 45) / 45; b.visible = true; b.position.set(SX - 1 + (i * 0.19) % 2, 0.6 + q * 1.8, -0.6 + (i % 3) * 0.2); });
      R.co2.forEach((c, i) => { const q = X.span(f, sw(3) + i * 8, sw(3) + 40 + i * 8); c.position.set(SX - 0.55 + i * 0.38, 0.9 + q * 1.8, -0.5); c.visible = q > 0 && q < 1; }); // "karbondioksit"
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX, 1.9, 3.2], look: [SX, 1.2, -0.8], fov: 46 }, { f: sh.f1, pos: [SX, 2.0, 2.8], look: [SX, 1.4, -0.8], fov: 46 }]);
      light = "day"; focusPt = [SX, 0, -0.8];
      overlay = card("Karbondioksit kaçar", "su yüzeye çıkınca");
      break;
    }
    case "gel": {
      const spread = X.smooth(X.span(f, sh.f0 + 4, sh.f0 + 40)), hard = X.smooth(X.span(f, sw(5), sw(9))); // "sertleşip" → "taşa"
      R.gel.position.set(SX, 0.56, -0.8); R.gel.scale.set(Math.max(0.001, spread), 1 + 2 * hard, Math.max(0.001, spread * 0.6));
      R.gel.material.opacity = 0.75 + 0.25 * hard;
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX, 2.7, 1.5], look: [SX, 0.6, -0.8], fov: 44 }, { f: sh.f1, pos: [SX, 2.6, 1.3], look: [SX, 0.6, -0.8], fov: 44 }]);
      light = "day"; focusPt = [SX, 0, -0.8];
      if (f >= sw(9)) FX.push({ kind: "sparkle", pos: [SX + 0.4, 1.0, -0.4], size: 0.6, t: (f - sw(9)) / 12 });
      overlay = all(f < sw(9) ? card(hard > 0.3 ? "Sertleşir" : "Jel gibi çöker", "kalsiyum karbonat") : null, line("TRAVERTEN", 330, ACC, 150, X.span(f, sw(10) - 4, sw(10) + 4)));
      break;
    }
    case "steps": {
      const p = X.span(f, sh.f0 + 4, sh.f1 - 6);
      R.grow.forEach((b, i) => { const g = X.clamp(p * 3.4 - i + 1.6); b.scale.y = Math.max(0.001, g); b.visible = g > 0.01; });
      R.gdrops.forEach((d, i) => { const q = ((f + i * 10) % 40) / 40; d.visible = true; d.position.set(TX - 0.6 + i * 0.4, 3.6 - q * 1.6, -3.4); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 0.3, 3.4, 4.4], look: [TX, 1.1, -1.9], fov: 46 }, { f: sh.f1, pos: [TX + 0.3, 3.3, 3.9], look: [TX, 1.1, -1.9], fov: 46 }]);
      light = "day"; focusPt = [TX, 0, -1];
      overlay = card("Damla damla", "her basamak kireçten");
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.cotton.forEach((c, i) => c.scale.setScalar(1 + 0.06 * Math.sin(f / 8 + i)));
        R.castle.scale.set(1, Math.max(0.001, X.back(X.span(f, sh.f0 + 2, sh.f0 + 16))), 1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX, 2.2, 5.2], look: [CX, 1.6, -1.5], fov: 48 }, { f: LOOP, pos: [CX, 2.2, 4.7], look: [CX, 1.6, -1.5], fov: 48 }]);
        focusPt = [CX, 0, -1.5];
        overlay = all(line("PAMUK", 330, ACC, 150, X.span(f, sw(0) - 2, sw(0) + 4)), line("KALE", 470, "#ffd38a", 150, X.span(f, sw(1) - 2, sw(1) + 4)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.3, 3.4, 3.9], look: [0.1, 2.1, -4], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -4];
        overlay = all(tint("#ff9a6a", 0.06 * back), line("KAR DEĞİL", 330, ACC, 150, back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- ortak: çekim zamanlaması + 2D katman ----------
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["']?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]);
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; } return s; };
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.86 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub, 30, k, w * 0.78, 700); const sw = g.measureText(sub).width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, 112 * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = `900 ${ts * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${ss * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => { // damga: büyükten oturur
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });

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
