// Ay'daki ayak izi — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA.
export const meta = { fps: 30 };
const BEGEN_KELIME = 17, CTA_Y = 0.068;

const NAMES = ["hook", "forever", "noair", "nowind", "apollo", "micro", "slow", "million"];
const INKC = "#0c0c14", ACC = "#ffd24a", CARDBG = "rgba(12,12,22,.88)", SUBC = "#e8e8f4";
const LMX = -6, LMZ = -7;   // iniş aracı
let R = {};

function printTex(E) {
  return canvasTex(E, 256, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "rgba(60,60,66,.85)"; c.beginPath(); c.ellipse(w / 2, 150, 95, 135, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(w / 2, 390, 80, 105, 0, 0, 7); c.fill(); c.fillRect(w / 2 - 70, 150, 140, 240);
    c.fillStyle = "rgba(150,150,156,.9)"; for (let y = 40; y < 490; y += 34) c.fillRect(w / 2 - 78, y, 156, 12);
  });
}
function earthTex(E) {
  return canvasTex(E, 512, 256, (c, w, h) => { c.fillStyle = "#2a6ad0"; c.fillRect(0, 0, w, h); c.fillStyle = "#4aa04a"; [[80, 90, 60, 40], [150, 160, 40, 50], [300, 80, 80, 45], [330, 170, 40, 35], [430, 120, 50, 30]].forEach(([x, y, rx, ry]) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0.4, 0, 7); c.fill(); }); c.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse((i * 97) % w, (i * 53) % h, 40, 10, 0.2, 0, 7); c.fill(); } });
}

export function build(E) {
  const { S, T, THREE } = E;
  E.ground(T.dirt("#a4a4a8"), 600, 0.3, [0, -0.03, 0]);
  // kraterler ve taşlar
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 22; i++) { const r = 0.6 + rnd() * 3, x = (rnd() - 0.5) * 60, z = -4 - rnd() * 60; const t = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.18, 6, 24), E.mat("#9a9aa0")); t.rotation.x = -Math.PI / 2; t.position.set(x, 0, z); t.scale.z = 0.5; E.add(t); }
  for (let i = 0; i < 40; i++) { const m = E.sphere(0.1 + rnd() * 0.4, E.mat(i % 2 ? "#8a8a90" : "#76767c"), [(rnd() - 0.5) * 30, 0, -1 - rnd() * 30], { seg: 7 }); m.scale.y = 0.6; }
  // yıldızlar + Dünya
  const sm = E.flat("#ffffff", { fog: false });
  for (let i = 0; i < 260; i++) { const a = i * 2.399, el = Math.acos(1 - ((i + 0.5) / 260)), r = 140; const st = E.sphere(0.25 + (i % 3) * 0.12, sm, [Math.sin(el) * Math.cos(a) * r, 2 + Math.cos(el) * r, Math.sin(el) * Math.sin(a) * r], { seg: 5 }); st.userData.noink = true; st.castShadow = false; }
  R.earth = E.sphere(4.5, E.flat("#ffffff", { map: earthTex(E), fog: false }), [-26, 10, -52], { seg: 32 });
  // ayak izleri: kanca izi + iniş aracından gelen iz yolu
  const pm_ = E.mat("#ffffff", { map: printTex(E), transparent: true }); pm_.depthWrite = false;
  R.print = E.plane(0.16, 0.32, pm_, [0, 0.006, 0], { rot: [-Math.PI / 2, 0, 0], noShadow: true, noink: true });
  R.trail = []; for (let i = 0; i < 18; i++) { const t = i / 17, x = LMX + 1.5 + (0 - LMX - 1.5) * t + (i % 2 ? 0.14 : -0.14), z = LMZ + 1.5 + (0.6 - LMZ - 1.5) * t; const p = E.plane(0.16, 0.32, pm_, [x, 0.005, z], { rot: [-Math.PI / 2, 0, Math.atan2(-(0 - LMX), (0.6 - LMZ)) ], noShadow: true, noink: true }); R.trail.push(p); }
  // bot (kanca yakın planı)
  R.boot = E.group(null, [0, -50, 0]); const bm = E.mat("#e8e8ec"), dm = E.mat("#5a5a62");
  E.box(0.2, 0.07, 0.36, dm, [0, 0, -0.01], { parent: R.boot }); E.sphere(0.1, bm, [0, 0.12, 0.1], { parent: R.boot, seg: 14, scale: [1, 0.8, 1.1] }); E.box(0.19, 0.2, 0.22, bm, [0, 0.07, -0.06], { parent: R.boot });
  E.cyl(0.11, 0.12, 0.5, bm, [0, 0.3, -0.06], { parent: R.boot, seg: 14 }); E.box(0.21, 0.04, 0.32, E.mat("#3a7ad0"), [0, 0.3, -0.03], { parent: R.boot });
  // iniş aracı (alt kademe)
  const lm = E.group(null, [LMX, 0, LMZ]), gold = E.mat("#d8a840", { map: T.metal("#d8a840") });
  E.box(2.6, 1.3, 2.6, gold, [0, 1.2, 0], { parent: lm });
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = E.cyl(0.06, 0.06, 2.0, E.mat("#b8b8c0"), [a * 1.6, 0.9, b * 1.6], { parent: lm, seg: 6, center: true }); l.rotation.set(b * 0.45, 0, -a * 0.45); E.cyl(0.3, 0.35, 0.1, E.mat("#c8c8d0"), [a * 2.0, 0, b * 2.0], { parent: lm, seg: 12 }); }
  E.cone(0.6, 0.5, E.mat("#6a6a72"), [0, 0.2, 0], { parent: lm, seg: 12, rot: [Math.PI, 0, 0] });
  // kum saati
  R.glass = E.group(null, [0, -50, 0]); const gm = E.mat("#cfe8ff", { transparent: true, opacity: 0.45 }); gm.depthWrite = false;
  E.cone(0.25, 0.4, gm, [0, 0.4, 0], { parent: R.glass, seg: 16 }); E.cone(0.25, 0.4, gm, [0, 0.4, 0], { parent: R.glass, seg: 16, rot: [Math.PI, 0, 0] }).position.y = 0.4;
  R.sandTop = E.cone(0.17, 0.25, E.mat("#e8c070"), [0, 0.52, 0], { parent: R.glass, seg: 14, rot: [Math.PI, 0, 0] });
  E.cyl(0.3, 0.3, 0.04, E.mat("#8a5a32"), [0, 0, 0], { parent: R.glass, seg: 16 }); E.cyl(0.3, 0.3, 0.04, E.mat("#8a5a32"), [0, 0.8, 0], { parent: R.glass, seg: 16 });
  R.rocks = []; for (let i = 0; i < 10; i++) { const m = E.sphere(0.06, E.flat("#ffc070", { fog: false }), [0, -50, 0], { seg: 6 }); m.userData.noink = true; R.rocks.push(m); }
  E.actor("astronot", { skin: "#f0c8a0", shirt: "#f2f2f4", pants: "#ececf0", shoes: "#9a9aa2", hat: "helmet", hatCol: "#f4f4f8", belt: "#3a7ad0", seed: 2931 });
}

const pm = (x) => ((x % 1) + 1) % 1;
const MOON = (X) => ({ ...X.LIGHTS.day, sun: "#fffaf0", sunI: 2.0, az: 60, el: 18, sky: "#7a7a90", ground: "#202024", hemiI: 0.45, amb: 0.18, top: "#000005", bot: "#03030c", fog: "#03030c", fogNear: 300, fogFar: 600, card: "#ffffff", sat: 1.05, warm: 0.0, con: 1.12, vig: 0.42 });
function reset() { hide(R.boot, R.glass, ...R.rocks); R.print.visible = true; R.print.scale.set(1, 1, 1); R.trail.forEach((t) => (t.visible = true)); }

const HOOK_CAM = { pos: [0.75, 0.5, 1.35], look: [-0.05, 0.28, 0.0], fov: 50 };
const hookOv = (a = 1) => hookQ("AY'DAKİ AYAK İZİN", "MİLYONLARCA YIL KALIR", a, "#ffffff", ACC);
function bootAt(y) { put(R.boot, 0, y, 0.03, 0, 1); }

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = MOON(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const S1 = sw(1) - 2; // "bastın"
      const d = X.easeIn(X.span(f, 0, S1));
      bootAt(0.22 * (1 - d));
      R.print.visible = f >= S1;
      if (f >= S1) { FX.push({ kind: "dust", t: X.span(f, S1, S1 + 16), pos: [0.0, 0.08, 0.12], size: 0.5 }); }
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.7, 0.48, 1.25], look: [-0.05, 0.25, 0], fov: 50 }], { creep: 0 });
      cam.pos = cam.pos.map((v, i) => v + E.shake(f, S1, 0.015, 8)[i]);
      focusPt = [0, 0.1, 0];
      overlay = hookOv();
      break;
    }
    case "forever": {
      const up = X.easeOut(X.span(f, sh.f0, sh.f0 + 14));
      bootAt(0.02 + up * 0.8); if (up >= 0.99) R.boot.visible = false;
      R.earth.rotation.y = (f - sh.f0) * 0.15;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 0.75, 0.55], look: [0, 0, 0], fov: 50 }, { f: sh.f1, pos: [0.2, 0.62, 0.45], look: [0, 0, 0], fov: 50 }]);
      focusPt = [0, 0, 0];
      const yrs = [10, 100, 1000, 10000, 100000, 1000000];
      const k = Math.min(5, Math.floor(X.span(f, sw(3), sh.f1 - 6) * 6));
      const cnt = (g, w) => { if (f < sw(3)) return; const kk = w / 1080; g.save(); g.font = FONT(900, 110 * kk); g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 18 * kk; g.strokeStyle = INKC; g.fillStyle = ACC; const t = "+" + yrs[k].toLocaleString("tr-TR") + " YIL"; g.strokeText(t, 540 * kk, 1440 * kk); g.fillText(t, 540 * kk, 1440 * kk); g.restore(); };
      overlay = all(line("AYAK İZİN", 330, "#ffffff", 120), line("SENDEN ÇOK SONRA BİLE", 450, ACC, 100, X.span(f, sw(5) - 3, sw(5) + 6)), cnt);
      break;
    }
    case "noair": {
      A.push({ id: "astronot", pos: [-0.9, 0, -0.6], st: st(2931, { face: "happy", arms: "wave", phase: f / 20 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.3, 3.8], look: [-0.4, 1.35, -0.5], fov: 50 }, { f: sh.f1, pos: [0.3, 1.3, 3.4], look: [-0.4, 1.35, -0.5], fov: 50 }]);
      focusPt = [-0.5, 1, -0.5];
      overlay = all(line("AY'DA", 330, "#ffffff", 120), stampTxt("HAVA YOK", 480, "#3a7ad0", 140, X.span(f, sw(1) - 2, sw(1) + 6), -0.08));
      break;
    }
    case "nowind": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 0.55, 1.1], look: [0, 0.05, 0], fov: 50 }, { f: sh.f1, pos: [0.5, 0.5, 0.95], look: [0, 0.05, 0], fov: 50 }]);
      focusPt = [0, 0, 0];
      overlay = all(line("SİLEN BİR ŞEY YOK", 330, "#ffffff", 110), bullets(["RÜZGÂR YOK", "YAĞMUR YOK"], 1380, [X.span(f, sh.f0, sh.f0 + 6), X.span(f, sw(2) - 3, sw(2) + 4)], "#ffffff", "rgba(14,20,30,.85)", 64));
      if (f > sh.f0 + 4) FX.push({ kind: "cross", pos: [0.16, 0.3, 0.1], size: 0.14 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 12)) });
      break;
    }
    case "apollo": {
      const B = sw(6) - 3; // "bıraktığı izler"
      R.earth.rotation.y = f * 0.002;
      if (f < B) cam = E.camAt(f, [{ f: sh.f0, pos: [LMX + 6, 2.4, LMZ + 9], look: [LMX, 1.3, LMZ], fov: 50 }, { f: B, pos: [LMX + 5, 2.2, LMZ + 8], look: [LMX, 1.3, LMZ], fov: 50 }]);
      else cam = E.camAt(f, [{ f: B, pos: [LMX + 2.6, 1.0, LMZ + 4.6], look: [LMX + 2.4, 0, LMZ + 2.4], fov: 50 }, { f: sh.f1, pos: [LMX + 3.4, 1.0, LMZ + 6.0], look: [LMX + 3.4, 0, LMZ + 3.8], fov: 50 }]);
      focusPt = [LMX, 1, LMZ];
      overlay = all(line("APOLLO İZLERİ", 330, "#ffffff", 120), line("YARIM ASIRDIR DURUYOR", 450, ACC, 100, X.span(f, sw(8) - 3, sw(8) + 6)), card("APOLLO ASTRONOTLARI", "Yaklaşık yarım asır önce bıraktı"));
      break;
    }
    case "micro": {
      R.rocks.forEach((r, i) => { const u = pm(f * 0.03 + i / R.rocks.length); const tx = (i % 5 - 2) * 0.45, tz = -0.4 - Math.floor(i / 5) * 0.6; put(r, tx + (1 - u) * 1.5, u < 1 ? (1 - u) * 2.5 : 0, tz - (1 - u) * 0.5, 0, 1); if (u > 0.92) FX.push({ kind: "sparkle", t: f / 30, pos: [tx, 0.06, tz], size: 0.25 }); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 0.9, 1.9], look: [0, 0.3, -0.5], fov: 50 }, { f: sh.f1, pos: [0.35, 0.85, 1.6], look: [0, 0.3, -0.5], fov: 50 }]);
      focusPt = [0, 0.2, -0.4];
      overlay = all(line("SİLECEK TEK ŞEY", 330, "#ffffff", 115), line("MİNİK GÖKTAŞLARI", 450, "#ffb04a", 115, X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "slow": {
      put(R.glass, 0.45, 0, -0.15, 0, 1); R.sandTop.scale.setScalar(Math.max(0.2, 1 - 0.1 * X.span(f, sh.f0, sh.f1)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.85, 0.75, 2.3], look: [0.4, 0.42, -0.15], fov: 50 }, { f: sh.f1, pos: [0.8, 0.75, 2.1], look: [0.4, 0.42, -0.15], fov: 50 }]);
      focusPt = [0.3, 0.3, 0];
      overlay = all(line("AMA BU", 330, "#ffffff", 120), line("ÇOK YAVAŞ", 450, ACC, 140, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "million": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "astronot", pos: [-1.1, 0, -1.2], st: st(2931, { face: "happy", arms: "point", look: 0.5 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.1, 3.2], look: [-0.5, 1.0, -1.0], fov: 52 }, { f: LOOP, pos: [0.75, 0.5, 1.35], look: [-0.05, 0.28, 0], fov: 50 }]);
        focusPt = [0, 0.3, 0];
        overlay = all(line("BİLİM İNSANLARINA GÖRE", 330, "#ffffff", 100), line("MİLYONLARCA YIL KALACAK", 450, ACC, 95, X.span(f, sw(6) - 3, sw(6) + 6)), card("KAYNAK: NASA", "İzleri yalnız minik göktaşları siler"));
      } else {
        R.print.visible = false; bootAt(0.22);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0.1, 0];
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
