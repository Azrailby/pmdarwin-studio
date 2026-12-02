// Büyük Londra sisi 1952 — PMDARWIN (Barış anlatıcı sesi). Kaynak: UK Met Office; Britannica. Ölüm yalnız sembolik (sönen lambalar).
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "feet", "cold", "smoke", "fog5", "bus", "loss", "law"];
const INKC = "#16140a", ACC = "#ffd24a", CARDBG = "rgba(30,28,16,.88)", SUBC = "#f0ead0";
let R = {};

function makeBus(E) {
  const g = E.group(null, [0, -50, 0]), Rd = E.mat("#c8282a"), Gl = E.mat("#f4e6a0", { emissive: "#806a20", glow: 0.4 }), Dk = E.mat("#1a1a1e");
  E.box(4.2, 1.3, 1.5, Rd, [0, 0.35, 0], { parent: g }); E.box(4.2, 1.2, 1.5, Rd, [0, 1.65, 0], { parent: g }); E.box(4.3, 0.08, 1.6, E.mat("#e8e0d0"), [0, 1.62, 0], { parent: g });
  for (const y of [0.95, 2.2]) for (let i = 0; i < 5; i++) E.box(0.6, 0.45, 0.04, Gl, [-1.6 + i * 0.8, y, 0.76], { parent: g, center: true });
  for (const x of [1.4, -1.4]) { const w = E.cyl(0.38, 0.38, 1.56, Dk, [x, 0.38, 0], { parent: g, seg: 16, center: true }); w.rotation.x = Math.PI / 2; }
  g.userData.lights = [0.55, -0.55].map((z) => E.sphere(0.13, E.mat("#fff6c0", { emissive: "#fff0a0", glow: 1.6 }), [2.12, 0.6, z], { parent: g, seg: 8 }));
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5a6a4a"), 600, 0.25, [0, -0.02, 0]);
  S.street({ len: 140, width: 8, z: 0 });
  R.bld = [];
  for (let i = 0; i < 7; i++) { const x = -15 + i * 5; R.bld.push(S.building(x, -6.5, { w: 4.4, d: 4, floors: 3, wall: ["#8a6a5a", "#7a5a4a", "#9a7a62"][i % 3], roof: "#3a3a3e" }));
    for (const dx of [-1.2, 1.2]) E.cyl(0.22, 0.25, 1.4, E.mat("#6a4a3a"), [x + dx, 9.2, -6.5], { seg: 8 }); }
  for (let i = 0; i < 7; i++) { const x = -15 + i * 5; S.building(x, 7.5, { w: 4.4, d: 4, floors: 3, wall: ["#9a7a62", "#8a6a5a", "#7a5a4a"][i % 3], roof: "#3a3a3e" }); }
  R.lamps = []; for (let i = 0; i < 6; i++) { const x = -10 + i * 4; E.cyl(0.05, 0.06, 3.0, E.mat("#2a2a2e"), [x, 0, -3.6], { seg: 6 }); R.lamps.push(E.sphere(0.2, E.mat("#ffe08a", { emissive: "#ffc040", glow: 1.8 }), [x, 3.1, -3.6], { seg: 10 })); }
  R.smoke = []; for (let i = 0; i < 28; i++) R.smoke.push(E.sphere(0.5, E.mat(i % 2 ? "#a8a090" : "#c0b8a4"), [0, -50, 0], { seg: 10 }));
  R.bus = makeBus(E);
  R.sun = E.sphere(2, E.flat("#fff4b0", { fog: false }), [8, 26, -60], { seg: 16 }); R.sun.userData.noink = true;
  E.actor("sen", { skin: "#f2cfae", shirt: "#e8e4da", jacket: "#4a4a3a", pants: "#3a3a34", shoes: "#1a1a1a", hat: "fedora", hatCol: "#3a3a34", hair: "short", hairCol: "#3a2414", seed: 141 });
  E.actor("yolcu", { skin: "#f0c8a0", dress: "#5a3a4a", shirt: "#5a3a4a", hat: "bowler", hatCol: "#2a2a2a", hair: "bun", hairCol: "#5a3a20", seed: 147 });
}

function reset() { hide(R.bus); R.smoke.forEach((s) => (s.position.y = -50)); R.lamps.forEach((l) => (l.material.emissiveIntensity = 1.8, l.visible = true)); R.sun.visible = false; }
// baca dumanı: tavan (ceil) altında yayılır
function smoke(f, ceil = 7, spread = 1) { R.smoke.forEach((s, i) => { const bx = -15 + (i % 7) * 5 + ((i % 2) ? 1.2 : -1.2), t = ((f / 70 + i / R.smoke.length) % 1); const y = Math.min(ceil, 10.6 + t * 6 - 4.0) + 0.4 * Math.sin(i); const sx = t * spread * 3 * (i % 2 ? 1 : -1);
  s.position.set(bx + sx, Math.max(10.6, y), -6.5 + t * 2); s.scale.setScalar(0.8 + t * 2.4); }); }
// sarı sis katmanı (alt kısım daha yoğun)
const fog = (a = 1, bottom = 0.85) => (g, w, h) => { if (a <= 0.01) return; g.save(); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, `rgba(190,170,90,${0.45 * a})`); gr.addColorStop(0.55, `rgba(180,160,80,${0.6 * a})`); gr.addColorStop(1, `rgba(170,150,70,${bottom * a})`); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); };
const daysBox = (n, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 820 * k, y = 640 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x - 140 * k, y - 120 * k, 280 * k, 240 * k, 18 * k); g.fill(); g.stroke();
  g.fillStyle = "#c8a030"; g.fillRect(x - 136 * k, y - 116 * k, 272 * k, 64 * k); g.fillStyle = "#ffffff"; g.font = FONT(900, 40 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("GÜN", x, y - 84 * k);
  g.fillStyle = INKC; g.font = FONT(900, 110 * k); g.fillText(String(n), x, y + 40 * k); g.restore(); };
const lid = (p, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, y = (620 + 40 * (1 - p)) * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(120,170,230,.55)"; g.fillRect(0, y - 70 * k, w, 140 * k); g.strokeStyle = "#ffffff"; g.lineWidth = 6 * k; g.setLineDash([20 * k, 14 * k]); g.beginPath(); g.moveTo(0, y + 70 * k); g.lineTo(w, y + 70 * k); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#ffffff"; g.font = FONT(900, 48 * k); g.textAlign = "center"; g.fillText("SOĞUK HAVA KAPANI", w / 2, y + 16 * k);
  g.fillStyle = "#e8e0c0"; for (let i = 0; i < 5; i++) { const x = (160 + i * 190) * k; g.beginPath(); g.moveTo(x, y + 150 * k); g.lineTo(x - 26 * k, y + 200 * k); g.lineTo(x + 26 * k, y + 200 * k); g.fill(); g.fillRect(x - 8 * k, y + 196 * k, 16 * k, 60 * k); } g.restore(); };

const HOOK_CAM = { pos: [0.3, 2.0, 3.6], look: [0, 1.35, -0.6], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0, 0, -0.6], st: { face: "shock", arms: "hang", look: 0, blink: 0, bob: 0, tilt: 0, headTilt: 0.3 } });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = ["day", "dramatic", 0.4], dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.95, 3.2], look: [0, 1.35, -0.6], fov: 46 }], { creep: 0 });
      focusPt = [0, 1, -0.6];
      overlay = all(fog(1, 0.97), hookQ("1952 LONDRA", "AYAĞINI GÖREMİYORSUN"), card("Aralık 1952", "Londra"));
      break;
    }
    case "feet": {
      const p = X.span(f, sh.f0, sh.f1);
      A.push({ id: "sen", pos: [-0.6 + 1.0 * p, 0, -0.6], st: st(141, { face: "scared", arms: "reach", legs: "walk", phase: f / 10 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.8, 3.6], look: [0, 1.4, -0.6], fov: 46 }, { f: sh.f1, pos: [0.6, 1.8, 3.4], look: [0.3, 1.4, -0.6], fov: 46 }]);
      focusPt = [0, 1, -0.6];
      overlay = all(fog(1, 0.98), line("KENDİ AYAKLARINI", 330, "#ffffff", 110), line("GÖREMİYORSUN", 450, ACC, 120, X.span(f, sw(4) - 3, sw(4) + 5)));
      break;
    }
    case "cold": {
      smoke(f, 13);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 12, 24], look: [0, 10.5, -6], fov: 55 }, { f: sh.f1, pos: [0, 13, 28], look: [0, 11, -6], fov: 55 }]);
      focusPt = [0, 5, -6]; light = "dramatic";
      overlay = all(fog(0.4, 0.5), line("SOĞUK HAVA", 330, "#ffffff", 120), lid(X.smooth(X.span(f, sw(2), sw(4))), X.span(f, sw(2) - 4, sw(2) + 6)));
      break;
    }
    case "smoke": {
      smoke(f, 12.5, 1.6);
      cam = E.camAt(f, [{ f: sh.f0, pos: [2, 12, 18], look: [0, 11, -6], fov: 50 }, { f: sh.f1, pos: [1, 13, 22], look: [0, 11.5, -6], fov: 50 }]);
      focusPt = [0, 10, -6]; light = "dramatic";
      overlay = all(fog(0.35, 0.4), line("KÖMÜR DUMANI", 330, "#ffffff", 120), line("YUKARI ÇIKAMADI", 450, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 5)), lid(1, 0.6));
      break;
    }
    case "fog5": {
      A.push({ id: "yolcu", pos: [0.6, 0, -1.6], st: st(147, { face: "sad", arms: "facepalm" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.0, 1.6, 4.0], look: [0, 1.4, -2], fov: 46 }, { f: sh.f1, pos: [-0.6, 1.6, 3.4], look: [0, 1.4, -2], fov: 46 }]);
      focusPt = [0.5, 1, -1.6];
      overlay = all(fog(1.1, 0.95), line("SARI, ZEHİRLİ SİS", 330, "#ffffff", 110), daysBox(1 + Math.round(4 * X.span(f, sh.f0 + 4, sh.f1 - 6))));
      break;
    }
    case "bus": {
      put(R.bus, 0.6, 0, 0.6, 0, 1); R.bus.userData.lights.forEach((l) => (l.material.emissiveIntensity = 1 + Math.sin(f / 4)));
      const b1 = sw(2) - 3;
      if (f >= b1) A.push({ id: "yolcu", pos: [-1.6, 0, 1.6], st: st(147, { face: "sad", arms: "facepalm" }) });
      cam = f < b1 ? E.camAt(f, [{ f: sh.f0, pos: [5, 1.8, 6], look: [0.6, 1.4, 0.6], fov: 50 }, { f: b1, pos: [4.4, 1.7, 5.4], look: [0.6, 1.4, 0.6], fov: 50 }])
        : E.camAt(f, [{ f: b1, pos: [-1.2, 1.6, 4.4], look: [-1.4, 1.3, 1.6], fov: 46 }, { f: sh.f1, pos: [-1.3, 1.6, 4.0], look: [-1.4, 1.3, 1.6], fov: 46 }]);
      focusPt = f < b1 ? [0.6, 1, 0.6] : [-1.6, 1, 1.6];
      overlay = all(fog(1, 0.9), line(f < b1 ? "OTOBÜSLER DURDU" : "NEFES ALAMADILAR", 330, "#ffffff", 100));
      break;
    }
    case "loss": {
      const p = X.span(f, sh.f0 + 4, sh.f1 - 4);
      R.lamps.forEach((l, i) => { const off = p > (i + 1) / (R.lamps.length + 1); l.material.emissiveIntensity = off ? 0 : 1.8; l.material.color.set(off ? "#5a5a50" : "#ffe08a"); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [6, 2.6, 6], look: [0, 2.0, -3.6], fov: 50 }, { f: sh.f1, pos: [5, 2.4, 5], look: [0, 2.0, -3.6], fov: 50 }]);
      focusPt = [0, 2, -3.6]; light = ["dramatic", "night", 0.4 * p];
      overlay = all(fog(0.9, 0.8), tint("#000000", 0.15 * p), line("BİNLERCE KİŞİ", 330, "#ffffff", 120), card("O günlerde ve sonraki haftalarda", "binlerce kişi hayatını kaybetti"));
      break;
    }
    case "law": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.lamps.forEach((l) => l.material.color.set("#ffe08a"));
        R.sun.visible = true;
        A.push({ id: "sen", pos: [0, 0, -0.6], st: st(141, { face: "happy", arms: "cheer" }) });
        const clear = X.smooth(X.span(f, sh.f0, sh.f0 + 40));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.8, 4.4], look: [0, 2.2, -2], fov: 50 }, { f: LOOP, pos: [0.3, 1.95, 3.2], look: [0, 1.35, -0.6], fov: 46 }]);
        focusPt = [0, 1, -0.6]; light = "day";
        overlay = all(fog(1 - clear, 0.9), stampTxt("TEMİZ HAVA YASASI", 420, "#2a7a3a", 100, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        R.lamps.forEach((l) => l.material.color.set("#ffe08a"));
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.3, 1.95, 3.2], look: [0, 1.35, -0.6], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, -0.6];
        overlay = all(fog(back, 0.97), hookQ("1952 LONDRA", "AYAĞINI GÖREMİYORSUN", back), card("Aralık 1952", "Londra", back));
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
