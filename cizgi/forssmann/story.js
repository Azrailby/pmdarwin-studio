// Werner Forssmann — PMDARWIN (Barış anlatıcı sesi). Hassas: iğne/kesik/kan YOK; tüp yalnız şemada parlayan çizgi.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "y1929", "research", "banned", "self", "xray", "punished", "nobel"];
const INKC = "#0e1a1a", ACC = "#ffd36a", CARDBG = "rgba(14,30,30,.88)", SUBC = "#d8f0ea";
const XR = 0, EX = 100, RX = -100, SX = 200, NX = -200;
let R = {};

// röntgen ekranı: kol → omuz → kalp yolu (şema)
const PATH = [[470, 640], [445, 470], [420, 300], [360, 290], [300, 380]];
function pathPt(p) {
  const L = []; let tot = 0; for (let i = 1; i < PATH.length; i++) { const d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); L.push(d); tot += d; }
  let s = p * tot; for (let i = 1; i < PATH.length; i++) { if (s <= L[i - 1]) { const u = s / L[i - 1]; return [PATH[i - 1][0] + (PATH[i][0] - PATH[i - 1][0]) * u, PATH[i - 1][1] + (PATH[i][1] - PATH[i - 1][1]) * u, i]; } s -= L[i - 1]; }
  return [...PATH[PATH.length - 1], PATH.length];
}
function drawXray(f, prog, beat = 1) {
  const g = R.scr.getContext("2d"), w = 512, h = 640;
  g.fillStyle = "#06251a"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(120,255,190,.55)"; g.lineWidth = 6; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(120, 640); g.quadraticCurveTo(90, 300, 160, 230); g.quadraticCurveTo(256, 170, 352, 230); g.quadraticCurveTo(420, 300, 392, 640); g.stroke(); // gövde
  g.beginPath(); g.moveTo(352, 230); g.quadraticCurveTo(440, 250, 470, 640); g.stroke(); // kol
  g.beginPath(); g.moveTo(256, 120); g.lineTo(256, 230); g.stroke(); g.beginPath(); g.ellipse(256, 80, 50, 60, 0, 0, 7); g.stroke(); // boyun+baş
  g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(256, 280 + i * 44, 110 - i * 4, 26, 0, Math.PI * 0.05, Math.PI * 0.95); g.stroke(); } // kaburgalar
  const hs = 1 + 0.06 * Math.max(0, Math.sin(f / 4)) * beat;
  g.save(); g.translate(292, 400); g.scale(hs, hs); g.fillStyle = "rgba(255,120,140,.55)"; g.strokeStyle = "#ffb0c0"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(0, 50); g.bezierCurveTo(-80, 0, -50, -60, 0, -25); g.bezierCurveTo(50, -60, 80, 0, 0, 50); g.fill(); g.stroke(); g.restore();
  g.strokeStyle = "rgba(255,240,140,.25)"; g.lineWidth = 8; g.beginPath(); PATH.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  if (prog > 0) {
    const [tx, ty, k] = pathPt(prog);
    g.strokeStyle = "#fff27a"; g.shadowColor = "#ffe040"; g.shadowBlur = 18; g.lineWidth = 9; g.beginPath(); g.moveTo(PATH[0][0], PATH[0][1]); for (let i = 1; i < k; i++) g.lineTo(PATH[i][0], PATH[i][1]); g.lineTo(tx, ty); g.stroke();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(tx, ty, 13 + 3 * Math.sin(f / 3), 0, 7); g.fill(); g.shadowBlur = 0;
  }
  R.scrTex.needsUpdate = true;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -70, col: "#7a9a5a" }); S.clouds({ y: 30 });
  // ---- röntgen odası (x=XR) ----
  S.room({ x: XR, w: 6, d: 5, h: 4.2, wall: T.tiles("#eef4f2", "#d4e0dc", 10), floor: T.tiles("#c8d0d0", "#a8b4b4", 6), window: false, door: false });
  E.box(1.45, 1.75, 0.14, E.mat("#3a4448"), [XR + 0.55, 0.65, -1.7]);
  for (const sx of [-0.55, 0.55]) E.box(0.08, 0.65, 0.3, E.mat("#5a6468"), [XR + 0.55 + sx, 0, -1.7]);
  R.scr = document.createElement("canvas"); R.scr.width = 512; R.scr.height = 640; R.scrTex = new E.THREE.CanvasTexture(R.scr); R.scrTex.colorSpace = E.THREE.SRGBColorSpace;
  E.plane(1.25, 1.56, E.flat("#ffffff", { map: R.scrTex }), [XR + 0.55, 1.52, -1.62], { noShadow: true, noink: true });
  const gl = new E.THREE.PointLight(0x7affc0, 2.5, 4, 2); gl.position.set(XR + 0.55, 1.5, -1.2); E.scene.add(gl);
  R.medal = E.group(null, [0, -50, 0]); const gold = E.mat("#f2c23a", { emissive: "#8a5a00", glow: 0.6 });
  const disc = E.cyl(0.16, 0.16, 0.035, gold, [0, 0, 0], { parent: R.medal, seg: 24, center: true }); disc.rotation.x = Math.PI / 2;
  E.box(0.08, 0.22, 0.02, E.mat("#2a4a9a"), [0, 0.12, -0.01], { parent: R.medal });
  E.box(0.36, 0.86, 0.36, E.mat("#8a9aa0"), [XR - 0.02, 0, -1.25]);
  // ---- hastane dışı (x=EX) ----
  S.building(EX, -6, { w: 9, d: 5, floors: 3, wall: "#ece4d4", roof: "#8a4a3a", chimney: false, brick: true });
  for (let i = 0; i < 6; i++) S.tree(EX - 6 + i * 2.4, -2.5 - (i % 2) * 1.2, { s: 1.0 + (i % 3) * 0.15 });
  E.cyl(0.07, 0.07, 2.2, E.mat("#5a4a3a"), [EX + 0.9, 0, -1.4], { seg: 8 }); E.label(T.sign("EBERSWALDE", { bg: "#fbf3dc", fg: "#0e1a1a" }), 2.0, 0.7, [EX + 0.9, 2.4, -1.34], { lit: false });
  // ---- ofis (x=RX) ----
  S.room({ x: RX, w: 7, d: 5, h: 4.0, wall: T.plaster("#e4e0d2"), floor: T.planks("#9a7048"), window: true, door: true });
  S.desk(RX + 0.9, -1.9, {}); S.shelf(RX - 2.2, -2.3, {});
  R.box = E.box(0.5, 0.32, 0.36, E.mat("#b8925a", { map: T.wood("#b8925a") }), [0, -50, 0], { center: true });
  // ---- merdiven (x=SX) ----
  E.box(7, 5, 0.2, E.mat("#e4e8e4", { map: T.tiles("#eef2ee", "#d8e0da", 10) }), [SX, 0, -2.1]);
  E.box(8, 0.02, 5, E.mat("#c8d0d0", { map: T.tiles("#c8d0d0", "#a8b4b4", 8) }), [SX, 0, -0.2]);
  const stm = E.mat("#b8b4a8", { map: T.stone("#b8b4a8") });
  for (let i = 0; i < 8; i++) E.box(0.4, 2.0 - i * 0.25, 1.5, stm, [SX - 1.4 + i * 0.4, 0, -1.1]);
  E.box(2.2, 0.06, 1.6, E.mat("#b8b4a8"), [SX + 2.3, 0, -1.1]);
  // ---- Nobel salonu (x=NX) ----
  S.room({ x: NX, w: 8, d: 6, h: 4, wall: T.wallpaper("#2a3a7a", "#24346e", "stripe"), floor: T.planks("#7a5a3a"), window: false, door: false });
  E.box(4.5, 0.4, 2.0, E.mat("#6a1a2a"), [NX, 0, -2.0]);
  E.label(T.sign("NOBEL 1956", { bg: "#f6e6b0", fg: "#1a2a5a" }), 2.2, 0.6, [NX, 3.1, -2.95], { lit: false });
  R.bigMedal = E.group(null, [NX, 2.3, -2.6]); const d2 = E.cyl(0.42, 0.42, 0.06, gold, [0, 0, 0], { parent: R.bigMedal, seg: 32, center: true }); d2.rotation.x = Math.PI / 2;
  E.cyl(0.32, 0.32, 0.07, E.mat("#e0b030", { emissive: "#6a4400", glow: 0.5 }), [0, 0, 0.005], { parent: R.bigMedal, seg: 32, center: true }).rotation.x = Math.PI / 2;
  // ---- karakterler (temsilî) ----
  const doc = { skin: "#f2cfae", hair: "part", hairCol: "#3a2a1a", shirt: "#ffffff", jacket: "#f4f4f2", tie: "#3a4a7a", pants: "#3b3f52", shoes: "#2a2a2a", seed: 31 };
  E.actor("doc", doc);
  E.actor("docOld", { ...doc, hairCol: "#a8a8a8", glasses: true, jacket: "#2a2a34", shirt: "#ffffff", tie: "#1a1a1a", pants: "#2a2a34", seed: 31 });
  E.actor("chief", { skin: "#e9c3a0", hair: "short", hairCol: "#c8c8c8", moustache: "#c8c8c8", glasses: true, shirt: "#ffffff", jacket: "#f4f4f2", tie: "#7a2a2a", pants: "#3a3a44", seed: 12 });
  for (let i = 0; i < 3; i++) E.actor("a" + i, { skin: ["#f6dcc0", "#e9c3a0", "#f2cfae"][i], hair: ["bun", "short", "part"][i], hairCol: ["#5a3a20", "#2a1d16", "#8a8a8a"][i], shirt: "#ffffff", jacket: ["#2a2a3a", "#3a2a2a", "#1a2a3a"][i], dress: i === 0 ? "#3a2a5a" : null, pants: "#2a2a34", seed: 70 + i * 5 });
}

const note = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(790 * k, 300 * k); g.rotate(0.05);
  g.fillStyle = "#fff27a"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-185 * k, -42 * k, 370 * k, 84 * k, 10 * k); g.fill(); g.stroke();
  g.fillStyle = "#c0202a"; g.font = `900 ${40 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BUNU DENEME", 0, 3 * k); g.restore(); };
const heartBubble = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(760 * k, 560 * k); g.scale(a, a);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.ellipse(0, 0, 150 * k, 110 * k, 0, 0, 7); g.fill(); g.stroke();
  for (const [dx, dy, r] of [[-120, 120, 22], [-160, 165, 13]]) { g.beginPath(); g.arc(dx * k, dy * k, r * k, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = "#e63946"; g.beginPath(); g.moveTo(-20 * k, 40 * k); g.bezierCurveTo(-90 * k, -10 * k, -60 * k, -70 * k, -20 * k, -35 * k); g.bezierCurveTo(20 * k, -70 * k, 50 * k, -10 * k, -20 * k, 40 * k); g.fill(); g.stroke();
  g.fillStyle = "#1a1a1a"; g.font = `900 ${90 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", 75 * k, 0); g.restore(); };

function reset() { hide(R.medal, R.box); R.bigMedal.rotation.set(0, 0, 0); }

const HOOK_CAM = { pos: [XR + 0.05, 1.6, 3.4], look: [XR + 0.05, 1.45, -1.2], fov: 46 };
function hookScene(E, lf, A, FX) {
  drawXray(lf, 1);
  A.push({ id: "doc", pos: [XR - 0.6, 0, -0.75], st: { face: "determined", arms: [[10, 4], [62, 40]], look: 0.5, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  put(R.medal, XR - 0.02, 1.08, -1.2, 0.0, 1.0); R.medal.rotation.y = 0.4 * Math.sin(lf / 20);
  FX.push({ kind: "sparkle", pos: [XR + 0.05, 1.3, -1.0], size: 0.4, t: (((lf % 30) + 30) % 30) / 30 });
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
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [XR + 0.05, 1.6, 3.0], look: [XR + 0.05, 1.45, -1.2], fov: 46 }], { creep: 0 });
      focusPt = [XR, 0, -1];
      overlay = all(tint("#3aff9a", 0.04), line("KENDİ KALBİNE", 330, ACC, 130));
      break;
    }
    case "y1929": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [EX + 0.3, 2.4, 6.5], look: [EX + 0.3, 2.8, -6], fov: 50 }, { f: sh.f1, pos: [EX + 0.6, 2.2, 5.4], look: [EX + 0.4, 2.7, -6], fov: 50 }]);
      light = "day"; focusPt = [EX, 0, -4];
      overlay = all(line("1929", 330, ACC, 160, X.span(f, sh.f0, sh.f0 + 8)), card("Eberswalde, Almanya", "Auguste-Viktoria Hastanesi"));
      break;
    }
    case "research": {
      A.push({ id: "doc", pos: [RX - 0.35, 0, -1.0], st: st(31, { face: f > sw(8) ? "happy" : "think", arms: "hold", prop: { kind: "paper" } }) });
      if (f > sw(8)) FX.push({ kind: "idea", pos: [RX - 0.35, 2.55, -0.9], size: 0.45 * X.back(X.span(f, sw(8), sw(8) + 8)) }); // "arıyordu"
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX + 0.1, 1.7, 3.2], look: [RX + 0.1, 1.4, -1.2], fov: 46 }, { f: sh.f1, pos: [RX + 0.1, 1.7, 2.8], look: [RX + 0.1, 1.4, -1.2], fov: 46 }]);
      focusPt = [RX, 0, -1];
      overlay = all(heartBubble(X.back(X.span(f, sw(4) - 2, sw(4) + 8))), card("Werner Forssmann", "genç doktor, 1929"));
      break;
    }
    case "banned": {
      A.push({ id: "chief", pos: [RX + 0.5, 0, -1.1], st: st(12, { face: "angry", arms: "cross" }) });
      A.push({ id: "doc", pos: [RX - 0.6, 0, -0.8], st: st(31, { face: "sad", arms: "hang", look: 0.5 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX, 1.7, 3.4], look: [RX, 1.45, -1.1], fov: 46 }, { f: sh.f1, pos: [RX, 1.7, 3.0], look: [RX, 1.45, -1.1], fov: 46 }]);
      shake(sw(1) + 6, 0.03, 8); focusPt = [RX, 0, -1];
      overlay = stampTxt("YASAK", 520, "#d02a2a", 130, X.span(f, sw(1) - 2, sw(1) + 6));
      break;
    }
    case "self": {
      const prog = X.smooth(X.span(f, sw(3), sw(10))); // "kolundaki" → "itti"
      drawXray(f, prog, prog > 0.98 ? 1 : 0.3);
      cam = E.camAt(f, [{ f: sh.f0, pos: [XR + 0.55, 1.55, 1.2], look: [XR + 0.55, 1.52, -1.62], fov: 46 }, { f: sh.f1, pos: [XR + 0.55, 1.6, 0.9], look: [XR + 0.6, 1.6, -1.62], fov: 46 }]);
      focusPt = [XR + 0.5, 0, -1.6];
      overlay = all(tint("#3aff9a", 0.05), note(X.span(f, sh.f0 + 4, sh.f0 + 10)), card("Şema: koldan kalbe ince tüp", "kateter · 1929"));
      break;
    }
    case "xray": {
      const cut = sw(2) - 2; // "röntgen"
      if (f < cut) {
        const p = X.span(f, sh.f0, cut), x = SX - 1.4 + p * 3.0, u = Math.max(0, Math.min(7, Math.floor((x - (SX - 1.6)) / 0.4)));
        A.push({ id: "doc", pos: [x, 2.0 - 0.25 * u + (x > SX + 1.6 ? -0.0 : 0), -0.55], st: st(31, { face: "determined", legs: "walk", phase: f / 8, arms: "hang" }) });
        cam = { pos: [x + 0.2, 2.3, 4.2], look: [x, 1.8 - 0.4 * p, -1], fov: 50 };
        focusPt = [x, 0, -1];
        overlay = card("Merdivenlerden indi", "röntgen odasına yürüdü");
      } else {
        drawXray(f, 1);
        A.push({ id: "doc", pos: [XR - 0.6, 0, -0.75], st: st(31, { face: f > sw(8) ? "happy" : "wow", arms: [[10, 4], [62, 40]], look: 0.5 }) });
        cam = E.camAt(f, [{ f: cut, pos: [XR + 0.1, 1.65, 3.6], look: [XR + 0.1, 1.5, -1.2], fov: 46 }, { f: sh.f1, pos: [XR + 0.2, 1.6, 2.8], look: [XR + 0.25, 1.5, -1.2], fov: 46 }]);
        focusPt = [XR, 0, -1];
        overlay = all(tint("#3aff9a", 0.04), card("Röntgenle belgeledi", "tüp kalbine ulaşmıştı"));
      }
      break;
    }
    case "punished": {
      const p = X.span(f, sh.f0, sh.f1), x = RX - 1.2 + p * 2.0;
      A.push({ id: "doc", pos: [x, 0, -0.9], st: st(31, { face: "sad", legs: "walk", phase: f / 9, arms: "hold" }) });
      put(R.box, x, 1.08, -0.75, 0, 1);
      cam = { pos: [RX, 1.7, 3.6], look: [RX, 1.4, -1.1], fov: 46 };
      focusPt = [RX, 0, -1];
      overlay = all(stampTxt("CEZA", 520, "#d02a2a", 130, X.span(f, sw(0) + 6, sw(0) + 14)), card("Cezalandırıldı", "başka bölüme gönderildi"));
      break;
    }
    case "nobel": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const yr = Math.round(1929 + 27 * X.smooth(X.span(f, sh.f0 + 2, sw(4)))); // "bu"
        R.bigMedal.rotation.y = 0.3 * Math.sin(f / 18);
        FX.push({ kind: "sparkle", pos: [NX + 0.3, 2.8, -2.4], size: 0.7, t: (f % 26) / 26 });
        A.push({ id: "docOld", pos: [NX + 0.75, 0.4, -2.2], st: st(31, { face: "happy", arms: f > sw(7) ? "cheer" : "hang" }) });
        for (let i = 0; i < 3; i++) A.push({ id: "a" + i, pos: [NX - 1.3 + i * 1.3, 0, -0.2 + (i % 2) * 0.2], scale: 0.95, st: st(70 + i * 5, { face: "laugh", arms: f > sw(7) && (f + i * 3) % 8 < 4 ? [[40, 110], [40, 110]] : [[30, 100], [30, 100]] }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [NX, 2.0, 4.6], look: [NX, 1.8, -2.2], fov: 48 }, { f: LOOP, pos: [NX + 0.1, 2.0, 4.0], look: [NX + 0.1, 1.9, -2.2], fov: 48 }]);
        light = ["interior", "golden", 0.4]; focusPt = [NX, 0, -2];
        overlay = all(line(String(yr), 330, ACC, 160), line("NOBEL", 470, "#ffffff", 110, X.span(f, sw(7) - 4, sw(7) + 4)), card("1956 Nobel Tıp Ödülü", "27 yıl sonra"));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [XR + 0.05, 1.6, 3.0], look: [XR + 0.05, 1.45, -1.2], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [XR, 0, -1];
        overlay = all(tint("#3aff9a", 0.04 * back), line("KENDİ KALBİNE", 330, ACC, 130, back));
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
