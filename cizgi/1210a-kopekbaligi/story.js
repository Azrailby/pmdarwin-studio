// Köpekbalığına vurmak — PMDARWIN (Barış anlatıcı sesi). Kaynak: Florida Doğa Tarihi Müzesi, ISAF. Yara/kan yok.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "q", "miss", "targets", "flee", "reef", "but", "rare", "final"];
const INKC = "#08161e", ACC = "#ffd24a", CARDBG = "rgba(6,22,34,.88)", SUBC = "#cfeaff";
const BX = -60;
let R = {};

function makeShark(E) {
  const g = E.group(null, [0, -50, 0]);
  const skin = E.mat("#9aaab8"), belly = E.mat("#eef2f4");
  const b = E.sphere(0.5, skin, [0, 0, 0], { parent: g, seg: 24 }); b.scale.set(3.0, 0.78, 0.85);
  const bl = E.sphere(0.46, belly, [0.1, -0.12, 0], { parent: g, seg: 20 }); bl.scale.set(2.7, 0.55, 0.78);
  g.userData.eyes = [];
  for (const z of [0.3, -0.3]) { E.sphere(0.07, E.mat("#f4f6f8"), [1.18, 0.1, z], { parent: g, seg: 10 }); g.userData.eyes.push(E.sphere(0.045, E.mat("#111111"), [1.23, 0.1, z * 1.06], { parent: g, seg: 8 })); }
  g.userData.gills = [];
  for (const z of [0.36, -0.36]) for (let i = 0; i < 3; i++) { const gl = E.box(0.02, 0.22, 0.02, E.mat("#2a3038"), [0.62 - i * 0.09, 0.0, z * (1 - i * 0.03)], { parent: g, center: true }); g.userData.gills.push(gl); }
  E.box(0.3, 0.02, 0.45, E.mat("#2e2b30"), [1.15, -0.2, 0], { parent: g, center: true });
  const d1 = E.cone(0.2, 0.45, skin, [0.05, 0.3, 0], { parent: g, seg: 4 }); d1.rotation.z = 0.5; d1.scale.z = 0.25;
  for (const z of [0.42, -0.42]) E.box(0.45, 0.04, 0.32, skin, [0.55, -0.22, z], { parent: g, center: true, rot: [z > 0 ? 0.4 : -0.4, 0, -0.3] });
  const tail = E.group(g, [-1.4, 0.02, 0]); g.userData.tail = tail;
  const t1 = E.cone(0.18, 0.65, skin, [-0.3, 0.12, 0], { parent: tail, seg: 4 }); t1.rotation.z = 2.0; t1.scale.z = 0.2;
  const t2 = E.cone(0.14, 0.4, skin, [-0.2, -0.12, 0], { parent: tail, seg: 4 }); t2.rotation.z = 1.0; t2.scale.z = 0.2;
  E.sphere(0.2, skin, [-0.1, 0, 0], { parent: tail, seg: 10 }).scale.set(1.4, 0.5, 0.5);
  g.userData.mark = [E.sphere(0.09, E.flat("#ffe04a"), [1.2, 0.1, 0.36], { parent: g, seg: 10 }), E.sphere(0.12, E.flat("#ffe04a"), [0.55, 0.0, 0.42], { parent: g, seg: 10 })];
  g.userData.mark.forEach((m) => { m.userData.noink = true; m.visible = false; });
  return g;
}
function swim(s, x, y, z, yaw, f, sc = 1, spd = 1) { put(s, x, y, z, yaw, sc); s.userData.tail.rotation.y = 0.45 * Math.sin(f / 4 * spd); s.rotation.z = 0.04 * Math.sin(f / 9); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#c8b48a"), 600, 0.4);
  // deniz altı (x=0)
  E.box(80, 30, 0.4, E.flat("#1d5a86", { fog: false }), [0, -2, -12]);
  E.box(0.4, 30, 30, E.mat("#1d5a86"), [-20, -2, 0]); E.box(0.4, 30, 30, E.mat("#1d5a86"), [20, -2, 0]);
  E.plane(80, 40, E.mat("#2f7fb0", { transparent: true, opacity: 0.6, emissive: "#1f5f8a", glow: 0.4 }), [0, 7, 0], { rot: [Math.PI / 2, 0, 0] });
  const rnd = (i) => { const x = Math.sin(i * 77.3) * 43758.5; return x - Math.floor(x); };
  // mercan duvarı (solda)
  R.reef = E.group(null, [0, 0, 0]);
  for (let i = 0; i < 16; i++) { const r = E.sphere(0.5 + rnd(i) * 0.6, E.mat(["#d86a5a", "#e8a04a", "#b85aa0", "#5aa08a"][i % 4]), [-2.6 + rnd(i + 3) * 1.0, rnd(i + 5) * 3.2, -2.6 + rnd(i + 7) * 1.6], { parent: R.reef, seg: 10 }); r.scale.set(1, 0.8 + rnd(i) * 0.6, 1); }
  for (let i = 0; i < 10; i++) E.cone(0.12, 0.6 + rnd(i + 11) * 0.8, E.mat(["#ff8a6a", "#ffd06a", "#8ad0a0"][i % 3]), [-2.2 + rnd(i + 13) * 1.2, 0, -1.6 + rnd(i + 17) * 1.5], { parent: R.reef, seg: 6 });
  for (let i = 0; i < 10; i++) { const r = E.sphere(0.3 + rnd(i + 40) * 0.6, E.mat("#5a6a6a"), [-6 + rnd(i + 20) * 12, 0, -8 + rnd(i + 30) * 4], { seg: 10 }); r.scale.y = 0.5; }
  R.bub = []; for (let i = 0; i < 12; i++) { const b = E.sphere(0.04, E.flat("#e0f4ff", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 8 }); b.userData.noink = true; R.bub.push(b); }
  R.shark = makeShark(E);
  // plaj (x=BX)
  const wt = T.water("#3a9ad0").clone(); wt.needsUpdate = true; wt.repeat.set(10, 6); R.wt = wt;
  E.plane(80, 40, E.mat("#ffffff", { map: wt }), [BX, 0.03, -24], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  E.cyl(0.04, 0.04, 2.2, E.mat("#e8e8e8"), [BX - 1.8, 0, -1.6], { seg: 6 }); E.cone(1.2, 0.5, E.mat("#e84a4a"), [BX - 1.8, 2.0, -1.6], { seg: 10 });
  const tw = E.group(null, [BX + 2.4, 0, -2.8]); R.tower = tw;
  for (const [x, z] of [[-0.6, -0.5], [0.6, -0.5], [-0.6, 0.5], [0.6, 0.5]]) E.cyl(0.06, 0.06, 2.2, E.mat("#f4f0e6"), [x, 0, z], { parent: tw, seg: 6 });
  E.box(1.6, 0.9, 1.4, E.mat("#e84a3a"), [0, 2.2, 0], { parent: tw }); E.box(1.8, 0.1, 1.6, E.mat("#f4f0e6"), [0, 3.1, 0], { parent: tw });
  E.cyl(0.03, 0.03, 1.4, E.mat("#d8d8d8"), [0.9, 3.1, 0], { parent: tw, seg: 6 }); E.box(0.6, 0.4, 0.02, E.mat("#ffd23a"), [1.2, 4.1, 0], { parent: tw });
  S.clouds({ y: 30 });
  E.actor("dalgic", { skin: "#f2cfae", shirt: "#1a2a3a", pants: "#1a2a3a", shoes: "#ffd23a", hair: "short", hairCol: "#3a2414", hat: "helmet", hatCol: "#ffd23a", seed: 91 });
  E.actor("yuzucu", { skin: "#e9c3a0", shirt: "#ff6a4a", pants: "#2a6ab0", hair: "long", hairCol: "#5a3a20", seed: 93 });
  E.actor("cankurtaran", { skin: "#f0c8a0", shirt: "#e84a3a", pants: "#ffd23a", hair: "short", hairCol: "#2a1a10", hat: "cap", hatCol: "#e84a3a", seed: 97 });
}

function reset() { hide(R.shark); R.shark.userData.mark.forEach((m) => (m.visible = false)); R.bub.forEach((b) => (b.position.y = -50)); }
function bubbles(f, x, y, z) { R.bub.forEach((b, i) => { const t = ((f / 40 + i / R.bub.length) % 1); b.position.set(x + 0.15 * Math.sin(i * 2.3 + f / 9), y + t * 2.2, z + 0.1 * Math.cos(i)); b.scale.setScalar(0.6 + t); }); }
const under = (a = 0.22) => tint("#0a5a9a", a);

const HOOK_CAM = { pos: [0.6, 1.9, 3.6], look: [0.25, 1.6, -1.0], fov: 46 };
function hookScene(E, lf, A, FX) {
  swim(R.shark, 1.0, 1.6, -1.6, Math.PI - 0.35, lf, 1.0, 1.6);
  A.push({ id: "dalgic", pos: [-0.35, 0.7, -0.6], blob: false, st: { face: "angry", arms: "point", look: 0.8, blink: 0, bob: 0, tilt: 0.05, headTilt: 0 } });
  FX.push({ kind: "lines", pos: [-0.05, 1.75, -0.6], size: 0.4, t: ((lf % 10) + 10) % 10 / 10 });
  bubbles(lf + 200, -0.4, 2.2, -0.6);
}
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 56 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 26 * k, y * k - 42 * k, tw + 52 * k, 84 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };
const target = (x, y, r, a = 1, col = "#ffe04a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 8 * k;
  [1, 0.6].forEach((s) => { g.beginPath(); g.arc(x * k, y * k, r * s * k, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo((x - r - 20) * k, y * k); g.lineTo((x + r + 20) * k, y * k); g.moveTo(x * k, (y - r - 20) * k); g.lineTo(x * k, (y + r + 20) * k); g.stroke(); g.restore(); };
const riskBars = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 140 * k, W = 800 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(6,18,30,.85)"; g.beginPath(); g.roundRect(x - 40 * k, 540 * k, W + 80 * k, 380 * k, 26 * k); g.fill();
  g.font = FONT(900, 44 * k); g.textAlign = "left"; g.fillStyle = "#ffffff"; g.fillText("BOĞULMA", x, 610 * k); g.fillText("KÖPEKBALIĞI", x, 780 * k);
  g.fillStyle = "#e8403a"; g.beginPath(); g.roundRect(x, 635 * k, W * p, 80 * k, 14 * k); g.fill(); g.fillStyle = "#4ab0ff"; g.beginPath(); g.roundRect(x, 805 * k, Math.max(8 * k, W * 0.015 * p), 80 * k, 8 * k); g.fill(); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.wt.offset.set(f * 0.001, f * 0.0006);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.55, 1.85, 3.1], look: [0.25, 1.6, -1.0], fov: 46 }], { creep: 0 });
      focusPt = [0, 1, -1];
      overlay = all(under(), hookQ("KÖPEKBALIĞI SALDIRIRSA", "BURNUNA YUMRUK?"));
      break;
    }
    case "q": {
      swim(R.shark, 0.9, 1.6, -1.6, Math.PI - 0.35, f, 1.0, 0.5);
      A.push({ id: "dalgic", pos: [-0.55, 0.7, -0.6], blob: false, st: st(91, { face: "nervous", arms: "point", look: 0.8 }) });
      FX.push({ kind: "question", pos: [0.2, 2.5, -1.0], size: 0.4 * X.back(X.span(f, sw(1) - 3, sw(1) + 6)) });
      bubbles(f, -0.4, 2.2, -0.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.8, 2.2], look: [0.2, 1.6, -1.2], fov: 46 }, { f: sh.f1, pos: [0.3, 1.75, 1.8], look: [0.2, 1.6, -1.2], fov: 46 }]);
      focusPt = [0, 1, -1];
      overlay = all(under(), line("İŞE YARAR MI?", 330, ACC, 120));
      break;
    }
    case "miss": {
      const p = X.span(f, sw(9) - 10, sw(9) + 6);
      swim(R.shark, 0.6, 1.5 + 0.25 * p, -1.4, Math.PI - 0.1, f, 1.0, 1);
      A.push({ id: "dalgic", pos: [-0.65 + 0.25 * p, 0.6, -0.8], blob: false, st: st(91, { face: p > 0.7 ? "shock" : "determined", arms: "point", look: 0.8 }) });
      bubbles(f, -0.5, 2.0, -0.8);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.7, 2.6], look: [0, 1.5, -1.2], fov: 46 }, { f: sh.f1, pos: [0, 1.7, 2.3], look: [0, 1.5, -1.2], fov: 46 }]);
      shake(sw(9), 0.03, 10); focusPt = [0, 1, -1];
      overlay = all(under(), line("BURUN KÜÇÜK HEDEF", 330, "#ffffff", 100), target(330, 760, 46, X.span(f, sw(3) - 3, sw(3) + 6) * (1 - p)), stampTxt("ISKA!", 560, "#d02a2a", 140, X.span(f, sw(10) - 2, sw(10) + 6)), card("Su içinde", "yumruk yavaşlar, ıskalamak kolay"));
      break;
    }
    case "targets": {
      swim(R.shark, 0.95, 1.5, -1.2, Math.PI - 0.25, f, 1.0, 0.4);
      R.shark.userData.mark.forEach((m, i) => { m.visible = f > (i ? sw(3) : sw(2)) - 3; m.scale.setScalar(1 + 0.25 * Math.sin(f / 3)); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.5, 1.6, 2.6], look: [-0.3, 1.5, -1.2], fov: 46 }, { f: sh.f1, pos: [-0.6, 1.6, 2.2], look: [-0.4, 1.5, -1.2], fov: 46 }]);
      focusPt = [0, 1.5, -1.2];
      overlay = all(under(), line("HASSAS YERLER", 330, ACC, 120), tag("GÖZLER", 600, 760, "#d0802a", X.span(f, sw(2) - 2, sw(2) + 6)), tag("SOLUNGAÇLAR", 800, 1120, "#2a8ad0", X.span(f, sw(4) - 2, sw(4) + 6)));
      break;
    }
    case "flee": {
      const p = X.smooth(X.span(f, sw(1), sh.f1));
      swim(R.shark, 0.2 + 3.5 * p, 1.5 + 0.4 * p, -1.4 - 3 * p, Math.PI * (1 - p) + 0.4 * p, f, 1.0, 1.8);
      A.push({ id: "dalgic", pos: [-0.6, 0.6, -0.6], blob: false, st: st(91, { face: p > 0.3 ? "happy" : "determined", arms: p > 0.3 ? "hang" : "point" }) });
      bubbles(f, -0.5, 2.0, -0.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.8, 3.0], look: [0.2, 1.5, -1.5], fov: 46 }, { f: sh.f1, pos: [0.4, 1.9, 3.6], look: [0.6, 1.5, -2.5], fov: 46 }]);
      focusPt = [0, 1, -1.5];
      overlay = all(under(), line("KAÇABİLİR", 330, "#6aff8a", 130, X.span(f, sw(3) - 3, sw(3) + 5)), note("SON ÇARE", X.span(f, sh.f0, sh.f0 + 8), 790, 520));
      break;
    }
    case "reef": {
      const ang = f / 40;
      swim(R.shark, -0.6 + 2.0 * Math.cos(ang), 1.4, 0.2 + 1.2 * Math.sin(ang) - 1.0, -ang - Math.PI / 2, f, 0.8, 1);
      A.push({ id: "dalgic", pos: [-1.1, 0.3, -0.4], blob: false, st: st(91, { face: "determined", arms: "hip", look: 0.6 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 2.2, 4.2], look: [-0.7, 1.3, -0.8], fov: 46 }, { f: sh.f1, pos: [0.5, 2.1, 3.7], look: [-0.8, 1.3, -0.8], fov: 46 }]);
      focusPt = [-1.4, 1, -1.4];
      overlay = all(under(), bullets(["SIRTINI MERCANA VER", "ARKADAN GELEMESİN"], 330, [X.span(f, sw(1) - 3, sw(1) + 5), X.span(f, sw(7) - 3, sw(7) + 5)]));
      break;
    }
    case "but": {
      const p = X.smooth(X.span(f, sh.f0, sh.f1));
      A.push({ id: "dalgic", pos: [0, 1.0 + 3.5 * p, -1.0], blob: false, st: st(91, { face: "happy", arms: "up" }) });
      bubbles(f, 0.1, 1.6 + 3.5 * p, -1.0);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.4, 3.0], look: [0, 2.0, -1], fov: 46 }, { f: sh.f1, pos: [0.3, 3.4, 3.0], look: [0, 5.4, -1], fov: 46 }]);
      focusPt = [0, 3, -1]; flash = 0.3 * X.span(f, sh.f1 - 8, sh.f1);
      overlay = all(under(0.22 * (1 - p)), line("AMA UNUTMA", 330, "#ffffff", 120));
      break;
    }
    case "rare": {
      A.push({ id: "yuzucu", pos: [BX - 0.4, 0, -0.6], st: st(93, { face: "happy", arms: "wave", phase: f / 20 }) });
      A.push({ id: "dalgic", pos: [BX + 0.6, 0, -0.9], st: st(91, { face: "happy", arms: "hip" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.2, 1.6, 3.8], look: [BX, 1.3, -2], fov: 46 }, { f: sh.f1, pos: [BX + 0.1, 1.55, 3.3], look: [BX, 1.3, -2], fov: 46 }]);
      focusPt = [BX, 0, -0.8]; light = "golden";
      overlay = all(line("SALDIRI", 330, "#ffffff", 120), line("ÇOK NADİR", 450, "#6aff8a", 140, X.span(f, sw(2) - 3, sw(2) + 5)), card("ISAF kayıtları", "Florida Doğa Tarihi Müzesi"));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "cankurtaran", pos: [BX + 1.2, 0, -1.4], st: st(97, { face: "determined", arms: "point", look: -0.5 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.6, 1.8, 4.0], look: [BX + 0.8, 1.8, -2], fov: 46 }, { f: LOOP, pos: [BX + 0.6, 1.8, 3.5], look: [BX + 0.8, 1.8, -2], fov: 46 }]);
        focusPt = [BX + 1, 0, -1.5]; light = "golden";
        overlay = all(line("ASIL RİSK", 330, "#ffffff", 120), riskBars(X.smooth(X.span(f, sw(1), sw(4)))), card("Denizde", "boğulma riski çok daha büyük"));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.55, 1.85, 3.1], look: [0.25, 1.6, -1.0], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, -1];
        overlay = all(under(0.22 * back), hookQ("KÖPEKBALIĞI SALDIRIRSA", "BURNUNA YUMRUK?", back));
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
