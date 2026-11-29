// Yabancı el sendromu — PMDARWIN (Barış anlatıcı sesi). Hastalıkla alay yok; karakter şaşkın, sempatik.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "name", "button", "door", "throat", "why", "brain", "notforeign", "end"];
const INKC = "#1a1030", ACC = "#c89aff", CARDBG = "rgba(26,16,48,.88)", SUBC = "#eadcff";
const BX = 100, HX = 200;
let R = {};

// karakter kartındaki el konumu (cast.js geometrisi; kart kameraya bakarken)
function handPos(pos, arms, side, h = 2.2) {
  const k = h / 1000, sx = 300 + side * 150 * 0.44, sy = 468;
  const A = arms[side < 0 ? 0 : 1], r = (d) => (d * Math.PI) / 180;
  const ex = sx + side * 112 * Math.sin(r(A[0])), ey = sy + 112 * Math.cos(r(A[0]));
  const hx = ex + side * 100 * Math.sin(r(A[0] + A[1])), hy = ey + 100 * Math.cos(r(A[0] + A[1]));
  return [pos[0] + (hx - 300) * k, pos[1] + 0.975 * h - hy * k, pos[2] + 0.04];
}
function makeHand(E, col = "#c89aff") {
  const g = E.group(null, [0, -50, 0]); const m = E.mat(col, { emissive: "#7a3ad0", glow: 0.6 });
  const palm = E.sphere(0.22, m, [0, 0, 0], { parent: g, seg: 20 }); palm.scale.set(1, 1.1, 0.45);
  g.userData.f = [];
  for (let i = 0; i < 4; i++) { const fg = E.group(g, [-0.15 + i * 0.1, 0.2, 0]); E.cyl(0.042, 0.04, 0.26, m, [0, 0, 0], { parent: fg, seg: 10 }); E.sphere(0.042, m, [0, 0.26, 0], { parent: fg, seg: 8 }); g.userData.f.push(fg); }
  const th = E.group(g, [0.2, -0.02, 0]); E.cyl(0.045, 0.045, 0.2, m, [0, 0, 0], { parent: th, seg: 10 }); th.rotation.z = -0.9; g.userData.f.push(th);
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.planks("#c9a070"), 400, 0.3);
  // ---- daire (x=0) ----
  S.room({ x: 0, w: 8, d: 6, h: 3.2, wall: T.wallpaper("#e8e0f0", "#ddd2ea", "stripe"), floor: T.planks("#c9a070"), window: true, door: false });
  S.counter(1.6, -2.4, { w: 2.6, col: "#6a7aa0" }); S.shelf(-2.8, -2.7, {});
  S.hangLamp(0.2, 3.1, -0.6, { col: "#7a5ac9", i: 4 });
  R.cup = E.group(null, [0, -50, 0]); E.cyl(0.07, 0.06, 0.14, E.mat("#ffffff"), [0, 0, 0], { parent: R.cup, seg: 14 }); E.cyl(0.06, 0.06, 0.01, E.mat("#6a3a1a"), [0, 0.13, 0], { parent: R.cup, seg: 14 });
  R.glow = E.sphere(0.085, E.mat("#d8b0ff", { emissive: "#a060ff", glow: 1.4, transparent: true, opacity: 0.55 }), [0, -50, 0], { seg: 14 }); R.glow.userData.noink = true; R.glow.castShadow = false;
  // ayna (x=-2.2 duvarında) — sahne x=10'da ayrı köşe
  E.box(2.2, 2.4, 0.08, E.mat("#d8c8a0"), [10, 0.3, -2.0]);
  E.plane(1.9, 2.1, E.mat("#bcd8e8"), [10, 1.5, -1.95], { noShadow: true });
  E.plane(6, 3.2, E.mat("#ffffff", { map: T.wallpaper("#e8e0f0", "#ddd2ea", "stripe") }), [10, 1.6, -2.05], { noShadow: true });
  // kapı (x=20)
  E.box(6, 3.2, 0.2, E.mat("#e8e0f0", { map: T.plaster("#e8e0f0") }), [17.6, 0, -1.2]); E.box(6, 3.2, 0.2, E.mat("#e8e0f0", { map: T.plaster("#e8e0f0") }), [22.4, 0, -1.2]);
  E.box(1.2, 0.6, 0.2, E.mat("#e8e0f0"), [20, 2.6, -1.2]);
  R.door = E.group(null, [19.4, 0, -1.15]); E.box(1.2, 2.55, 0.07, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [0.6, 0, 0], { parent: R.door }); E.sphere(0.05, E.mat("#e8c45a"), [1.05, 1.2, 0.07], { parent: R.door });
  E.box(10, 0.1, 6, E.mat("#cfe0f0"), [20, -0.09, -5]);
  S.tree(20, -6, { s: 1.2 });
  // ---- beyin şeması (x=BX) ----
  const neu = E.THREE ? (() => { const c = document.createElement("canvas"); c.width = 1024; c.height = 768; const g = c.getContext("2d"); g.fillStyle = "#1c1440"; g.fillRect(0, 0, 1024, 768);
    let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); const P = []; for (let i = 0; i < 70; i++) P.push([rnd() * 1024, rnd() * 768]);
    g.lineWidth = 3; P.forEach(([x, y], i) => { const [x2, y2] = P[(i * 7 + 3) % P.length]; if (Math.hypot(x2 - x, y2 - y) < 300) { g.strokeStyle = "rgba(160,120,255,.35)"; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); } });
    P.forEach(([x, y], i) => { g.fillStyle = i % 3 ? "rgba(200,160,255,.8)" : "rgba(120,180,255,.8)"; g.beginPath(); g.arc(x, y, 5 + (i % 4) * 2, 0, 7); g.fill(); });
    const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; })() : null;
  E.box(10, 8, 0.2, E.mat("#1c1440"), [BX, 0, -2.0]);
  E.plane(10, 7.5, E.mat("#ffffff", { map: neu }), [BX, 3.4, -1.88], { noShadow: true });
  E.box(10, 0.04, 8, E.mat("#241a50"), [BX, 0, 1.5]);
  R.hemi = [];
  for (const sx of [-1, 1]) { const g = E.group(null, [BX + sx * 0.58, 2.5, -0.8]); const s = E.sphere(0.62, E.mat(sx < 0 ? "#b08aff" : "#7aa8ff", { emissive: sx < 0 ? "#5a2ab0" : "#2a5ab0", glow: 0.35 }), [0, 0, 0], { parent: g, seg: 28 }); s.scale.set(0.85, 1.0, 0.75);
    g.userData.eyes = []; for (const ex of [-0.17, 0.17]) { const e = E.sphere(0.08, E.mat("#ffffff"), [ex, 0.12, 0.45], { parent: g, seg: 12 }); E.sphere(0.04, E.mat("#1a1030"), [ex, 0.12, 0.52], { parent: g, seg: 8 }); g.userData.eyes.push(e); }
    R.hemi.push(g); }
  R.bridge = E.cyl(0.08, 0.08, 0.5, E.mat("#ffe27a", { emissive: "#ffc23a", glow: 1.4 }), [BX, 2.5, -0.75], { seg: 12, center: true }); R.bridge.rotation.z = Math.PI / 2;
  R.tag = E.label(T.sign("YABANCI", { bg: "#ffe9a8", fg: "#a02020", size: 160 }), 0.9, 0.34, [BX + 0.58, 3.4, -0.35]);
  R.bigHand = makeHand(E);
  // ---- karakterler ----
  const me = { skin: "#f2cfae", hair: "part", hairCol: "#5a3a20", shirt: "#4a8ad0", pants: "#3b3f52", buttons: "#f4efe4", seed: 8 };
  E.actor("me", me); E.actor("meR", me);
}

const qMark = (s) => (g, w) => { if (s <= 0.01) return; const k = w / 1080; g.save(); g.translate(540 * k, 700 * k); g.scale(s, s); g.font = `900 ${420 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText("?", 0, 0); g.fillStyle = ACC; g.fillText("?", 0, 0); g.restore(); };
const arrowsLR = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.lineWidth = 14 * k; g.lineCap = "round";
  for (const [x0, x1, col] of [[400, 160, "#c89aff"], [680, 920, "#7aa8ff"]]) { g.strokeStyle = col; g.fillStyle = col; g.beginPath(); g.moveTo(x0 * k, 1000 * k); g.quadraticCurveTo(((x0 + x1) / 2) * k, 1060 * k, x1 * k, 1200 * k); g.stroke();
    g.beginPath(); g.arc(x1 * k, 1200 * k, 22 * k, 0, 7); g.fill(); }
  g.restore(); };

function reset() { hide(R.cup, R.glow, R.bigHand); R.hemi.forEach((h, i) => { h.position.set(BX + (i ? 0.58 : -0.58), 2.5, -0.8); h.rotation.set(0, 0, 0); h.scale.setScalar(1.15); }); R.bridge.visible = true; R.bridge.scale.set(1, 1, 1); R.tag.position.set(BX + 0.58, 3.4, -0.35); R.tag.rotation.set(0, 0, 0); R.tag.visible = false; R.door.rotation.set(0, 0, 0); }

const ME = [0.1, 0, -0.6];
const HOOK_CAM = { pos: [0.15, 1.55, 2.4], look: [0.1, 1.35, -0.6], fov: 44 };
function glowAt(f, p) { put(R.glow, p[0], p[1], p[2] + 0.02, 0, 1 + 0.12 * Math.sin(f / 4)); }
function hookScene(E, lf, A, FX) {
  const push = 0.5 + 0.5 * Math.sin(lf / 14 - Math.PI / 2); // 0..1, kare 0'da 0
  const arms = [[20 + 6 * push, -140 + 10 * push], [-10, 120]];
  A.push({ id: "me", pos: ME, st: { face: "shock", arms, look: -0.6, blink: 0, bob: 0, tilt: 0, headTilt: -4 } });
  const hr = handPos(ME, arms, 1), hl = handPos(ME, arms, -1);
  put(R.cup, hr[0] - 0.02 - 0.05 * push, hr[1] + 0.02, hr[2] + 0.05, 0, 1.2); R.cup.rotation.z = 0.25 * push;
  glowAt(lf, hl);
  FX.push({ kind: "sparkle", pos: [hl[0], hl[1] + 0.1, hl[2] + 0.1], size: 0.35, t: (((lf % 30) + 30) % 30) / 30 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.15, 1.5, 2.15], look: [0.1, 1.32, -0.6], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, -0.6]; dof = { focus: [0.1, 1.4, -0.6], amount: 3 };
      overlay = line("BU EL BENİM Mİ?", 330, ACC, 130);
      break;
    }
    case "name": {
      put(R.bigHand, 0.1, 1.3, 0.4, 0, 0.9); R.bigHand.rotation.set(0.1, 0.2 * Math.sin(f / 20), 0.1 * Math.sin(f / 15));
      R.bigHand.userData.f.forEach((fg, i) => (fg.rotation.x = 0.4 * Math.sin(f / 5 + i * 1.2)));
      FX.push({ kind: "sparkle", pos: [0.35, 1.9, 0.6], size: 0.6, t: t / 14 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.5, 3.2], look: [0.1, 1.5, 0.4], fov: 44 }, { f: sh.f1, pos: [0.1, 1.5, 2.9], look: [0.1, 1.5, 0.4], fov: 44 }]);
      dof = { focus: [0.1, 1.5, 0.4], amount: 5 }; focusPt = [0, 0, 0];
      overlay = all(tint("#3a1a6a", 0.15), line("YABANCI EL", 330, ACC, 150, X.span(f, sh.f0, sh.f0 + 8)), line("SENDROMU", 470, "#ffffff", 100, X.span(f, sh.f0 + 4, sh.f0 + 12)));
      break;
    }
    case "button": {
      const cyc = Math.floor((f - sh.f0) / 18) % 2; // 0: sağ el ilikler, 1: sol el açar
      const arms = cyc ? [[30, 120], [20, 70]] : [[12, 8], [26, 140]];
      const P = [10.55, 0, -0.4];
      const P2 = [10.0, 0, -0.9];
      A.push({ id: "me", pos: P2, st: st(8, { face: cyc ? "shock" : "determined", arms: cyc ? [[30, 120], [10, 4]] : [[10, 4], [26, 140]] }) });
      if (cyc) glowAt(f, handPos(P2, [[30, 120], [10, 4]], -1));
      if ((f - sh.f0) % 18 === 2) FX.push({ kind: "burst", pos: [10.0, 1.45, -0.6], size: 0.3, opt: { text: "" } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [10.0, 1.6, 2.4], look: [10.0, 1.4, -0.9], fov: 44 }, { f: sh.f1, pos: [10.0, 1.6, 2.1], look: [10.0, 1.4, -0.9], fov: 44 }]);
      focusPt = [10, 0, -1];
      overlay = card("Bir el ilikler", "diğeri hemen açar");
      break;
    }
    case "door": {
      const sw2 = sw(4); // "öteki"
      const open = X.smooth(X.span(f, sh.f0 + 2, sh.f0 + 14)) * (1 - X.smooth(X.span(f, sw2, sw2 + 10)));
      R.door.rotation.y = -1.3 * open;
      const arms = f < sw2 ? [[10, 4], [70, 10]] : [[70, 10], [10, 4]];
      const P = [20.1, 0, -0.3];
      A.push({ id: "me", pos: P, st: st(8, { face: f < sw2 ? "neutral" : "scared", arms }) });
      glowAt(f, handPos(P, [[70, 10], [10, 4]], -1));
      if (f >= sw2 + 8 && f < sw2 + 16) FX.push({ kind: "burst", pos: [19.85, 1.6, -0.9], size: 0.6 * X.back(X.span(f, sw2 + 8, sw2 + 14)), opt: { text: "KÜT", size: 90 } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [20.3, 1.6, 3.0], look: [20.0, 1.3, -1], fov: 46 }, { f: sh.f1, pos: [20.3, 1.6, 2.6], look: [20.0, 1.3, -1], fov: 46 }]);
      shake(sw2 + 8, 0.04, 8); focusPt = [20, 0, -0.5];
      break;
    }
    case "throat": {
      const rise = X.smooth(X.span(f, sh.f0 + 4, sw(4))); // "boğazını"
      const stop = X.smooth(X.span(f, sw(4), sw(4) + 8));
      const arms = [[X.lerp(10, 38, rise), X.lerp(4, 120 - 12 * stop, rise)], [X.lerp(10, 20, stop), X.lerp(4, -150 * stop + 80 * (1 - stop) * 0, stop)]];
      A.push({ id: "me", pos: ME, st: st(8, { face: "nervous", arms, sweat: stop > 0.5 }) });
      const hl = handPos(ME, arms, -1); glowAt(f, hl);
      if (stop > 0.5) FX.push({ kind: "exclaim", pos: [0.65, 2.3, -0.5], size: 0.35 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.6, 2.8], look: [0.1, 1.4, -0.6], fov: 44 }, { f: sh.f1, pos: [0.15, 1.6, 2.4], look: [0.1, 1.45, -0.6], fov: 44 }]);
      shake(sw(4) + 2, 0.03, 10); focusPt = [0, 0, -0.6];
      overlay = card("Vaka raporları", "el kişinin kendisine yöneldi");
      break;
    }
    case "why": {
      A.push({ id: "me", pos: ME, st: st(8, { face: "think", arms: "chin" }) });
      const dive = X.easeIn(X.span(f, sh.f0 + 8, sh.f1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.6, 2.6], look: [0.1, 1.5, -0.6], fov: 44 }, { f: sh.f1, pos: [0.1, 1.85, -0.1], look: [0.1, 1.85, -0.6], fov: 50 }]);
      focusPt = [0, 0, -0.6];
      overlay = all(qMark(X.back(X.span(f, sh.f0, sh.f0 + 12)) * (1 - 0.4 * dive)), tint("#1c1440", dive * 0.8));
      break;
    }
    case "brain": {
      const crack = sw(5); // "hasar"
      const c = X.span(f, crack - 2, crack + 8);
      R.bridge.scale.set(1, Math.max(0.001, 1 - 0.6 * c), 1);
      R.hemi[0].position.x = BX - 0.58 - 0.12 * c; R.hemi[1].position.x = BX + 0.58 + 0.12 * c;
      if (f >= crack - 2 && f < crack + 14) FX.push({ kind: "burst", pos: [BX, 2.5, -0.5], size: 0.6 * X.back(X.span(f, crack - 2, crack + 4)), opt: { text: "ÇAT", size: 90, col: "#ffe27a" } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.3, 6.0], look: [BX, 2.1, -0.8], fov: 46 }, { f: sh.f1, pos: [BX, 2.3, 5.6], look: [BX, 2.1, -0.8], fov: 46 }]);
      light = "day"; focusPt = [BX, 0, -0.8];
      if (f >= crack - 2 && f < crack + 4) flash = 0.3;
      overlay = all(tint("#1c1440", 0.1), card("Korpus kallozum", "iki yarıküreyi bağlayan köprü"), arrowsLR(X.span(f, sw(9), sw(9) + 8))); // "habersiz"
      break;
    }
    case "notforeign": {
      R.hemi[0].position.x = BX - 0.7; R.hemi[1].position.x = BX + 0.7; R.bridge.scale.set(1, 0.4, 1);
      R.hemi[0].rotation.y = 0.5; R.hemi[1].rotation.y = -0.5;
      const fall = X.easeIn(X.span(f, sw(4), sw(4) + 14)); // "yabancı"... düşer
      R.tag.visible = true; R.tag.position.set(BX + 0.7, X.lerp(3.4, 0.2, fall), -0.35 + 0.3 * fall); R.tag.rotation.z = 1.2 * fall;
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.4, 6.2], look: [BX, 2.2, -0.8], fov: 46 }, { f: sh.f1, pos: [BX, 2.4, 5.8], look: [BX, 2.2, -0.8], fov: 46 }]);
      light = "day"; focusPt = [BX, 0, -0.8];
      overlay = tint("#1c1440", 0.08);
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const j = X.smooth(X.span(f, sh.f0, sh.f0 + 20));
        R.hemi[0].position.x = BX - X.lerp(0.7, 0.5, j); R.hemi[1].position.x = BX + X.lerp(0.7, 0.5, j);
        R.bridge.scale.set(1, X.lerp(0.4, 1, j), 1);
        R.hemi.forEach((h) => h.scale.setScalar(1.15 + 0.05 * Math.sin(f / 5)));
        FX.push({ kind: "sparkle", pos: [BX, 3.1, -0.3], size: 1.0, t: t / 15 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.3, 5.8], look: [BX, 2.1, -0.8], fov: 46 }, { f: LOOP, pos: [BX, 2.3, 5.4], look: [BX, 2.1, -0.8], fov: 46 }]);
        light = "day"; focusPt = [BX, 0, -0.8];
        overlay = all(tint("#3a1a6a", 0.1), line("TEK BEYİN", 330, ACC, 150, X.span(f, sh.f0 + 4, sh.f0 + 12)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.15, 1.5, 2.15], look: [0.1, 1.32, -0.6], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.6]; dof = { focus: [0.1, 1.4, -0.6], amount: 3 * back };
        overlay = line("BU EL BENİM Mİ?", 330, ACC, 130, back);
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
