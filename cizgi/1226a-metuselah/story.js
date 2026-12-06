// En yaşlı ağaç: Metuşelah — PMDARWIN (Barış anlatıcı sesi). Kaynak: ABD Orman Servisi; Britannica.
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "name", "age", "slow", "tough", "secret", "souvenir"];
const INKC = "#16140e", ACC = "#ffc04a", CARDBG = "rgba(24,22,14,.88)", SUBC = "#f4ecd8";
const TX = 0, TZ = -4;    // ağaç
const PX = -60;           // piramit şantiyesi
const LX = 40;            // halka / harita odası
let R = {};

function makeBristle(E) {
  const g = E.group(null, [TX, 0, TZ]), bark = [E.mat("#b89a70"), E.mat("#9a7a52"), E.mat("#c8b090")], dead = E.mat("#d8d0c0"), nd = [E.mat("#2a4a2a"), E.mat("#36583a")];
  let y = 0, x = 0, a = 0;
  for (let i = 0; i < 6; i++) { const h = 0.55, r = 0.42 - i * 0.05; const c = E.cyl(r * 0.85, r, h, bark[i % 3], [x, y, 0], { parent: g, seg: 9 }); c.rotation.z = a; c.rotation.y = i * 0.7; x += Math.sin(-a) * h; y += Math.cos(a) * h * 0.95; a = 0.25 * Math.sin(i * 1.9); }
  // ölü gümüşi dallar
  [[0.2, 2.6, 0.9, -0.9], [-0.3, 2.9, 1.1, 0.8], [0.1, 3.2, 0.8, -0.3]].forEach(([dx, yy, L, rz]) => { const b = E.cyl(0.05, 0.09, L, dead, [dx, yy, 0], { parent: g, seg: 6 }); b.rotation.z = rz; });
  // canlı iğne yaprak kümeleri (şişe fırçası)
  [[-0.9, 2.2, 0.2], [-1.2, 2.6, -0.2], [0.8, 2.0, 0.3], [1.1, 2.5, 0], [-0.4, 3.0, 0.3]].forEach(([px, py, pz], i) => { const b = E.cyl(0.03, 0.04, 0.6, bark[1], [px * 0.6, py - 0.3, pz], { parent: g, seg: 5 }); b.rotation.z = -px * 0.8; for (let k = 0; k < 3; k++) E.cyl(0.1, 0.1, 0.32, nd[(i + k) % 2], [px + k * 0.08 * Math.sign(px), py + k * 0.12, pz], { parent: g, seg: 8 }).rotation.z = -px * 0.6; });
  return g;
}
function makeSnail(E) { const g = E.group(null, [0, -50, 0]); E.sphere(0.06, E.mat("#c8b070"), [0, 0.04, 0], { parent: g, seg: 10, scale: [2.4, 0.6, 1] }); const sh = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.06, 0.035, 8, 20), E.mat("#b8703a")); sh.position.set(0, 0.11, 0); E.add(sh, g); E.sphere(0.035, E.mat("#a8602a"), [0, 0.11, 0], { parent: g, seg: 8 }); for (const s of [-1, 1]) E.cyl(0.006, 0.006, 0.07, E.mat("#c8b070"), [0.13, 0.06, s * 0.02], { parent: g, seg: 4 }); return g; }
function makeBug(E) { const g = E.group(null, [0, -50, 0]); E.sphere(0.05, E.mat("#2a2420"), [0, 0, 0], { parent: g, seg: 10, scale: [1.3, 0.8, 1] }); E.sphere(0.03, E.mat("#1a1410"), [0.06, 0, 0], { parent: g, seg: 8 }); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) E.cyl(0.004, 0.004, 0.06, E.mat("#1a1410"), [-0.02 + i * 0.025, -0.02, s * 0.04], { parent: g, seg: 4, rot: [s * 0.9, 0, 0], center: true }); return g; }
function ringsTex(E) { return canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#d8b880"; c.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 120; i > 0; i--) { c.strokeStyle = i % 2 ? "rgba(120,80,40,.6)" : "rgba(170,120,70,.35)"; c.lineWidth = 1.5 + r() * 1.5; c.beginPath(); for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283, rr = i * 2.05 * (1 + 0.05 * Math.sin(a * 3 + i * 0.1)); k ? c.lineTo(w / 2 + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr) : c.moveTo(w / 2 + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr); } c.stroke(); } c.fillStyle = "#6a4a2a"; c.beginPath(); c.arc(w / 2, h / 2, 6, 0, 7); c.fill(); }); }
function mapTex(E) { return canvasTex(E, 600, 1000, (c, w, h) => { c.fillStyle = "#e8dcb8"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(120,90,50,.45)"; c.lineWidth = 4; for (let i = 0; i < 14; i++) { c.beginPath(); for (let x = 0; x <= w; x += 20) { const y = 120 + i * 60 + 30 * Math.sin(x / 70 + i); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.fillStyle = "#5a7a4a"; for (let i = 0; i < 40; i++) { c.beginPath(); c.arc((i * 137) % w, 150 + (i * 241) % 760, 10, 0, 7); c.fill(); } c.fillStyle = "#3a5a8a"; c.font = "900 46px CizgiFont, Nunito, sans-serif"; c.textAlign = "center"; c.fillText("BEYAZ DAĞLAR", w / 2, 80); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.stone("#cfc8b8"), 600, 0.25, [0, -0.02, 0]);
  S.mountains({ z: -150, col: "#9aa0b8" }); S.clouds({ n: 5, y: 45, z: -150 });
  for (let i = 0; i < 9; i++) { const r = E.sphere(0.4 + (i % 3) * 0.3, E.mat("#b8b0a0"), [TX - 6 + i * 1.6, 0, TZ - 3 - (i % 4)], { seg: 8 }); r.scale.y = 0.6; }
  for (let i = 0; i < 4; i++) S.tree(TX - 14 + i * 9, TZ - 14 - (i % 2) * 4, { type: "pine", s: 0.9 });
  R.tree = makeBristle(E);
  R.snail = makeSnail(E); R.bugs = []; for (let i = 0; i < 6; i++) R.bugs.push(makeBug(E));
  R.spores = []; for (let i = 0; i < 10; i++) R.spores.push(E.sphere(0.04, E.mat("#8ad04a", { emissive: "#5aa020", glow: 0.6 }), [0, -50, 0], { seg: 6 }));
  R.shield = E.sphere(2.3, E.flat("#8ad0ff", { transparent: true, opacity: 0.16, fog: false }), [0, -50, 0], { seg: 28 }); R.shield.userData.noink = true;
  R.wind = []; for (let i = 0; i < 24; i++) { const s = E.box(0.5 + (i % 3) * 0.3, 0.015, 0.015, E.flat("#ffffff", { transparent: true, opacity: 0.6 }), [0, -50, 0], { center: true, noShadow: true }); s.userData.noink = true; R.wind.push(s); }
  // piramit şantiyesi
  E.ground(T.sand("#e8c890"), 80, 0.25, [PX, -0.01, 0]);
  const blk = E.mat("#d8b878", { map: T.stone("#d8b878") });
  for (let i = 0; i < 5; i++) { const s = 16 - i * 3; E.box(s, 1.6, s, blk, [PX, i * 1.6, -14]); }
  E.box(2.2, 0.1, 10, E.mat("#c8a868"), [PX + 7, 1.6, -8], { rot: [0.32, 0, 0] });
  R.block = E.box(1.2, 0.9, 1.2, blk, [0, -50, 0]);
  // halka + harita odası (LX)
  S.room({ x: LX, w: 8, d: 6, h: 4.5, wall: T.wallpaper("#2a2418", "#30281c", "dots"), floor: T.planks("#3a3022"), door: false, window: false });
  E.ground(T.planks("#3a3022"), 30, 0.3, [LX, -0.01, 0]);
  R.disk = E.cyl(1.1, 1.1, 0.25, [E.mat("#7a5a3a"), E.mat("#ffffff", { map: ringsTex(E) }), E.mat("#ffffff", { map: ringsTex(E) })], [LX, 2.1, -1.2], { seg: 40, rot: [Math.PI / 2, 0, 0], center: true });
  R.map = E.plane(2.6, 4.3, E.flat("#ffffff", { map: mapTex(E) }), [LX, 2.25, -2.9], { noShadow: true });
  E.actor("isci1", { skin: "#b8804a", shirt: "#f0e8d0", pants: "#f0e8d0", hair: "short", hairCol: "#1a1010", seed: 1311 });
  E.actor("isci2", { skin: "#a8703a", shirt: "#e8dcc0", pants: "#e8dcc0", hair: "short", hairCol: "#1a1010", seed: 1312 });
  E.actor("korucu", { skin: "#e0b088", shirt: "#6a7a4a", pants: "#5a4a3a", hair: "short", hairCol: "#5a3a20", hat: "fedora", hatCol: "#8a6a3a", seed: 1313 });
  E.actor("turist", { skin: "#f0c8a8", shirt: "#e05a5a", pants: "#3a5a8a", hair: "spiky", hairCol: "#d8a040", hat: "cap", hatCol: "#3a8ad0", seed: 1314 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.snail, R.block, R.shield, ...R.bugs, ...R.spores, ...R.wind); R.disk.visible = false; R.map.visible = false; }

// kanca: gün batımında dağ yamacında bükülmüş yaşlı çam
const HOOK_CAM = { pos: [TX + 2.4, 1.4, TZ + 6.5], look: [TX, 2.1, TZ], fov: 50 };
const hookOv = (a = 1) => all(hookQ("PİRAMİTLERDEN", "DAHA YAŞLI AĞAÇ", a, "#ffffff", ACC), card("KALİFORNİYA · ABD", "Kurak, soğuk bir dağ yamacı", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "golden", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B1 = sw(1) - 3, B2 = sw(4) - 3; // "piramitler yapılırken" → şantiye, "yaşayan" → ağaç
      if (f < B1 || f >= B2) {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [TX + 2.0, 1.5, TZ + 5.5], look: [TX, 2.1, TZ], fov: 50 }], { creep: 0 });
        focusPt = [TX, 2, TZ];
        overlay = f < B1 ? hookOv() : all(line("ZATEN YAŞAYAN", 330, "#ffffff", 120), line("BİR AĞAÇ", 450, ACC, 140));
      } else {
        const t = (f - B1) / 30;
        put(R.block, PX + 7 - t * 0.5, 0.3 + t * 0.15, -4 - t * 0.9, 0, 1);
        A.push({ id: "isci1", pos: [PX + 6.4 - t * 0.5, 0, -2.4 - t * 0.9], st: { ...st(1311, { face: "determined", arms: "reach" }), legs: "walk", phase: f / 18 } });
        A.push({ id: "isci2", pos: [PX + 7.6 - t * 0.5, 0, -2.2 - t * 0.9], st: { ...st(1312, { face: "determined", arms: "reach" }), legs: "walk", phase: f / 18 + 0.5 } });
        cam = E.camAt(f, [{ f: B1, pos: [PX + 9, 2.2, 6], look: [PX + 2, 4, -14], fov: 52 }, { f: B2, pos: [PX + 8.5, 2.4, 5], look: [PX + 2, 4.5, -14], fov: 52 }]);
        focusPt = [PX + 4, 3, -10];
        overlay = all(tint("#ffb060", 0.1), line("PİRAMİTLER YAPILIRKEN", 330, "#ffffff", 100), card("MISIR", "Yaklaşık 4.500 yıl önce"));
      }
      break;
    }
    case "name": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 1.0, 1.9, TZ + 3.6], look: [TX, 2.3, TZ], fov: 50 }, { f: sh.f1, pos: [TX + 0.9, 2.0, TZ + 3.2], look: [TX, 2.4, TZ], fov: 50 }]);
      focusPt = [TX, 2.3, TZ];
      overlay = all(line("ADI", 330, "#ffffff", 120), stampTxt("METUŞELAH", 470, "#8a5a2a", 130, X.span(f, sw(1) - 2, sw(1) + 6), -0.05));
      break;
    }
    case "age": {
      R.disk.visible = true; R.disk.rotation.set(Math.PI / 2, 0, f * 0.003);
      const n = Math.round(4800 * X.smooth(X.span(f, sh.f0 + 4, sw(5))));
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.1, 3.6], look: [LX, 2.1, -1.2], fov: 46 }, { f: sh.f1, pos: [LX, 2.1, 3.2], look: [LX, 2.1, -1.2], fov: 46 }], { creep: 0.03 });
      focusPt = [LX, 2.1, -1.2];
      const counter = (g, w) => { const k = w / 1080; g.save(); g.font = FONT(900, 150 * k); g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 20 * k; g.strokeStyle = INKC; g.fillStyle = ACC; const t = n.toLocaleString("tr-TR") + (n >= 4800 ? "+" : ""); g.strokeText(t, 540 * k, 1500 * k); g.fillText(t, 540 * k, 1500 * k); g.font = FONT(900, 60 * k); g.fillStyle = "#fff"; g.lineWidth = 12 * k; g.strokeText("YAŞINDA", 540 * k, 1590 * k); g.fillText("YAŞINDA", 540 * k, 1590 * k); g.restore(); };
      overlay = all(line("HER HALKA = 1 YIL", 330, "#ffffff", 110), line("KILÇIKLI ÇAM", 450, ACC, 120, X.span(f, sw(7) - 3, sw(7) + 6)), counter);
      break;
    }
    case "slow": {
      light = "day";
      R.wind.forEach((s, i) => { const u = pm(f * 0.04 + i * 0.137); put(s, TX - 6 + u * 12, 0.5 + (i % 8) * 0.45, TZ + 1.5 - (i % 5) * 0.6, 0, 1); });
      put(R.snail, TX + 0.9 + (f - sh.f0) * 0.0015, 0, TZ + 1.6, Math.PI, 2.2);
      R.tree.rotation.z = 0.015 * Math.sin(f / 3);
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 1.6, 1.0, TZ + 5.5], look: [TX + 0.4, 1.5, TZ], fov: 50 }, { f: sh.f1, pos: [TX + 1.4, 0.9, TZ + 4.8], look: [TX + 0.4, 1.4, TZ], fov: 50 }]);
      focusPt = [TX + 0.5, 1, TZ + 1];
      overlay = all(tint("#a8c8e8", 0.12), line("ÇOK YAVAŞ BÜYÜYOR", 330, "#ffffff", 110), bullets(["KURAK", "SOĞUK", "RÜZGÂRLI"], 1360, [X.span(f, sw(1) - 3, sw(1) + 4), X.span(f, sw(2) - 3, sw(2) + 4), X.span(f, sw(4) - 3, sw(4) + 4)]));
      break;
    }
    case "tough": {
      put(R.shield, TX, 1.6, TZ, 0, 1); R.shield.material.opacity = 0.14 + 0.06 * Math.sin(f / 5);
      R.bugs.forEach((b, i) => { const t = pm(f * 0.015 + i / 6), a = i * 1.05, r = 2.3 + 2.2 * Math.abs(Math.cos(t * Math.PI)); put(b, TX + Math.cos(a) * r, 0.6 + (i % 3) * 0.9, TZ + Math.sin(a) * r * 0.6 + 0.4, -a, 2); });
      R.spores.forEach((s, i) => { const t = pm(f * 0.02 + i / 10), a = i * 0.63 + 0.3, r = 2.35 + 1.8 * Math.abs(Math.sin(t * Math.PI)); put(s, TX + Math.cos(a) * r, 1.2 + (i % 4) * 0.6, TZ + Math.sin(a) * r * 0.6 + 0.4, 0, 1.5); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 1.5, 1.8, TZ + 8], look: [TX, 1.8, TZ], fov: 50 }, { f: sh.f1, pos: [TX + 1.3, 1.8, TZ + 7.2], look: [TX, 1.8, TZ], fov: 50 }]);
      focusPt = [TX, 1.8, TZ];
      overlay = all(line("HASTALIK VE BÖCEKLER", 330, "#ffffff", 100), line("ZARAR VEREMİYOR", 450, "#5ad08a", 115, X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "secret": {
      R.map.visible = true;
      A.push({ id: "korucu", pos: [LX + 0.75, 0, -1.6], st: st(1313, { face: "sly", arms: "whisper", look: -0.4 }), flip: true });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.2, 2.0, 2.6], look: [LX + 0.2, 1.95, -2.0], fov: 50 }, { f: sh.f1, pos: [LX + 0.2, 2.0, 2.2], look: [LX + 0.2, 1.95, -2.0], fov: 50 }]);
      focusPt = [LX + 0.3, 1.9, -2];
      const pins = (g, w, h) => { const k = w / 1080; g.save(); for (let i = 0; i < 5; i++) { const x = (230 + i * 150) * k, y = (820 + (i % 2) * 140 + 20 * Math.sin(f / 8 + i)) * k; g.fillStyle = "#e03a3a"; g.beginPath(); g.arc(x, y, 30 * k, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = FONT(900, 44 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", x, y + 2 * k); } g.restore(); };
      overlay = all(pins, line("YERİ TAM OLARAK", 330, "#ffffff", 115), stampTxt("GİZLİ", 1350, "#c0302a", 150, X.span(f, sw(5) - 2, sw(5) + 6), -0.1));
      break;
    }
    case "souvenir": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const B = sw(4) - 3; // "hatıra parçası" → koparmaya uzanır, korucu durdurur
        A.push({ id: "turist", pos: [TX + 1.0, 0, TZ + 1.4], st: st(1314, { face: f < B ? "smirk" : "shock", arms: f < B ? "hang" : "reach", look: -0.6 }), flip: true });
        A.push({ id: "korucu", pos: [TX - 1.2, 0, TZ + 1.8], st: st(1313, { face: "angry", arms: f < B ? "hang" : "point", look: 0.6 }) });
        if (f >= B) FX.push({ kind: "cross", pos: [TX + 0.55, 2.6, TZ + 1.2], size: 0.6 * X.back(X.span(f, B, B + 8)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [TX, 1.6, TZ + 6.2], look: [TX, 1.7, TZ + 1], fov: 50 }, { f: LOOP, pos: [TX + 0.4, 1.6, TZ + 5.6], look: [TX, 1.7, TZ + 1], fov: 50 }]);
        focusPt = [TX, 1.6, TZ + 1.4];
        overlay = all(line("ÇÜNKÜ İNSANLAR", 330, "#ffffff", 115), line("HATIRA PARÇASI KOPARMASIN", 450, "#ff6a4a", 90, X.span(f, B, B + 8)));
      } else {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [TX, 2, TZ];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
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
