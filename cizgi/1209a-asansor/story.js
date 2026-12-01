// Asansör halatı kopsa — PMDARWIN (Barış anlatıcı sesi). Kaynak: 1853 güvenlik freni; fizik hesabı. Kaza/beden yok.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "jump", "no", "math", "when", "good", "brake", "grip", "final"];
const INKC = "#10141c", ACC = "#ffcf4a", CARDBG = "rgba(16,22,34,.88)", SUBC = "#d8e2f0";
const CY = 12; // kabin yüksekliği (iç çekimler)
let R = {};

function makeCabin(E) {
  const g = E.group(null, [0, CY, 0]), W = E.mat("#c8ccd4"), Dk = E.mat("#4a505c");
  E.box(2.0, 0.12, 2.0, E.mat("#ffffff", { map: E.T.tiles("#6a707c", "#5a606c", 4) }), [0, -0.06, 0], { parent: g });
  E.box(2.0, 0.12, 2.0, W, [0, 2.6, 0], { parent: g });
  E.box(2.0, 2.6, 0.08, E.mat("#ffffff", { map: E.T.wallpaper("#b8c4d4", "#aab6c8", "stripe") }), [0, 0, -1.0], { parent: g });
  for (const s of [-1, 1]) E.box(0.08, 2.6, 2.0, E.mat("#ffffff", { map: E.T.wallpaper("#b8c4d4", "#aab6c8", "stripe") }), [s * 1.0, 0, 0], { parent: g });
  E.box(1.9, 0.06, 0.06, E.mat("#d8d8de"), [0, 1.0, -0.94], { parent: g }); // tutamak
  g.userData.lamp = E.box(1.2, 0.04, 0.5, E.mat("#fff6d0", { emissive: "#fff0b0", glow: 1.3 }), [0, 2.56, 0], { parent: g });
  g.userData.brakes = [];
  for (const s of [-1, 1]) { const b = E.box(0.14, 0.35, 0.3, E.mat("#e0302a"), [s * 1.12, 0.2, 0], { parent: g, center: true }); g.userData.brakes.push(b); }
  E.box(2.1, 0.08, 2.1, Dk, [0, -0.2, 0], { parent: g });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.tiles("#3a3e46", "#33373e", 6), 600, 0.25, [0, -0.02, 0]);
  const con = T.tiles("#6a6e76", "#62666e", 3);
  E.box(3.6, 44, 0.2, E.mat("#ffffff", { map: con }), [0, -1, -1.4], { texel: 1 });
  for (const s of [-1, 1]) {
    E.box(0.2, 44, 3.6, E.mat("#ffffff", { map: con }), [s * 1.7, -1, 0.2], { texel: 1 });
    E.box(0.08, 44, 0.12, E.mat("#9aa0aa"), [s * 1.22, -1, 0], {}); // ray
  }
  for (let i = 0; i < 8; i++) E.label(T.sign(String(8 - i), { bg: "#2a2e36", fg: "#ffd24a" }), 0.5, 0.4, [-1.2, 3 + i * 4.5, -1.28], { lit: false });
  R.cabin = makeCabin(E);
  R.cable = E.cyl(0.04, 0.04, 1, E.mat("#2a2a2e"), [0, 0, 0], { seg: 6 });
  R.cableEnd = E.cyl(0.04, 0.04, 1, E.mat("#2a2a2e"), [0, 0, 0], { seg: 6 });
  E.actor("sen", { skin: "#f2cfae", shirt: "#ffffff", jacket: "#3a4a6a", pants: "#2a2e3a", shoes: "#1a1a1a", hair: "part", hairCol: "#3a2414", seed: 61 });
}

// kabin + halat yerleşimi: y = kabin tabanı, cut = halat koptu mu
function cabinAt(y, cut = 0) {
  R.cabin.position.set(0, y, 0); R.cabin.visible = true;
  const top = 42, from = y + 2.7, len = cut ? 3 : top - from;
  R.cable.visible = true; R.cable.position.set(0, from + Math.max(0.1, len) / 2, 0); R.cable.scale.set(1, Math.max(0.1, len), 1);
  R.cableEnd.visible = !!cut; R.cableEnd.position.set(0, top - 3 - cut * 10, 0); R.cableEnd.scale.set(1, 6, 1);
}
function reset() { R.cabin.userData.brakes.forEach((b, i) => (b.position.x = (i ? 1 : -1) * 1.12)); R.cabin.userData.lamp.material.emissiveIntensity = 1.3; }

const HOOK_CAM = { pos: [0.15, CY + 1.45, 2.9], look: [0, CY + 1.25, -1], fov: 50 };
function hookScene(E, lf, A, FX) {
  cabinAt(CY);
  R.cabin.userData.lamp.material.emissiveIntensity = 0.7 + 0.6 * Math.abs(Math.sin(lf * 1.3));
  A.push({ id: "sen", pos: [0, CY + 0.18 + 0.05 * Math.sin(lf / 3), -0.25], blob: false, st: { face: "scared", arms: "up", look: 0, blink: 0, bob: 0, tilt: 0.06 * Math.sin(lf / 2), headTilt: 0, sweat: 1 } });
  FX.push({ kind: "lines", pos: [-0.75, CY + 1.4, -0.3], size: 0.7, t: ((lf % 8) + 8) % 8 / 8 }, { kind: "lines", pos: [0.75, CY + 1.4, -0.3], size: 0.7, t: ((lf % 8) + 12) % 8 / 8 });
}
// kat göstergesi
const floorBox = (n, a = 1, col = "#ff4a3a") => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 880 * k, y = 640 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#0c0e12"; g.strokeStyle = "#8a909a"; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(x - 95 * k, y - 75 * k, 190 * k, 150 * k, 16 * k); g.fill(); g.stroke();
  g.fillStyle = col; g.font = FONT(900, 90 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n, x + 10 * k, y + 4 * k); g.font = FONT(900, 50 * k); g.fillText("▼", x - 58 * k, y); g.restore(); };
// hız çubukları
const bars = (p1, p2, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; const x = 140 * k, W = 800 * k;
  g.fillStyle = "rgba(10,14,22,.85)"; g.beginPath(); g.roundRect(x - 40 * k, 500 * k, W + 80 * k, 420 * k, 26 * k); g.fill();
  g.font = FONT(900, 46 * k); g.textAlign = "left"; g.fillStyle = "#ffffff"; g.fillText("DÜŞÜŞ HIZI", x, 570 * k); g.fillText("ZIPLAMA", x, 760 * k);
  g.fillStyle = "#e8403a"; g.beginPath(); g.roundRect(x, 600 * k, W * p1, 90 * k, 14 * k); g.fill();
  g.fillStyle = "#4ab0ff"; g.beginPath(); g.roundRect(x, 790 * k, Math.max(6 * k, W * 0.04 * p2), 90 * k, 8 * k); g.fill();
  g.fillStyle = ACC; g.font = FONT(900, 40 * k); if (p2 > 0.5) g.fillText("← birkaç km/sa", x + W * 0.06, 850 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  const fl = (f0, f1, a, b) => String(Math.max(1, Math.round(a + (b - a) * X.span(f, f0, f1))));

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.15, CY + 1.4, 2.5], look: [0, CY + 1.25, -1], fov: 50 }], { creep: 0 });
      shake(0, 0.025, sh.f1); focusPt = [0, CY, -0.3];
      overlay = all(hookQ("ASANSÖR DÜŞÜYOR!", "ZIPLASAN KURTULUR MUSUN?"), floorBox("12"));
      break;
    }
    case "jump": {
      cabinAt(CY);
      const j = X.span(f, sw(2) - 4, sw(2) + 14), y = j > 0 && j < 1 ? 0.5 * Math.sin(j * Math.PI) : 0;
      A.push({ id: "sen", pos: [0, CY + y, -0.25], st: st(61, { face: "determined", arms: j > 0 ? "up" : "hang", legs: j > 0 && j < 1 ? "run" : null }) });
      FX.push({ kind: "question", pos: [0.6, CY + 2.0, -0.2], size: 0.35 * X.back(X.span(f, sw(4) - 3, sw(4) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, CY + 0.7, 2.5], look: [0, CY + 1.2, -1], fov: 50 }, { f: sh.f1, pos: [0.4, CY + 0.8, 2.3], look: [0, CY + 1.2, -1], fov: 50 }]);
      shake(sh.f0, 0.02, sh.f1 - sh.f0); focusPt = [0, CY, -0.3];
      overlay = all(line("SON SANİYEDE", 330, "#ffffff", 110), line("ZIPLA?", 450, ACC, 140, X.span(f, sw(2) - 3, sw(2) + 5)), floorBox(fl(sh.f0, sh.f1, 9, 2)));
      break;
    }
    case "no": {
      cabinAt(CY);
      A.push({ id: "sen", pos: [0, CY, -0.25], st: st(61, { face: "shock", arms: "up" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, CY + 1.4, 2.6], look: [0, CY + 1.2, -1], fov: 50 }, { f: sh.f1, pos: [0.1, CY + 1.4, 2.9], look: [0, CY + 1.2, -1], fov: 50 }]);
      shake(sw(0), 0.04, 10); focusPt = [0, CY, -0.3];
      overlay = all(stampTxt("HAYIR", 470, "#d02a2a", 170, X.span(f, sw(0) - 2, sw(0) + 6)));
      break;
    }
    case "math": {
      cabinAt(CY);
      A.push({ id: "sen", pos: [0, CY, -0.25], st: st(61, { face: "think", arms: "think" }) });
      cam = { pos: [0.1, CY + 1.3, 2.7], look: [0, CY + 1.1, -1], fov: 50 }; focusPt = [0, CY, -0.3]; dof = { focus: 1, amount: 0.5 };
      overlay = all(line("ZIPLAMAK = ÇOK AZ", 330, "#ffffff", 110), bars(X.smooth(X.span(f, sh.f0, sh.f0 + 20)), X.span(f, sw(3) - 2, sw(3) + 8)), card("Düşüş hızının yanında", "zıplamanın kazandırdığı hız neredeyse sıfır"));
      break;
    }
    case "when": {
      cabinAt(CY);
      R.cabin.userData.lamp.material.emissiveIntensity = 0.15 + 0.15 * Math.abs(Math.sin(f / 3));
      A.push({ id: "sen", pos: [0, CY, -0.25], st: st(61, { face: "nervous", arms: "shrug", look: Math.sin(f / 10) }) });
      FX.push({ kind: "question", pos: [-0.5, CY + 2.0, -0.2], size: 0.3, t: 0 }, { kind: "question", pos: [0.55, CY + 1.9, -0.2], size: 0.25 * X.back(X.span(f, sh.f0 + 10, sh.f0 + 20)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.3, CY + 1.4, 2.4], look: [0, CY + 1.2, -1], fov: 50 }, { f: sh.f1, pos: [-0.2, CY + 1.4, 2.0], look: [0, CY + 1.2, -1], fov: 50 }]);
      light = ["interior", "night", 0.5]; focusPt = [0, CY, -0.3];
      overlay = all(tint("#0a0e1a", 0.35), line("NE ZAMAN?", 330, ACC, 140), floorBox("?", 1, "#ffd24a"));
      break;
    }
    case "good": {
      cabinAt(CY);
      A.push({ id: "sen", pos: [0, CY, -0.25], st: st(61, { face: "happy", arms: "cheer" }) });
      FX.push({ kind: "sparkle", pos: [0, CY + 2.1, -0.2], size: 0.5, t: (f % 24) / 24 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, CY + 1.4, 2.4], look: [0, CY + 1.25, -1], fov: 50 }, { f: sh.f1, pos: [0.1, CY + 1.4, 2.7], look: [0, CY + 1.25, -1], fov: 50 }]);
      flash = 0.3 * Math.max(0, 1 - (f - sh.f0) / 8); focusPt = [0, CY, -0.3];
      overlay = all(line("İYİ HABER", 330, "#6aff8a", 140));
      break;
    }
    case "brake": {
      cabinAt(6); A.push({ id: "sen", pos: [-0.2, 6, -0.3], st: st(61, { face: "happy", arms: "hang" }) });
      const zoom = X.smooth(X.span(f, sw(6), sh.f1));
      R.cabin.userData.brakes.forEach((b) => (b.scale.setScalar(1 + 0.15 * Math.sin(f / 4))));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 8.4, 6.5], look: [0, 7.4, -1], fov: 50 }, { f: sh.f1, pos: [1.35, 7.4, 2.8], look: [1.1, 6.3, 0], fov: 46 }]);
      light = "day"; focusPt = [1, 6, 0];
      overlay = all(line("1853'TEN BERİ", 330, "#ffffff", 120), line("GÜVENLİK FRENİ", 450, ACC, 120, X.span(f, sw(6) - 3, sw(6) + 5)), card("Güvenlik freni", "her asansörde rayı kavrayan kilitler"), tint("#000000", 0));
      void zoom;
      break;
    }
    case "grip": {
      const snap = sw(1), stop = sw(4) - 2, p = X.span(f, snap, stop), y = 8 - 1.2 * p * p;
      cabinAt(y, f >= snap ? 1 : 0); A.push({ id: "sen", pos: [-0.2, y, -0.3], st: st(61, { face: f >= stop ? "wow" : "scared", arms: "up" }) });
      const clamp = f >= stop ? 1 : 0;
      R.cabin.userData.brakes.forEach((b, i) => (b.position.x = (i ? 1 : -1) * (1.12 + 0.04 * clamp)));
      if (clamp) FX.push({ kind: "burst", pos: [1.25, y + 0.3, 0.2], size: 0.4 * X.back(X.span(f, stop, stop + 8)), opt: { text: "" } }, { kind: "sparkle", pos: [-1.25, y + 0.3, 0.2], size: 0.4, t: (f % 12) / 12 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.3, 10.2, 6.0], look: [0.3, 8.6, -1], fov: 50 }, { f: sh.f1, pos: [1.3, 9.0, 5.0], look: [0.4, 7.6, -1], fov: 50 }]);
      shake(stop, 0.06, 12); light = "day"; focusPt = [0, 7, 0];
      overlay = all(stampTxt("KOPTU!", 520, "#d02a2a", 110, X.span(f, snap - 2, snap + 5) * (1 - X.span(f, stop - 6, stop))), line("FREN RAYI KAVRAR", 330, ACC, 110, X.span(f, stop - 3, stop + 5)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        cabinAt(CY);
        A.push({ id: "sen", pos: [0, CY, -0.25], st: st(61, { face: "happy", arms: "hip" }) });
        FX.push({ kind: "check", pos: [0.6, CY + 1.95, -0.2], size: 0.35 * X.back(X.span(f, sw(2) - 3, sw(2) + 6)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, CY + 1.4, 2.0], look: [0, CY + 1.25, -1], fov: 50 }, { f: LOOP, pos: [0.15, CY + 1.4, 2.5], look: [0, CY + 1.25, -1], fov: 50 }]);
        focusPt = [0, CY, -0.3];
        overlay = all(line("DÜŞMEK", 330, "#ffffff", 120), line("NEREDEYSE İMKÂNSIZ", 450, "#6aff8a", 110, X.span(f, sw(2) - 3, sw(2) + 5)), floorBox("1", 1, "#6aff8a"));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.15, CY + 1.4, 2.5], look: [0, CY + 1.25, -1], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, CY, -0.3];
        overlay = all(hookQ("ASANSÖR DÜŞÜYOR!", "ZIPLASAN KURTULUR MUSUN?", back), floorBox("12", back));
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
