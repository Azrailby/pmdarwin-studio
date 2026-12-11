// Soğukta dilini demire değdirmek — PMDARWIN (Barış anlatıcı sesi). Kaynak: Scientific American.
// PLAN:
// hook — karlı bahçede çocuğun dili demir direğe yapışmış, "SOĞUKTA DİLİNİ DEMİRE DEĞDİRSEN YAPIŞIR MI?"
// wet — yakın plan ıslak dil, "ÇÜNKÜ DİLİN ISLAK"
// freeze — dil mavileşip buz tutar, "NEM BİR ANDA DONAR · BUZ = YAPIŞTIRICI"
// dontpull — "SAKIN ÇEKME!" damgası, çocuk panikte
// water — anne ılık su döker, buz erir, dil kurtulur + maddeler
// wood — ahşap direk, yapışmaz, onay işareti
// you — "SEN OLSAN NE YAPARDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 20, CTA_Y = 0.068;

const NAMES = ["hook", "wet", "freeze", "dontpull", "water", "wood", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const KZ = -1.2, MY = 0.72;      // çocuk z, ağız yüksekliği (çocuk kartı)
const PX = 0.32, PZ = KZ + 0.04; // demir direk
const WX = 8;                    // ahşap direk sahnesi
let R = {};

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#eef2f8"), 600, 0.25, [0, -0.02, 0]);
  // oyun parkı: demir barfiks direği
  const met = E.mat("#8a94a6", { map: T.metal("#8a94a6") });
  E.cyl(0.05, 0.05, 2.3, met, [PX, 0, PZ], { seg: 14 });
  E.cyl(0.05, 0.05, 2.3, met, [PX + 1.6, 0, PZ], { seg: 14 });
  E.cyl(0.035, 0.035, 1.7, met, [PX + 0.8, 2.25, PZ], { seg: 10, center: true, rot: [0, 0, Math.PI / 2] });
  S.tree(-3, -6, { type: "pine", s: 1.2, col: "#2f5a4a" }); S.tree(4, -8, { type: "pine", s: 1.4, col: "#2f5a4a" });
  S.fence(-6, 6, -4.5, { col: "#a8743f" });
  S.building(-4, -14, { w: 8, d: 6, floors: 2, wall: "#e8c8a0", roof: "#8a4a3a" });
  S.mountains({ z: -150, col: "#a8b8d8" });
  // dil (pembe kapsül) + buz + su damlaları
  R.tongue = E.group(null, [0, -50, 0]); R.tongM = E.mat("#e86a7a");
  E.sphere(1, R.tongM, [0.5, 0, 0], { parent: R.tongue, seg: 16, scale: [0.5, 0.11, 0.16] });
  R.ice = E.sphere(0.075, E.mat("#dff4ff", { transparent: true, opacity: 0.85 }), [0, -50, 0], { seg: 12, scale: [0.7, 1.4, 1.1] });
  R.drops = []; for (let i = 0; i < 5; i++) { const d = E.sphere(0.012, E.flat("#6ac8ff"), [0, -50, 0], { seg: 6 }); d.userData.noink = true; R.drops.push(d); }
  R.heat = []; for (let i = 0; i < 4; i++) { const c = E.cone(0.02, 0.06, E.flat("#ff5a3a"), [0, -50, 0], { seg: 6, rot: [0, 0, -Math.PI / 2] }); c.userData.noink = true; R.heat.push(c); }
  R.cup = E.group(null, [0, -50, 0]); E.cyl(0.05, 0.04, 0.12, E.mat("#f4f4f8"), [0, 0, 0], { parent: R.cup, seg: 12, center: true });
  R.stream = E.cyl(0.012, 0.012, 1, E.flat("#8ad8ff", { transparent: true, opacity: 0.85 }), [0, -50, 0], { seg: 6, center: true }); R.stream.userData.noink = true;
  // ahşap direk
  E.box(0.16, 1.6, 0.16, E.mat("#9a6a3a", { map: T.wood("#9a6a3a") }), [WX + PX, 0, PZ]);
  E.actor("cocuk", { build: "kid", skin: "#f0c8a0", shirt: "#3a8ad0", jacket: "#2a6ab0", pants: "#3a3a4a", hat: "cap", hatCol: "#e84a5a", seed: 1051 });
  E.actor("anne", { skin: "#e8b48a", shirt: "#8a3a5a", jacket: "#6a2a4a", pants: "#2a2a3a", hair: "long", hairCol: "#3a2010", seed: 1052 });
}

function reset() { hide(R.tongue, R.ice, ...R.drops, ...R.heat, R.cup, R.stream); R.tongM.color.set("#e86a7a"); }
// dil: ağızdan direğe (x0 = çocuk x)
function tongue(x0, z0, len = PX - 0.05, frost = 0) { put(R.tongue, x0 + 0.02, MY, z0 + 0.03, 0, [len, 1, 1]); R.tongM.color.lerpColors(new R.C("#e86a7a"), new R.C("#c8d8f0"), frost); }
const kid = (A, st, o = {}, x = 0, z = KZ) => A.push({ id: "cocuk", pos: [x, 0, z], st: st(1051, { face: "shock", ...o }) });

const HOOK_CAM = { pos: [0.25, 0.95, 0.55], look: [0.18, 0.78, KZ], fov: 50 };
const hookOv = (a = 1) => hookQ("SOĞUKTA DİLİNİ DEMİRE", "DEĞDİRSEN YAPIŞIR MI?", a, "#ffffff", ACC);
const cold = (a = 0.1) => tint("#8ab0ff", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  R.C = E.THREE.Color;
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t, stz) => { kid(A, stz, { face: "shock", arms: "up", bob: 0 }); tongue(0, KZ, PX - 0.05, 0.4); put(R.ice, PX - 0.03, MY, PZ + 0.03); FX.push({ kind: "exclaim", pos: [-0.35, 1.35, KZ], size: 0.28 }); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.22, 0.92, 0.25], look: [0.18, 0.78, KZ], fov: 50 }], { creep: 0 });
      focusPt = [0.15, MY, KZ];
      overlay = all(cold(), hookOv(), line("EKSİ DERECEDE", 1520, "#9ad8ff", 70, X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "wet": {
      kid(A, st, { face: "nervous", arms: "hang", bob: 0 }); tongue(0, KZ, PX - 0.05, 0);
      R.drops.forEach((d, i) => put(d, 0.06 + i * 0.05, MY + 0.015 + 0.01 * Math.sin(f / 5 + i), KZ + 0.07, 0, 1));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 0.9, KZ + 1.7], look: [0.15, 0.74, KZ], fov: 50 }, { f: sh.f1, pos: [0.25, 0.88, KZ + 1.45], look: [0.15, 0.74, KZ], fov: 50 }]);
      focusPt = [0.15, MY, KZ];
      overlay = all(cold(0.08), line("ÇÜNKÜ", 330, "#ffffff", 120), line("DİLİN ISLAK", 450, "#6ac8ff", 125, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "freeze": {
      const N = sw(5) - 3, B = sw(10) - 3; // "nem", "buzdan"
      const fr = X.smooth(X.span(f, N, B));
      kid(A, st, { face: f < N ? "nervous" : "scared", arms: "up", bob: 0 }); tongue(0, KZ, PX - 0.05, fr);
      if (f < N) R.heat.forEach((c, i) => { const u = pm(f / 20 + i / 4); put(c, 0.05 + u * 0.24, MY + 0.04, KZ + 0.07, 0, 1); c.rotation.z = -Math.PI / 2; });
      if (f >= N) put(R.ice, PX - 0.03, MY, PZ + 0.03, 0, 0.3 + 0.7 * fr);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 0.88, KZ + 1.6], look: [0.12, 0.73, KZ], fov: 50 }, { f: sh.f1, pos: [0.2, 0.86, KZ + 1.35], look: [0.12, 0.73, KZ], fov: 50 }]);
      focusPt = [PX, MY, KZ];
      overlay = all(cold(0.08 + 0.12 * fr), f < N ? line("METAL ISIYI", 330, "#ffffff", 120) : line("NEM BİR ANDA DONAR", 330, "#9ad8ff", 100),
        f < N ? line("ÇOK HIZLI ÇEKER", 450, "#ff7a5a", 110, X.span(f, sw(3) - 3, sw(3) + 5)) : line("BUZ = YAPIŞTIRICI", 450, ACC, 110, X.span(f, B, B + 6)));
      break;
    }
    case "dontpull": {
      const lean = 0.06 * Math.abs(Math.sin(f / 6));
      kid(A, st, { face: "scared", arms: "reach", tilt: -6, bob: 0 }, -lean); tongue(-lean, KZ, PX - 0.05 + lean, 0.8); put(R.ice, PX - 0.03, MY, PZ + 0.03);
      FX.push({ kind: "exclaim", pos: [0.62, 1.35, KZ], size: 0.25 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.0, 0.7], look: [0.15, 0.8, KZ], fov: 50 }, { f: sh.f1, pos: [0.2, 0.98, 0.45], look: [0.15, 0.8, KZ], fov: 50 }]);
      focusPt = [0.15, MY, KZ];
      overlay = all(cold(), stampTxt("SAKIN ÇEKME!", 360, "#c0302a", 130, X.span(f, sh.f0 + 2, sh.f0 + 10), -0.08), line("DİLİN YARALANIR", 1520, "#ffffff", 70, X.span(f, sw(4) - 3, sw(4) + 5)));
      break;
    }
    case "water": {
      const M = sw(4) - 3, K = sw(6) - 3; // "buz erir", "kendiliğinden"
      const melt = X.smooth(X.span(f, M, K + 6)), free = X.smooth(X.span(f, K, K + 12));
      kid(A, st, { face: free > 0.5 ? "laugh" : "nervous", arms: free > 0.5 ? "cheer" : "hang", phase: f / 14, bob: 0 });
      if (free < 0.95) tongue(0, KZ, (PX - 0.05) * (1 - free * 0.85), 0.8 * (1 - melt));
      if (melt < 0.98) put(R.ice, PX - 0.03, MY, PZ + 0.03, 0, 1 - melt);
      A.push({ id: "anne", pos: [-0.75, 0, KZ - 0.25], st: st(1052, { face: "determined", arms: "present", look: 0.6 }) });
      if (f < K) { put(R.cup, PX + 0.02, MY + 0.5, PZ + 0.08, 0, 1); R.cup.rotation.z = 0.9; put(R.stream, PX - 0.01, MY + 0.24, PZ + 0.08, 0, [1, 0.46, 1]); }
      if (free > 0.5) FX.push({ kind: "check", pos: [0.55, 1.4, KZ], size: 0.25 * X.back(X.span(f, K + 8, K + 16)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, 1.25, 1.9], look: [-0.3, 0.95, KZ], fov: 50 }, { f: sh.f1, pos: [-0.3, 1.2, 1.6], look: [-0.3, 0.95, KZ], fov: 50 }]);
      focusPt = [0, 0.9, KZ];
      overlay = all(cold(0.06), line("ILIK SU DÖK", 330, "#ffb06a", 120), bullets(["BUZ ERİR", "DİL KURTULUR"], 1380, [X.span(f, M, M + 7), X.span(f, K, K + 7)]));
      break;
    }
    case "wood": {
      kid(A, st, { face: "grin", arms: "hip", bob: 0 }, WX); tongue(WX, KZ, PX - 0.1, 0);
      FX.push({ kind: "check", pos: [WX + 0.4, 1.12, KZ + 0.1], size: 0.25 * X.back(X.span(f, sw(1) - 2, sw(1) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [WX + 0.25, 0.98, 0.6], look: [WX + 0.18, 0.8, KZ], fov: 50 }, { f: sh.f1, pos: [WX + 0.22, 0.95, 0.35], look: [WX + 0.18, 0.8, KZ], fov: 50 }]);
      focusPt = [WX + 0.15, MY, KZ];
      overlay = all(cold(0.06), line("AHŞAP OLSAYDI", 330, "#e8b070", 115), line("YAPIŞMAZDI", 450, "#6af08a", 120, X.span(f, sw(2) - 3, sw(2) + 5)), card("NEDEN?", "Ahşap ısıyı çok yavaş iletir"));
      break;
    }
    case "you": {
      kid(A, st, { face: "think", arms: "shrug" }, -0.1, KZ + 0.2);
      FX.push({ kind: "question", pos: [0.3, 1.3, KZ + 0.2], size: 0.25 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 0.95, 1.2], look: [0.0, 0.78, KZ], fov: 50 }, { f: sh.f1, pos: [0.0, 0.95, 1.0], look: [0.0, 0.78, KZ], fov: 50 }]);
      focusPt = [0, 0.8, KZ];
      overlay = all(cold(0.06), line("SEN OLSAN", 330, "#ffffff", 125), line("NE YAPARDIN?", 450, ACC, 125, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        kid(A, st, { face: "smileOpen", arms: "wave", phase: f / 12 }, -0.1, KZ + 0.2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 0.95, 1.0], look: [0.0, 0.78, KZ], fov: 50 }, { f: LOOP, pos: [0.0, 0.95, 0.9], look: [0.0, 0.78, KZ], fov: 50 }]);
        focusPt = [0, 0.8, KZ];
        overlay = all(cold(0.06), bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10))));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.15, MY, KZ];
        overlay = all(tint("#ffffff", 0.7 * (1 - back)), cold(), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
const NIGHTX = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.8, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#060a24", bot: "#24305a", fog: "#1a2040", fogNear: 40, fogFar: 160, card: "#e0e4ff", sat: 1.05, warm: -0.02, con: 1.06, vig: 0.4 });
const SPACEX = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -60, el: 20, sky: "#8890c0", ground: "#202030", hemiI: 0.7, amb: 0.25, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.08, vig: 0.45 });
// ölçü çubuğu (alt kart bölgesi): lv 0..1, etiket, renk eşikleri
const meter = (title, lv, a = 1, txt = null, cols = ["#ff4a3a", "#ffc23a", "#3ad06a"]) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1385 * k, bw = 800 * k, bh = 64 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x - 30 * k, y - 70 * k, bw + 60 * k, bh + 100 * k, 22 * k); g.fill();
  g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x, y - 32 * k);
  g.fillStyle = "#2a2a3a"; g.beginPath(); g.roundRect(x, y, bw, bh, 14 * k); g.fill();
  const c = lv > 0.6 ? cols[2] : lv > 0.35 ? cols[1] : cols[0]; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, Math.max(20 * k, bw * Math.max(0, Math.min(1, lv))), bh, 14 * k); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText(txt ?? ("%" + Math.round(lv * 100)), x + bw - 16 * k, y + bh / 2 + 2 * k); g.restore();
};
// konuşma balonu (x,y: 1080 tabanlı)
const bubble = (txt, a, x = 540, y = 420, fg = "#c0302a", size = 70) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.78); const tw = g.measureText(txt).width; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-tw / 2 - 40 * k, -s * 0.86 * k, tw + 80 * k, s * 1.72 * k, 40 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30 * k, s * 0.84 * k); g.lineTo(-70 * k, s * 1.7 * k); g.lineTo(10 * k, s * 0.84 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// büyük sayaç/sayı (ör. "8:20")
const bigNum = (txt, y, col, size, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore(); };
// ok (2D, ekranda): x0,y0 → x1,y1 (1080 tabanlı)
const arrow2d = (x0, y0, x1, y1, col, a = 1, wd = 18) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = INKC; g.fillStyle = col; g.lineCap = "round";
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 46; for (const [lw, c] of [[wd + 10, INKC], [wd, col]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x1 - Math.cos(ang) * L * 0.6) * k, (y1 - Math.sin(ang) * L * 0.6) * k); g.stroke(); }
  g.beginPath(); g.moveTo(x1 * k, y1 * k); g.lineTo((x1 - Math.cos(ang - 0.5) * L) * k, (y1 - Math.sin(ang - 0.5) * L) * k); g.lineTo((x1 - Math.cos(ang + 0.5) * L) * k, (y1 - Math.sin(ang + 0.5) * L) * k); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INKC; g.stroke(); g.restore(); };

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
