// Dalış refleksi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Godek & Freeman, StatPearls (NCBI). Kan akışı yalnız şema/ok.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "slow", "name", "trick", "blood", "oxygen", "seals", "final"];
const INKC = "#0a1622", ACC = "#ffd24a", CARDBG = "rgba(8,22,40,.88)", SUBC = "#d0e8ff";
const UX = 60, HX = -40;
let R = {};

function makeHeart(E) {
  const g = E.group(null, [0, -50, 0]), M = E.mat("#d83a4a", { emissive: "#600010", glow: 0.4 });
  E.sphere(0.5, M, [-0.28, 0.2, 0], { parent: g, seg: 20 }); E.sphere(0.5, M, [0.28, 0.2, 0], { parent: g, seg: 20 });
  const c = E.cone(0.72, 1.0, M, [0, -0.85, 0], { parent: g, seg: 20 }); c.rotation.z = Math.PI; c.position.y = 0.15;
  E.cyl(0.13, 0.13, 0.5, E.mat("#e85a6a"), [-0.15, 0.55, 0], { parent: g, seg: 10 }); E.cyl(0.11, 0.11, 0.4, E.mat("#5a7ad8"), [0.2, 0.55, 0], { parent: g, seg: 10 });
  return g;
}
function makeSeal(E) {
  const g = E.group(null, [0, -50, 0]), M = E.mat("#8a8e96"), D = E.mat("#1a1a1a");
  E.sphere(0.4, M, [0, 0, 0], { parent: g, seg: 18, scale: [2.0, 0.85, 0.9] });
  E.sphere(0.3, M, [0.8, 0.1, 0], { parent: g, seg: 16 });
  for (const s of [-1, 1]) { E.sphere(0.05, D, [1.02, 0.2, s * 0.12], { parent: g, seg: 8 }); E.sphere(0.12, M, [0.2, -0.25, s * 0.35], { parent: g, seg: 8, scale: [2, 0.4, 1] }); }
  E.sphere(0.04, D, [1.1, 0.08, 0], { parent: g, seg: 6 });
  g.userData.tail = E.group(g, [-0.75, 0, 0]); E.sphere(0.18, M, [-0.15, 0, 0], { parent: g.userData.tail, seg: 10, scale: [1.6, 0.3, 1.6] });
  return g;
}
function makeWhale(E) {
  const g = E.group(null, [0, -50, 0]), M = E.mat("#3a5a7a"), B = E.mat("#c8d4dc");
  E.sphere(1, M, [0, 0, 0], { parent: g, seg: 22, scale: [3.2, 1.1, 1.2] });
  E.sphere(0.9, B, [0.6, -0.35, 0], { parent: g, seg: 18, scale: [2.4, 0.6, 1.0] });
  E.sphere(0.08, E.mat("#101010"), [2.3, 0.15, 0.62], { parent: g, seg: 8 });
  g.userData.tail = E.group(g, [-3.0, 0, 0]); E.sphere(0.5, M, [-0.5, 0, 0], { parent: g.userData.tail, seg: 12, scale: [1.2, 0.15, 2.2] });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ x: 0, w: 7, d: 5, h: 3.8, wall: T.tiles("#e8f2f6", "#d4e4ec", 8), floor: T.tiles("#c8d0d8", "#b4bcc4", 6), window: true, door: false });
  S.table(0, -1.0, { w: 1.6, d: 0.9, col: "#e8ecf0" });
  R.bowl = E.group(null, [0, 0, 0]);
  E.cyl(0.42, 0.3, 0.25, E.mat("#e8f0f8"), [0, 0.78, -1.0], { parent: R.bowl, seg: 24 });
  E.cyl(0.39, 0.39, 0.02, E.mat("#6ab4e8", { emissive: "#2a6a9a", glow: 0.2 }), [0, 0.98, -1.0], { parent: R.bowl, seg: 24 });
  for (let i = 0; i < 6; i++) E.box(0.1, 0.1, 0.1, E.mat("#e8f8ff", { emissive: "#a0d8ff", glow: 0.3 }), [-0.2 + (i % 3) * 0.18, 0.98, -1.12 + Math.floor(i / 3) * 0.2], { center: true, parent: R.bowl }).rotation.y = i;
  // kalp stüdyosu
  S.room({ x: HX, w: 7, d: 5, h: 4, wall: T.wallpaper("#1a2238", "#161d30", "dots"), floor: T.tiles("#1a2030", "#141a28", 6), window: false, door: false });
  R.heart = makeHeart(E);
  // su altı
  E.plane(80, 80, E.mat("#ffffff", { map: T.dirt("#d8c48a") }), [UX, 0.01, -10], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  for (let i = 0; i < 12; i++) E.cone(0.15 + (i % 3) * 0.1, 0.8 + (i % 4) * 0.4, E.mat(["#3a8a5a", "#2a7a6a", "#5aa04a"][i % 3]), [UX - 5 + i * 0.9, 0, -4 - (i % 3) * 1.5], { seg: 6 });
  for (let i = 0; i < 6; i++) E.sphere(0.4 + (i % 2) * 0.3, E.mat("#8a8478"), [UX - 4 + i * 1.7, 0, -3 - (i % 2) * 2], { seg: 8, scale: [1.3, 0.6, 1] });
  const deep = E.flat("#2a7ab0", { fog: false }); E.plane(90, 40, deep, [UX, 8, -16], {}).userData.noink = true; const top = E.plane(90, 60, E.flat("#5ab0e0", { side: E.THREE.DoubleSide, fog: false }), [UX, 7, -6], { rot: [Math.PI / 2, 0, 0] }); top.userData.noink = true;
  R.bub = []; for (let i = 0; i < 14; i++) { const b = E.sphere(0.05, E.flat("#e0f4ff", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 8 }); b.userData.noink = true; R.bub.push(b); }
  R.seal = makeSeal(E); R.seal2 = makeSeal(E); R.whale = makeWhale(E);
  E.actor("sen", { skin: "#f2cfae", shirt: "#3aa08a", pants: "#2a3a5a", shoes: "#2a2a2a", hair: "short", hairCol: "#3a2414", seed: 71 });
}

function reset() { hide(R.heart, R.seal, R.seal2, R.whale); R.bub.forEach((b) => (b.position.y = -50)); }
function bubbles(f, x, y, z) { R.bub.forEach((b, i) => { const t = ((f / 40 + i / R.bub.length) % 1); b.position.set(x + 0.15 * Math.sin(i * 2.3 + f / 9), y + t * 2.2, z + 0.1 * Math.cos(i)); b.scale.setScalar(0.6 + t); }); }

const HOOK_CAM = { pos: [0.35, 1.75, 1.9], look: [0, 1.05, -1.2], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0.05, 0, -1.55], st: { face: "shock", arms: "hold", lean: 22, look: 0, blink: 1, bob: 0, tilt: 0, headTilt: 0 } });
  FX.push({ kind: "splash", pos: [0, 1.0, -0.95], size: 0.5, t: ((lf % 30) + 30) % 30 / 30 });
}
// EKG + nabız
const ecg = (f, bpm, a = 1, col = "#6aff8a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x0 = 90 * k, y = 1480 * k, W = 900 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(4,14,24,.85)"; g.beginPath(); g.roundRect(x0 - 20 * k, y - 110 * k, W + 40 * k, 200 * k, 22 * k); g.fill();
  g.strokeStyle = col; g.lineWidth = 7 * k; g.lineJoin = "round"; g.beginPath(); const per = 1800 / bpm;
  for (let i = 0; i <= 120; i++) { const t = (f * 6 + i * 7.5) % (per * 7.5 * 2), u = t / (per * 7.5 * 2); let v = 0; if (u > 0.4 && u < 0.43) v = -1; else if (u >= 0.43 && u < 0.47) v = 0.6; else if (u > 0.55 && u < 0.62) v = -0.2; g[i ? "lineTo" : "moveTo"](x0 + (i / 120) * (W - 260 * k), y + v * 70 * k); }
  g.stroke(); g.fillStyle = col; g.font = FONT(900, 84 * k); g.textAlign = "right"; g.textBaseline = "middle"; g.fillText(Math.round(bpm), x0 + W, y - 10 * k); g.font = FONT(800, 30 * k); g.fillText("nabız/dk", x0 + W, y + 55 * k); g.restore(); };
// vücut şeması: kollardan/bacaklardan merkeze oklar
const bodyMap = (f, p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, cx = 540 * k, cy = 900 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(6,16,30,.6)"; g.fillRect(0, 0, w, 1920 * k);
  g.fillStyle = "#e8eef4"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.lineCap = "round";
  const limb = (x1, y1, x2, y2) => { g.lineWidth = 70 * k; g.strokeStyle = "#e8eef4"; g.beginPath(); g.moveTo(cx + x1 * k, cy + y1 * k); g.lineTo(cx + x2 * k, cy + y2 * k); g.stroke(); };
  limb(-110, -170, -260, 140); limb(110, -170, 260, 140); limb(-60, 160, -90, 520); limb(60, 160, 90, 520);
  g.beginPath(); g.roundRect(cx - 130 * k, cy - 230 * k, 260 * k, 420 * k, 70 * k); g.fill(); g.beginPath(); g.arc(cx, cy - 330 * k, 100 * k, 0, 7); g.fill();
  const glow = (x, y, r) => { const gr = g.createRadialGradient(cx + x * k, cy + y * k, 0, cx + x * k, cy + y * k, r * k); gr.addColorStop(0, "rgba(255,80,90,.95)"); gr.addColorStop(1, "rgba(255,80,90,0)"); g.fillStyle = gr; g.beginPath(); g.arc(cx + x * k, cy + y * k, r * k, 0, 7); g.fill(); };
  glow(0, -330, 90 + 50 * p); glow(-20, -110, 70 + 40 * p);
  g.strokeStyle = "#ff6a3a"; g.fillStyle = "#ff6a3a"; g.lineWidth = 12 * k;
  const arrow = (x1, y1, x2, y2) => { const t = (f / 20) % 1, ax = x1 + (x2 - x1) * t, ay = y1 + (y2 - y1) * t, an = Math.atan2(y2 - y1, x2 - x1); g.globalAlpha = a * Math.min(1, p * 2) * (1 - t * 0.5);
    g.beginPath(); g.moveTo(cx + ax * k, cy + ay * k); g.lineTo(cx + (ax - Math.cos(an) * 50) * k, cy + (ay - Math.sin(an) * 50) * k); g.stroke();
    g.beginPath(); g.moveTo(cx + (ax + Math.cos(an) * 20) * k, cy + (ay + Math.sin(an) * 20) * k); g.lineTo(cx + (ax - Math.cos(an + 0.6) * 28) * k, cy + (ay - Math.sin(an + 0.6) * 28) * k); g.lineTo(cx + (ax - Math.cos(an - 0.6) * 28) * k, cy + (ay - Math.sin(an - 0.6) * 28) * k); g.fill(); };
  arrow(-250, 120, -120, -120); arrow(250, 120, 120, -120); arrow(-85, 500, -40, 120); arrow(85, 500, 40, 120);
  g.globalAlpha = a; g.fillStyle = "#ffffff"; g.font = FONT(900, 40 * k); g.textAlign = "center"; g.fillText("BEYİN", cx + 250 * k, cy - 330 * k); g.fillText("KALP", cx + 260 * k, cy - 110 * k); g.restore(); };
const thought = (a, f) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 700 * k, y = 640 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k; [[-170, 190, 18], [-130, 150, 26]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(x + dx * k, y + dy * k, r * k, 0, 7); g.fill(); g.stroke(); });
  g.beginPath(); g.ellipse(x, y, 230 * k, 150 * k, 0, 0, 7); g.fillStyle = "#bfe6ff"; g.fill(); g.stroke();
  g.fillStyle = "#2a6aa0"; g.font = FONT(900, 58 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SU ALTI!", x, y - 30 * k);
  g.fillStyle = "#ff9a3a"; const fx = x - 60 * k + 40 * k * Math.sin(f / 10); g.beginPath(); g.ellipse(fx, y + 60 * k, 40 * k, 22 * k, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(fx - 36 * k, y + 60 * k); g.lineTo(fx - 70 * k, y + 38 * k); g.lineTo(fx - 70 * k, y + 82 * k); g.fill(); g.restore(); };
const o2 = (v, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1440 * k, W = 800 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(4,14,24,.85)"; g.beginPath(); g.roundRect(x - 30 * k, y - 80 * k, W + 60 * k, 220 * k, 24 * k); g.fill();
  g.fillStyle = "#ffffff"; g.font = FONT(900, 46 * k); g.textAlign = "left"; g.fillText("O₂", x, y - 18 * k);
  g.fillStyle = "#2a3a4a"; g.beginPath(); g.roundRect(x, y + 10 * k, W, 90 * k, 20 * k); g.fill(); g.fillStyle = "#4ad0ff"; g.beginPath(); g.roundRect(x, y + 10 * k, W * v, 90 * k, 20 * k); g.fill(); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const under = (a = 0.28) => tint("#0a5a9a", a);
  const beat = (bpm) => { const ph = ((f * bpm) / 1800) % 1; return 1 + 0.12 * Math.exp(-Math.pow((ph - 0.1) / 0.06, 2)); };

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.7, 1.6], look: [0, 1.05, -1.2], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -0.8];
      overlay = all(hookQ("YÜZÜNÜ BUZLU SUYA SOK", "KALBİN YAVAŞLAR!"), ecg(f, 80));
      break;
    }
    case "slow": {
      const bpm = 80 - 25 * X.smooth(X.span(f, sh.f0, sh.f1));
      put(R.heart, HX, 1.55, -1, 0.3 * Math.sin(f / 40), 0.55 * beat(bpm));
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX, 1.7, 2.6], look: [HX, 1.5, -1], fov: 46 }, { f: sh.f1, pos: [HX, 1.65, 2.0], look: [HX, 1.5, -1], fov: 46 }]);
      focusPt = [HX, 0, -1]; light = "interior";
      overlay = all(line("KALP YAVAŞLAR", 330, "#ffffff", 120), ecg(f, bpm));
      break;
    }
    case "name": {
      A.push({ id: "sen", pos: [UX, 1.2 + 0.08 * Math.sin(f / 15), -1], roll: 0.15 * Math.sin(f / 20), blob: false, st: st(71, { face: "happy", arms: [[100, 10], [100, 10]], legs: "run", phase: f / 20 }) });
      bubbles(f, UX + 0.15, 2.5, -0.9);
      cam = E.camAt(f, [{ f: sh.f0, pos: [UX + 0.3, 2.0, 2.6], look: [UX, 1.9, -1], fov: 46 }, { f: sh.f1, pos: [UX + 0.2, 1.9, 2.2], look: [UX, 1.9, -1], fov: 46 }]);
      light = "day"; focusPt = [UX, 0, -1];
      overlay = all(under(), stampTxt("DALIŞ REFLEKSİ", 400, "#1a6ac0", 110, X.span(f, sw(1) - 2, sw(1) + 6)), card("Memeli dalış refleksi", "tüm memelilerde var"));
      break;
    }
    case "trick": {
      A.push({ id: "sen", pos: [0.05, 0, -1.55], st: st(71, { face: "neutral", arms: "hold", lean: 22, blink: 1 }) });
      FX.push({ kind: "splash", pos: [0, 1.0, -0.95], size: 0.4, t: (f % 30) / 30 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.4, 1.7, 1.8], look: [0, 1.1, -1.2], fov: 46 }, { f: sh.f1, pos: [-0.3, 1.65, 1.5], look: [0, 1.1, -1.2], fov: 46 }]);
      focusPt = [0, 0, -0.8];
      overlay = all(line("BEYİN SANIYOR Kİ...", 330, "#ffffff", 100), thought(X.span(f, sw(5) - 3, sw(5) + 6), f));
      break;
    }
    case "blood": {
      const bpm = 72 - 18 * X.smooth(X.span(f, sh.f0, sw(2)));
      put(R.heart, HX, 1.55, -1, 0.2, 0.55 * beat(bpm));
      cam = { pos: [HX, 1.7, 2.6], look: [HX, 1.5, -1], fov: 46 }; focusPt = [HX, 0, -1]; light = "interior"; dof = { focus: 1, amount: 0.5 };
      overlay = all(bodyMap(f, X.smooth(X.span(f, sw(2), sw(9))), X.span(f, sw(2) - 4, sw(2) + 4)), line("KAN MERKEZE TOPLANIR", 330, ACC, 96, X.span(f, sw(2), sw(2) + 8)), ecg(f, bpm, 1 - X.span(f, sw(2) - 4, sw(2) + 4)));
      break;
    }
    case "oxygen": {
      A.push({ id: "sen", pos: [UX, 1.2 + 0.08 * Math.sin(f / 15), -1], blob: false, st: st(71, { face: "happy", arms: [[100, 10], [100, 10]], legs: "run", phase: f / 20 }) });
      bubbles(f, UX + 0.15, 2.5, -0.9);
      cam = E.camAt(f, [{ f: sh.f0, pos: [UX - 0.4, 2.0, 3.0], look: [UX, 2.15, -1], fov: 46 }, { f: sh.f1, pos: [UX - 0.3, 2.0, 2.7], look: [UX, 2.15, -1], fov: 46 }]);
      light = "day"; focusPt = [UX, 0, -1];
      overlay = all(under(), line("OKSİJEN", 330, "#ffffff", 120), line("DAHA UZUN YETER", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 5)), o2(1 - 0.25 * X.span(f, sh.f0, sh.f1)));
      break;
    }
    case "seals": {
      const p = X.span(f, sh.f0, sh.f1);
      put(R.seal, UX - 2 + 3.2 * p, 1.6 + 0.2 * Math.sin(f / 10), -0.6, 0, 0.9); R.seal.rotation.z = -0.15; R.seal.userData.tail.rotation.y = 0.5 * Math.sin(f / 4);
      put(R.seal2, UX - 3 + 3.6 * p, 2.4 + 0.2 * Math.sin(f / 12), -1.6, 0, 0.7); R.seal2.userData.tail.rotation.y = 0.5 * Math.sin(f / 5);
      put(R.whale, UX + 3 - 2.5 * p, 4.2, -9, Math.PI, 1.1); R.whale.userData.tail.rotation.z = 0.25 * Math.sin(f / 12);
      bubbles(f, UX - 1 + 3.2 * p, 1.8, -0.5);
      cam = E.camAt(f, [{ f: sh.f0, pos: [UX, 2.2, 4.2], look: [UX, 2.4, -3], fov: 50 }, { f: sh.f1, pos: [UX + 0.4, 2.1, 3.6], look: [UX + 0.4, 2.4, -3], fov: 50 }]);
      light = "day"; focusPt = [UX, 0, -1];
      overlay = all(under(0.32), line("FOKLAR VE BALİNALAR", 330, "#ffffff", 96), line("HER DALIŞTA", 450, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "sen", pos: [UX, 1.3 + 0.08 * Math.sin(f / 15), -0.8], blob: false, st: st(71, { face: "grin", arms: [[100, 10], [100, 10]], legs: "run", phase: f / 20 }) });
        put(R.seal, UX + 1.0, 1.9 + 0.15 * Math.sin(f / 10), -1.2, Math.PI, 0.8); R.seal.userData.tail.rotation.y = 0.5 * Math.sin(f / 4);
        bubbles(f, UX + 0.15, 2.6, -0.7);
        cam = E.camAt(f, [{ f: sh.f0, pos: [UX + 0.2, 2.0, 2.6], look: [UX + 0.2, 1.9, -1], fov: 46 }, { f: LOOP, pos: [UX + 0.3, 2.0, 3.0], look: [UX + 0.2, 1.9, -1], fov: 46 }]);
        light = "day"; focusPt = [UX, 0, -1];
        overlay = all(under(), line("İÇİNDE BİR DALGIÇ", 330, "#ffffff", 110), line("VAR!", 450, ACC, 140, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.3, 1.7, 1.6], look: [0, 1.05, -1.2], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -0.8];
        overlay = all(under(0.28 * (1 - back)), hookQ("YÜZÜNÜ BUZLU SUYA SOK", "KALBİN YAVAŞLAR!", back), ecg(f, 80, back));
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
