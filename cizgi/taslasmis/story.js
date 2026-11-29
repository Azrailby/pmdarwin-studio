// Taşlaşmış bebek (lithopedion) — PMDARWIN. Hassas: fetüs/organ/kan yok; tamamen sembolik şema, saygılı ton.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "y1948", "ectopic", "money", "calc", "years", "removal", "end"];
const INKC = "#2a1a10", ACC = "#ffcf6a", CARDBG = "rgba(40,26,16,.88)", SUBC = "#ffe8c8";
const VX = 100, BX = 200, MX = 300, CX = 400, OX = 500, WX = 600;
let R = {};

function canvasTex(E, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t;
}
function chalkBoard(E) { // çizgisel şema: gövde hattı, rahim ikonu (üstü çizili), ok karın boşluğuna
  return canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#24443a"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#f4f0e6"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.ellipse(512, 560, 300, 380, 0, 0, 7); g.stroke(); // gövde hattı
    // rahim ikonu (basit kupa) + üstü çizili
    g.beginPath(); g.moveTo(400, 700); g.quadraticCurveTo(512, 860, 624, 700); g.lineTo(600, 640); g.quadraticCurveTo(512, 700, 424, 640); g.closePath(); g.stroke();
    g.strokeStyle = "#ff7a6a"; g.lineWidth = 14; g.beginPath(); g.moveTo(380, 860); g.lineTo(650, 620); g.stroke();
    // ok: karın boşluğu
    g.strokeStyle = "#ffd34a"; g.lineWidth = 12; g.beginPath(); g.moveTo(780, 280); g.quadraticCurveTo(700, 380, 600, 450); g.stroke();
    g.beginPath(); g.moveTo(600, 450); g.lineTo(640, 400); g.moveTo(600, 450); g.lineTo(655, 455); g.stroke();
    g.fillStyle = "#f4f0e6"; g.font = "900 54px CizgiFont, Nunito, sans-serif"; g.textAlign = "center";
    g.fillText("RAHİM DEĞİL", 512, 950); g.fillStyle = "#ffd34a"; g.fillText("KARIN BOŞLUĞU", 700, 230);
  });
}
function worldMap(E) {
  return canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#2a6a8a"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#e0c890"; g.strokeStyle = "#2a1a10"; g.lineWidth = 8;
    const blob = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
    blob([[80, 300], [300, 240], [380, 330], [300, 460], [220, 470], [120, 420]]); // K. Amerika
    blob([[260, 520], [360, 540], [340, 760], [280, 800], [250, 640]]); // G. Amerika
    blob([[470, 280], [600, 250], [610, 340], [520, 380], [460, 340]]); // Avrupa
    blob([[480, 420], [620, 400], [650, 560], [580, 720], [520, 640], [470, 520]]); // Afrika
    blob([[620, 240], [900, 230], [940, 380], [820, 470], [680, 420], [620, 340]]); // Asya
    blob([[820, 640], [940, 630], [950, 720], [840, 740]]); // Avustralya
  });
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.dirt("#b89a6a"), 600, 0.25);
  S.mountains({ z: -170, col: "#8aa08a" }); S.clouds();
  // ---- ev içi (x=0) ----
  S.room({ x: 0, w: 6, d: 6, h: 3.2, wall: T.plaster("#e8d2a8"), floor: T.planks("#9a6a3a"), window: true, door: false });
  S.chair(0.1, -1.2, { col: "#8a5a36" });
  S.shelf(-2.2, -2.7, {}); S.frame(1.4, 1.9, -2.95, { kind: "landscape" });
  R.disk = E.cyl(0.42, 0.42, 0.02, E.mat("#bfe8ff", { transparent: true, opacity: 0.35, emissive: "#6ab8e0", glow: 0.4 }), [0, -50, 0], { seg: 32, center: true }); R.disk.rotation.x = Math.PI / 2; R.disk.userData.noink = true;
  R.ring = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.42, 0.018, 8, 40), E.mat("#e8f8ff", { emissive: "#9fd8ff", glow: 0.8 })); E.add(R.ring); R.ring.position.y = -50;
  R.egg = E.sphere(0.13, E.mat("#9a9a96", { map: T.stone("#9a9a96") }), [0, -50, 0], { seg: 20 }); R.egg.scale.set(1, 1.3, 0.9);
  // ---- köy (x=VX) ----
  for (let r = 0; r < 8; r++) E.box(14, 0.12, 0.5, E.mat("#6fae4a"), [VX, 0, -2 - r * 1.0]);
  const wt = T.water("#6ab0b8").clone(); wt.needsUpdate = true; wt.repeat.set(6, 4);
  E.plane(14, 8, E.mat("#ffffff", { map: wt }), [VX, 0.03, -5.5], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 40; i++) E.cone(0.05, 0.35, E.mat("#7fc04a"), [VX - 6 + (i % 10) * 1.3, 0, -2.2 - Math.floor(i / 10) * 2], { seg: 5 });
  S.building(VX - 2.6, -11, { w: 5, d: 4, floors: 1, wall: "#d8c098", roof: "#5a5a5a", shutter: "#8a3a2a", chimney: false });
  S.tree(VX + 3, -12, { s: 1.4 }); S.tree(VX - 6, -13, { s: 1.6 });
  // ---- şema tahtası (x=BX) ----
  E.box(3.2, 3.2, 0.12, E.mat("#5a3a20"), [BX, 0.6, -1.1]);
  E.plane(3.0, 3.0, E.mat("#ffffff", { map: chalkBoard(E) }), [BX, 2.2, -1.03], { noShadow: true });
  R.spark = E.sphere(0.07, E.mat("#fff2b0", { emissive: "#ffd060", glow: 2.0 }), [BX + 0.3, 2.65, -0.95], { seg: 12 });
  // ---- hastane kapısı (x=MX) ----
  S.building(MX, -3, { w: 6, d: 4, floors: 2, wall: "#e8ece8", roof: "#4a6a8a", door: false, chimney: false, shutter: null, flatRoof: true });
  E.box(1.6, 2.4, 0.1, E.mat("#6a7a8a", { map: T.metal("#6a7a8a") }), [MX, 0, -0.95]);
  E.box(0.9, 0.08, 0.12, E.mat("#2a2a2a"), [MX, 1.2, -0.88]);
  E.label(T.sign("HASTANE", { bg: "#ffffff", fg: "#c03030", size: 150 }), 1.8, 0.5, [MX, 2.85, -0.92]);
  R.wallet = E.group(null, [0, -50, 0]);
  E.box(0.5, 0.05, 0.32, E.mat("#7a4a2a"), [0, 0, 0], { parent: R.wallet }); const lid = E.box(0.5, 0.05, 0.32, E.mat("#8a5a36"), [0, 0, 0], { parent: R.wallet }); lid.rotation.x = -1.2; lid.position.set(0, 0.15, -0.2);
  // ---- taşlaşma şeması (x=CX) ----
  E.box(5, 5, 0.2, E.mat("#2a3440"), [CX, 0, -1.5]);
  R.cEgg = E.sphere(0.35, E.mat("#d8b8a0"), [CX, 2.0, -0.4], { seg: 28 }); R.cEgg.scale.set(1, 1.3, 0.9);
  R.cStone = E.sphere(0.36, E.mat("#9a9a96", { map: T.stone("#9a9a96") }), [CX, -50, -0.4], { seg: 28 });
  R.cRings = []; for (let i = 0; i < 4; i++) { const r = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.5, 0.035, 8, 48), E.mat("#f4f0e6", { emissive: "#c8c4b8", glow: 0.3 })); E.add(r); r.position.set(CX, -50, -0.4); R.cRings.push(r); }
  // ---- ameliyathane (x=OX) ----
  S.room({ x: OX, w: 6, d: 6, h: 3.4, wall: T.tiles("#dff0ec", "#c8e4de", 6), floor: T.tiles("#e8eef0", "#b9cbd0", 6), window: false, door: false });
  E.box(2.0, 0.9, 0.9, E.mat("#8fb8c8"), [OX, 0, -0.6]); E.box(2.1, 0.12, 1.0, E.mat("#bfe0ea"), [OX, 0.9, -0.6]);
  const lamp = E.cyl(0.7, 0.5, 0.25, E.mat("#e8eef0"), [OX, 3.0, -0.6], { seg: 24 });
  E.cyl(0.45, 0.45, 0.02, E.mat("#fffbe0", { emissive: "#fff0b0", glow: 2.0 }), [OX, 2.99, -0.6], { seg: 24 });
  E.cyl(0.03, 0.03, 0.5, E.mat("#9aa8b0"), [OX, 3.2, -0.6], { seg: 6 });
  R.oEgg = E.sphere(0.16, E.mat("#9a9a96", { map: T.stone("#9a9a96") }), [OX, -50, -0.4], { seg: 20 });
  // ---- dünya haritası (x=WX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: worldMap(E) }), [WX, 3, -2], { noShadow: true });
  R.dots = []; const dp = [[-1.6, 3.9], [-0.5, 4.3], [0.4, 3.1], [1.1, 3.6], [1.9, 3.8], [-1.2, 2.4], [2.0, 1.9], [0.0, 4.2], [1.5, 2.9]];
  dp.forEach(([x, y]) => R.dots.push(E.sphere(0.09, E.mat("#ff5a4a", { emissive: "#ff2a1a", glow: 1.4 }), [WX + x, y, -1.9], { seg: 12 })));
  // ---- karakterler ----
  E.actor("old", { skin: "#f0d6b0", hair: "bun", hairCol: "#d8d8d8", shirt: "#5a7a9a", pants: "#3a3a4a", shoes: "#2a2a2a", seed: 61 });
  E.actor("young", { skin: "#f0d6b0", hair: "bun", hairCol: "#1a1210", shirt: "#c84a4a", pants: "#3a3a4a", shoes: "#2a2a2a", seed: 61 });
  E.actor("mid", { skin: "#f0d6b0", hair: "bun", hairCol: "#6a6a6a", shirt: "#4a8a6a", pants: "#3a3a4a", shoes: "#2a2a2a", seed: 61 });
  E.actor("doc", { skin: "#f0d6b0", jacket: "#f4f6f8", shirt: "#8fb5c9", pants: "#4a5560", hair: "short", hairCol: "#1a1210", glasses: true, seed: 11 });
  E.actor("doc2", { skin: "#e9c3a0", shirt: "#6ab0a0", pants: "#6ab0a0", hat: "chef", hair: "short", hairCol: "#1a1210", seed: 17 });
  E.actor("doc3", { skin: "#f0d6b0", shirt: "#6ab0a0", pants: "#6ab0a0", hair: "bun", hairCol: "#2a1a10", glasses: true, seed: 23 });
  for (let i = 0; i < 2; i++) E.actor("kid" + i, { build: "kid", skin: "#f0d6b0", hair: i ? "bun" : "short", hairCol: "#1a1210", shirt: ["#e8a33c", "#3f8fd0"][i], pants: "#3a3a4a", seed: 70 + i * 4 });
}

const yearCounter = (y, a = 1) => line(String(y), 330, ACC, 160, a);
function reset() { hide(R.disk, R.ring, R.egg, R.wallet, R.cStone, R.cRings, R.oEgg); R.cEgg.visible = true; R.cEgg.position.y = 2.0; R.dots.forEach((d) => (d.visible = false)); }

const HOOK_CAM = { pos: [0.15, 1.05, 2.6], look: [0.1, 0.85, -0.6], fov: 44 };
function hookScene(E, lf, A) {
  A.push({ id: "old", pos: [0.1, 0, -0.75], st: { face: "neutral", arms: "hold", legs: "sit", blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  put(R.disk, 0.1, 0.5, -0.45, 0, 0.72); R.disk.rotation.set(Math.PI / 2, 0, 0);
  put(R.ring, 0.1, 0.5, -0.44, 0, 0.72);
  put(R.egg, 0.1, 0.5, -0.42, 0, 0.8); R.egg.scale.set(1, 1.3, 0.9); R.egg.rotation.z = 0.25 + 0.05 * Math.sin(lf / 20);
  R.ring.scale.setScalar(0.72 * (1 + 0.03 * Math.sin(lf / 8)));
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.15, 1.0, 2.3], look: [0.1, 0.82, -0.6], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, -0.6];
      overlay = all(tint("#ffb060", 0.05), line("60 YIL", 330, ACC, 170));
      break;
    }
    case "y1948": {
      A.push({ id: "young", pos: [VX, 0, -0.8], st: st(61, { face: "happy", arms: "hold", blush: true }) });
      FX.push({ kind: "hearts", pos: [VX + 0.5, 2.3, -0.7], size: 0.6, t: X.span(f, sh.f0 + 10, sh.f1) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 0.3, 1.6, 3.6], look: [VX + 0.3, 1.4, -1], fov: 44 }, { f: sh.f1, pos: [VX + 0.3, 1.55, 3.0], look: [VX + 0.3, 1.35, -1], fov: 44 }]);
      light = "golden"; focusPt = [VX, 0, -1];
      overlay = all(yearCounter(1948, X.span(f, sh.f0, sh.f0 + 8)), card("Huang Yijun · Çin", "31 yaşında hamile kaldı"));
      break;
    }
    case "ectopic": {
      const dead = sw(8); // "yaşayamadı"
      R.spark.scale.setScalar(Math.max(0.001, 1 - X.span(f, dead, dead + 18)));
      A.push({ id: "doc", pos: [BX + 1.0, 0, 0.2], st: st(11, { face: f > dead ? "sad" : "neutral", arms: "point" }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.2, 2.0, 4.8], look: [BX + 0.1, 1.9, -1], fov: 46 }, { f: sh.f1, pos: [BX + 0.15, 2.05, 4.2], look: [BX + 0.1, 1.95, -1], fov: 46 }]);
      focusPt = [BX, 0, -1];
      overlay = card("Karın içi gebelik", "bebek yaşayamadı");
      break;
    }
    case "money": {
      A.push({ id: "young", pos: [MX + 0.55, 0, 0.3], st: st(61, { face: "sad", arms: "hang" }) });
      put(R.wallet, MX - 0.45, 0.02, 0.6, 0.3, 1.2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 1.7, 4.4], look: [MX, 1.5, -0.6], fov: 46 }, { f: sh.f1, pos: [MX, 1.65, 3.8], look: [MX, 1.45, -0.6], fov: 46 }]);
      light = "day"; focusPt = [MX, 0, 0];
      overlay = all(line("PARA: 0", 620, "#ff6a5a", 110, X.span(f, sh.f0 + 2, sh.f0 + 8)), card("Ameliyat parası yoktu", "hastane kapısı kapalı kaldı"));
      break;
    }
    case "calc": {
      const kp = sw(5), tc = sw(8); // "kireçle", "taşa"
      R.cRings.forEach((r, i) => { const g = X.easeOut(X.span(f, kp + i * 6, kp + 18 + i * 6)); if (g > 0) { r.visible = true; r.position.set(CX, 2.0, -0.4); r.rotation.set(0.4 * i, 0.6 * i, 0); r.scale.setScalar(Math.max(0.001, 0.75 + 0.2 * g)); } });
      const sToS = X.smooth(X.span(f, tc - 4, tc + 12));
      if (sToS > 0) { R.cStone.visible = true; R.cStone.position.set(CX, 2.0, -0.4); R.cStone.scale.set(1, 1.3, 0.9).multiplyScalar(0.5 + 0.5 * sToS); }
      if (sToS >= 1) R.cEgg.visible = false;
      R.cEgg.rotation.y = f / 60; R.cStone.rotation.y = f / 60;
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX, 2.0, 3.6], look: [CX, 2.0, -0.4], fov: 44 }, { f: sh.f1, pos: [CX, 2.0, 2.9], look: [CX, 2.0, -0.4], fov: 44 }]);
      light = "day"; focusPt = [CX, 0, -0.4];
      if (f >= tc && f < tc + 12) FX.push({ kind: "sparkle", pos: [CX + 0.3, 2.5, -0.1], size: 0.6, t: (f - tc) / 12 });
      overlay = card("Lithopedion", "\"taş bebek\" — vücudun savunması");
      break;
    }
    case "years": {
      const p = X.span(f, sh.f0 + 3, sh.f1 - 6), y = Math.round(1948 + 60 * p);
      const who = p < 0.35 ? "young" : p < 0.7 ? "mid" : "old";
      A.push({ id: who, pos: [VX - 0.2, 0, -1.6], st: st(61, { face: p > 0.7 ? "happy" : "neutral", arms: p < 0.7 ? "reach" : "hip", phase: f / 20 }) });
      if (p > 0.7) for (let i = 0; i < 2; i++) A.push({ id: "kid" + i, pos: [VX + 0.5 + i * 0.6, 0, -1.0 + i * 0.3], st: st(70 + i * 4, { face: "laugh", arms: i ? "wave" : "up", phase: f / 15 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX + 0.3, 1.7, 3.0], look: [VX + 0.2, 1.3, -1.6], fov: 48 }, { f: sh.f1, pos: [VX + 0.35, 1.7, 2.6], look: [VX + 0.25, 1.3, -1.6], fov: 48 }]);
      light = ["golden", "day", Math.abs(Math.sin(p * 6))]; focusPt = [VX, 0, -1.4];
      overlay = all(yearCounter(y), card("60 yıl", "köyde, tarlada, torunlarıyla"));
      break;
    }
    case "removal": {
      const out = sw(5); // "çıkardı"
      A.push({ id: "doc2", pos: [OX - 0.75, 0, -1.4], st: st(17, { face: "determined", arms: "hold" }) });
      A.push({ id: "doc3", pos: [OX + 0.75, 0, -1.4], st: st(23, { face: "determined", arms: "hold" }) });
      const up = X.back(X.span(f, out - 4, out + 12));
      if (up > 0) { put(R.oEgg, OX, X.lerp(0.9, 1.7, up), -0.4, f / 40, 1); R.oEgg.scale.set(1, 1.3, 0.9); FX.push({ kind: "sparkle", pos: [OX + 0.25, 1.95, -0.3], size: 0.5, t: t / 12 }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX, 1.9, 3.6], look: [OX, 1.5, -0.6], fov: 46 }, { f: sh.f1, pos: [OX, 1.85, 3.1], look: [OX, 1.5, -0.6], fov: 46 }]);
      focusPt = [OX, 0, -0.6]; light = "interior";
      overlay = all(line("2009", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 6)), line("92 YAŞ", 470, "#ffffff", 90, X.span(f, sh.f0 + 4, sh.f0 + 10)));
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.dots.forEach((d, i) => { const s = X.back(X.span(f, sh.f0 + 4 + i * 4, sh.f0 + 12 + i * 4)); d.visible = s > 0.01; d.scale.setScalar(Math.max(0.001, s * (1 + 0.2 * Math.sin(f / 5 + i)))); });
        const n = Math.round(300 * X.easeOut(X.span(f, sh.f0 + 4, sh.f0 + 50)));
        cam = E.camAt(f, [{ f: sh.f0, pos: [WX, 3, 8.5], look: [WX, 3, -2], fov: 46 }, { f: LOOP, pos: [WX, 3, 7.4], look: [WX, 3, -2], fov: 46 }]);
        light = "day"; focusPt = [WX, 0, -2];
        overlay = all(line(`~${n} VAKA`, 330, ACC, 140), card("Tıp tarihinde", "bilinen yalnızca ~300 vaka"));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.15, 1.0, 2.3], look: [0.1, 0.82, -0.6], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.6];
        overlay = all(tint("#ffb060", 0.05), line("60 YIL", 330, ACC, 170, back));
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
