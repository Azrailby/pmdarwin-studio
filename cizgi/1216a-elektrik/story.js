// Elektrik çarpması — PMDARWIN (Barış anlatıcı sesi). Kaynak: NIOSH / OSHA elektrik güvenliği.
// HASSAS KONU: yara/yanık yok; çarpılma yalnız kıvılcım + şema; güvenli davranış ekranda madde madde.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "cant", "control", "flexors", "clench", "small", "donttouch", "fuse"];
const INKC = "#0a0c18", ACC = "#ffd24a", CARDBG = "rgba(10,14,30,.88)", SUBC = "#d8e0ff";
const HX = 40; // el/kol şeması
let R = {};

// büyütülmüş el: avuç + 4 parmak (kıvrılır) + başparmak, kol
function makeHand(E) {
  const g = E.group(null, [0, -50, 0]), S = E.mat("#f2cfae");
  E.cyl(0.11, 0.13, 0.9, S, [0, -0.62, 0], { parent: g, seg: 16, center: true }).rotation.z = 0;
  E.box(0.34, 0.36, 0.12, S, [0, 0, 0], { parent: g, center: true });
  g.userData.fingers = [];
  for (let i = 0; i < 4; i++) { const p = E.group(g, [-0.12 + i * 0.08, 0.18, 0]); const len = [0.2, 0.24, 0.23, 0.18][i]; E.cyl(0.033, 0.035, len, S, [0, len / 2, 0], { parent: p, seg: 10, center: true }); E.sphere(0.034, S, [0, len, 0], { parent: p, seg: 10 }); g.userData.fingers.push(p); }
  const th = E.group(g, [-0.17, -0.02, 0.03]); E.cyl(0.04, 0.04, 0.17, S, [0, 0.085, 0], { parent: th, seg: 10, center: true }); th.rotation.z = 0.9; g.userData.thumb = th;
  // kas bantları (şema)
  g.userData.flex = E.cyl(0.07, 0.06, 0.6, E.mat("#e04a4a"), [0, -0.6, 0.08], { parent: g, seg: 14, center: true });
  g.userData.ext = E.cyl(0.045, 0.04, 0.55, E.mat("#4a8ae0"), [0, -0.6, -0.08], { parent: g, seg: 14, center: true });
  return g;
}
function curl(h, c) { h.userData.fingers.forEach((p) => (p.rotation.x = c * 1.9)); h.userData.thumb.rotation.x = c * 0.9; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5a7a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 9, d: 7, h: 3.2, wall: T.wallpaper("#e8d8b8", "#dcc8a4"), floor: T.planks("#9a6a42"), door: false });
  // priz + kablo
  E.box(0.16, 0.22, 0.04, E.mat("#f4f0e6"), [-1.2, 0.35, -3.47]); for (const x of [-1.23, -1.17]) E.sphere(0.012, E.mat("#2a2a2a"), [x, 0.46, -3.45], { seg: 6 });
  R.cable = E.cyl(0.03, 0.03, 3.2, E.mat("#1a1a1e"), [-0.3, 1.02, -1.85], { seg: 10, center: true }); R.cable.rotation.z = Math.PI / 2;
  E.cyl(0.03, 0.03, 2.2, E.mat("#1a1a1e"), [-1.2, 0.03, -2.4], { seg: 8, center: true }).rotation.x = Math.PI / 2;
  // sigorta kutusu
  R.panel = E.group(null, [1.6, 1.4, -3.46]); E.box(0.7, 0.9, 0.1, E.mat("#c8ccd4", { map: T.metal("#c8ccd4") }), [0, 0, 0], { parent: R.panel, center: true });
  R.switches = []; for (let i = 0; i < 4; i++) { E.box(0.1, 0.22, 0.02, E.mat("#3a3a3e"), [-0.22 + i * 0.15, 0.05, 0.06], { parent: R.panel, center: true }); R.switches.push(E.box(0.06, 0.08, 0.05, E.mat(i === 1 ? "#e03a2a" : "#f4f4f4"), [-0.22 + i * 0.15, 0.1, 0.09], { parent: R.panel, center: true })); }
  // şema sahnesi
  E.box(8, 6, 0.3, E.mat("#1a1e34"), [HX, 0, -1.5]);
  R.cable2 = E.cyl(0.07, 0.07, 3, E.mat("#1a1a1e"), [HX, 1.62, 0.02], { seg: 12, center: true }); R.cable2.rotation.z = Math.PI / 2;
  R.hand = makeHand(E);
  R.sparks = []; for (let i = 0; i < 14; i++) { const s = E.sphere(0.02, E.flat("#bfe6ff", { fog: false }), [0, -50, 0], { seg: 6 }); s.userData.noink = true; R.sparks.push(s); }
  E.actor("sen", { skin: "#f2cfae", shirt: "#3a8ad0", pants: "#3a3a4a", hair: "spiky", hairCol: "#3a2414", seed: 161 });
  E.actor("yardim", { skin: "#c98f66", shirt: "#e0a03a", pants: "#2a3a5a", hair: "short", hairCol: "#1a1a1a", seed: 162 });
}

function reset() { hide(R.hand); R.sparks.forEach((s) => (s.position.y = -50)); R.switches[1].position.y = 0.1; R.hand.userData.flex.scale.set(1, 1, 1); R.hand.userData.ext.scale.set(1, 1, 1); }
const pm = (x) => ((x % 1) + 1) % 1;
function sparks(f, x, y, z, r = 0.12) { R.sparks.forEach((s, i) => { const t = pm(f / 9 + i / 14), a = i * 2.4 + f; s.position.set(x + Math.cos(a) * r * t * 1.6, y + Math.sin(a) * r * t, z + 0.05); s.scale.setScalar(1.4 - t); }); }
// akım darbeleri kol boyunca (şema)
function pulses(f, x, y0, y1, z) { R.sparks.forEach((s, i) => { const t = pm(f / 20 + i / 14); s.position.set(x + 0.02 * Math.sin(i * 3), y0 + (y1 - y0) * t, z + 0.14); s.scale.setScalar(1.6); }); }

const HOOK_CAM = { pos: [-0.5, 1.6, 1.2], look: [-0.15, 1.3, -1.9], fov: 48 };
function hookScene(E, lf, A) {
  A.push({ id: "sen", pos: [0.05, 0, -1.95], st: { face: "shock", arms: "reach", look: -0.3, blink: 0, bob: 0, tilt: 2 * Math.sin(lf * 2.3), headTilt: 0 } });
  sparks(lf, -0.5, 1.03, -1.85);
}
const zapT = (f, a = 0.08) => tint("#7ac8ff", a * (Math.sin(f * 2.7) > 0.3 ? 1 : 0.3));
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.font = FONT(900, 50 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 22 * k, y * k - 40 * k, tw + 44 * k, 80 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };
// halat çekme çubuğu: kavrama (kırmızı) vs açma (mavi)
const tug = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x0 = 140 * k, x1 = 940 * k, y = 1440 * k, m = x0 + (x1 - x0) * (0.5 + 0.25 * p); g.save(); g.globalAlpha = a;
  g.fillStyle = "#4a8ae0"; g.fillRect(m, y - 28 * k, x1 - m, 56 * k); g.fillStyle = "#e04a4a"; g.fillRect(x0, y - 28 * k, m - x0, 56 * k); g.strokeStyle = INKC; g.lineWidth = 6 * k; g.strokeRect(x0, y - 28 * k, x1 - x0, 56 * k);
  g.fillStyle = "#fff"; g.font = FONT(900, 36 * k); g.textBaseline = "middle"; g.textAlign = "left"; g.fillText("KAVRAMA", x0 + 14 * k, y + 2 * k); g.textAlign = "right"; g.fillText("AÇMA", x1 - 14 * k, y + 2 * k); g.restore(); };
// akım çubuğu: priz akımının küçük kısmı
const meter = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x0 = 140 * k, x1 = 940 * k, y = 1430 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(255,255,255,.9)"; g.fillRect(x0, y - 30 * k, x1 - x0, 60 * k); g.fillStyle = "#ffb020"; g.fillRect(x0, y - 30 * k, (x1 - x0) * 0.04 * p, 60 * k); g.strokeStyle = INKC; g.lineWidth = 6 * k; g.strokeRect(x0, y - 30 * k, x1 - x0, 60 * k);
  g.fillStyle = INKC; g.font = FONT(900, 34 * k); g.textBaseline = "middle"; g.textAlign = "right"; g.fillText("PRİZ AKIMI", x1 - 16 * k, y + 2 * k);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.textAlign = "left"; g.font = FONT(900, 44 * k); g.strokeText("~10 mA YETER", x0, y - 70 * k); g.fillText("~10 mA YETER", x0, y - 70 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  const endOf = (k) => Math.round(E.words[Math.min(k, E.words.length - 1)].e * E.fps);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const handAt = (c, s = 1) => { put(R.hand, HX, 1.55, 0, 0, s); curl(R.hand, c); };

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [-0.45, 1.6, 0.85], look: [-0.15, 1.3, -1.9], fov: 48 }], { creep: 0 });
      focusPt = [-0.3, 1.2, -1.9]; flash = 0.12 * (Math.sin(f * 2.7) > 0.6 ? 1 : 0);
      overlay = all(zapT(f), hookQ("ELEKTRİK ÇARPINCA", "NEDEN BIRAKAMAZSIN?"), note("BUNU DENEME", 1, 790, 1500));
      break;
    }
    case "cant": {
      A.push({ id: "sen", pos: [0.05, 0, -1.95], st: st(161, { face: "scared", arms: "reach", look: -0.3, tilt: 6 * Math.sin(f / 3) }) });
      sparks(f, -0.5, 1.03, -1.85);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.6, 1.0], look: [0, 1.2, -1.8], fov: 48 }, { f: sh.f1, pos: [0.35, 1.55, 0.6], look: [0, 1.2, -1.8], fov: 48 }]);
      shake(sh.f0 + 2, 0.03, 30); focusPt = [0, 1.2, -1.9];
      overlay = all(zapT(f, 0.06), line("BIRAKMAK İSTİYORSUN", 330, "#ffffff", 100), line("AMA OLMUYOR", 450, "#ff6a5a", 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "control": {
      handAt(0.3 + 0.5 * X.smooth(X.span(f, sw(1), sw(5))));
      pulses(f, HX, 0.9, 1.6, 0);
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.5, 1.5, 3.0], look: [HX, 1.35, 0], fov: 46 }, { f: sh.f1, pos: [HX + 0.4, 1.5, 2.7], look: [HX, 1.35, 0], fov: 46 }]);
      focusPt = [HX, 1.3, 0];
      overlay = all(line("AKIM KASLARINI", 330, "#ffffff", 120), line("SENİN YERİNE YÖNETİR", 450, "#7ac8ff", 100, X.span(f, sw(5) - 3, sw(5) + 5)), tag("ŞEMA", 900, 1520, "#3a4a6a"));
      break;
    }
    case "flexors": {
      const B2 = endOf(SW[sh.i] + 5) + 6;
      handAt(0.75); R.hand.rotation.y = f < B2 ? 0.9 : -0.9;
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX + 0.6, 1.4, 2.9], look: [HX, 1.3, 0], fov: 46 }, { f: sh.f1, pos: [HX + 0.5, 1.4, 2.6], look: [HX, 1.3, 0], fov: 46 }]);
      focusPt = [HX, 1.1, 0];
      overlay = all(line("KAVRAMA KASLARI", 330, "#ff7a6a", 110), line("AÇMA KASLARINDAN GÜÇLÜ", 450, "#ffffff", 90, X.span(f, sw(3) - 3, sw(3) + 5)), tug(f < B2 ? X.smooth(X.span(f, sw(4), sw(5))) : 1, X.span(f, sw(2) - 2, sw(2) + 6)));
      break;
    }
    case "clench": {
      const c = X.smooth(X.span(f, sw(4), sw(8))), pulse = 1 + 0.12 * Math.abs(Math.sin(f / 2));
      handAt(0.6 + 0.4 * c); R.hand.userData.flex.scale.set(pulse, 1, pulse); R.hand.userData.ext.scale.set(pulse, 1, pulse);
      sparks(f, HX, 1.62, 0.05, 0.25);
      cam = E.camAt(f, [{ f: sh.f0, pos: [HX - 0.4, 1.55, 2.6], look: [HX, 1.4, 0], fov: 46 }, { f: sh.f1, pos: [HX - 0.3, 1.55, 2.3], look: [HX, 1.45, 0], fov: 46 }]);
      shake(sw(4), 0.02, 20); focusPt = [HX, 1.4, 0];
      overlay = all(zapT(f, 0.05), line("HEPSİ BİRDEN KASILIR", 330, "#ffffff", 100), line("DAHA SIKI KAVRAR", 450, ACC, 120, X.span(f, sw(9) - 3, sw(9) + 5)), tug(1, 0.9));
      break;
    }
    case "small": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.0, 0.7, -2.2], look: [-1.2, 0.42, -3.5], fov: 44 }, { f: sh.f1, pos: [-1.05, 0.65, -2.5], look: [-1.2, 0.42, -3.5], fov: 44 }]);
      focusPt = [-1.2, 0.4, -3.4];
      overlay = all(line("PRİZ AKIMININ", 330, "#ffffff", 120), line("KÜÇÜK BİR KISMI BİLE", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 5)), meter(X.smooth(X.span(f, sw(2), sw(6))), X.span(f, sh.f0 + 2, sh.f0 + 10)));
      break;
    }
    case "donttouch": {
      const p = X.smooth(X.span(f, sh.f0, sw(4)));
      A.push({ id: "sen", pos: [0.05, 0, -1.95], st: st(161, { face: "scared", arms: "reach", look: -0.3 }) }, { id: "yardim", pos: [0.9 - 0.25 * p, 0, -1.4], st: st(162, { face: f > sw(5) - 3 ? "shock" : "nervous", arms: "reach", look: -0.6 }), flip: true });
      sparks(f, -0.5, 1.03, -1.85);
      FX.push({ kind: "cross", pos: [0.55, 1.5, -1.3], size: 0.35 * X.back(X.span(f, sw(5) - 3, sw(5) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.6, 1.6], look: [0.3, 1.2, -1.6], fov: 50 }, { f: sh.f1, pos: [0.45, 1.55, 1.3], look: [0.3, 1.2, -1.6], fov: 50 }]);
      focusPt = [0.3, 1.1, -1.6];
      overlay = all(zapT(f, 0.05), stampTxt("ÇIPLAK ELLE DOKUNMA", 420, "#d02a2a", 100, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "fuse": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const off = X.smooth(X.span(f, sw(1) - 2, sw(1) + 6));
        R.switches[1].position.y = 0.1 - 0.12 * off;
        A.push({ id: "yardim", pos: [0.95, 0, -2.9], st: st(162, { face: "determined", arms: "point", look: 0.6 }) });
        cam = E.camAt(f, [{ f: sh.f0 - 40, pos: [2.0, 1.55, -1.7], look: [1.5, 1.35, -3.4], fov: 46 }, { f: LOOP, pos: [1.9, 1.55, -1.4], look: [1.4, 1.35, -3.4], fov: 46 }]);
        focusPt = [1.6, 1.4, -3.4];
        overlay = all(line("ÖNCE", 330, "#ffffff", 120), line("SİGORTAYI KAPAT", 450, "#6aff8a", 120), bullets(["1. AKIMI KES", "2. 112'Yİ ARA"], 1380, [X.span(f, sw(1), sw(1) + 8), X.span(f, sw(2), sw(2) + 8)]));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: LOOP, pos: [-0.45, 1.6, 0.85], look: [-0.15, 1.3, -1.9], fov: 48 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [-0.3, 1.2, -1.9];
        overlay = all(zapT(f), hookQ("ELEKTRİK ÇARPINCA", "NEDEN BIRAKAMAZSIN?", back), note("BUNU DENEME", back, 790, 1500));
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
