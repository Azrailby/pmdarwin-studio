// Bir Gecede Okyanus Kurusa Dibinde Ne Görürsün? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NOAA.
// PLAN:
// hook — kurumuş okyanus tabanında karaya oturmuş tekne, şaşkın denizci aşağı bakar, ufukta dev sıradağ; "OKYANUS KURUSA / DİBİNDE NE GÖRÜRDÜN?"; sessiz arada kamera yükselir
// ridge — sıradağ boyunca alçak uçuş; "DÜNYANIN EN UZUN DAĞ SIRASI" → sessiz arada "SUYUN ALTINDA" kartı
// seam — uzayda dönen Dünya, okyanus ortası sırtı sarı dikiş çizgisi; "65.000 KM" + "GEZEGENİ DİKİŞ GİBİ SARAR"
// deep — derin çukur: içine Everest yerleşir ("SIĞAR!"); "volkanlar"da tüten volkan, "kanyonlar"da kanyon içi uçuş
// unmapped — tabanın üstünde harita ızgarası, çoğu "?" sisli; "BÜYÜK KISMI HARİTALANMADI"
// you — taban üstünde dürbünlü düşünen denizci; sessiz arada seçenek maddeleri
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "ridge", "seam", "deep", "unmapped", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const RZ = -70, TX = -110, VX = 70, GY = 200; // sırt z, çukur x, volkan x, uzay y
let R = {};

function globeTex(E) { return canvasTex(E, 1024, 512, (g, w, h) => {
  g.fillStyle = "#2a6ab8"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#6aa04a"; for (const [x, y, rx, ry] of [[180, 160, 110, 90], [230, 330, 60, 110], [520, 150, 70, 80], [560, 300, 70, 110], [760, 170, 170, 90], [860, 360, 60, 40]]) { g.beginPath(); g.ellipse(x, y, rx, ry, 0.3, 0, 7); g.fill(); }
  g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, w, 26); g.fillRect(0, h - 30, w, 30);
  g.strokeStyle = "#ffd24a"; g.lineWidth = 9; g.setLineDash([22, 12]); g.beginPath(); g.moveTo(380, 30); g.bezierCurveTo(350, 180, 420, 300, 390, 480); g.stroke();
  g.beginPath(); g.moveTo(0, 400); g.bezierCurveTo(200, 430, 400, 440, 640, 420); g.bezierCurveTo(800, 410, 960, 300, 1024, 280); g.stroke();
  g.beginPath(); g.moveTo(640, 420); g.bezierCurveTo(680, 330, 700, 260, 690, 200); g.stroke();
  g.setLineDash([]); g.lineWidth = 4; for (let i = 0; i < 40; i++) { const x = 380 + Math.sin(i * 0.4) * 20, y = 40 + i * 11; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x + 10, y + 6); g.stroke(); }
}); }

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.sand("#8a98a0"), 600, 0.25, [0, -0.02, 0]);
  // okyanus ortası sırtı: x boyunca uzanan sivri dağ zinciri (ortası yarık)
  const M = E.mat("#6a7480");
  for (let i = 0; i < 46; i++) { const x = -170 + i * 7.5 + hsh(i, 1) * 3; for (const s of [-1, 1]) { const h = 9 + hsh(i, s + 3) * 12; const c = E.cone(5 + hsh(i, 4) * 3, h, M, [x, -1, RZ + s * (6 + hsh(i, 5) * 3)], { seg: 7 }); c.rotation.y = hsh(i, 6) * 3; } }
  E.box(360, 0.3, 5, E.mat("#2a3038"), [0, 0, RZ]);
  // çukur: iki yüksek duvar arası
  const W = E.mat("#5a6470", { map: T.stone("#5a6470") });
  E.box(30, 16, 120, W, [TX - 19, 0, -40], { texel: 0.2 }); E.box(30, 16, 120, W, [TX + 19, 0, -40], { texel: 0.2 });
  E.box(8, 0.2, 120, E.mat("#2a3038"), [TX, 0, -40]);
  R.everest = E.group(null, [TX, 0, -30]); E.cone(3.4, 13, E.mat("#7a7a80"), [0, 0, 0], { parent: R.everest, seg: 9 }); E.cone(1.3, 5, E.mat("#f4f6fa"), [0, 8.3, 0], { parent: R.everest, seg: 9 });
  // volkan
  R.volc = E.group(null, [VX, 0, -30]); E.cyl(2.2, 12, 14, E.mat("#5a4a44"), [0, 0, 0], { parent: R.volc, seg: 14 }); E.cyl(2.0, 2.0, 0.3, E.mat("#e8502a", { emissive: "#ff5a1a", glow: 1.2 }), [0, 13.85, 0], { parent: R.volc, seg: 14 });
  // su birikintileri, tekne
  for (let i = 0; i < 8; i++) { const p = E.plane(2 + hsh(i, 7) * 3, 1.5 + hsh(i, 8) * 2, E.mat("#4a8ac8"), [-12 + hsh(i, 9) * 24, 0.01, -6 - hsh(i, 10) * 20], { rot: [-Math.PI / 2, 0, 0] }); p.castShadow = false; }
  for (let i = 0; i < 18; i++) E.sphere(0.25 + hsh(i, 11) * 0.5, E.mat("#7a8288"), [-15 + hsh(i, 12) * 30, 0, -3 - hsh(i, 13) * 30], { scale: [1, 0.5, 1], seg: 8 });
  R.boat = S.boat(0, -4.5, { s: 0.8, col: "#b0402a", rot: 0.25 }); R.boat.rotation.z = 0.12;
  // Dünya (uzay)
  R.globe = E.sphere(3, E.flat("#ffffff", { map: globeTex(E), fog: false }), [0, GY, -10], { seg: 48 });
  R.stars = []; for (let i = 0; i < 60; i++) { const s = E.sphere(0.05, E.flat("#ffffff", { fog: false }), [(hsh(i, 1) - 0.5) * 30, GY + (hsh(i, 2) - 0.5) * 40, -25], { seg: 4 }); R.stars.push(s); }
  S.clouds({ n: 5, y: 40, z: -150 });
  E.actor("denizci", { skin: "#e0b08a", shirt: "#f4f4f4", pants: "#2a3a6a", hat: "cap", hatCol: "#2a3a6a", hair: "short", hairCol: "#3a2414", beard: true, seed: 1283 });
}

function reset() { R.ground.visible = true; }
const HOOK_CAM = { pos: [3.6, 1.5, 2.4], look: [0.2, 2.1, -6], fov: 50 };
const hookOv = (a = 1) => all(line("OKYANUS KURUSA", 300, "#ffffff", 110, a), line("DİBİNDE NE GÖRÜRDÜN?", 412, ACC, 96, a));
const DAYX = (X) => ({ ...X.LIGHTS.day, el: 35, top: "#4a8ad8", bot: "#d8e8f4", fog: "#c8d8e4", fogNear: 60, fogFar: 260 });

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  const we = (n) => Math.round(E.words[n].e * E.fps);
  let cam, light = DAYX(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const sailor = (stz, o = {}) => A.push({ id: "denizci", pos: [0.95, 0.72, -4.1], blob: false, st: stz(1283, { face: "shock", arms: "up", ...o }) });
  const hookScene = (t, stz) => { sailor(stz, { face: "shock", arms: "up" }); FX.push({ kind: "exclaim", pos: [1.4, 3.25, -4.1], size: 0.4 }); };

  switch (sh.name) {
    case "hook": {
      const Q = we(6) + 4;
      hookScene(f, st);
      cam = f < Q ? E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: Q, pos: [3.2, 1.5, 1.8], look: [0.2, 2.1, -6], fov: 50 }], { creep: 0 })
        : E.camAt(f, [{ f: Q, pos: [3.2, 1.5, 1.8], look: [0.2, 2.1, -6], fov: 50 }, { f: sh.f1, pos: [2, 16, 10], look: [0, 4, RZ], fov: 50 }]);
      focusPt = [0, 1, -4.5];
      overlay = all(hookOv(f < Q ? 1 : 1 - X.span(f, Q, Q + 10)), f >= Q ? line("SU YOK… TABAN ORTADA!", 360, "#ffffff", 90, X.span(f, Q + 6, Q + 14)) : null);
      break;
    }
    case "ridge": {
      const Q = we(13) + 6, t = f - sh.f0;
      cam = { pos: [-70 + t * 0.4, 34, RZ + 62], look: [-55 + t * 0.4, 6, RZ - 10], fov: 50, roll: 0 };
      focusPt = [-50 + t * 0.35, 6, RZ];
      overlay = all(line("DÜNYANIN EN UZUN", 300, "#ffffff", 100), line("DAĞ SIRASI", 420, ACC, 130, X.span(f, sw(3) - 3, sw(3) + 5)), f >= Q ? card("SUYUN ALTINDA SAKLI", "Okyanus ortası sırtları", X.span(f, Q, Q + 8)) : note("SUYUN ALTINDA!", X.span(f, sw(5) - 3, sw(5) + 4), 540, 1420, "#fff27a", "#c0202a"));
      break;
    }
    case "seam": {
      R.ground.visible = false; light = SPACEX(X);
      R.globe.rotation.set(0.35, -1.2 + (f - sh.f0) * 0.006, 0);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, GY + 0.4, 4.5], look: [0, GY, -10], fov: 50 }, { f: sh.f1, pos: [0, GY + 0.4, 3.0], look: [0, GY, -10], fov: 50 }]);
      focusPt = [0, GY, -10];
      overlay = all(line("OKYANUS ORTASI SIRTLARI", 300, "#ffffff", 80), bigNum("65.000 KM", 430, ACC, 130, X.back(X.span(f, sw(4) - 3, sw(4) + 8))), card("GEZEGENİ DİKİŞ GİBİ SARAR", "Sarı dikiş: okyanus ortası sırtı", X.span(f, sw(9) - 3, sw(9) + 6)));
      break;
    }
    case "deep": {
      const Ev = sw(1) - 3, V = sw(7) - 3, Kn = sw(9) - 3; // Everest, volkanlar, kanyonlar
      const sink = X.smooth(X.span(f, Ev, Ev + 26));
      R.everest.position.y = 18 - 18 * sink;
      if (f < V) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [TX + 1, 28, 2], look: [TX, 4, -30], fov: 50 }, { f: V, pos: [TX + 1, 26, -4], look: [TX, 4, -30], fov: 50 }]);
        focusPt = [TX, 6, -30];
        overlay = all(line("EVEREST'İ İÇİNE ALAN", 300, "#ffffff", 90), line("DERİN ÇUKURLAR", 410, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 5)), stampTxt("SIĞAR!", 1420, "#2a9a4a", 120, X.span(f, Ev + 26, Ev + 33), -0.08));
      } else if (f < Kn) {
        FX.push({ kind: "puff", t: pm(f / 30), pos: [VX, 17, -30], size: 8 }, { kind: "puff", t: pm(f / 30 + 0.5), pos: [VX + 1, 20, -30], size: 10 });
        cam = E.camAt(f, [{ f: V, pos: [VX + 4, 10, 6], look: [VX, 10, -30], fov: 50 }, { f: Kn, pos: [VX + 3, 10, 2], look: [VX, 10, -30], fov: 50 }]);
        focusPt = [VX, 10, -30]; light = { ...DAYX(X), sun: "#ffd8b0" };
        overlay = all(line("DEV VOLKANLAR", 300, "#ff7a4a", 112));
      } else {
        const t = f - Kn;
        R.everest.position.y = -50;
        cam = { pos: [TX, 6, 30 - t * 0.25], look: [TX, 5, -40 - t * 0.25], fov: 50, roll: 0 };
        focusPt = [TX, 4, -10];
        overlay = all(line("VE KANYONLAR", 300, "#ffffff", 120));
      }
      break;
    }
    case "unmapped": {
      const t = f - sh.f0;
      cam = { pos: [-20 + t * 0.1, 40, 30], look: [-20 + t * 0.1, 0, -20], fov: 50, roll: 0 };
      focusPt = [0, 0, -20];
      const rev = X.span(f, sw(4) - 3, sw(6) + 6);
      overlay = all(mapGrid(f, rev), line("OKYANUS TABANININ", 300, "#ffffff", 100), line("BÜYÜK KISMI", 410, ACC, 110), card("HÂLÂ AYRINTILI HARİTALANMADI", "Çoğu bölge ayrıntısız", X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "you": {
      const Q = we(48) + 6;
      A.push({ id: "denizci", pos: [0.0, 0, -3.2], st: st(1283, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [0.6, 2.3, -3.2], size: 0.32 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.75, 0.4], look: [0.2, 1.35, -6], fov: 50 }, { f: sh.f1, pos: [0.2, 1.75, -0.2], look: [0.2, 1.35, -6], fov: 50 }]);
      focusPt = [0, 1.8, -3.2];
      overlay = all(line("SEN İLK", 300, "#ffffff", 120), line("NEREYE BAKARDIN?", 415, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 5)),
        f >= Q ? bullets(["DAĞ SIRASI", "DERİN ÇUKUR", "VOLKAN", "KANYON"], 1330, [0, 1, 2, 3].map((i) => X.span(f, Q + i * 12, Q + i * 12 + 7)), "#ffffff", "rgba(14,20,30,.88)", 48) : null);
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "denizci", pos: [0.0, 0, -3.2], st: st(1283, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.75, -0.2], look: [0.2, 1.35, -6], fov: 50 }, { f: LOOP, pos: [0.2, 1.8, 0.3], look: [0.2, 1.4, -6], fov: 50 }]);
        focusPt = [0, 1.8, -3.2];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 470));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, -4.5];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// harita ızgarası: çoğu hücre "?" sisli; rev 0..1 birkaç hücreyi açar
const mapGrid = (f, rev) => (g, w, h) => { const k = w / 1080, cs = 135; g.save();
  for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) { const x = c * cs * k, y = (520 + r * cs) * k; if (y > 1700 * k) continue; const open = hsh(c + r * 8, 2) < 0.22 * rev + 0.02;
    if (!open) { g.fillStyle = "rgba(14,20,40,.72)"; g.fillRect(x, y, cs * k, cs * k); g.fillStyle = "rgba(255,255,255,.55)"; g.font = FONT(900, 56 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", x + cs * k / 2, y + cs * k / 2); }
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2 * k; g.strokeRect(x, y, cs * k, cs * k); }
  g.restore(); };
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
