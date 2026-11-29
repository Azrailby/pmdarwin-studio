// Hiroo Onoda — PMDARWIN (Barış anlatıcı sesi). Silah/kılıç YOK; temsilî karakterler.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "sent", "order", "y1945", "nobody", "leaflets", "hide", "y1974", "surrender"];
const INKC = "#1a1408", ACC = "#ffd36a", CARDBG = "rgba(30,26,14,.88)", SUBC = "#f4e8c8";
const MX = 100, OX = 200, CX = 300;
let R = {};

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
function mapTex(E) {
  return canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#3a7aa8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#e0c890"; g.strokeStyle = "#1a1408"; g.lineWidth = 8;
    const blob = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
    blob([[0, 0], [380, 0], [300, 200], [180, 420], [0, 520]]); // Asya kıyısı
    blob([[700, 120], [780, 90], [820, 160], [760, 300], [690, 320], [660, 250]]); // Japonya
    blob([[560, 560], [610, 540], [640, 640], [600, 760], [560, 700]]); // Filipinler
    blob([[620, 790], [690, 780], [680, 860], [610, 850]]);
    g.fillStyle = "#1a1408"; g.font = "900 48px CizgiFont, Nunito, sans-serif"; g.textAlign = "center";
    g.font = "900 40px CizgiFont, Nunito, sans-serif"; g.fillText("JAPONYA", 560, 220); g.fillText("FİLİPİNLER", 600, 500);
    g.strokeStyle = "#ffffff"; g.setLineDash([22, 18]); g.lineWidth = 8; g.beginPath(); g.moveTo(720, 300); g.quadraticCurveTo(680, 470, 560, 590); g.stroke();
  });
}
function makeBino(E) {
  const g = E.group(null, [0, -50, 0]); const m = E.mat("#2a2a24");
  for (const sx of [-1, 1]) { const c = E.cyl(0.045, 0.05, 0.16, m, [sx * 0.055, 0, 0], { parent: g, seg: 12, center: true }); c.rotation.x = Math.PI / 2; }
  E.box(0.06, 0.03, 0.05, m, [0, 0, 0], { parent: g, center: true });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#3f6a2a"), 600, 0.3);
  S.hills({ z: -60, col: "#2f5a2a" }); S.clouds({ y: 35 });
  // ---- orman (x=0, kanca + saklanma) ----
  for (let i = 0; i < 22; i++) S.tree(-9 + (i * 2.3) % 18, -4 - (i % 5) * 2.2, { type: i % 3 ? "palm" : "round", s: 1.2 + (i % 3) * 0.2, col: ["#2f6a2a", "#3f7a30", "#2a5a24"][i % 3] });
  R.leaves = []; for (let i = 0; i < 10; i++) { const l = E.sphere(0.45, E.mat(["#3f8a34", "#2f7a2a", "#4a9a3a"][i % 3]), [0, -50, 0], { seg: 12 }); l.scale.set(1.6, 0.18, 0.7); R.leaves.push(l); }
  for (let i = 0; i < 12; i++) S.bush(-5 + i * 0.9, -2.6 - (i % 2) * 0.6, 1.0 + (i % 3) * 0.2, ["#2f6a2a", "#3f7a30"][i % 2]);
  R.bino = makeBino(E);
  R.pack = E.box(0.4, 0.45, 0.22, E.mat("#6a5a3a", { map: T.planks("#6a5a3a", 3) }), [0, -50, 0]);
  R.flag = E.box(0.35, 0.08, 0.25, E.mat("#f4efe4"), [0, -50, 0]);
  // ---- harita (x=MX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: mapTex(E) }), [MX, 3, -2], { noShadow: true });
  R.lubang = E.sphere(0.12, E.mat("#ff4a4a", { emissive: "#ff2020", glow: 1.5 }), [MX + 0.16, 2.48, -1.9], { seg: 14 });
  R.boat = S.boat(0, 0, { s: 0.06, col: "#6a4a2a" }); R.boat.position.y = -50;
  // ---- karargâh (x=OX) ----
  S.room({ x: OX, w: 6, d: 5, h: 3.2, wall: T.plaster("#c8b88a"), floor: T.planks("#8a6a3a"), window: true, door: false });
  S.desk(OX - 0.4, -1.6, {}); S.frame(OX + 1.5, 1.9, -2.45, { kind: "landscape" });
  // ---- şehir kutlaması (x=CX) ----
  S.street({ x: CX, z: 0, len: 60 }); S.row(CX - 20, CX + 20, -8, { seed: 7 });
  R.conf = []; const cc = ["#ff5a5a", "#ffd34a", "#5ad0ff", "#7aff7a", "#ff9ae0"]; for (let i = 0; i < 40; i++) R.conf.push(E.box(0.08, 0.02, 0.05, E.mat(cc[i % 5]), [0, -50, 0], { center: true }));
  // ---- bildiriler ----
  R.papers = []; for (let i = 0; i < 14; i++) { const p = E.plane(0.3, 0.4, E.mat("#f8f4e8", { side: E.THREE.DoubleSide }), [0, -50, 0], { noShadow: true }); R.papers.push(p); }
  // ---- karakterler ----
  const sol = { skin: "#e9c3a0", hair: "short", hairCol: "#1a1210", shirt: "#8a7a4a", pants: "#6a5e3a", shoes: "#3a2a1a", hat: "cap", hatCol: "#6a5e3a", belt: "#4a3a2a", seed: 44 };
  E.actor("sol", sol);
  E.actor("solB", { ...sol, beard: "#2a1d16", shirt: "#6a6a3a", pants: "#5a5030", seed: 44 });
  E.actor("cmd", { skin: "#e9c3a0", hair: "short", hairCol: "#1a1210", shirt: "#7a6a3a", jacket: "#6a5a2a", pants: "#5a4a2a", hat: "police", hatCol: "#5a5a2a", moustache: "#1a1210", seed: 12 });
  E.actor("cmdOld", { skin: "#e9c3a0", hair: "short", hairCol: "#d8d8d8", shirt: "#e8e8e8", jacket: "#3a3a44", tie: "#7a2a2a", pants: "#3a3a44", hat: "fedora", hatCol: "#3a3a44", glasses: true, moustache: "#d8d8d8", seed: 12 });
  for (let i = 0; i < 5; i++) E.actor("c" + i, { skin: ["#f6dcc0", "#e9c3a0", "#c98f66"][i % 3], hair: ["short", "bun", "long"][i % 3], hairCol: "#2a1d16", shirt: ["#d04a4a", "#4a8ad0", "#e8c45a", "#6ab06a", "#c06ad0"][i], pants: "#3b3f52", seed: 80 + i * 3 });
}

const bubble = (txt, x, y, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.ellipse(0, 0, 210 * k, 105 * k, 0, 0, 7); g.fill(); g.stroke();
  for (const [dx, dy, r] of [[-130, 130, 26], [-170, 180, 16]]) { g.beginPath(); g.arc(dx * k, dy * k, r * k, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = "#e63946"; g.font = `900 ${86 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 6 * k); g.restore(); };
const order = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(540 * k, 470 * k); g.rotate(-0.04);
  g.fillStyle = "#f8f0dc"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(-300 * k, -170 * k, 600 * k, 340 * k, 14 * k); g.fill(); g.stroke();
  g.fillStyle = "#9a9080"; for (let i = 0; i < 4; i++) g.fillRect(-250 * k, (-130 + i * 30) * k, (i === 3 ? 280 : 500) * k, 12 * k);
  g.restore(); };
const sepia = (a) => (g, w, h) => { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.globalCompositeOperation = "multiply"; g.fillStyle = "#e8c080"; g.fillRect(0, 0, w, h); g.restore(); };

function reset() { hide(R.leaves, R.bino, R.pack, R.flag, R.conf, R.papers); R.boat.position.y = -50; }

const HOOK_CAM = { pos: [0.25, 1.75, 2.9], look: [0.15, 1.6, -0.8], fov: 44 };
function leafFrame(lf) { // ön plan yaprakları (kadraj çerçevesi)
  const P = [[-0.75, 2.5, 0.6, 0.6], [0.95, 2.35, 0.55, -0.5], [-0.8, 1.0, 0.7, 0.4], [1.0, 0.95, 0.6, -0.3], [-0.6, 2.9, 0.3, 0.9], [0.8, 2.95, 0.3, -0.9]];
  P.forEach(([x, y, z, r], i) => { const l = R.leaves[i]; l.visible = true; l.position.set(x, y + 0.02 * Math.sin(lf / 20 + i), z); l.rotation.set(0.3, 0.2 * i, r + 0.04 * Math.sin(lf / 25 + i)); l.scale.set(1.6, 0.18, 0.7); });
}
function hookScene(E, lf, A, who = "sol") {
  leafFrame(lf);
  A.push({ id: who, pos: [0.15, 0, -0.8], st: { face: "determined", arms: "chin", blink: 0, bob: 0, tilt: 0, headTilt: 0, look: 0.4 } });
  put(R.bino, 0.5, 1.22, -0.6, 0, 1.4); R.bino.rotation.set(0.2, -0.3, 0);
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const SEP = sepia(0.22);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.25, 1.72, 2.6], look: [0.15, 1.6, -0.8], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, -0.8]; dof = { focus: [0.15, 1.6, -0.8], amount: 3 };
      overlay = all(SEP, line("SAVAŞ BİTTİ", 330, ACC, 140), line("29 YIL", 470, "#ffffff", 90));
      break;
    }
    case "sent": {
      const p = X.smooth(X.span(f, sh.f0 + 6, sh.f1 - 6));
      R.boat.position.set(MX + X.lerp(1.2, 0.3, p), X.lerp(4.0, 2.6, p), -1.85); R.boat.rotation.set(Math.PI / 2, 0, 0.6);
      R.lubang.scale.setScalar(1 + 0.4 * Math.abs(Math.sin(f / 5)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.3, 3, 4.6], look: [MX + 0.3, 3, -2], fov: 46 }, { f: sh.f1, pos: [MX + 0.3, 2.6, 3.6], look: [MX + 0.3, 2.6, -2], fov: 46 }]);
      focusPt = [MX, 0, -2];
      overlay = all(SEP, line("1944", 330, ACC, 160, X.span(f, sw(5) - 4, sw(5) + 4)), card("Teğmen Hiroo Onoda", "Lubang Adası, Filipinler"));
      break;
    }
    case "order": {
      const giv = sw(2); // "Asla"
      A.push({ id: "cmd", pos: [OX - 0.6, 0, -1.0], st: st(12, { face: "determined", arms: f > giv - 10 ? "present" : "hip", prop: f > giv - 10 ? { kind: "paper" } : null }) });
      A.push({ id: "sol", pos: [OX + 0.65, 0, -0.7], st: st(44, { face: "determined", arms: [[10, 4], [150, 150]] }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX, 1.7, 3.6], look: [OX, 1.4, -1], fov: 46 }, { f: sh.f1, pos: [OX, 1.7, 3.2], look: [OX, 1.4, -1], fov: 46 }]);
      light = "interior"; focusPt = [OX, 0, -1];
      overlay = all(SEP, f >= giv - 4 ? order(X.span(f, giv - 4, giv)) : null, f >= giv - 4 ? stampTxt("TESLİM OLMA", 530, "#d02a2a", 100, X.span(f, giv, giv + 8)) : null);
      break;
    }
    case "y1945": {
      const cut = sw(3) - 2; // "bitti"
      if (f < cut + 10) {
        R.conf.forEach((c, i) => { const q = ((f * 0.02 + i * 0.137) % 1); c.visible = true; c.position.set(CX - 1.5 + (i * 0.37) % 3, 4 - q * 4, -1 - (i % 4) * 0.5); c.rotation.set(f / 7 + i, f / 9, i); });
        for (let i = 0; i < 5; i++) A.push({ id: "c" + i, pos: [CX - 1.4 + i * 0.7, 0, -1.6 - (i % 2) * 0.6], st: st(80 + i, { face: "laugh", arms: "cheer", legs: "walk", phase: f / 12 + i }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX, 1.9, 3.8], look: [CX, 1.6, -1.5], fov: 48 }, { f: cut + 10, pos: [CX, 1.9, 3.4], look: [CX, 1.6, -1.5], fov: 48 }]);
        focusPt = [CX, 0, -1.5];
      } else {
        leafFrame(f);
        A.push({ id: "sol", pos: [0.15, 0, -0.8], st: st(44, { face: "neutral", arms: "hang", look: -0.4 }) });
        cam = E.camAt(f, [{ f: cut + 10, pos: [0.2, 1.7, 3.2], look: [0.15, 1.5, -0.8], fov: 44 }, { f: sh.f1, pos: [0.2, 1.7, 3.0], look: [0.15, 1.5, -0.8], fov: 44 }]);
        focusPt = [0, 0, -0.8];
      }
      overlay = all(SEP, line("1945", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 6)), f >= cut + 10 ? card("Ormanda", "kimse ona haber veremedi") : null);
      break;
    }
    case "nobody": {
      leafFrame(f);
      A.push({ id: "sol", pos: [0.15, 0, -0.8], st: st(44, { face: "angry", arms: "cross", headTilt: 14 * Math.sin(f / 4) }) });
      for (let i = 0; i < 3; i++) FX.push({ kind: "question", pos: [-0.4 + i * 0.55, 2.55 + 0.1 * Math.sin(f / 8 + i), -0.6], size: 0.35 * X.back(X.span(f, sh.f0 + i * 5, sh.f0 + 8 + i * 5)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 1.75, 3.2], look: [0.15, 1.6, -0.8], fov: 44 }, { f: sh.f1, pos: [0.25, 1.75, 2.8], look: [0.15, 1.6, -0.8], fov: 44 }]);
      focusPt = [0, 0, -0.8];
      overlay = SEP;
      break;
    }
    case "leaflets": {
      const catchF = sw(1); // "bildirileri"
      R.papers.forEach((p, i) => { const q = ((f - sh.f0) * 0.012 + i * 0.071) % 1; p.visible = true; p.position.set(-1.2 + (i * 0.43) % 2.6 + 0.2 * Math.sin(f / 15 + i), 3.4 - q * 3.4, -1.5 + (i % 3) * 0.4); p.rotation.set(f / 12 + i, f / 17 + i * 2, 0); });
      const held = f > catchF;
      A.push({ id: "sol", pos: [0.15, 0, -0.8], st: st(44, { face: held ? "angry" : "think", arms: held ? "holdR" : "up", prop: held ? { kind: "paper" } : null }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 1.8, 3.6], look: [0.15, 1.7, -0.8], fov: 46 }, { f: sh.f1, pos: [0.25, 1.8, 3.2], look: [0.15, 1.7, -0.8], fov: 46 }]);
      focusPt = [0, 0, -0.8];
      overlay = all(SEP, bubble("TUZAK", 690, 560, X.back(X.span(f, sw(3) - 4, sw(3) + 6)))); // "tuzağı"
      break;
    }
    case "hide": {
      const p = X.span(f, sh.f0 + 2, sh.f1 - 4), y = Math.round(1946 + 27 * p);
      leafFrame(f);
      A.push({ id: p > 0.5 ? "solB" : "sol", pos: [X.lerp(-0.1, 0.35, p), 0, -1.2], st: st(44, { face: "determined", arms: "chin", legs: "walk", phase: f / 30 }) });
      for (let i = 6; i < 10; i++) { const l = R.leaves[i]; l.visible = true; l.position.set(-0.4 + (i - 6) * 0.35, 0.25 + (i % 2) * 0.15, -0.4); l.rotation.set(0.4, i, 0.6 * (i % 2 ? 1 : -1)); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.7, 3.4], look: [0.15, 1.4, -1], fov: 46 }, { f: sh.f1, pos: [0.25, 1.65, 3.0], look: [0.15, 1.4, -1], fov: 46 }]);
      light = ["day", "golden", 0.5 + 0.5 * Math.sin(p * 18)]; focusPt = [0, 0, -1];
      overlay = all(SEP, line(String(y), 330, ACC, 160), card("Yıllar geçti", "ormanda saklanmaya devam etti"));
      break;
    }
    case "y1974": {
      const walk = X.smooth(X.span(f, sh.f0, sw(6))); // "gelip"
      const read = f > sw(8) - 4; // "geri"
      A.push({ id: "cmdOld", pos: [X.lerp(-1.6, -0.4, walk), 0, -0.6], st: st(12, { face: read ? "talk" : "neutral", talk: E.talk(f), arms: read ? "hold" : "hang", prop: read ? { kind: "paper" } : null, legs: walk < 1 ? "walk" : "stand", phase: f / 15 }) });
      A.push({ id: "solB", pos: [0.65, 0, -0.9], st: st(44, { face: read ? "shock" : "neutral", arms: "hang" }) });
      leafFrame(f); R.leaves[2].visible = R.leaves[3].visible = false;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.7, 3.8], look: [0.1, 1.4, -0.8], fov: 46 }, { f: sh.f1, pos: [0.1, 1.7, 3.4], look: [0.1, 1.4, -0.8], fov: 46 }]);
      focusPt = [0, 0, -0.8];
      overlay = all(SEP, line("1974", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 6)), card("Eski komutanı geldi", "emri bizzat geri aldı"));
      break;
    }
    case "surrender": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const drop = X.smooth(X.span(f, sw(3), sw(3) + 14)); // "silahını"
        A.push({ id: "solB", pos: [0.15, 0, -0.8], st: st(44, { face: "sad", arms: f < sw(3) + 4 ? "hold" : "hang", headTilt: 6 * drop }) });
        put(R.pack, -0.5, 0, -0.55, 0.3, 1); put(R.flag, X.lerp(0.15, -0.5, drop), X.lerp(1.0, 0.49, drop) + 0.25 * Math.sin(Math.PI * drop), X.lerp(-0.45, -0.55, drop), 0.3 * drop, 1.5);
        FX.push({ kind: "sweat", pos: [0.32, 1.95, -0.6], size: 0.08, t: 0 });
        leafFrame(f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.65, 3.4], look: [0.15, 1.45, -0.8], fov: 44 }, { f: LOOP, pos: [0.25, 1.72, 3.1], look: [0.15, 1.58, -0.8], fov: 44 }], { creep: 0 });
        focusPt = [0, 0, -0.8];
        overlay = all(SEP, card("10 Mart 1974", "29 yıl sonra teslim oldu"));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.25, 1.72, 3.1], look: [0.15, 1.58, -0.8], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.8]; dof = { focus: [0.15, 1.6, -0.8], amount: 3 * back };
        overlay = all(SEP, line("SAVAŞ BİTTİ", 330, ACC, 140, back), line("29 YIL", 470, "#ffffff", 90, back));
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
