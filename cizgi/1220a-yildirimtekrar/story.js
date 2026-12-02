// Yıldırım aynı yere iki kez düşmez mi? — PMDARWIN (Barış anlatıcı sesi). Kaynak: ABD Ulusal Hava Durumu Servisi (NWS).
// Bina temsilî bir gökdelen (logo/marka yok). Güvenlik: doğru davranış maddeler hâlinde.
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "laugh", "twenty", "storm", "tallest", "chosen", "tree"];
const INKC = "#0a0c1a", ACC = "#ffe04a", CARDBG = "rgba(10,12,26,.88)", SUBC = "#dce4ff";
const TOP = [0, 74, -30]; // gökdelen anten ucu
const FX0 = 150; // tarla (ağaç)
let R = {};

function makeBolt(E) { const m = E.flat("#ffffff", { fog: false }); const segs = []; for (let i = 0; i < 12; i++) segs.push(E.cyl(1, 1, 1, m, [0, -50, 0], { seg: 6, center: true })); const br = []; for (let i = 0; i < 6; i++) br.push(E.cyl(1, 1, 1, m, [0, -50, 0], { seg: 5, center: true })); [...segs, ...br].forEach((x) => { x.userData.noink = true; x.castShadow = false; }); return { segs, br }; }
function boltTo(E, B, top, hit, seed, w = 0.9) {
  const V = E.THREE.Vector3, P = []; let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280) - 0.5;
  for (let i = 0; i <= 12; i++) { const t = i / 12; const j = i === 0 || i === 12 ? 0 : 1; P.push([top[0] + (hit[0] - top[0]) * t + rnd() * 6 * j, top[1] + (hit[1] - top[1]) * t, top[2] + (hit[2] - top[2]) * t + rnd() * 3 * j]); }
  const place = (m, a, b, rad) => { const A = new V(...a), Bv = new V(...b), d = Bv.clone().sub(A); m.visible = true; m.position.copy(A.add(Bv).multiplyScalar(0.5)); m.scale.set(rad, d.length(), rad); m.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize()); };
  B.segs.forEach((m, i) => place(m, P[i], P[i + 1], w * (1.2 - i / 24)));
  B.br.forEach((m, i) => { const k = 2 + i * 1.5 | 0, a = P[k], b = [a[0] + rnd() * 10, a[1] - 5 - Math.abs(rnd()) * 6, a[2] + rnd() * 3]; place(m, a, b, w * 0.45); });
}
function hideBolt(B) { B.segs.forEach((m) => (m.visible = false)); B.br.forEach((m) => (m.visible = false)); }
function makeTower(E, x, z) {
  const g = E.group(null, [x, 0, z]), T = E.T, w = E.mat("#b8b4a8", { map: T.facade({ wall: "#b8b4a8", win: "#ffd88a", shutter: "#8a8478", floors: 14, cols: 5, door: false }) });
  E.box(16, 30, 12, w, [0, 0, 0], { parent: g }); E.box(11, 18, 9, w, [0, 30, 0], { parent: g }); E.box(7, 10, 6, w, [0, 48, 0], { parent: g });
  E.box(4.5, 4, 4, E.mat("#d8d4c8"), [0, 58, 0], { parent: g }); E.cyl(1.4, 1.8, 6, E.mat("#e8e4d8"), [0, 62, 0], { parent: g, seg: 12 }); E.cone(1.0, 6, E.mat("#e8e4d8"), [0, 68, 0], { parent: g, seg: 12 }); E.cyl(0.1, 0.1, 2.5, E.mat("#d8d8d8"), [0, 71.5, 0], { parent: g, seg: 6 });
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.stone("#3a3e48"), 600, 0.25, [0, -0.02, 0]);
  R.tower = makeTower(E, 0, -30);
  const cols = ["#5a5e6a", "#6a6458", "#4e5462", "#706a62"];
  for (let i = 0; i < 16; i++) { const x = -60 + i * 8 + (i % 3) * 1.5; if (Math.abs(x) < 10) continue; const h = 12 + ((i * 37) % 26); const c = cols[i % 4]; E.box(6.5, h, 7, E.mat(c, { map: T.facade({ wall: c, win: "#e8c87a", shutter: c, floors: Math.max(3, Math.round(h / 3.4)), cols: 2, door: false }) }), [x, 0, -34 - (i % 3) * 6]); }
  for (let i = 0; i < 12; i++) { const x = -45 + i * 8; E.box(6, 6 + (i % 4) * 3, 6, E.mat("#3e424c"), [x, 0, -8 - (i % 2) * 4]); }
  R.clouds = []; for (let i = 0; i < 18; i++) { const c = E.sphere(9 + (i % 4) * 3, E.mat(["#3a3e50", "#2e3242", "#44485a"][i % 3]), [-70 + i * 8.5, 92 + (i % 3) * 4, -40 - (i % 4) * 6], { seg: 14, scale: [1.4, 0.6, 1] }); c.castShadow = false; R.clouds.push(c); }
  R.bolt = makeBolt(E); R.bolt2 = makeBolt(E);
  R.glow = E.sphere(1.2, E.flat("#ffffff", { transparent: true, opacity: 0.7, fog: false }), [0, -50, 0], { seg: 12 }); R.glow.userData.noink = true;
  R.target = new E.THREE.Mesh(new E.THREE.TorusGeometry(3, 0.25, 8, 40), E.flat("#ff4a3a", { fog: false })); R.target.userData.noink = true; E.add(R.target); R.target.position.y = -50;
  // tarla + ağaç (FX0)
  E.ground(T.grass("#3a5a34"), 120, 0.25, [FX0, -0.01, 0]);
  R.tree = E.group(null, [FX0, 0, -4]); E.cyl(0.35, 0.5, 4, E.mat("#4a3a2a"), [0, 0, 0], { parent: R.tree, seg: 10 }); E.box(0.12, 3.2, 0.06, E.mat("#1a1410"), [0.05, 0.4, 0.42], { parent: R.tree });
  for (let i = 0; i < 6; i++) E.sphere(1.5, E.mat(["#2a4a28", "#355a30"][i % 2]), [Math.cos(i) * 1.2, 4.6 + (i % 2) * 0.8, Math.sin(i) * 1.0], { parent: R.tree, seg: 12 });
  E.cyl(1.4, 1.4, 0.02, E.mat("#2a2418"), [FX0, 0, -4], { seg: 20 });
  for (let i = 0; i < 6; i++) S.tree(FX0 - 30 + i * 10, -30 - (i % 2) * 6, { s: 1.3 });
  const house = E.group(null, [FX0 + 7, 0, -9]); E.box(5, 3.2, 4, E.mat("#d8c8a8", { map: T.plaster("#d8c8a8") }), [0, 0, 0], { parent: house }); E.box(5.4, 0.3, 4.4, E.mat("#8a3a2a"), [0, 3.2, 0], { parent: house }); E.box(1, 2, 0.1, E.mat("#5a3a22"), [-1, 0, 2.02], { parent: house });
  E.actor("ayla", { skin: "#e9c3a0", shirt: "#e0a020", jacket: "#3a6ab0", pants: "#2a2a3a", hair: "long", hairCol: "#3a2014", seed: 2001 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hideBolt(R.bolt); hideBolt(R.bolt2); hide(R.glow, R.target); }
const storm = (a = 0.3) => tint("#060818", a);
// darbe zamanlaması: periyot P kare, ilk 5 kare görünür
function strike(E, f, P, seed, hit = TOP, B = R.bolt) { const k = pm(f / P); if (k * P < 5) { boltTo(E, B, [hit[0] + 6, 110, hit[2] - 5], hit, seed + Math.floor(f / P)); put(R.glow, ...hit, 0, 1.6); return 1 - k * P / 5; } return 0; }
const counter = (n, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.font = FONT(900, 170 * k); g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(n, w / 2, 1070 * k); g.fillStyle = ACC; g.fillText(n, w / 2, 1070 * k); g.restore(); };

// kanca: fırtınada gökdelenin antenine yıldırım (her 30 karede)
const HOOK_CAM = { pos: [14, 16, 50], look: [0, 48, -30], fov: 50 };
function hookScene(E, lf) { return strike(E, lf + 2, 30, 7); }
const hookOv = (a = 1) => all(storm(0.3 * a), hookQ("YILDIRIM AYNI YERE", "İKİ KEZ DÜŞMEZ Mİ?", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "dramatic", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null, flashCol = "#dfe8ff";
  reset();

  switch (sh.name) {
    case "hook": {
      flash = 0.45 * hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [13, 16, 46], look: [0, 48, -30], fov: 50 }], { creep: 0 });
      focusPt = [0, 50, -30];
      overlay = hookOv();
      break;
    }
    case "laugh": {
      flash = 0.45 * strike(E, f, 24, 11);
      cam = E.camAt(f, [{ f: sh.f0, pos: [8, 52, 6], look: [0, 64, -30], fov: 48 }, { f: sh.f1, pos: [6, 54, 2], look: [0, 66, -30], fov: 48 }]);
      focusPt = [0, 66, -30];
      overlay = all(storm(), line("DERLER AMA…", 330, "#ffffff", 110), stampTxt("EFSANE", 560, "#d02a2a", 150, X.span(f, sw(2), sw(2) + 8), -0.08), card("GÖKDELENLER", "buna gülüyor"));
      break;
    }
    case "twenty": {
      const n = Math.max(1, Math.min(20, Math.floor(1 + 19 * X.span(f, sh.f0, sw(8)))));
      flash = 0.4 * strike(E, f, 14, 21);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-18, 20, 40], look: [0, 50, -30], fov: 50 }, { f: sh.f1, pos: [-14, 22, 36], look: [0, 52, -30], fov: 50 }]);
      focusPt = [0, 50, -30];
      overlay = all(storm(), line("HER YIL ORTALAMA", 330, "#ffffff", 100), counter(n + " KEZ"));
      break;
    }
    case "storm": {
      const a = strike(E, f, 10, 31), b = strike(E, f + 5, 10, 41, TOP, R.bolt2);
      flash = 0.5 * Math.max(a, b);
      cam = E.camAt(f, [{ f: sh.f0, pos: [20, 30, 30], look: [0, 60, -30], fov: 50 }, { f: sh.f1, pos: [18, 32, 26], look: [0, 62, -30], fov: 50 }]);
      focusPt = [0, 60, -30];
      overlay = all(storm(0.35), line("TEK FIRTINADA", 330, "#ffffff", 120), line("BİRKAÇ KEZ", 450, ACC, 140, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "tallest": {
      // öncü kanal aşağı iner, en yüksek noktayı seçer
      const p = X.span(f, sh.f0, sw(7)), hitY = 110 - (110 - TOP[1]) * p;
      if (p < 1) { boltTo(E, R.bolt, [8, 110, -35], [TOP[0] + 2 * (1 - p), hitY, TOP[2]], 51, 0.6); }
      else { boltTo(E, R.bolt, [8, 110, -35], TOP, 51, 1.0); put(R.glow, ...TOP, 0, 1.6); flash = 0.4 * (1 - X.span(f, sw(7), sw(7) + 8)); }
      put(R.target, TOP[0], TOP[1] - 4, TOP[2] + 3, 0, X.back(X.span(f, sw(5), sw(5) + 8)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 40, 70], look: [0, 50, -30], fov: 55 }, { f: sh.f1, pos: [0, 42, 62], look: [0, 54, -30], fov: 55 }]);
      focusPt = [0, 50, -30];
      overlay = all(storm(0.25), line("EN YÜKSEK VE", 330, "#ffffff", 120), line("EN SİVRİ NOKTA", 450, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "chosen": {
      flash = 0.4 * strike(E, f, 18, 61);
      put(R.target, TOP[0], TOP[1] - 4, TOP[2] + 3, f * 0.02, 1 + 0.08 * Math.sin(f / 4));
      cam = E.camAt(f, [{ f: sh.f0, pos: [10, 46, 18], look: [0, 62, -30], fov: 50 }, { f: sh.f1, pos: [6, 48, 12], look: [0, 64, -30], fov: 50 }]);
      focusPt = [0, 62, -30];
      overlay = all(storm(), line("BİR KEZ SEÇİLDİYSE", 330, "#ffffff", 110), line("YİNE SEÇİLİR", 450, ACC, 130, X.span(f, sw(6) - 3, sw(6) + 6)));
      break;
    }
    case "tree": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const w = X.span(f, sw(4), LOOP);
        A.push({ id: "ayla", pos: [FX0 + 0.8 + w * 5, 0, -2.2 + w * 0.5], st: { ...st(2001, { face: w > 0 ? "determined" : "nervous", arms: "hang" }), legs: w > 0 ? "run" : "stand", phase: f / 10 }, flip: w <= 0 });
        flash = 0.25 * (pm(f / 40) < 0.1 ? 1 : 0);
        cam = E.camAt(f, [{ f: sh.f0, pos: [FX0 + 1.6, 1.9, 4.2], look: [FX0 + 0.6, 2.2, -4], fov: 52 }, { f: LOOP, pos: [FX0 + 3.5, 1.9, 4.2], look: [FX0 + 3.5, 2.0, -4], fov: 52 }]);
        focusPt = [FX0 + 1, 1.5, -2.5];
        overlay = all(storm(0.25), line("ESKİ YILDIRIM AĞACI", 330, "#ffffff", 100), bullets(["AĞAÇ ALTI GÜVENLİ DEĞİL", "KAPALI BİNAYA SIĞIN"], 560, [X.span(f, sw(8) - 3, sw(8) + 6), X.span(f, sw(8) + 4, sw(8) + 12)], "#ffffff", "rgba(60,14,14,.88)", 58));
      } else {
        flash = 0.45 * hookScene(E, f - (END - 1));
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 50, -30];
        overlay = all(tint("#ffffff", 0.85 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, flashCol, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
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
