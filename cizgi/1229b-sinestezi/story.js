// Sinestezi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Ramachandran & Hubbard 2001; Harvard Medical School.
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "letters", "name", "links", "trigger", "taste", "few", "unaware", "world"];
const INKC = "#16121e", ACC = "#ffd24a", CARDBG = "rgba(22,18,34,.88)", SUBC = "#f0e8ff";
const BX = 40;            // harf blokları
const BRX = 80, BRY = 2.3; // beyin şeması
const PX = 120;           // kalabalık meydanı
const RAINBOW = ["#ff4a4a", "#ff9a2a", "#ffe04a", "#5ad05a", "#3aa8ff", "#8a5aff", "#ff5ad0"];
let R = {};

function letterTex(E, ch, col, bg = "#fbf6ea") {
  return canvasTex(E, 256, 256, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = "#2a2030"; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14); c.fillStyle = col; c.font = "900 190px CizgiFont, Nunito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(ch, w / 2, h / 2 + 12); });
}
function block(E, ch, colBase, colSyn) {
  const g = E.group(null, [0, -50, 0]);
  const plain = E.mat("#ffffff", { map: letterTex(E, ch, colBase) }), syn = E.mat("#ffffff", { map: letterTex(E, ch, "#ffffff", colSyn) });
  g.userData.plain = E.box(0.5, 0.5, 0.5, plain, [0, 0, 0], { parent: g });
  g.userData.syn = E.box(0.51, 0.51, 0.51, syn, [0, 0, 0], { parent: g }); g.userData.syn.visible = false;
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.grass("#7ab05a"), 600, 0.25, [0, -0.03, 0]);
  // ---- müzik odası ----
  S.room({ x: 0, z: -1, w: 7, d: 5, h: 3.6, wall: T.wallpaper("#f0e0c8", "#e8d4b4", "stripe"), floor: T.planks("#9a6a42"), door: false, window: true });
  const pn = E.group(null, [0.5, 0, -2.9]), blk = E.mat("#1e1a22");
  E.box(1.7, 1.25, 0.6, blk, [0, 0, 0], { parent: pn }); E.box(1.7, 0.08, 0.35, blk, [0, 0.72, 0.42], { parent: pn });
  E.box(1.55, 0.06, 0.28, E.mat("#f8f6f0"), [0, 0.8, 0.44], { parent: pn });
  for (let i = 0; i < 10; i++) if (i % 7 !== 2 && i % 7 !== 6) E.box(0.06, 0.05, 0.16, blk, [-0.7 + i * 0.155, 0.85, 0.38], { parent: pn });
  E.box(0.9, 0.5, 0.05, E.mat("#f4ecd8"), [0, 1.25, 0.25], { parent: pn });
  E.cyl(0.25, 0.25, 0.5, E.mat("#8a3a3a"), [-0.25, 0, -1.9], { seg: 14 });
  S.frame(-2.2, 2.0, -3.45, { kind: "landscape" }); S.rug(0, -1.0, 4, 2.5, "#3a5a8a");
  E.actor("ada", { build: "kid", skin: "#f0c8a8", shirt: "#ffffff", pants: "#3a4a8a", hair: "long", hairCol: "#2a1a10", seed: 2921 });
  R.notes = []; for (let i = 0; i < 28; i++) { const s = E.sphere(0.045 + (i % 3) * 0.02, E.mat(RAINBOW[i % 7], { emissive: RAINBOW[i % 7], glow: 0.35 }), [0, -50, 0], { seg: 10 }); R.notes.push(s); }
  // ---- harf blokları ----
  S.room({ x: BX, z: -1, w: 7, d: 5, h: 3.4, wall: T.wallpaper("#dfe8f0", "#d0dce8", "dots"), floor: T.planks("#b8824f"), door: false, window: false });
  S.table(BX, -1.2, { w: 2.6, d: 1.1, col: "#8a5a36" });
  R.blocks = [["B", "#3a3a4a", "#3a6ad0"], ["A", "#3a3a4a", "#e83a3a"], ["5", "#3a3a4a", "#3ab04a"], ["K", "#3a3a4a", "#e8a03a"]].map(([c, b, s]) => block(E, c, b, s));
  E.actor("ada2", { build: "kid", skin: "#f0c8a8", shirt: "#ffffff", pants: "#3a4a8a", hair: "long", hairCol: "#2a1a10", seed: 2921 });
  // ---- beyin şeması ----
  S.room({ x: BRX, z: -1, w: 9, d: 6, h: 6, wall: T.wallpaper("#1e2034", "#24283e", "dots"), floor: T.planks("#2a2a3a"), door: false, window: false });
  const bm = E.mat("#f4a0b4", { transparent: true, opacity: 0.28 }); bm.depthWrite = false;
  const br = E.sphere(1.6, bm, [BRX, BRY, -0.4], { seg: 32, scale: [1.3, 0.95, 0.85] }); br.renderOrder = 3; br.castShadow = false;
  R.nodes = {}; R.nodeLabels = [];
  const NODE = { ses: [-1.0, 0.1, "#3aa8ff", "SES"], renk: [0.9, 0.35, "#ff4a4a", "RENK"], tat: [-0.2, -0.75, "#ffb02a", "TAT"], harf: [0.2, 0.9, "#5ad05a", "HARF"] };
  for (const k in NODE) { const [x, y, c, t] = NODE[k]; R.nodes[k] = E.sphere(0.28, E.mat(c, { emissive: c, glow: 0.3 }), [BRX + x, BRY + y, 0.3], { seg: 18 }); E.label(T.sign(t, { bg: c, fg: "#ffffff", size: 160, border: null }), 0.75, 0.24, [BRX + x, BRY + y - 0.45, 0.5], {}); }
  R.links = []; const pairs = [["ses", "renk"], ["harf", "renk"], ["ses", "tat"], ["harf", "tat"], ["ses", "harf"]];
  for (const [a, b] of pairs) { const A = R.nodes[a].position, B = R.nodes[b].position; const L = A.distanceTo(B); const m = E.cyl(0.04, 0.04, L, E.flat("#fff3a0", { fog: false }), [0, 0, 0], { seg: 6, center: true }); m.position.set((A.x + B.x) / 2, (A.y + B.y) / 2, 0.3); m.rotation.z = Math.atan2(B.y - A.y, B.x - A.x) - Math.PI / 2; m.userData = { a, b, noink: true }; R.links.push(m); }
  R.pulse = E.sphere(0.12, E.flat("#ffffff", { fog: false }), [0, -50, 0], { seg: 10 }); R.pulse.userData.noink = true;
  // ---- kalabalık ----
  R.crowd = []; for (let i = 0; i < 40; i++) { const g = E.group(null, [PX + (i % 8) * 0.75 - 2.6, 0, -Math.floor(i / 8) * 0.9 + 0.5]); const syn = i === 9 || i === 27; const col = syn ? RAINBOW[i % 7] : "#9a9aa6"; E.cyl(0.18, 0.24, 0.75, E.mat(col, syn ? { emissive: col, glow: 0.35 } : {}), [0, 0, 0], { parent: g, seg: 10 }); E.sphere(0.2, E.mat(syn ? "#f0c8a0" : "#b8b8c0"), [0, 0.95, 0], { parent: g, seg: 12 }); g.userData.syn = syn; R.crowd.push(g); }
  E.box(8, 0.05, 6, E.mat("#d8d0c0", { map: T.stone("#d8d0c0") }), [PX, -0.02, -1.4]);
  R.straw = E.group(null, [0, -50, 0]); E.cone(0.14, 0.26, E.mat("#e8303a"), [0, 0, 0], { parent: R.straw, seg: 12, rot: [Math.PI, 0, 0] }); for (let i = 0; i < 4; i++) E.cone(0.05, 0.1, E.mat("#3aa04a"), [Math.cos(i * 1.57) * 0.05, 0.27, Math.sin(i * 1.57) * 0.05], { parent: R.straw, seg: 5 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(...R.notes, ...R.blocks, R.pulse, R.straw); R.blocks.forEach((b) => { b.userData.syn.visible = false; b.userData.plain.visible = true; }); R.links.forEach((l) => (l.visible = false)); for (const k in R.nodes) R.nodes[k].scale.setScalar(1); R.crowd.forEach((g) => g.scale.setScalar(1)); }
function notes(f, k = 1, x0 = 0.5, z0 = -2.4) { R.notes.forEach((s, i) => { const u = pm(f * 0.012 + i / R.notes.length), a = i * 2.4 + u * 4; put(s, x0 - 0.5 + (i % 7) * 0.16 + Math.sin(a) * 0.35 * u, 0.95 + u * 2.4, z0 + Math.cos(a) * 0.3 * u + 0.2, 0, k * (0.6 + 0.8 * Math.sin(u * Math.PI))); }); }
const splash = (f, a = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = 0.22 * a; for (let i = 0; i < 9; i++) { const u = pm(f * 0.004 + i / 9); g.fillStyle = RAINBOW[i % 7]; g.beginPath(); g.arc((120 + (i * 241) % 860) * k, (600 + (i * 397) % 700) * k, (90 + 60 * Math.sin(u * 6.28)) * k, 0, 7); g.fill(); } g.restore(); };

const HOOK_CAM = { pos: [0.1, 1.35, 1.4], look: [0.25, 1.35, -2.4], fov: 50 };
const hookOv = (a = 1) => hookQ("SESLERİ RENK", "OLARAK GÖRENLER", a, "#ffffff", ACC);
const kidAtPiano = (A, f, st, o = {}) => A.push({ id: "ada", pos: [-0.3, 0.5, -1.9], st: st(2921, { face: "happy", legs: "sit", arms: "reach", look: 0.6, ...o }) });

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      kidAtPiano(A, f, st); notes(f, 1);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.4, 1.0], look: [0.25, 1.4, -2.4], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.2, -2];
      overlay = all(splash(f, X.span(f, sw(5), sw(6) + 6)), hookOv(), card("BİR NOTA = BİR RENK", "Bazı insanlar böyle algılıyor", X.span(f, sw(5), sw(5) + 6)));
      break;
    }
    case "letters": {
      const tA = sw(2) - 2, t5 = sw(6) - 2; // "A", "beş"
      const [bB, bA, b5, bK] = R.blocks;
      put(bB, BX - 0.95, 1.18, -1.2, 0.15, 1); put(bA, BX - 0.32, 1.18, -1.15, -0.1, 1); put(b5, BX + 0.32, 1.18, -1.15, 0.1, 1); put(bK, BX + 0.95, 1.18, -1.2, -0.15, 1);
      const pop = (b, t) => { if (f >= t) { b.userData.syn.visible = true; b.userData.plain.visible = false; const s = 1 + 0.25 * Math.max(0, 1 - (f - t) / 10); b.scale.setScalar(s); b.position.y = 1.18 + 0.1 * Math.max(0, 1 - (f - t) / 10); } };
      pop(bA, tA); pop(b5, t5);
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 1.75, 1.6], look: [BX, 1.25, -1.2], fov: 50 }, { f: sh.f1, pos: [BX, 1.7, 1.2], look: [BX, 1.25, -1.2], fov: 50 }]);
      focusPt = [BX, 1.2, -1.2];
      overlay = all(line(f < t5 ? "A HARFİ HEP" : "5 SAYISI HEP", 330, "#ffffff", 120), line(f < t5 ? "KIRMIZI" : "YEŞİL", 460, f < t5 ? "#ff4a4a" : "#5ad05a", 150, f < t5 ? X.span(f, sw(5) - 3, sw(5) + 6) : X.span(f, sw(9) - 3, sw(9) + 6)));
      break;
    }
    case "name": {
      kidAtPiano(A, f, st, { face: "wow", arms: "cheer" }); notes(f, 1.3);
      FX.push({ kind: "sparkle", t: f / 30, pos: [-0.4, 1.9, -1.8], size: 1.0 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, 1.25, 1.6], look: [-0.1, 1.45, -2.0], fov: 50 }, { f: sh.f1, pos: [-0.3, 1.25, 1.2], look: [-0.1, 1.45, -2.0], fov: 50 }]);
      focusPt = [-0.4, 1.2, -1.9];
      const rb = (g, w) => { const k = w / 1080, p = X.back(X.span(f, sw(1) - 3, sw(1) + 8)); if (p <= 0.01) return; g.save(); g.translate(540 * k, 420 * k); g.scale(p, p); g.font = FONT(900, 150 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; const t = "SİNESTEZİ"; const tw = g.measureText(t).width; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(t, 0, 0); const gr = g.createLinearGradient(-tw / 2, 0, tw / 2, 0); RAINBOW.forEach((c, i) => gr.addColorStop(i / 6, c)); g.fillStyle = gr; g.fillText(t, 0, 0); g.restore(); };
      overlay = all(splash(f, 1), line("BUNA", 290, "#ffffff", 90), rb);
      break;
    }
    case "links": {
      R.links.forEach((l, i) => { const p = X.span(f, sw(3) - 6 + i * 4, sw(3) + i * 4); if (p > 0) { l.visible = true; l.scale.set(1, Math.max(0.01, p), 1); } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BRX, BRY + 0.1, 6.5], look: [BRX, BRY + 0.1, 0], fov: 50 }, { f: sh.f1, pos: [BRX, BRY + 0.1, 5.8], look: [BRX, BRY + 0.1, 0], fov: 50 }]);
      focusPt = [BRX, BRY, 0];
      overlay = all(line("DUYULAR ARASINDA", 330, "#ffffff", 115), line("FAZLADAN BAĞLANTI", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "trigger": {
      R.links.forEach((l) => (l.visible = true));
      const A0 = R.nodes.ses.position, B0 = R.nodes.renk.position;
      const t1 = X.span(f, sh.f0, sw(2)), t2 = X.span(f, sw(3), sw(5));
      if (t1 < 1) put(R.pulse, A0.x - 1.2 + 1.2 * t1, A0.y, 0.4, 0, 1.2); else put(R.pulse, A0.x + (B0.x - A0.x) * t2, A0.y + (B0.y - A0.y) * t2, 0.45, 0, 1.2);
      R.nodes.ses.scale.setScalar(1 + 0.4 * X.span(f, sw(2) - 4, sw(2) + 2) * (1 - X.span(f, sw(2) + 10, sw(2) + 20)));
      R.nodes.renk.scale.setScalar(1 + 0.5 * X.span(f, sw(5) - 3, sw(5) + 3));
      if (f > sw(5)) FX.push({ kind: "burst", t: 0, pos: [B0.x, B0.y, 0.7], size: 0.9, opt: { col: "#ff8a8a" }, rot: f * 0.1 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BRX, BRY + 0.1, 5.4], look: [BRX, BRY + 0.1, 0], fov: 50 }, { f: sh.f1, pos: [BRX + 0.3, BRY + 0.2, 4.8], look: [BRX + 0.2, BRY + 0.2, 0], fov: 50 }]);
      focusPt = [BRX, BRY, 0];
      overlay = all(line("BİR DUYU UYARILINCA", 330, "#ffffff", 105), line("DİĞERİ DE DEVREDE!", 450, "#ff7a7a", 110, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "taste": {
      A.push({ id: "ada2", pos: [BX - 0.2, 0, 0.0], st: st(2921, { face: f > sw(2) ? "happy" : "talk", talk: E.talk(f), arms: "chin", look: 0.5 }) });
      const p = X.back(X.span(f, sw(2) - 4, sw(2) + 6));
      put(R.straw, BX + 0.42, 0.98, 0.3, f * 0.03, Math.max(0.001, p * 1.0));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.15, 1.0, 2.9], look: [BX + 0.1, 0.78, 0], fov: 50 }, { f: sh.f1, pos: [BX + 0.15, 1.0, 2.6], look: [BX + 0.1, 0.78, 0], fov: 50 }]);
      focusPt = [BX, 1.2, 0];
      const bub = (g, w) => { const k = w / 1080; g.save(); g.fillStyle = "#fff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(200 * k, 600 * k, 420 * k, 130 * k, 40 * k); g.fill(); g.stroke(); g.beginPath(); g.moveTo(330 * k, 728 * k); g.lineTo(360 * k, 800 * k); g.lineTo(390 * k, 728 * k); g.fill(); g.fillStyle = INKC; g.font = FONT(900, 70 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("KİTAP", 410 * k, 668 * k); g.restore(); };
      overlay = all(line("KELİMELERİN", 330, "#ffffff", 120), line("TADINI BİLE ALIYOR", 450, "#ff7aa0", 110, X.span(f, sw(2) - 3, sw(2) + 6)), bub, note("\"KİTAP\" = ÇİLEK TADI?", X.span(f, sw(2), sw(2) + 6), 700, 1480));
      break;
    }
    case "few": {
      R.crowd.forEach((g) => { if (g.userData.syn) g.scale.setScalar(1 + 0.12 * Math.abs(Math.sin(f / 6))); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX, 5.5, 6.5], look: [PX, 0.5, -1.3], fov: 50 }, { f: sh.f1, pos: [PX, 5.2, 6.0], look: [PX, 0.5, -1.3], fov: 50 }]);
      light = "day"; focusPt = [PX, 0.5, -1.3];
      overlay = all(line("İNSANLARIN", 330, "#ffffff", 120), line("KÜÇÜK BİR KISMI", 450, ACC, 120, X.span(f, sw(1) - 3, sw(1) + 6)));
      break;
    }
    case "unaware": {
      A.push({ id: "ada2", pos: [BX - 0.2, 0, 0.0], st: st(2921, { face: "think", arms: "shrug", look: 0.3 }) });
      FX.push({ kind: "question", pos: [BX + 0.3, 2.0, 0.0], size: 0.5 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.1, 1.0, 2.8], look: [BX, 0.78, 0], fov: 50 }, { f: sh.f1, pos: [BX + 0.1, 1.0, 2.5], look: [BX, 0.78, 0], fov: 50 }]);
      focusPt = [BX, 1.2, 0];
      overlay = all(line("ÇOĞU BUNUN", 330, "#ffffff", 125), line("FARKINDA BİLE DEĞİL", 450, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "world": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      kidAtPiano(A, f, st, f < LOOP ? { face: "laugh", arms: "present" } : {}); notes(f, 1);
      if (f < LOOP) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.6, 2.6], look: [0.1, 1.4, -2.2], fov: 52 }, { f: LOOP, pos: [0.15, 1.4, 1.6], look: [0.25, 1.35, -2.4], fov: 50 }]);
        overlay = all(splash(f, 1), line("HERKESİN DÜNYAYI", 330, "#ffffff", 110), line("BÖYLE GÖRDÜĞÜNÜ SANIYOR", 450, ACC, 95, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
      }
      focusPt = [0, 1.2, -2];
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
