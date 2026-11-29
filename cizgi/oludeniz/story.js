// Ölü Deniz — PMDARWIN (Barış anlatıcı sesi). "Bunu deneme" tonu.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "salty", "float", "danger", "facedown", "blood", "lung", "wide", "end"];
const INKC = "#2a1a10", ACC = "#ffffff", CARDBG = "rgba(30,40,44,.88)", SUBC = "#d8fff6";
const RED = "#e63946", GX = 100, BX = 200, LX = 300;
let R = {};

function crystal(E, s, col = "#f8fbff", glow = 0.15) {
  const m = new E.THREE.Mesh(new E.THREE.OctahedronGeometry(s, 0), E.mat(col, { emissive: "#cfe8f0", glow }));
  E.add(m); return m;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#e8d6b0"), 600, 0.25);
  S.mountains({ z: -150, col: "#b08a6a" }); S.hills({ z: -70, col: "#c8a07a" });
  // ---- kıyı + deniz (x=0) ----
  const wt = T.water("#5fd0d0").clone(); wt.needsUpdate = true; wt.repeat.set(16, 10); R.waterTex = wt;
  E.plane(80, 50, E.mat("#ffffff", { map: wt }), [0, 0.03, -26], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.plane(80, 1.6, E.mat("#f6f8f6"), [0, 0.035, -1.4], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 40; i++) { const c = crystal(E, 0.08 + (i % 4) * 0.05); c.position.set(-6 + (i * 0.73) % 12, 0.06, -0.8 - (i % 5) * 0.25); c.rotation.set(i, i * 2, 0); }
  for (let i = 0; i < 5; i++) E.sphere(1.2 + (i % 2), E.mat("#c8a07a"), [-12 + i * 6, 0, 4 + (i % 2) * 2], { scale: [1.4, 0.8, 1] });
  // ---- bardak masası (x=GX) ----
  S.table(GX, -0.6, { w: 2.2, d: 1.0, col: "#8a5a36" });
  E.box(6, 4, 0.2, E.mat("#f0e4cc", { map: T.plaster("#f0e4cc") }), [GX, 0, -2]);
  for (const [dx, c] of [[-0.5, "#9fd8f0"], [0.5, "#cfe8e0"]]) { const g = E.cyl(0.18, 0.15, 0.5, E.mat(c, { transparent: true, opacity: 0.7 }), [GX + dx, 0.95, -0.5], { seg: 20 }); }
  E.label(T.sign("OKYANUS\n%3,5", { bg: "#dff4ff", fg: "#1a4a6a", size: 130, h: 512 }), 0.75, 0.38, [GX - 0.5, 1.75, -0.6]);
  E.label(T.sign("ÖLÜ DENİZ\n%34", { bg: "#fff0f0", fg: "#a02020", size: 130, h: 512 }), 0.75, 0.38, [GX + 0.5, 1.75, -0.6]);
  R.gx = []; for (let i = 0; i < 12; i++) R.gx.push(crystal(E, 0.035 + (i % 3) * 0.01));
  // ---- kan damarı + terazi (x=BX) ----
  E.box(6, 5, 0.2, E.mat("#2a3a48"), [BX, 0, -1.5]);
  const v = E.cyl(0.35, 0.35, 4, E.mat("#f08080", { transparent: true, opacity: 0.55 }), [BX, 2.6, -0.8], { seg: 24, center: true }); v.rotation.z = Math.PI / 2; v.userData.noink = true;
  R.cells = []; for (let i = 0; i < 8; i++) { const c = E.sphere(0.1, E.mat("#e04a4a"), [0, -50, 0], { seg: 12 }); c.scale.set(1, 1, 0.4); R.cells.push(c); }
  R.bx = []; for (let i = 0; i < 10; i++) R.bx.push(crystal(E, 0.06));
  R.scale = E.group(null, [BX, 0.95, -0.6]);
  E.cyl(0.04, 0.05, 0.9, E.mat("#c9a24a"), [0, 0, 0], { parent: R.scale, seg: 8 });
  R.beam = E.group(R.scale, [0, 0.95, 0]);
  E.box(1.4, 0.05, 0.06, E.mat("#c9a24a"), [0, 0, 0], { parent: R.beam, center: true });
  R.pans = [];
  for (const sx of [-1, 1]) { const p = E.group(R.beam, [sx * 0.65, -0.3, 0]); E.cyl(0.22, 0.15, 0.06, E.mat("#e8c45a"), [0, 0, 0], { parent: p, seg: 16 }); E.cyl(0.008, 0.008, 0.3, E.mat("#8a6a3a"), [0, 0.03, 0], { parent: p, seg: 4 }); R.pans.push(p); }
  R.panSalt = crystal(E, 0.12);
  // ---- akciğer (x=LX) ----
  E.box(6, 5, 0.2, E.mat("#2a3a48"), [LX, 0, -1.5]);
  E.cyl(0.08, 0.08, 0.9, E.mat("#f4c4c4"), [LX, 2.7, -0.8], { seg: 10 });
  for (const sx of [-1, 1]) { const l = E.sphere(0.55, E.mat("#f6a8b0"), [LX + sx * 0.5, 2.1, -0.8], { seg: 24 }); l.scale.set(0.8, 1.25, 0.4); const b = E.cyl(0.05, 0.05, 0.45, E.mat("#f4c4c4"), [LX + sx * 0.2, 2.55, -0.7], { seg: 8, center: true }); b.rotation.z = sx * 0.9; }
  R.lx = []; for (let i = 0; i < 18; i++) R.lx.push(E.sphere(0.04, E.mat("#ffffff", { emissive: "#dfe8f0", glow: 0.4 }), [0, -50, 0], { seg: 8 }));
  // ---- son: dev tuz kristali ----
  R.big = crystal(E, 1.1, "#f8fbff", 0.35); R.big.position.y = -50;
  R.ring = new E.THREE.Mesh(new E.THREE.TorusGeometry(1.0, 0.06, 8, 40), E.mat(RED, { emissive: "#a01010", glow: 0.6 })); E.add(R.ring); R.ring.rotation.x = -Math.PI / 2; R.ring.position.y = -50;
  // ---- karakterler ----
  E.actor("me", { skin: "#f2cfae", hair: "short", hairCol: "#3a2a20", shirt: "#ff8a5a", pants: "#3b5f8a", seed: 4, glasses: false });
  E.actor("swim", { skin: "#f2cfae", hair: "short", hairCol: "#3a2a20", shirt: "#ff8a5a", pants: "#ff8a5a", shoes: "#f2cfae", seed: 4 });
  const cols = ["#3f8fd0", "#ffcf4a", "#5ad08a", "#c95ab0", "#ff6f61", "#7b5ac9"];
  for (let i = 0; i < 6; i++) E.actor("p" + i, { skin: ["#f6dcc0", "#c98f66", "#e9c3a0"][i % 3], hair: ["short", "bun", "long", "spiky"][i % 4], hairCol: ["#2a1d16", "#7a4a2a", "#c9a24a"][i % 3], shirt: cols[i], pants: cols[i], shoes: "#f2cfae", seed: 30 + i * 5 });
}

const warnTri = (x, y, s, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(s * k, s * k);
  g.beginPath(); g.moveTo(0, -60); g.lineTo(62, 50); g.lineTo(-62, 50); g.closePath(); g.fillStyle = RED; g.fill(); g.lineJoin = "round"; g.lineWidth = 10; g.strokeStyle = "#fff"; g.stroke();
  g.fillStyle = "#fff"; g.fillRect(-7, -25, 14, 48); g.beginPath(); g.arc(0, 36, 8, 0, 7); g.fill(); g.restore(); };
const downArrows = (a, f) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.strokeStyle = "#ffffff"; g.fillStyle = "#ffffff"; g.lineWidth = 14 * k; g.lineCap = "round";
  for (let i = 0; i < 3; i++) { const x = (360 + i * 180) * k, y0 = (520 + ((f * 4 + i * 30) % 60)) * k; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + 130 * k); g.stroke(); g.beginPath(); g.moveTo(x - 30 * k, y0 + 110 * k); g.lineTo(x, y0 + 150 * k); g.lineTo(x + 30 * k, y0 + 110 * k); g.fill(); }
  g.restore(); };

function reset() { hide(R.gx, R.cells, R.bx, R.lx, R.panSalt); R.big.position.y = -50; R.ring.position.y = -50; R.beam.rotation.set(0, 0, 0); }

const HOOK_CAM = { pos: [0.35, 1.75, 3.4], look: [0.25, 1.5, -0.5], fov: 44 };
function hookScene(E, lf, A) {
  const sip = 0.5 + 0.5 * Math.sin(lf / 18 - Math.PI / 2); // 0 → ağza yaklaşır
  A.push({ id: "me", pos: [0.1, 0, 0.2], st: { face: "think", arms: [[10, 4], [18 + 8 * sip, 112 + 25 * sip]], prop: { kind: "cup", col: "#e8efe8" }, blink: 0, bob: 0, tilt: 0, headTilt: 0, look: 0.5 } });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.waterTex.offset.set(f * 0.0008, f * 0.0005);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.35, 1.72, 3.0], look: [0.25, 1.5, -0.5], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, 0]; dof = { focus: [0.1, 1.5, 0.2], amount: 2 };
      overlay = line("BİR YUDUM?", 330, ACC, 150);
      break;
    }
    case "salty": {
      const x10 = sw(4); // "on"
      R.gx.forEach((c, i) => { const q = X.span(f, sh.f0 + 4 + i * 2, sh.f0 + 30 + i * 2); c.visible = q > 0; c.position.set(GX + 0.5 + 0.09 * Math.sin(i * 2.3), 0.97 + 0.42 * q, -0.5 + 0.08 * Math.cos(i * 1.7)); c.rotation.set(f / 20 + i, i, 0); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [GX, 1.65, 3.0], look: [GX, 1.3, -0.6], fov: 44 }, { f: sh.f1, pos: [GX, 1.6, 2.5], look: [GX, 1.3, -0.6], fov: 44 }]);
      light = "interior"; focusPt = [GX, 0, -0.5];
      overlay = line("x10", 330, RED, 190, 1, X.back(X.span(f, x10 - 3, x10 + 6)) || 0.001);
      if (f < x10 - 3) overlay = null;
      break;
    }
    case "float": case "danger": {
      const dng = sh.name === "danger";
      A.push({ id: "swim", pos: [-0.65, 0.2 + 0.04 * Math.sin(f / 15), -3.2], roll: Math.PI / 2, scale: 0.75, blob: false, st: st(4, { face: dng ? "nervous" : "happy", arms: "hold", prop: { kind: "paper" }, legs: "stand" }) });
      if (dng) { const r = X.back(X.span(f, sh.f0 + 4, sh.f0 + 16)); R.ring.position.set(-0.2, 0.06, -3.2); R.ring.scale.set(Math.max(0.001, r * (1.2 + 0.05 * Math.sin(f / 4))), Math.max(0.001, r * 1.2), Math.max(0.001, r)); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 2.4, 0.6], look: [0.1, 0.35, -3.2], fov: 46 }, { f: sh.f1, pos: [0.2, 2.2, 0.2], look: [0.1, 0.35, -3.2], fov: 46 }]);
      focusPt = [0, 0, -3]; light = dng ? ["day", "dramatic", 0.4] : "day";
      overlay = dng ? all(tint("#801010", 0.12), warnTri(540, 380, 1.3, X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)))) : card("Yoğunluk", "Ölü Deniz'de batılmaz");
      break;
    }
    case "facedown": {
      const turn = X.smooth(X.span(f, sh.f0, sw(1) + 4)); // "dönersen"
      const strug = Math.sin(f / 5) * 0.1 * X.span(f, sw(2), sw(2) + 10);
      A.push({ id: "swim", pos: [X.lerp(-0.65, 0.85, turn), 0.2 + strug * 0.5 - 0.08 * turn, -3.2], roll: X.lerp(Math.PI / 2, -Math.PI / 2 + 0.25, turn) + strug, scale: 0.75, blob: false, flip: turn > 0.5, st: st(4, { face: "scared", arms: turn > 0.5 ? "up" : "hold", legs: "walk", phase: f / 10 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 2.2, 0.2], look: [0.1, 0.35, -3.2], fov: 46 }, { f: sh.f1, pos: [0.3, 1.6, -0.6], look: [0.1, 0.3, -3.2], fov: 46 }]);
      shake(sw(2), 0.05, 20); focusPt = [0, 0, -3]; light = ["day", "dramatic", 0.4];
      overlay = all(tint("#801010", 0.1), downArrows(X.span(f, sw(2), sw(2) + 6), f), card("Ağır, tuzlu su", "başını kaldırmak çok zor"));
      break;
    }
    case "blood": {
      R.cells.forEach((c, i) => { c.visible = true; c.position.set(BX - 1.8 + ((f / 40 + i * 0.5) % 4), 2.6 + 0.12 * Math.sin(i * 2), -0.8); c.rotation.y = f / 10 + i; });
      const salt = X.span(f, sw(4), sw(4) + 30); // "kanındaki"
      R.bx.forEach((c, i) => { if (i / R.bx.length < salt) { c.visible = true; c.position.set(BX - 1.8 + ((f / 35 + i * 0.4 + 0.2) % 4), 2.6 + 0.15 * Math.cos(i * 3), -0.75); c.rotation.set(f / 15, i, 0); } });
      const tilt = 0.4 * X.smooth(X.span(f, sw(6), sw(6) + 20)); // "dengesini"
      R.beam.rotation.z = -tilt; R.pans.forEach((p, i) => (p.rotation.z = tilt));
      if (tilt > 0.05) { R.panSalt.visible = true; const p = R.pans[1].getWorldPosition(new E.THREE.Vector3()); R.panSalt.position.set(p.x, p.y + 0.12, p.z); R.panSalt.scale.setScalar(1); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.0, 5.8], look: [BX, 1.85, -0.8], fov: 46 }, { f: sh.f1, pos: [BX, 1.95, 5.2], look: [BX, 1.85, -0.8], fov: 46 }]);
      light = "day"; focusPt = [BX, 0, -0.8];
      overlay = card("Tuz dengesi bozulur", "birkaç yudum bile yeterli");
      break;
    }
    case "lung": {
      const fill = X.span(f, sh.f0 + 4, sw(2));
      R.lx.forEach((d, i) => { if (i / R.lx.length < fill) { d.visible = true; const sx = i % 2 ? 1 : -1; d.position.set(LX + sx * (0.5 + 0.25 * Math.sin(i * 1.3)), 1.7 + ((i * 0.37) % 0.9), -0.55); } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.2, 4.2], look: [LX, 2.1, -0.8], fov: 46 }, { f: sh.f1, pos: [LX, 2.2, 3.6], look: [LX, 2.1, -0.8], fov: 46 }]);
      light = "day"; focusPt = [LX, 0, -0.8];
      overlay = all(warnTri(840, 760, 1.2, X.back(X.span(f, sw(2), sw(2) + 8))), card("Akciğere kaçarsa", "ölümcül olabilir"));
      break;
    }
    case "wide": {
      for (let i = 0; i < 6; i++) A.push({ id: "p" + i, pos: [-2.4 + i * 1.0, 0.25 + 0.04 * Math.sin(f / 15 + i), -5 - (i % 3) * 2], roll: Math.PI / 2 * (i % 2 ? 1 : -1), blob: false, st: st(30 + i, { face: "happy", arms: "up" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 3.5, 3.5], look: [0, 0.3, -6], fov: 48 }, { f: sh.f1, pos: [0, 3.2, 2.8], look: [0, 0.3, -6], fov: 48 }]);
      focusPt = [0, 0, -6];
      overlay = all(line("BATMAZSIN…", 330, ACC, 130, X.span(f, sh.f0 + 2, sh.f0 + 10)), line("AMA", 470, RED, 120, X.span(f, sw(5) - 4, sw(5) + 2)));
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const g = X.back(X.span(f, sw(3) - 4, sw(3) + 10)); // "tuzda"
        R.big.position.set(0.2, 1.4, -1.6); R.big.rotation.set(0.3, f / 30, 0.2); R.big.scale.setScalar(Math.max(0.001, 0.3 + 0.7 * g));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 1.7, 3.4], look: [0.2, 1.4, -1.6], fov: 44 }, { f: LOOP, pos: [0.35, 1.75, 3.6], look: [0.25, 1.45, -1], fov: 44 }]);
        if (f >= sw(3)) FX.push({ kind: "sparkle", pos: [0.6, 2.0, -1.2], size: 0.8, t: (f - sw(3)) / 15 });
        overlay = all(line("SUDA DEĞİL", 330, ACC, 110, X.span(f, sh.f0, sh.f0 + 8) * (1 - X.span(f, sw(3) - 4, sw(3)))), line("TUZDA", 330, RED, 170, X.span(f, sw(3) - 4, sw(3))));
      } else {
        hookScene(E, f - (END - 1), A);
        const c = 1 - back; if (c > 0.01) { R.big.position.set(0.2, 1.4, -1.6 - 3 * back); R.big.rotation.set(0.3, f / 30, 0.2); R.big.scale.setScalar(c); }
        cam = E.camAt(f, [{ f: LOOP, pos: [0.35, 1.75, 3.6], look: [0.25, 1.45, -1], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        dof = { focus: [0.1, 1.5, 0.2], amount: 2 * back };
        overlay = all(line("TUZDA", 330, RED, 170, 1 - back), line("BİR YUDUM?", 330, ACC, 150, back));
      }
      focusPt = [0, 0, 0];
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
