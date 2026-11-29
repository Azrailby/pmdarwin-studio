// Ölüm anında beyin — PMDARWIN. Hassas: hasta yüzü yok; saygılı, sakin, ihtiyatlı ("olabilir") dil.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "room", "rec", "gamma", "memories", "unsure", "end"];
const INKC = "#120a24", ACC = "#ffd36a", CARDBG = "rgba(18,10,36,.88)", SUBC = "#eadcff";
const RX = 100, PX = 200;
let R = {}, VOID = null;

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
function memTex(E, kind) {
  return canvasTex(E, 256, 256, (g, w, h) => {
    g.fillStyle = "#f4e2c0"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = "#8a5a2a"; g.stroke();
    g.fillStyle = "#6a4a2a"; g.strokeStyle = "#6a4a2a"; g.lineWidth = 8;
    if (kind === 0) { g.fillRect(70, 120, 116, 80); g.beginPath(); g.moveTo(55, 125); g.lineTo(128, 60); g.lineTo(201, 125); g.fill(); g.fillStyle = "#f4e2c0"; g.fillRect(115, 150, 26, 50); }
    else if (kind === 1) { for (const x of [80, 176]) { g.beginPath(); g.arc(x, 160, 34, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(80, 160); g.lineTo(120, 110); g.lineTo(176, 160); g.moveTo(120, 110); g.lineTo(150, 110); g.stroke(); }
    else if (kind === 2) { for (const x of [95, 161]) { g.beginPath(); g.arc(x, 85, 22, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 30, 200); g.lineTo(x, 110); g.lineTo(x + 30, 200); g.fill(); } g.fillStyle = "#e84a5a"; g.beginPath(); g.arc(128, 60, 14, 0, 7); g.fill(); }
    else { g.beginPath(); g.arc(128, 128, 70, 0, 7); g.stroke(); g.fillRect(100, 105, 12, 18); g.fillRect(144, 105, 12, 18); g.beginPath(); g.arc(128, 140, 34, 0.2, Math.PI - 0.2); g.stroke(); }
  });
}

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  VOID = { ...L.night, sunI: 0.8, hemiI: 0.9, amb: 0.4, top: "#06021a", bot: "#160a34", fog: "#0a0620", fogNear: 10, fogFar: 40, vig: 0.55 };
  E.ground(T.tiles("#1a1430", "#140f28", 8), 400, 0.3);
  // ---- parlayan beyin (x=0) ----
  E.box(20, 12, 0.2, E.mat("#0a0620"), [0, 0, -6]);
  R.brain = E.group(null, [0, 2.0, -1]);
  const bm = E.mat("#e8a0d8", { emissive: "#a04aa0", glow: 0.7 });
  const cer = E.sphere(0.6, bm, [0, 0.05, 0], { parent: R.brain, seg: 32 }); cer.scale.set(1.25, 0.85, 0.9);
  E.sphere(0.25, E.mat("#d890c8", { emissive: "#8a3a8a", glow: 0.6 }), [-0.45, -0.42, 0.05], { parent: R.brain, seg: 16 }).scale.set(1.2, 0.7, 1);
  const stem = E.cyl(0.1, 0.08, 0.45, E.mat("#d890c8", { emissive: "#8a3a8a", glow: 0.5 }), [-0.15, -0.55, 0], { parent: R.brain, seg: 10, center: true }); stem.rotation.z = 0.35;
  const gm = E.mat("#a050a8");
  [[-0.35, 0.25, 0.5, 0.6], [0.0, 0.35, 0.55, 0.3], [0.35, 0.2, 0.48, -0.3], [-0.2, -0.1, 0.5, 0.9], [0.3, -0.12, 0.5, -0.8], [0.6, 0.05, 0.3, 1.4]].forEach(([x, y, r, rot]) => { const c = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.18, 0.025, 6, 20, Math.PI * 1.2), gm); c.position.set(x, y, r); c.rotation.z = rot; E.add(c, R.brain); });
  const fis = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.45, 0.03, 6, 30, Math.PI * 0.6), gm); fis.position.set(0.05, -0.3, 0.42); fis.rotation.z = 0.4; E.add(fis, R.brain);
  R.rings = []; for (let i = 0; i < 3; i++) { const r = new E.THREE.Mesh(new E.THREE.TorusGeometry(1, 0.03, 8, 64), E.mat("#ffd36a", { emissive: "#ffb020", glow: 1.6, transparent: true, opacity: 0.8 })); r.userData.noink = true; E.add(r); r.position.set(0, 2.0, -1.1); R.rings.push(r); }
  R.mems = []; for (let i = 0; i < 4; i++) { const p = E.plane(0.7, 0.7, E.mat("#ffffff", { map: memTex(E, i), transparent: true, side: E.THREE.DoubleSide }), [0, -50, 0], { noShadow: true }); p.material.alphaTest = 0.4; R.mems.push(p); }
  // ---- EEG odası (x=RX) ----
  S.room({ x: RX, w: 6, d: 5, h: 3, wall: T.plaster("#9ab8b8"), floor: T.tiles("#c8d8d8", "#a8bcbc", 6), window: false, door: false });
  E.box(2.2, 0.6, 1.0, E.mat("#8a9aa8"), [RX - 0.4, 0, -1.2]); E.box(2.2, 0.14, 1.0, E.mat("#e8eef0"), [RX - 0.4, 0.6, -1.2]);
  const sheet = E.box(1.6, 0.25, 0.9, E.mat("#dce8ee"), [RX - 0.2, 0.7, -1.2]); const lump = E.sphere(0.2, E.mat("#dce8ee"), [RX - 1.25, 0.88, -1.2], { seg: 12 }); lump.scale.set(1, 0.7, 1.2);
  R.scr = []; R.scrTex = [];
  for (let i = 0; i < 2; i++) { const c = document.createElement("canvas"); c.width = 512; c.height = 320; const tx = new E.THREE.CanvasTexture(c); tx.colorSpace = E.THREE.SRGBColorSpace; R.scr.push(c); R.scrTex.push(tx);
    const g = E.group(null, [RX + 1.3, 0, -1.9 + i * 0.05]); E.cyl(0.03, 0.03, 1.2 + i * 0.6, E.mat("#8a9aa8"), [i * 0.0, 0, 0], { parent: g, seg: 6 }); E.box(0.9, 0.58, 0.1, E.mat("#2a3440"), [0, 1.2 + i * 0.6, 0], { parent: g });
    E.plane(0.82, 0.5, E.flat("#ffffff", { map: tx }), [0, 1.49 + i * 0.6, 0.055], { parent: g, noShadow: true }); }
  R.recBox = E.box(0.6, 0.35, 0.4, E.mat("#3a3a44"), [RX + 0.9, 0.95, -0.4]);
  E.box(0.6, 0.95, 0.4, E.mat("#5a6a7a"), [RX + 0.9, 0, -0.4]);
  R.recLed = E.sphere(0.05, E.mat("#ff2a2a", { emissive: "#ff0000", glow: 2.5 }), [RX + 0.75, 1.17, -0.19], { seg: 10 });
  R.recOff = E.sphere(0.05, E.mat("#5a1a1a"), [RX + 0.75, 1.17, -0.19], { seg: 10 });
  // ---- EEG kâğıdı (x=PX) ----
  E.box(4, 0.9, 1.4, E.mat("#5a4a3a", { map: T.wood("#5a4a3a") }), [PX, 0, -1]);
  E.plane(1.8, 1.1, E.mat("#ffffff", { map: canvasTex(E, 1024, 640, (g, w, h) => { g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, w, h); g.strokeStyle = "#f0c8c8"; g.lineWidth = 2; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = "#2a2a6a"; g.lineWidth = 5; for (let r = 0; r < 4; r++) { g.beginPath(); for (let x = 0; x < w; x += 4) { const amp = x > 450 && x < 620 ? 70 : 18; const y = 100 + r * 140 + amp * Math.sin(x * (x > 450 && x < 620 ? 0.35 : 0.08) + r) * (0.6 + 0.4 * Math.sin(x * 0.013)); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }) }), [PX, 0.91, -1], { rot: [-Math.PI / 2 + 0.25, 0, 0], noShadow: true });
}

const eeg = (f, amp = 1, gamma = 0, a = 1, y = 1180) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.lineWidth = 7 * k; g.strokeStyle = gamma > 0.3 ? "#ffd36a" : "#7ae8c8"; g.shadowColor = g.strokeStyle; g.shadowBlur = 16 * k; g.beginPath();
  for (let x = 60; x <= 1020; x += 4) { const u = x / 1080, yy = y + amp * 40 * Math.sin(u * 18 + f / 4) * Math.sin(u * 5 + 1) + gamma * 50 * Math.sin(u * 120 + f) * Math.exp(-Math.pow((u - 0.5) / 0.22, 2)); x > 60 ? g.lineTo(x * k, yy * k) : g.moveTo(x * k, yy * k); }
  g.stroke(); g.restore(); };
const timeline = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.strokeStyle = "#ffffff"; g.lineWidth = 6 * k; g.beginPath(); g.moveTo(120 * k, 1040 * k); g.lineTo(960 * k, 1040 * k); g.stroke();
  g.translate(540 * k, 1040 * k); g.scale(60 * k, 60 * k); g.beginPath(); g.moveTo(0, 0.35); g.bezierCurveTo(-0.9, -0.25, -0.45, -0.95, 0, -0.45); g.bezierCurveTo(0.45, -0.95, 0.9, -0.25, 0, 0.35); g.fillStyle = "#e63946"; g.fill(); g.lineWidth = 0.08; g.strokeStyle = "#fff"; g.stroke(); g.restore();
  g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = "#fff"; g.font = `900 ${50 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.fillText("-30 SN", 250 * k, 1000 * k); g.fillText("+30 SN", 830 * k, 1000 * k); g.restore(); };

function drawScreens(f, flatF) {
  [0, 1].forEach((i) => { const c = R.scr[i], g = c.getContext("2d"); g.fillStyle = "#06140c"; g.fillRect(0, 0, 512, 320); g.lineWidth = 5; g.strokeStyle = i ? "#3aff8a" : "#ffd36a"; g.beginPath();
    for (let x = 0; x <= 512; x += 4) { let y = 160; if (i === 1) { const u = (x + f * 6) % 160; const live = f < flatF || x > 512 * Math.min(1, (f - flatF) / 30) ? 0 : 0; if (f < flatF && u > 60 && u < 72) y -= 100 * Math.sin(((u - 60) / 12) * Math.PI); } else { y += 40 * Math.sin(x * 0.06 + f / 3) * Math.sin(x * 0.013 + f / 20); } x ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke(); R.scrTex[i].needsUpdate = true; });
}
function reset() { R.mems.forEach((m) => (m.position.y = -50)); }

const HOOK_CAM = { pos: [0, 2.0, 3.6], look: [0, 1.9, -1], fov: 44 };
function hookScene(E, lf) {
  R.brain.rotation.set(0.05, 0.25 * Math.sin(lf / 60), 0); R.brain.scale.setScalar(1 + 0.03 * Math.sin(lf / 8));
  R.rings.forEach((r, i) => { const q = ((((lf / 45 + i / 3) % 1) + 1) % 1); r.scale.setScalar(0.8 + 1.8 * q); r.material.opacity = 0.8 * (1 - q); });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = VOID, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0, 2.0, 3.2], look: [0, 1.9, -1], fov: 44 }], { creep: 0 });
      focusPt = [0, 0, -1];
      overlay = all(line("SON HAMLE", 330, ACC, 160), eeg(f, 1, 0, 1, 1180));
      break;
    }
    case "room": {
      const died = sw(12); // "öldü"
      drawScreens(f, died);
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX + 0.15, 2.3, 4.4], look: [RX + 0.15, 1.3, -1.4], fov: 50 }, { f: sh.f1, pos: [RX + 0.2, 2.2, 3.9], look: [RX + 0.2, 1.3, -1.4], fov: 50 }]);
      light = "interior"; focusPt = [RX, 0, -1.2];
      overlay = all(tint("#0a3a4a", 0.15), line("87 YAŞ", 330, ACC, 140, X.span(f, sw(1) - 4, sw(1) + 4)), card("EEG kaydı alınıyordu", "beklenmedik bir kalp durması"));
      break;
    }
    case "rec": {
      drawScreens(f, 0);
      const on = (f % 30) < 18; R.recLed.visible = on; R.recOff.visible = !on;
      cam = E.camAt(f, [{ f: sh.f0, pos: [RX + 0.9, 1.4, 0.9], look: [RX + 0.85, 1.1, -0.4], fov: 44 }, { f: sh.f1, pos: [RX + 0.9, 1.35, 0.7], look: [RX + 0.85, 1.1, -0.4], fov: 44 }]);
      light = "interior"; focusPt = [RX, 0, -0.4];
      overlay = all(tint("#0a3a4a", 0.15), line("KAYIT SÜRÜYOR", 330, "#ff5a5a", 100, X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "gamma": {
      hookScene(E, f);
      const gm = X.smooth(X.span(f, sw(13) - 6, sw(15))); // "gama dalgaları arttı"
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.2, 4.2], look: [0, 2.2, -1], fov: 46 }, { f: sh.f1, pos: [0, 2.1, 3.6], look: [0, 2.1, -1], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = all(timeline(X.span(f, sh.f0, sh.f0 + 10)), eeg(f, 0.5, gm, 1, 1180), card("Gama dalgaları", "hatırlama ve rüya ile ilişkili"));
      break;
    }
    case "memories": case "unsure": {
      hookScene(E, f);
      const slow = sh.name === "unsure" ? X.smooth(X.span(f, sh.f0, sh.f0 + 20)) : 0;
      R.mems.forEach((m, i) => { const a = (f / (40 + 200 * slow)) + i * Math.PI / 2; m.position.set(Math.cos(a) * 1.25, 2.0 + Math.sin(a) * 0.9, -0.7 + 0.2 * Math.sin(a)); m.scale.setScalar(Math.max(0.001, X.back(X.span(f, SHOTS[4][0] + i * 4, SHOTS[4][0] + 10 + i * 4)))); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.0, 4.0], look: [0, 2.0, -1], fov: 46 }, { f: sh.f1, pos: [0, 2.0, 3.6], look: [0, 2.0, -1], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = sh.name === "memories" ? all(tint("#c08040", 0.1), card("Hayat gözlerin önünden geçmesi?", "bilim insanlarına göre olabilir")) : all(line("?", 700, ACC, 320, slow), line("KESİN DEĞİL", 330, "#ffffff", 140, X.span(f, sh.f0 + 2, sh.f0 + 10)));
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [PX, 2.7, 0.9], look: [PX, 0.9, -1.05], fov: 44 }, { f: LOOP, pos: [PX, 2.5, 0.7], look: [PX, 0.9, -1.05], fov: 44 }]);
        light = "interior"; focusPt = [PX, 0, -1];
        overlay = all(line("1 KAYIT", 330, ACC, 160, X.span(f, sh.f0 + 2, sh.f0 + 10)), card("Tek bir hasta", "Frontiers in Aging Neuroscience, 2022"));
      } else {
        hookScene(E, f - (END - 1));
        cam = E.camAt(f, [{ f: LOOP, pos: [0, 2.0, 3.2], look: [0, 1.9, -1], fov: 44 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -1];
        overlay = all(line("SON HAMLE", 330, ACC, 160, back), eeg(f - (END - 1), 1, 0, back, 1180));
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
