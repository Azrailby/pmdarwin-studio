// Uyuşan ayak: neden karıncalanır? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Cleveland Clinic; NHS.
export const meta = { fps: 30 };
const BEGEN_KELIME = 28, CTA_Y = 0.068;

const NAMES = ["hook", "why", "pressure", "blood", "signal", "fire", "tingle", "walk"];
const INKC = "#16121c", ACC = "#ffcf3a", CARDBG = "rgba(22,18,30,.88)", SUBC = "#efe6ff";
const LX = 40, LY = 1.5;  // bacak kesiti stüdyosu
let R = {};

export function build(E) {
  const { S, T, THREE } = E;
  // ---- oturma odası ----
  S.room({ x: 0, z: -1, w: 8, d: 6, h: 3.6, wall: T.wallpaper("#cfe0e8", "#bcd2dc", "stripe"), floor: T.planks("#a8784a"), door: true, window: true });
  E.ground(T.planks("#a8784a"), 40, 0.35, [0, -0.02, 0]);
  S.rug(0, 0.2, 4, 3, "#3a6a8a");
  const sofa = E.group(null, [0.2, 0, -3.1]), sc = E.mat("#c85a4a");
  E.box(3, 0.5, 1, sc, [0, 0, 0], { parent: sofa }); E.box(3, 0.7, 0.25, sc, [0, 0.5, -0.38], { parent: sofa }); for (const s of [-1, 1]) E.box(0.25, 0.75, 1, sc, [s * 1.5, 0, 0], { parent: sofa });
  R.cush = E.box(0.9, 0.18, 0.7, E.mat("#e8b84a"), [0, 0, 0.1]);
  S.frame(-1.8, 2.0, -3.95, { kind: "landscape" });
  E.box(0.6, 0.5, 0.4, E.mat("#6a4a2a"), [2.2, 0, -2.6]); S.bush(2.2, -2.6, 0.35, "#4a9a4a").position.y = 0.5;
  E.actor("ali", { skin: "#f0c8a0", shirt: "#4a9a6a", pants: "#3a4a7a", hair: "short", hairCol: "#3a2414", seed: 2711 });

  // ---- bacak kesiti stüdyosu ----
  S.room({ x: LX, z: -1, w: 10, d: 6, h: 5, wall: T.wallpaper("#20283a", "#263048", "dots"), floor: T.planks("#2a3040"), door: false, window: false });
  E.ground(T.planks("#2a3040"), 40, 0.3, [LX, -0.015, 0]);
  E.box(4.4, LY - 0.45, 1.4, E.mat("#3a4058"), [LX, 0, -0.1]); // kaide
  const skin = E.mat("#ffd8b8", { transparent: true, opacity: 0.42 });
  const leg = E.cyl(0.45, 0.45, 3.2, skin, [LX - 0.2, LY, 0], { rot: [0, 0, Math.PI / 2], center: true, seg: 32 }); leg.castShadow = false; leg.renderOrder = 2; leg.material.depthWrite = false;
  R.foot = E.group(null, [LX + 1.55, LY, 0]);
  const fm = E.mat("#f0c8a0", { transparent: true, opacity: 0.45 }); fm.depthWrite = false;
  E.sphere(0.5, fm, [0.1, 0, 0], { parent: R.foot, seg: 20, scale: [0.9, 1, 1] }); E.sphere(0.35, fm, [0.15, 0.45, 0], { parent: R.foot, seg: 16, scale: [0.7, 1.3, 0.9] });
  // sinir (sarı) + damar (kırmızı) parçaları
  R.nerve = []; R.vessel = [];
  for (let i = 0; i < 18; i++) { const x = LX - 1.75 + i * 0.19; R.nerve.push(E.cyl(0.075, 0.075, 0.2, E.mat("#ffd84a", { emissive: "#a08000", glow: 0.3 }), [x, LY + 0.12, 0.05], { rot: [0, 0, Math.PI / 2], center: true, seg: 10 })); R.vessel.push(E.cyl(0.11, 0.11, 0.2, E.mat("#9a1a2a"), [x, LY - 0.14, -0.05], { rot: [0, 0, Math.PI / 2], center: true, seg: 12 })); }
  // üstten bastıran bacak
  R.top = E.group(null, [LX, LY + 1.4, 0]); E.box(0.95, 0.7, 1.0, E.mat("#5a6272", { map: T.metal("#5a6272") }), [0, 0, 0], { parent: R.top, center: true });
  E.label(T.sign("BASKI", { bg: "#ffcf3a", size: 170 }), 0.85, 0.32, [0, 0.02, 0.51], { parent: R.top });
  R.blood = []; for (let i = 0; i < 16; i++) R.blood.push(E.sphere(0.085, E.mat("#ff8a8a", { emissive: "#ff2a2a", glow: 0.4 }), [0, -50, 0], { seg: 8 }));
  R.sig = []; for (let i = 0; i < 10; i++) { const s = E.sphere(0.09, E.flat("#fffbe0", { fog: false }), [0, -50, 0], { seg: 10 }); s.userData.noink = true; R.sig.push(s); }
  R.brain = E.group(null, [LX - 1.35, LY + 1.75, -0.3]);
  E.sphere(0.45, E.mat("#f0a0b0"), [0, 0, 0], { parent: R.brain, seg: 20, scale: [1.2, 0.85, 0.9] });
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.28 - i * 0.06, 0.02, 6, 24, Math.PI), E.mat("#c87080")); t.position.set(-0.15 + i * 0.15, 0.05, 0.4); t.rotation.z = 0.3; E.add(t, R.brain); }
  E.label(T.sign("BEYİN", { bg: "#f6e8ff", size: 150 }), 0.7, 0.26, [LX - 1.35, LY + 1.12, -0.2], {});
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(...R.blood, ...R.sig); pinch(0); }
function pinch(p) { // p 0..1: orta kısımda sinir ve damar ezilir
  const f = (x) => Math.max(0.25, 1 - 0.75 * p * Math.max(0, 1 - Math.abs(x - LX) / 0.55));
  R.nerve.forEach((m) => { const k = f(m.position.x); m.scale.set(k, 1, k); });
  R.vessel.forEach((m) => { const k = f(m.position.x); m.scale.set(k, 1, k); });
  R.top.position.y = LY + 1.45 - 0.75 * p;
}
// kan akışı: soldan sağa (ayağa); p arttıkça ezilmede durur
function blood(f, p) {
  R.blood.forEach((b, i) => { const u = pm(f * 0.012 + i / R.blood.length); let x = LX - 1.75 + u * 3.3; if (p > 0.5 && x > LX - 0.35 && i % 4) x = LX - 0.35 - (i % 3) * 0.12; if (p > 0.5 && x > LX - 0.35 && !(i % 4)) {} put(b, x, LY - 0.14 + 0.03 * Math.sin(i * 2 + f / 5), -0.05 + 0.04 * Math.cos(i), 0, 1); });
}
// sinyaller: ayaktan (sağ) beyne (sol); blocked → ezilmede söner
function signals(f, blocked, speed = 0.02, n = 10) {
  R.sig.forEach((s, i) => { if (i >= n) return; const u = pm(f * speed + i / n); const x = LX + 1.4 - u * 3.2; if (blocked && x < LX + 0.25) return; put(s, x, LY + 0.12, 0.1, 0, 1 + 0.3 * Math.sin(f * 0.6 + i)); });
}
function fizz(FX, f, pos, k = 1) { // karıncalanma: ayakta kıvılcım/yıldız
  FX.push({ kind: "sparkle", t: f / 30, pos, size: 0.55 * k });
  FX.push({ kind: "stars", t: f / 30, pos: [pos[0], pos[1] + 0.12, pos[2] + 0.02], size: 0.5 * k });
}

const HOOK_CAM = { pos: [0.35, 1.05, 2.9], look: [0, 0.85, 0], fov: 50 };
const hookOv = (a = 1) => hookQ("AYAĞIN", "NEDEN UYUŞUR?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = sw(4) - 2; // "kalkınca" → ayağa kalkar, sendeler
      if (f < B) {
        A.push({ id: "ali", pos: [0, 0.18, 0.1], st: st(2711, { face: "nervous", legs: "sit", arms: "hip", look: 0.4 }) });
        fizz(FX, f, [0.32, 0.3, 0.3], 1);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [0.35, 1.05, 2.6], look: [0, 0.85, 0], fov: 50 }], { creep: 0 });
        overlay = all(hookOv(), card("BAĞDAŞ KURDUN…", "Kalkınca ayağın karıncalanıyor", X.span(f, sw(1), sw(1) + 6)));
      } else {
        const w = Math.sin(f * 0.35) * 8;
        A.push({ id: "ali", pos: [0.05, 0, 0.3], st: st(2711, { face: "scared", arms: "shrug", tilt: w, look: -0.3 }) });
        fizz(FX, f, [0.3, 0.18, 0.5], 1.3);
        cam = E.camAt(f, [{ f: B, pos: [0.3, 1.0, 3.6], look: [0, 1.0, 0], fov: 50 }, { f: sh.f1, pos: [0.3, 1.0, 3.3], look: [0, 1.0, 0], fov: 50 }]);
        overlay = all(line("KALKINCA", 330, "#ffffff", 120), line("KARINCALANMA!", 450, ACC, 120, X.span(f, sw(6) - 3, sw(6) + 6)));
      }
      focusPt = [0, 0.8, 0.2];
      break;
    }
    case "why": {
      A.push({ id: "ali", pos: [0.05, 0, 0.3], st: st(2711, { face: "shock", arms: "shrug", look: 0.3 }) });
      FX.push({ kind: "question", pos: [0.55, 2.2, 0.3], size: 0.6 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      fizz(FX, f, [0.3, 0.18, 0.5], 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.3, 3.0], look: [0, 1.35, 0], fov: 50 }, { f: sh.f1, pos: [0.2, 1.3, 2.7], look: [0, 1.35, 0], fov: 50 }]);
      focusPt = [0, 1.3, 0.3];
      overlay = line("NEDEN?", 360, ACC, 170, X.back(X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "pressure": {
      const B = sw(5) - 3; // "sinirlerin" → kesit
      if (f < B) {
        A.push({ id: "ali", pos: [0, 0.18, 0.1], st: st(2711, { face: f > sw(3) ? "sleep" : "happy", legs: "sit", arms: "hold", prop: { kind: "phone" }, look: 0.2 }) });
        const tm = Math.round(10 + 50 * X.span(f, sh.f0, B));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.0, 2.8], look: [0, 0.85, 0], fov: 50 }, { f: B, pos: [0.4, 1.0, 2.5], look: [0, 0.85, 0], fov: 50 }]);
        focusPt = [0, 0.8, 0.1];
        overlay = all(line("UZUN SÜRE", 330, "#ffffff", 120), line("AYNI POZİSYON", 450, ACC, 115, X.span(f, sw(2) - 3, sw(2) + 6)), card("⏱ " + tm + " DAKİKA", "Bağdaş kurulu"));
      } else {
        const p = X.smooth(X.span(f, B, sw(7) + 4));
        pinch(p); blood(f, 0); signals(f, false, 0.02, 6);
        cam = E.camAt(f, [{ f: B, pos: [LX + 0.15, LY + 0.35, 6.2], look: [LX + 0.1, LY + 0.1, 0], fov: 50 }, { f: sh.f1, pos: [LX + 0.15, LY + 0.35, 5.6], look: [LX + 0.1, LY + 0.1, 0], fov: 50 }]);
        focusPt = [LX, LY, 0];
        const lbl = (g, w) => { const k = w / 1080; g.save(); g.font = FONT(900, 48 * k); g.textAlign = "left"; g.lineJoin = "round"; g.lineWidth = 10 * k; g.strokeStyle = INKC; for (const [t, x, y, c] of [["SİNİR", 640, 1420, "#ffd84a"], ["DAMAR", 640, 1490, "#ff6a6a"]]) { g.strokeText(t, x * k, y * k); g.fillStyle = c; g.fillText(t, x * k, y * k); } g.restore(); };
        overlay = all(line("SİNİRLERİN ÜZERİNE", 330, "#ffffff", 100), line("BASKI BİNİYOR", 450, "#ff8a5a", 125, X.span(f, sw(7) - 3, sw(7) + 6)), lbl);
      }
      break;
    }
    case "blood": {
      pinch(1); blood(f, 1); signals(f, true, 0.02, 6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX - 0.25, LY + 0.1, 4.0], look: [LX - 0.2, LY - 0.1, 0], fov: 50 }, { f: sh.f1, pos: [LX - 0.25, LY + 0.1, 3.6], look: [LX - 0.2, LY - 0.1, 0], fov: 50 }]);
      focusPt = [LX, LY, 0];
      if (f > sw(4) - 3) FX.push({ kind: "cross", pos: [LX + 0.1, LY - 0.15, 0.6], size: 0.4 * X.back(X.span(f, sw(4) - 3, sw(4) + 5)) });
      overlay = all(line("SİNİRLERE GİDEN KAN", 330, "#ffffff", 100), line("AZALIYOR ↓", 450, "#ff5a5a", 130, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "signal": {
      const B = sw(6) - 3; // "ayağın uyuşuyor" → oda: ayak "uyuyor"
      if (f < B) {
        pinch(1); signals(f, true, 0.025, 10);
        if (f > sw(3)) FX.push({ kind: "cross", pos: [LX + 0.1, LY + 0.5, 0.6], size: 0.45 * X.back(X.span(f, sw(3), sw(3) + 8)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [LX - 0.2, LY + 0.6, 7.2], look: [LX - 0.2, LY + 0.45, 0], fov: 50 }, { f: B, pos: [LX - 0.2, LY + 0.6, 6.6], look: [LX - 0.2, LY + 0.45, 0], fov: 50 }]);
        focusPt = [LX, LY, 0];
        overlay = all(line("BEYNE SİNYAL", 330, "#ffffff", 120), line("GİDEMİYOR", 450, "#ff5a5a", 130, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        const C = sw(6) + 30; // uzun sessizlik: ikinci açı
        A.push({ id: "ali", pos: [0, 0.18, 0.1], st: st(2711, { face: f < C ? "think" : "shock", legs: "sit", arms: f < C ? "hold" : "facepalm", prop: f < C ? { kind: "phone" } : null, look: 0.4 }) });
        FX.push({ kind: "zzz", t: f / 30, pos: [0.5, 0.45, 0.35], size: 0.55 });
        if (f < C) cam = E.camAt(f, [{ f: B, pos: [0.5, 0.85, 2.9], look: [0.1, 0.85, 0], fov: 50 }, { f: C, pos: [0.45, 0.85, 2.6], look: [0.1, 0.85, 0], fov: 50 }]);
        else cam = E.camAt(f, [{ f: C, pos: [-0.5, 1.2, 2.9], look: [0.1, 0.85, 0], fov: 50 }, { f: sh.f1, pos: [-0.4, 1.2, 2.6], look: [0.1, 0.85, 0], fov: 50 }]);
        focusPt = [0.2, 0.5, 0.2];
        overlay = all(tint("#6a8ad0", 0.1), line("AYAĞIN", 330, "#ffffff", 120), stampTxt("UYUŞTU", 1480, "#4a6ad0", 130, X.span(f, B + 6, B + 14), -0.08));
      }
      break;
    }
    case "fire": {
      const B = sw(2) - 2; // "kalkıyor" → baskı kalkar
      const p = 1 - X.smooth(X.span(f, sh.f0 + 2, B + 6));
      pinch(p); blood(f, p);
      const go = f >= sw(4) - 3;
      signals(f, !go && p > 0.3, go ? 0.06 : 0.02, 10);
      if (go) { for (let i = 0; i < 4; i++) { const x = LX + 1.4 - pm(f * 0.05 + i * 0.25) * 3.2; FX.push({ kind: "burst", t: 0, pos: [x, LY + 0.14, 0.4], size: 0.35 + 0.1 * Math.sin(f + i), opt: { col: "#fff3a8" }, rot: f * 0.3 + i }); } }
      flash = go ? 0.25 * (1 - X.span(f, sw(5), sw(5) + 8)) * (f >= sw(5) ? 1 : 0) : 0;
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.15, LY + 0.35, 6.2], look: [LX + 0.1, LY + 0.1, 0], fov: 50 }, { f: sh.f1, pos: [LX + 0.15, LY + 0.3, 5.4], look: [LX + 0.1, LY + 0.1, 0], fov: 50 }]);
      focusPt = [LX, LY, 0];
      overlay = all(line("BASKI KALKIYOR", 330, "#ffffff", 115), line("SİNİRLER ATEŞLENİYOR!", 450, ACC, 95, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "tingle": {
      const w = Math.sin(f * 0.4) * 6;
      A.push({ id: "ali", pos: [0.05, 0, 0.3], st: st(2711, { face: "nervous", arms: "reach", tilt: w, look: 0.3, sweat: true }) });
      fizz(FX, f, [0.3, 0.18, 0.5], 1.5);
      const B = sw(4) - 3; // "sinirlerin tekrar çalışmaya" → yakın plan ayak
      if (f < B) cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.0, 3.4], look: [0, 1.0, 0], fov: 50 }, { f: B, pos: [0.3, 1.0, 3.1], look: [0, 1.0, 0], fov: 50 }]);
      else cam = E.camAt(f, [{ f: B, pos: [0.9, 0.75, 2.8], look: [0.2, 0.7, 0.3], fov: 50 }, { f: sh.f1, pos: [0.85, 0.75, 2.5], look: [0.2, 0.7, 0.3], fov: 50 }]);
      focusPt = [0.2, 0.4, 0.4];
      overlay = all(line("O \"İĞNE BATMASI\" HİSSİ", 330, "#ffffff", 95), line("SİNİRLER TEKRAR ÇALIŞIYOR", 450, "#5ad08a", 90, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "walk": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const t = X.span(f, sh.f0, LOOP);
        A.push({ id: "ali", pos: [-1.2 + t * 2.4, 0, 0.5], st: st(2711, { face: "happy", legs: "walk", phase: f / 16 }), flip: true });
        if (t < 0.5) fizz(FX, f, [-1.2 + t * 2.4 + 0.25, 0.18, 0.7], 1 - t * 2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.15, 4.4], look: [0, 1.0, 0], fov: 50 }, { f: LOOP, pos: [0, 1.15, 4.0], look: [0, 1.0, 0], fov: 50 }]);
        focusPt = [0, 1, 0.5];
        overlay = all(line("BİRAZ YÜRÜ", 330, "#ffffff", 130), line("BİRKAÇ DAKİKADA GEÇER", 450, "#5ad08a", 100, X.span(f, sw(2) - 3, sw(2) + 6)));
        if (f > sw(4)) FX.push({ kind: "check", pos: [0.9, 2.2, 0.4], size: 0.5 * X.back(X.span(f, sw(4), sw(4) + 8)) });
      } else {
        A.push({ id: "ali", pos: [0, 0.18, 0.1], st: st(2711, { face: "nervous", legs: "sit", arms: "hip", look: 0.4 }) });
        fizz(FX, f, [0.32, 0.3, 0.3], 1);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0.8, 0.2];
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
