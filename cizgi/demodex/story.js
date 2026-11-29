// Yüz akarları (Demodex) — PMDARWIN (Barış anlatıcı sesi). İğrenç değil, merak uyandıran belgesel tonu.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "name", "size", "pore", "day", "night", "hormone", "everyone", "end"];
const INKC = "#1a1430", ACC = "#ffd36a", CARDBG = "rgba(26,20,48,.88)", SUBC = "#e8e0ff";
const NX = 100, PX = 200, MX = 300, BX = 400;
let R = {}, MOON = null;

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
function makeMite(E, s = 1) {
  const g = E.group(null, [0, -50, 0]); const m = E.mat("#f4e8cc", { transparent: true, opacity: 0.92, emissive: "#6a5a3a", glow: 0.15 });
  const b = E.cyl(0.09 * s, 0.05 * s, 0.6 * s, m, [0, 0, 0], { parent: g, seg: 12, center: true }); b.rotation.z = Math.PI / 2; b.position.x = -0.18 * s;
  E.sphere(0.05 * s, m, [-0.48 * s, 0, 0], { parent: g, seg: 10 });
  const head = E.sphere(0.1 * s, m, [0.14 * s, 0, 0], { parent: g, seg: 14 }); head.scale.set(1.2, 1, 1);
  E.sphere(0.04 * s, m, [0.26 * s, 0, 0], { parent: g, seg: 10 });
  for (let i = 0; i < 4; i++) E.cyl(0.004 * s, 0.004 * s, 0.4 * s, E.mat("#d8c8a8"), [-0.4 * s + i * 0.05 * s, 0, 0], { parent: g, seg: 4, center: true }).rotation.x = Math.PI / 2;
  g.userData.legs = [];
  for (let i = 0; i < 4; i++) for (const sz of [-1, 1]) { const l = E.cyl(0.015 * s, 0.012 * s, 0.12 * s, E.mat("#e8d8b8"), [0.12 * s - i * 0.06 * s, -0.06 * s, sz * 0.07 * s], { parent: g, seg: 6, center: true }); l.rotation.x = sz * 0.9; g.userData.legs.push(l); }
  g.userData.s = s;
  return g;
}
function wiggle(m, f, k = 1) { m.userData.legs.forEach((l, i) => (l.rotation.z = 0.5 * Math.sin(f / 3 * k + i * 1.3))); }

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  MOON = { ...L.night, sunI: 1.0, hemiI: 1.2, amb: 0.4, top: "#1a1a4a", bot: "#3a3a7a" };
  E.ground(T.planks("#6a5a7a"), 400, 0.3);
  // ---- dev yüz (x=0) ----
  const sk = E.mat("#f2c9a8");
  const face = E.sphere(2.2, sk, [0, 2.0, -2.6], { seg: 40 }); face.scale.set(1, 1.15, 0.6);
  for (const sx of [-1, 1]) { E.sphere(0.32, E.mat("#ffffff"), [sx * 0.75, 2.6, -1.35], { seg: 18 }); E.sphere(0.16, E.mat("#1d1622"), [sx * 0.72, 2.58, -1.06], { seg: 12 }); }
  const nose = E.sphere(0.35, E.mat("#ebb894"), [0, 2.05, -1.2], { seg: 18 }); nose.scale.set(0.9, 1.1, 1);
  for (const sx of [-1, 1]) { const ck = E.sphere(0.3, E.mat("#f4a8a0", { transparent: true, opacity: 0.6 }), [sx * 1.05, 1.85, -1.33], { seg: 14 }); ck.scale.set(1, 0.6, 0.2); ck.userData.noink = true; }
  for (let i = 0; i < 16; i++) E.sphere(0.02, E.mat("#d8a080"), [0.4 + (i % 4) * 0.18, 1.3 + Math.floor(i / 4) * 0.18, -1.24], { seg: 6 });
  R.glass = E.group(null, [0.8, 1.55, -0.95]);
  const ring = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.45, 0.05, 10, 40), E.mat("#2a2a3a")); E.add(ring, R.glass);
  const lens = E.cyl(0.44, 0.44, 0.02, E.mat("#e8f6ff", { transparent: true, opacity: 0.25 }), [0, 0, 0], { parent: R.glass, seg: 32, center: true }); lens.rotation.x = Math.PI / 2; lens.userData.noink = true;
  const hd = E.cyl(0.05, 0.06, 0.8, E.mat("#6b4428"), [0.55, -0.6, 0], { parent: R.glass, seg: 10, center: true }); hd.rotation.z = 0.7;
  R.hookMite = makeMite(E, 0.55);
  // ---- deri yüzeyi (x=NX) ----
  const skinTex = canvasTex(E, 512, 512, (g, w, h) => { g.fillStyle = "#f0c4a4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e0ac8c"; g.lineWidth = 4; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, i * 40 + 10); g.bezierCurveTo(150, i * 40 - 10, 300, i * 40 + 30, 512, i * 40); g.stroke(); } g.fillStyle = "#a8705a"; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(40 + (i * 97) % 470, 40 + (i * 61) % 450, 14, 10, 0, 0, 7); g.fill(); } });
  skinTex.wrapS = skinTex.wrapT = E.THREE.RepeatWrapping; skinTex.repeat.set(3, 3);
  E.plane(12, 12, E.mat("#ffffff", { map: skinTex }), [NX, 0.01, -2], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.box(14, 6, 0.2, E.mat("#2a1a3a"), [NX, 0, -7]);
  R.mites = []; for (let i = 0; i < 6; i++) R.mites.push(makeMite(E, 1));
  R.ruler = E.label(canvasTex(E, 1024, 160, (g, w, h) => { g.fillStyle = "#ffe9a8"; g.fillRect(0, 0, w, h); g.fillStyle = "#1a1430"; for (let i = 0; i <= 20; i++) g.fillRect(20 + i * 49, 0, 5, i % 5 ? 50 : 90); g.font = "900 54px CizgiFont, Nunito, sans-serif"; g.fillText("0", 14, 140); g.fillText("1 mm", 470, 140); }), 2.4, 0.38, [0, -50, 0]);
  R.lash = E.group(null, [0, -50, 0]); for (let i = 0; i < 6; i++) { const c = E.cyl(0.035 - i * 0.004, 0.04 - i * 0.004, 0.5, E.mat("#2a1d16"), [0, i * 0.45, 0], { parent: R.lash, seg: 8 }); c.rotation.z = -0.1 * i; c.position.x = 0.03 * i * i; }
  // ---- deri kesiti (x=PX) ----
  E.box(8, 2.2, 1, E.mat("#f6c8b0"), [PX, -0.4, -1.2]);
  E.box(8, 0.5, 1, E.mat("#f0b8a0"), [PX, 1.8, -1.2]);
  E.box(8, 0.12, 1, E.mat("#e8a890"), [PX, 2.3, -1.2]);
  E.box(8, 3, 0.2, E.mat("#e89a8a"), [PX, -0.4, -1.75]);
  for (const px of [-1.4, 0, 1.4]) E.box(0.5, 1.9, 1.02, E.mat("#8a4a4a"), [PX + px, 0.5, -1.2]);
  R.sebum = []; for (let i = 0; i < 6; i++) R.sebum.push(E.sphere(0.09, E.mat("#ffc94a", { emissive: "#c88a00", glow: 0.6 }), [PX - 1.4 + (i % 3) * 1.4, 0.75 + Math.floor(i / 3) * 0.5, -0.6], { seg: 12 }));
  R.pmites = []; for (let i = 0; i < 6; i++) R.pmites.push(makeMite(E, 0.9));
  R.moon = E.sphere(0.6, E.mat("#fff4c8", { emissive: "#ffe8a0", glow: 1.4 }), [PX + 1.8, 4.6, -3], { seg: 20 });
  R.horm = []; for (let i = 0; i < 10; i++) R.horm.push(E.sphere(0.05, E.mat("#d8c0ff", { emissive: "#a080ff", glow: 1.6 }), [0, -50, 0], { seg: 8 }));
  // ---- dünya (x=MX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#2a5a8a"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0c890"; g.strokeStyle = "#1a1430"; g.lineWidth = 8;
    const blob = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
    blob([[80, 300], [300, 240], [380, 330], [300, 460], [220, 470], [120, 420]]); blob([[260, 520], [360, 540], [340, 760], [280, 800], [250, 640]]);
    blob([[470, 280], [600, 250], [610, 340], [520, 380], [460, 340]]); blob([[480, 420], [620, 400], [650, 560], [580, 720], [520, 640], [470, 520]]);
    blob([[620, 240], [900, 230], [940, 380], [820, 470], [680, 420], [620, 340]]); blob([[820, 640], [940, 630], [950, 720], [840, 740]]);
  }) }), [MX, 3, -2], { noShadow: true });
  R.people = []; const pp = [[-1.8, 3.8], [-1.2, 3.5], [-0.6, 2.2], [-1.4, 1.6], [0.2, 3.9], [0.4, 2.6], [0.8, 1.8], [1.4, 3.9], [2.0, 3.6], [2.2, 1.3], [-0.2, 4.2], [1.0, 3.2]];
  pp.forEach(([x, y]) => { const g = E.group(null, [MX + x, y, -1.9]); E.sphere(0.07, E.mat("#ffffff"), [0, 0.12, 0], { parent: g, seg: 10 }); const b = E.sphere(0.1, E.mat("#ffffff"), [0, -0.04, 0], { parent: g, seg: 10 }); b.scale.set(1, 0.9, 0.4); R.people.push(g); });
  // ---- yatak odası (x=BX) ----
  S.room({ x: BX, w: 5, d: 5, h: 3, wall: T.wallpaper("#3a3a6a", "#34345e", "dots"), floor: T.planks("#5a4a3a"), window: true, night: true, door: false });
  E.box(2.4, 0.5, 1.4, E.mat("#8a6a4a"), [BX, 0, -1.2]); E.box(2.4, 0.2, 1.4, E.mat("#e8e0f0"), [BX, 0.5, -1.2]);
  E.box(0.6, 0.15, 0.9, E.mat("#ffffff"), [BX - 0.85, 0.7, -1.2]);
  const blanket = E.box(1.5, 0.12, 1.45, E.mat("#6a5ac9"), [BX + 0.45, 0.62, -1.0]);
  R.dots = []; for (let i = 0; i < 6; i++) R.dots.push(E.sphere(0.02, E.mat("#fff4c8", { emissive: "#ffe8a0", glow: 2 }), [0, -50, 0], { seg: 6 }));
  // ---- karakter ----
  E.actor("me", { skin: "#f2cfae", hair: "short", hairCol: "#3a2a20", shirt: "#8a7ad0", pants: "#3b3f52", seed: 6 });
}

const ruler3 = (a) => line("0,3 MM", 330, ACC, 160, a);
function reset() { hide(R.mites, R.pmites, R.horm, R.dots, R.ruler, R.lash); R.hookMite.position.y = -50; R.people.forEach((p) => p.scale.setScalar(1)); R.sebum.forEach((s) => s.scale.setScalar(1)); }

const HOOK_CAM = { pos: [0.35, 2.0, 3.4], look: [0.35, 1.95, -1.5], fov: 44 };
function hookScene(E, lf) {
  R.glass.position.set(0.8, 1.55, -0.95); R.glass.rotation.set(0, -0.15, 0.05 * Math.sin(lf / 25));
  const m = R.hookMite; m.visible = true; m.position.set(0.78 + 0.08 * Math.sin(lf / 15), 1.55 + 0.04 * Math.sin(lf / 9), -1.08); m.rotation.set(0, 0.3, 0.6 + 0.2 * Math.sin(lf / 20)); m.scale.setScalar(1.3); wiggle(m, lf);
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  const poreMites = (depth, out) => R.pmites.forEach((m, i) => {
    const px = PX - 1.4 + (i % 3) * 1.4 + (i > 2 ? 0.12 : -0.12), y = X.lerp(1.0 - (i > 2 ? 0.35 : 0) - depth, 2.45, out);
    put(m, px + (out > 0.9 ? 0.4 * Math.sin(f / 25 + i) : 0), y, -0.55, 0, 1); m.rotation.set(0, out > 0.9 ? Math.sin(i) : 0, out > 0.9 ? 0.05 * Math.sin(f / 5 + i) : -Math.PI / 2); wiggle(m, f + i * 5);
  });

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.45, 1.9, 2.9], look: [0.45, 1.85, -1.5], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, -1.5]; dof = { focus: [0.8, 1.55, -1.0], amount: 2 };
      overlay = all(line("YÜZÜNDE", 330, ACC, 150), line("YAŞIYORLAR", 470, "#ffffff", 110));
      break;
    }
    case "name": {
      const m = R.mites[0]; put(m, NX + X.lerp(-0.6, 0.2, X.span(f, sh.f0, sh.f1)), 0.08, -1.0, 0.3, 1.6); wiggle(m, f, 1.4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [NX - 0.2, 1.4, 1.8], look: [NX - 0.2, 0.1, -1.0], fov: 44 }, { f: sh.f1, pos: [NX - 0.1, 1.3, 1.5], look: [NX - 0.1, 0.1, -1.0], fov: 44 }]);
      focusPt = [NX, 0, -1]; dof = { focus: [NX, 0.1, -1], amount: 3 };
      overlay = all(line("YÜZ AKARI", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 8)), card("Demodex folliculorum", "insan derisinde yaşayan akar"));
      break;
    }
    case "size": {
      const m = R.mites[0]; put(m, NX - 0.1, 0.08, -0.6, 0, 1); wiggle(m, f);
      R.ruler.visible = true; R.ruler.position.set(NX, 0.05, -0.15); R.ruler.rotation.set(-Math.PI / 2 + 0.25, 0, 0);
      R.lash.visible = true; R.lash.position.set(NX + 0.55, 0, -0.9); R.lash.rotation.set(0, 0, -0.5);
      cam = E.camAt(f, [{ f: sh.f0, pos: [NX + 0.1, 1.8, 1.9], look: [NX + 0.1, 0.2, -0.6], fov: 46 }, { f: sh.f1, pos: [NX + 0.1, 1.7, 1.7], look: [NX + 0.1, 0.2, -0.6], fov: 46 }]);
      focusPt = [NX, 0, -0.6];
      overlay = all(ruler3(X.span(f, sw(2) - 4, sw(2) + 4)), card("Kirpiğin yanında", "çıplak gözle görülmez"));
      break;
    }
    case "pore": case "day": case "night": case "hormone": {
      const nm = sh.name, isDay = nm === "day";
      let depth = 0, out = 0;
      if (isDay) depth = 0.4 * X.smooth(X.span(f, sh.f0, sh.f0 + 25));
      if (nm === "pore") R.sebum.forEach((s, i) => s.scale.setScalar(1 + 0.2 * Math.sin(f / 5 + i)));
      if (nm === "night") out = X.smooth(X.span(f, sw(3) - 4, sw(4) + 10)); // "sönünce" → "dışarı"
      if (nm === "hormone") out = 1;
      poreMites(depth, out);
      if (nm === "hormone") R.horm.forEach((h, i) => { const q = ((f - sh.f0) / 70 + i * 0.1) % 1; h.visible = true; h.position.set(X.lerp(PX + 1.6, PX - 1.5 + (i % 5) * 0.7, q), X.lerp(4.3, 2.5, q), -0.6); });
      const dark = nm === "night" ? X.smooth(X.span(f, sw(3) - 2, sw(3) + 4)) : (nm === "hormone" ? 1 : 0);
      const up = nm === "hormone" ? 1 : nm === "night" ? X.smooth(X.span(f, sw(3) - 4, sw(4) + 10)) : 0;
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX, 2.0, 3.9], look: [PX, 1.7, -1], fov: 48 }, { f: sh.f1, pos: [PX, 2.1, 3.4], look: [PX, 1.8, -1], fov: 48 }]);
      if (up > 0) { const tz = nm === "hormone" ? X.span(f, sh.f0, sh.f1) : 0; cam = { ...cam, pos: [PX, X.lerp(cam.pos[1], 3.2, up), X.lerp(cam.pos[2], 2.4 - 0.3 * tz, up)], look: [PX, X.lerp(cam.look[1], 2.25, up), -1] }; }
      light = dark > 0 ? ["day", MOON, dark] : "day"; focusPt = [PX, 0, -1];
      if (nm === "night" && f >= sw(3) - 2 && f < sw(3) + 2) flash = 0.2;
      if (nm === "pore") overlay = card("Gözenekte baş aşağı", "sebumla (deri yağı) beslenir");
      else if (isDay) overlay = all(tint("#fff0a0", 0.12), line("GÜNDÜZ", 330, ACC, 150, X.span(f, sh.f0, sh.f0 + 6)));
      else if (nm === "night") overlay = all(tint("#2a2a7a", 0.25 * dark), line("GECE", 330, "#c8d0ff", 150, dark));
      else overlay = all(tint("#2a2a7a", 0.25), card("Melatonin", "cildin akşam salgıladığı uyku hormonu"));
      break;
    }
    case "everyone": {
      R.people.forEach((p, i) => p.scale.setScalar(Math.max(0.001, X.back(X.span(f, sh.f0 + i * 2, sh.f0 + 8 + i * 2)))));
      if (f > sw(4)) FX.push({ kind: "check", pos: [MX + 1.6, 1.4, -1.6], size: 0.9 * X.back(X.span(f, sw(4), sw(4) + 8)) }); // "çoğu"
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX, 3, 8.5], look: [MX, 3, -2], fov: 46 }, { f: sh.f1, pos: [MX, 3, 7.6], look: [MX, 3, -2], fov: 46 }]);
      light = "day"; focusPt = [MX, 0, -2];
      overlay = all(line("NEREDEYSE HERKESTE", 330, ACC, 110, X.span(f, sh.f0, sh.f0 + 8)), card("Çoğu zaman zararsız", "yetişkinlerin çoğunda bulunur"));
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "me", pos: [BX - 1.15, 1.0, -1.2], roll: Math.PI / 2, blob: false, st: st(6, { face: "sleep", arms: "hang", blink: 0 }) });
        R.dots.forEach((d, i) => { d.visible = true; d.position.set(BX + 0.0 + 0.12 * Math.sin(i * 2 + f / 30), 1.05 + 0.1 * Math.cos(i * 1.7 + f / 25), -1.05); });
        FX.push({ kind: "zzz", pos: [BX - 0.5, 1.8, -1.0], size: 0.6, t: f / 30 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [BX - 0.1, 1.7, 1.8], look: [BX - 0.1, 1.0, -1.2], fov: 46 }, { f: LOOP, pos: [BX - 0.05, 1.55, 1.3], look: [BX - 0.05, 1.0, -1.2], fov: 46 }]);
        light = ["day", MOON, 0.55]; focusPt = [BX, 0, -1];
        overlay = all(tint("#2a2a7a", 0.15), card("Bu gece", "yüzünde yalnız değilsin"));
      } else {
        hookScene(E, f - (END - 1));
        cam = E.camAt(f, [{ f: LOOP, pos: [0.45, 1.9, 2.9], look: [0.45, 1.85, -1.5], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -1.5]; dof = { focus: [0.8, 1.55, -1.0], amount: 2 * back };
        overlay = all(line("YÜZÜNDE", 330, ACC, 150, back), line("YAŞIYORLAR", 470, "#ffffff", 110, back));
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
