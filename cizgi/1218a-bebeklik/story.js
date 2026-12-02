// Bebeklik amnezisi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Bauer 2015 (Memory); APA.
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "lived", "learned", "where", "hippo", "neurons", "nolang", "words", "locked"];
const INKC = "#16101e", ACC = "#ffc24a", CARDBG = "rgba(22,16,30,.88)", SUBC = "#f0e4ff";
const NX = 30, BX = 60;
let R = {};

function photoTex(E, kind) { return canvasTex(E, 256, 256, (g, w, h) => {
  g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.fillStyle = ["#bfe0ff", "#ffe0e8", "#e0ffd8", "#fff0c0"][kind % 4]; g.fillRect(16, 16, w - 32, h - 56);
  g.strokeStyle = "#2a2030"; g.lineWidth = 6;
  if (kind === 0) { g.fillStyle = "#f6d0b0"; g.beginPath(); g.arc(128, 110, 58, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#2a2030"; g.beginPath(); g.arc(108, 105, 7, 0, 7); g.arc(148, 105, 7, 0, 7); g.fill(); g.beginPath(); g.arc(128, 128, 16, 0.2, Math.PI - 0.2); g.stroke(); }
  if (kind === 1) { g.fillStyle = "#e05a5a"; g.beginPath(); g.arc(128, 120, 54, 0, 7); g.fill(); g.stroke(); g.strokeStyle = "#fff"; g.beginPath(); g.arc(128, 120, 54, -0.6, 0.6); g.stroke(); }
  if (kind === 2) { g.fillStyle = "#c89060"; g.fillRect(60, 80, 136, 100); g.strokeRect(60, 80, 136, 100); for (let x = 76; x < 196; x += 20) { g.beginPath(); g.moveTo(x, 80); g.lineTo(x, 180); g.stroke(); } }
  if (kind === 3) { g.fillStyle = "#ffd24a"; g.beginPath(); g.arc(128, 110, 50, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#2a2030"; g.font = "900 40px sans-serif"; g.textAlign = "center"; g.fillText("1", 128, 124); }
}); }
function makeFrame(E, kind, s = 1) { const g = E.group(null, [0, -50, 0]); E.box(0.62 * s, 0.62 * s, 0.04, E.mat("#8a5a36"), [0, 0, -0.02], { parent: g, center: true }); E.label(photoTex(E, kind), 0.54 * s, 0.54 * s, [0, 0, 0.005], { lit: false, parent: g }); return g; }
function wordTex(E, txt, col) { return canvasTex(E, 384, 128, (g, w, h) => { g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 8; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 28); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = FONT(900, 70); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 10; g.strokeText(txt, w / 2, h / 2 + 4); g.fillText(txt, w / 2, h / 2 + 4); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5a8a4a"), 600, 0.25, [0, -0.02, 0]);
  // oturma odası
  S.room({ w: 8, d: 6, h: 3.2, wall: T.wallpaper("#e8d8c0", "#e0ccb0"), floor: T.planks("#a8784a") });
  S.shelf(2.6, -2.7); S.rug(0, -0.6, 3, 2, "#8a4a5a"); S.frame(-1.6, 1.8, -2.95, {});
  // bebek odası (NX)
  S.room({ x: NX, w: 8, d: 6, h: 3.2, wall: T.wallpaper("#d8ecff", "#c8e0f8", "dots"), floor: T.planks("#c8a070") });
  E.ground(T.stone("#9a9a96"), 30, 0.3, [NX, -0.03, 0]);
  S.rug(NX, -0.6, 3.2, 2.4, "#f0a0b0");
  const crib = E.group(null, [NX + 2.0, 0, -2.0]); E.box(1.6, 0.5, 0.9, E.mat("#f4f0e8"), [0, 0.3, 0], { parent: crib }); for (let i = 0; i < 9; i++) E.box(0.05, 0.7, 0.05, E.mat("#f4f0e8"), [-0.75 + i * 0.19, 0.7, 0.44], { parent: crib });
  R.blocks = []; ["#e05a5a", "#3a8ae0", "#ffc83a", "#5ac06a", "#a05ae0"].forEach((c, i) => R.blocks.push(E.box(0.2, 0.2, 0.2, E.mat(c), [NX - 1.25 + (i % 3) * 0.24, Math.floor(i / 3) * 0.2, -0.3 + (i % 2) * 0.1])));
  E.sphere(0.16, E.mat("#e05a5a"), [NX + 0.9, 0.16, -0.1], { seg: 16 });
  // beyin odası (BX)
  S.room({ x: BX, w: 10, d: 8, h: 5, wall: T.wallpaper("#1e1838", "#221c40", "dots"), floor: T.planks("#2a2440"), door: false, window: false });
  E.ground(T.stone("#2a2440"), 30, 0.3, [BX, -0.03, 0]);
  const bm = E.mat("#f0a8b8", { transparent: true, opacity: 0.45 });
  R.brainS = []; for (let i = 0; i < 10; i++) { const a = (i % 5) / 5 * Math.PI * 1.6 - Math.PI * 0.8, side = i < 5 ? -1 : 1; R.brainS.push(E.sphere(0.55, bm, [BX + side * 0.4, 2.2 + 0.3 * Math.cos(a), 0.7 * Math.sin(a)], { seg: 18, scale: [0.85, 0.8, 1] })); }
  R.hip = []; R.hipMat = E.mat("#ff9a3a", { emissive: "#ffb040", glow: 0 }).clone();
  for (let i = 0; i < 9; i++) { const a = -0.3 + i * 0.42; R.hip.push(E.sphere(0.11 - i * 0.004, R.hipMat, [BX + 0.15 + Math.cos(a) * 0.35, 2.0 + Math.sin(a) * 0.32 - i * 0.02, 0.75], { seg: 12 })); }
  // sinir ağı (BX, z = -3 duvarı önünde)
  R.nodes = []; R.links = []; const nm = E.mat("#7ad0ff", { emissive: "#3aa0ff", glow: 0.5 }), nn = E.mat("#ffe04a", { emissive: "#ffc020", glow: 0.8 });
  for (let i = 0; i < 22; i++) R.nodes.push(E.sphere(0.09, i < 14 ? nm : nn, [0, -50, 0], { seg: 12 }));
  const lm = E.mat("#a8e0ff"); for (let i = 0; i < 34; i++) { const m = E.cyl(0.015, 0.015, 1, lm, [0, -50, 0], { seg: 6, center: true }); R.links.push(m); }
  R.NP = []; for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.3 + ((i * 0.37) % 1) * 1.4; R.NP.push([BX + Math.cos(a) * r, 2.2 + Math.sin(a) * r * 0.9, -2.0 + (i % 3) * 0.1]); }
  // fotoğraflar + kelimeler + kilit
  R.frames = [0, 1, 2, 3].map((k) => makeFrame(E, k)); R.hookFrame = makeFrame(E, 0, 0.8);
  R.words = [["ANNE", "#e05a8a"], ["TOP", "#3a8ae0"], ["MAMA", "#3aa05a"]].map(([t, c]) => E.label(wordTex(E, t, c), 0.6, 0.2, [0, -50, 0], { lit: false }));
  R.lock = E.group(null, [0, -50, 0]); E.box(0.5, 0.42, 0.18, E.mat("#e0b030"), [0, 0, 0], { parent: R.lock, center: true });
  const sh = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.17, 0.045, 10, 24, Math.PI), E.mat("#b8c0c8")); sh.position.y = 0.2; E.add(sh, R.lock); R.shackle = sh;
  E.sphere(0.05, E.mat("#3a2a10"), [0, 0.02, 0.09], { parent: R.lock, seg: 8 });
  R.album = E.group(null, [0, -50, 0]); E.box(1.2, 0.9, 0.12, E.mat("#7a3a5a"), [0, 0, 0], { parent: R.album, center: true }); E.box(1.1, 0.8, 0.13, E.mat("#f4ece0"), [0.02, 0, 0], { parent: R.album, center: true }); E.box(1.22, 0.92, 0.04, E.mat("#7a3a5a"), [0, 0, 0.08], { parent: R.album, center: true });
  E.actor("ece", { skin: "#f2cfae", shirt: "#5a8ae0", pants: "#3a3a5a", hair: "long", hairCol: "#5a3418", seed: 1811 });
  E.actor("bebek", { build: "kid", skin: "#f8dcc4", shirt: "#ffd0e0", pants: "#ffd0e0", hair: "short", hairCol: "#8a5a30", seed: 1812 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.lock, R.album, R.hookFrame, ...R.frames, ...R.words, ...R.nodes, ...R.links); R.hipMat.emissiveIntensity = 0; R.brainS.forEach((b) => (b.visible = true)); R.hip.forEach((b) => (b.visible = true)); }
function link(m, a, b) { const T = m.parent ? null : null; const A = new R.V(...a), B = new R.V(...b), d = B.clone().sub(A); m.position.copy(A.add(B).multiplyScalar(0.5)); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(new R.V(0, 1, 0), d.normalize()); m.visible = true; }
function network(E, f, chaos, nNew) {
  R.V = E.THREE.Vector3;
  const P = R.NP.map((p, i) => [p[0] + Math.sin(f / 20 + i) * 0.03, p[1] + Math.cos(f / 23 + i) * 0.03, p[2]]);
  R.nodes.forEach((n, i) => { if (i >= 14 && i - 14 >= nNew) return; put(n, ...P[i], 0, i >= 14 ? Math.min(1, (nNew - (i - 14)) * 1.5) : 1); });
  R.links.forEach((l, j) => { const a = j % 14, k = Math.floor(chaos * 3 + j * 0.37) % 7; const b = chaos > 0.05 && j % 3 === 0 && nNew > 0 ? 14 + (j % Math.max(1, Math.min(8, nNew))) : (a + 1 + (j % 4) + k * (chaos > 0.05 ? 1 : 0)) % 14; link(l, P[a], P[b]); });
}

// kanca: Ece bebeklik fotoğrafına bakıyor, kafasında boş soru
const HOOK_CAM = { pos: [0.25, 1.65, 2.1], look: [0.05, 1.55, -0.8], fov: 48 };
function hookScene(E, lf, A) {
  A.push({ id: "ece", pos: [-0.35, 0, -0.8], st: { face: "think", arms: "holdR", look: 0.7, blink: 0, bob: 0, tilt: 0, headTilt: 4 } });
  put(R.hookFrame, 0.42, 1.45 + 0.02 * Math.sin(lf / 12), -0.55, -0.35, 1);
  R.hookFrame.rotation.z = 0.06 * Math.sin(lf / 15);
}
const hookOv = (a = 1) => all(hookQ("BEBEKLİĞİNİ", "NEDEN HATIRLAMIYORSUN?", a), card("0–3 YAŞ", "hafızada boşluk", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);

      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.25, 1.65, 1.8], look: [0.05, 1.55, -0.8], fov: 48 }], { creep: 0 });
      focusPt = [0.2, 1.5, -0.7];
      overlay = hookOv();
      break;
    }
    case "lived": {
      A.push({ id: "bebek", pos: [NX - 0.1, 0, -0.5], scale: 0.6, st: st(1812, { face: "laugh", arms: "cheer", legs: "sit" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [NX + 0.2, 0.9, 1.6], look: [NX, 0.55, -0.5], fov: 46 }, { f: sh.f1, pos: [NX + 0.1, 0.85, 1.2], look: [NX, 0.55, -0.5], fov: 46 }]);
      focusPt = [NX, 0.5, -0.5];
      FX.push({ kind: "hearts", pos: [NX + 0.35, 1.3, -0.4], size: 0.5, t: f / 30 });
      overlay = all(line("AMA O YILLARI", 330, "#ffffff", 120), line("YAŞADIN", 450, ACC, 140, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "learned": {
      const w = X.span(f, sh.f0, sh.f1);
      A.push({ id: "bebek", pos: [NX - 1.2 + w * 1.6, 0, -0.4], scale: 0.6, st: { ...st(1812, { face: f > sw(1) ? "talk" : "grin", talk: E.talk(f), arms: "reach" }), legs: "walk", phase: f / 18 } });
      A.push({ id: "ece", pos: [NX + 1.1, 0, -0.9], st: st(1811, { face: "happy", arms: "reach", look: -0.6 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [NX - 0.4, 1.1, 2.1], look: [NX - 0.3, 0.8, -0.6], fov: 48 }, { f: sh.f1, pos: [NX + 0.3, 1.1, 1.8], look: [NX + 0.2, 0.9, -0.6], fov: 48 }]);
      focusPt = [NX, 0.8, -0.5];
      overlay = all(line("YÜRÜMEYİ", 330, "#ffffff", 120), line("KONUŞMAYI ÖĞRENDİN", 450, ACC, 100, X.span(f, sw(1) - 3, sw(1) + 6)), note("\"MAMA!\"", X.span(f, sw(1), sw(1) + 5), 300, 760, "#ffffff", "#e05a8a"));
      break;
    }
    case "where": {
      A.push({ id: "ece", pos: [0, 0, -0.9], st: st(1811, { face: "think", arms: "shrug", look: 0 }) });
      R.frames.forEach((fr, i) => { const t = X.span(f, sh.f0 + i * 4, sh.f1); put(fr, -0.9 + i * 0.6, 2.2 + t * 0.5 + 0.1 * Math.sin(f / 10 + i), -1.2, 0.1 * Math.sin(i), 1 - t * 0.6); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.8, 2.6], look: [0, 1.9, -1], fov: 50 }, { f: sh.f1, pos: [0, 1.8, 2.3], look: [0, 2.0, -1], fov: 50 }]);
      focusPt = [0, 2, -1];
      overlay = all(line("PEKİ ANILAR", 330, "#ffffff", 120), line("NEREYE GİTTİ?", 450, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "hippo": {
      const on = X.span(f, sw(5) - 4, sw(5) + 6), b = X.span(f, sh.f0, sw(5));
      R.hip.forEach((s, i) => (s.scale.setScalar(Math.max(0.001, Math.min(1, b * 9 - i)))));
      R.hipMat.emissiveIntensity = on * (0.6 + 0.3 * Math.sin(f / 4));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.4, 2.4, 4.6], look: [BX, 2.2, 0], fov: 48 }, { f: sh.f1, pos: [BX + 0.6, 2.2, 3.0], look: [BX + 0.15, 2.0, 0.6], fov: 46 }]);
      focusPt = [BX + 0.15, 2.0, 0.75];
      FX.push({ kind: "dust", pos: [BX + 0.6, 2.45, 0.9], size: 0.5 * on, t: pm(f / 20) });
      overlay = all(line("HİPOKAMPÜS", 330, "#ffb040", 130, X.span(f, sw(5) - 3, sw(5) + 6)), line("HÂLÂ GELİŞİYOR", 450, "#ffffff", 110, X.span(f, sw(8) - 3, sw(8) + 6)), card("ANILARI KALICI YAPAN BÖLGE", "0–3 yaşta yapım hâlinde"));
      break;
    }
    case "neurons": {
      const nNew = Math.floor(8 * X.span(f, sw(0), sw(4))), chaos = X.span(f, sw(8) - 4, sw(9));
      network(E, f + (chaos > 0 ? Math.floor(f / 6) * 7 : 0), chaos, nNew); R.brainS.forEach((b) => (b.visible = false)); R.hip.forEach((b) => (b.visible = false));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 2.2, 1.4], look: [BX, 2.2, -2], fov: 50 }, { f: sh.f1, pos: [BX + 0.2, 2.2, 0.9], look: [BX, 2.2, -2], fov: 50 }]);
      focusPt = [BX, 2.2, -2];
      overlay = all(line("YENİ SİNİR HÜCRELERİ", 330, "#ffe04a", 100), line("BAĞLANTILARI KARIŞTIRIR", 450, "#ffffff", 95, X.span(f, sw(8) - 3, sw(8) + 6)));
      break;
    }
    case "nolang": {
      A.push({ id: "bebek", pos: [NX - 0.1, 0, -0.5], scale: 0.6, st: st(1812, { face: "wow", arms: "hang", legs: "sit" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [NX + 0.1, 0.85, 1.3], look: [NX, 0.65, -0.5], fov: 46 }, { f: sh.f1, pos: [NX + 0.1, 0.85, 1.0], look: [NX, 0.65, -0.5], fov: 46 }]);
      focusPt = [NX, 0.6, -0.5];
      overlay = all(line("BİR DE", 330, "#ffffff", 120), line("DİLİN YOKTU", 450, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 6)), note("…?", 1, 690, 800, "#ffffff", "#2a2030"));
      break;
    }
    case "words": {
      // anı fotoğrafları ve kelime etiketleri birbirine yapışamıyor
      R.frames.slice(0, 3).forEach((fr, i) => put(fr, NX - 0.9 + i * 0.9, 1.7, -1.5, 0, 1));
      R.words.forEach((wd, i) => { const t = (f - sh.f0) / 30; const near = 0.55 + 0.12 * Math.sin(t * 5 + i); put(wd, NX - 0.9 + i * 0.9 + 0.08 * Math.sin(t * 3 + i), 1.7 - near - 0.1, -1.4, 0, 1); });
      FX.push({ kind: "cross", pos: [NX, 1.15, -1.3], size: 0.35 * X.back(X.span(f, sw(2), sw(2) + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [NX, 1.5, 3.2], look: [NX, 1.4, -1.5], fov: 50 }, { f: sh.f1, pos: [NX, 1.5, 2.8], look: [NX, 1.4, -1.5], fov: 50 }]);
      focusPt = [NX, 1.5, -1.5];
      overlay = all(line("ANILAR KELİMELERE", 330, "#ffffff", 110), line("BAĞLANAMADI", 450, "#ff6a5a", 130, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "locked": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        put(R.album, 0.1, 1.4, -0.9, -0.2, 1); const lk = X.back(X.span(f, sw(5) - 2, sw(5) + 8)); put(R.lock, 0.15, 1.4, -0.78, -0.2, Math.max(0.001, lk));
        A.push({ id: "ece", pos: [-0.75, 0, -1.2], st: st(1811, { face: f > sw(5) ? "smug" : "think", arms: "chin", look: 0.7 }) });
        FX.push({ kind: "sparkle", pos: [0.15, 1.75, -0.7], size: 0.5 * lk, t: f / 30 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.6, 1.6], look: [-0.1, 1.45, -0.9], fov: 48 }, { f: LOOP, pos: [0.25, 1.65, 2.0], look: [0.05, 1.55, -0.8], fov: 48 }]);
        focusPt = [0.1, 1.4, -0.85];
        overlay = all(line("O YILLAR SİLİNMEDİ", 330, "#ffffff", 105), line("BELKİ SADECE KİLİTLİ", 450, ACC, 100, X.span(f, sw(4) - 3, sw(4) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);

        cam = E.camAt(f, [{ f: LOOP, pos: [0.25, 1.65, 2.0], look: [0.05, 1.55, -0.8], fov: 48 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.2, 1.5, -0.7];
        overlay = hookOv(back);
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
