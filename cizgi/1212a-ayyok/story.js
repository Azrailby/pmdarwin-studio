// Ay yok olsa — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA Science – Moon. Düşünce deneyi.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "nights", "dark", "seas", "tides", "small", "later", "anchor", "final"];
const INKC = "#080c1c", ACC = "#ffd24a", CARDBG = "rgba(8,12,32,.88)", SUBC = "#d6e0ff";
const SX = 100, SY = 200, BX = -40;
let R = {};

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#3a5a3a"), 600, 0.25, [0, -0.02, 0]);
  S.street({ len: 120, width: 8, z: 0 }); S.row(-30, 30, -10.6, { seed: 7 });
  R.moon = E.sphere(3, E.flat("#f4f0dc", { fog: false }), [BX + 4, 13, -60], { seg: 28 }); R.moon.userData.noink = true;
  R.glow = E.sphere(4.2, E.flat("#f4f0dc", { transparent: true, opacity: 0.15, fog: false }), [BX + 4, 13, -61], { seg: 20 }); R.glow.userData.noink = true;
  R.lamps = []; for (let i = 0; i < 5; i++) R.lamps.push(E.sphere(0.12, E.mat("#ffe08a", { emissive: "#ffc040", glow: 1.6 }), [-8 + i * 4, 3.0, -9], { seg: 8 }));
  // sahil
  const wt = T.water("#2a6aa0").clone(); wt.needsUpdate = true; wt.repeat.set(10, 6); R.wt = wt;
  R.sea = E.plane(80, 40, E.mat("#ffffff", { map: wt }), [BX, 0.05, -24], { rot: [-Math.PI / 2, 0, 0] }); R.sea.castShadow = false;
  E.plane(80, 12, E.mat("#ffffff", { map: T.sand("#d8c48a") }), [BX, 0.03, -2], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  S.boat(BX - 3, -8, { s: 0.7 });
  // uzay şeması
  const stars = canvasTex(E, 1024, 512, (c, w, h) => { c.fillStyle = "#04060f"; c.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });
  const sky = E.sphere(70, E.flat("#ffffff", { map: stars, side: E.THREE.BackSide, fog: false }), [SX, SY, 0], { seg: 32 }); sky.userData.noink = true; sky.castShadow = false;
  R.tilt = E.group(null, [SX, SY, -4]);
  R.earth = E.sphere(1.5, E.mat("#2a6ac8", { map: T.water("#2a6ac8") }), [0, 0, 0], { parent: R.tilt, seg: 36 });
  for (let i = 0; i < 5; i++) E.sphere(0.5 + (i % 2) * 0.2, E.mat("#5aa04a"), [Math.cos(i * 1.3) * 1.25, Math.sin(i * 2.1) * 0.6, Math.sin(i * 1.3) * 1.25], { parent: R.earth, seg: 10, scale: [1, 0.6, 1] });
  R.axis = E.cyl(0.05, 0.05, 4.4, E.mat("#ffd24a", { emissive: "#a08000", glow: 0.6 }), [0, 0, 0], { parent: R.tilt, seg: 8, center: true });
  R.bulge = E.sphere(1.62, E.mat("#4aa8ff", { transparent: true, opacity: 0.45 }), [SX, SY, -4], { seg: 28 });
  R.moonS = E.sphere(0.45, E.mat("#d8d4c8"), [SX + 4, SY + 0.3, -4], { seg: 20 });
  E.actor("sen", { skin: "#f2cfae", shirt: "#3a6ab0", jacket: "#2a3a5a", pants: "#2a2a3a", shoes: "#1a1a1a", hair: "short", hairCol: "#3a2414", seed: 151 });
}

function reset() { R.moon.visible = R.glow.visible = true; R.moon.scale.setScalar(1); R.glow.scale.setScalar(1); R.bulge.visible = false; R.moonS.visible = true; R.moonS.scale.setScalar(1); R.moonS.position.set(SX + 4, SY + 0.3, -4); R.tilt.rotation.set(0, 0, 0.41); R.lamps.forEach((l) => (l.visible = true)); }
const night = (a = 0.35) => tint("#040818", a);
// zifiri karanlık + fener ışığı
const darkness = (a, x = 540, y = 1000, r = 300) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); const gr = g.createRadialGradient(x * k, y * k, r * 0.2 * k, x * k, y * k, r * k);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, `rgba(0,0,6,${0.93 * a})`); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); };
const yearsBox = (txt, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(8,12,32,.85)"; g.strokeStyle = ACC; g.lineWidth = 6 * k;
  g.beginPath(); g.roundRect(110 * k, 570 * k, 860 * k, 150 * k, 24 * k); g.fill(); g.stroke(); g.fillStyle = ACC; g.font = FONT(900, 72 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 540 * k, 645 * k); g.restore(); };
const seasons = (f, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.font = FONT(900, 120 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const ic = ["☀", "❄", "☀", "❄"]; ic.forEach((c, i) => { const t = f / 6 + i * 1.6; g.fillStyle = i % 2 ? "#9ad8ff" : "#ffc84a"; g.fillText(c, (200 + i * 230) * k, (1320 + 40 * Math.sin(t)) * k); }); g.restore(); };

const HOOK_CAM = { pos: [BX + 0.4, 1.7, 4.4], look: [BX + 1.0, 4.2, -20], fov: 50 };
function hookScene(E, lf, A, FX, gone = 0) {
  R.moon.scale.setScalar(Math.max(0.001, 1 - gone)); R.glow.scale.setScalar(Math.max(0.001, 1 - gone));
  A.push({ id: "sen", pos: [BX + 0.05, 0, 1.3], st: { face: gone > 0.5 ? "shock" : "wow", arms: "point", look: 0.5, blink: 0, bob: 0, tilt: 0, headTilt: -0.25 } });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = ["day", "night", 0.55], dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.wt.offset.set(f * 0.001, f * 0.0007);

  switch (sh.name) {
    case "hook": {
      const gone = X.smooth(X.span(f, sh.f1 - 16, sh.f1 - 4));
      hookScene(E, f, A, FX, gone);
      if (gone > 0 && gone < 1) FX.push({ kind: "sparkle", pos: [BX + 3, 10, -40], size: 3, t: gone });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [BX + 0.4, 1.7, 4.0], look: [BX + 1.0, 4.2, -20], fov: 50 }], { creep: 0 });
      focusPt = [BX, 1, 0.6];
      overlay = all(night(), hookQ("AY YOK OLSA", "İLK NEYİ FARK EDERDİN?"));
      break;
    }
    case "nights": {
      const gone = X.smooth(X.span(f, sh.f0, sh.f0 + 20)), B2 = Math.round(E.words[SW[sh.i] + 1].e * E.fps) + 6;
      R.moon.scale.setScalar(Math.max(0.001, 1 - gone)); R.glow.scale.setScalar(Math.max(0.001, 1 - gone)); R.moon.visible = R.glow.visible = gone < 0.99;
      A.push({ id: "sen", pos: [BX + 0.05, 0, 1.3], st: st(151, { face: "shock", arms: f < B2 ? "up" : "hold", look: 0.5 }) });
      cam = f < B2 ? E.camAt(f, [{ f: sh.f0, pos: [BX + 0.4, 1.7, 4.0], look: [BX + 1.0, 4.2, -20], fov: 50 }, { f: B2, pos: [BX + 0.4, 1.8, 4.6], look: [BX + 0.8, 3.6, -20], fov: 50 }])
        : E.camAt(f, [{ f: B2, pos: [BX + 0.4, 1.7, 4.6], look: [BX + 4, 13, -60], fov: 50 }, { f: sh.f1, pos: [BX + 0.4, 1.7, 4.6], look: [BX + 4, 13, -60], fov: 42 }]);
      focusPt = [BX, 1, 0.6];
      overlay = all(night(0.5), line("ÖNCE GECELER", 330, "#ffffff", 120), f >= B2 ? ring(X.span(f, B2, B2 + 10)) : null);
      break;
    }
    case "dark": {
      R.moon.visible = R.glow.visible = false; R.lamps.forEach((l) => (l.visible = false));
      A.push({ id: "sen", pos: [0, 0, -0.4], st: st(151, { face: "scared", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.5, 3.0], look: [0, 1.2, -0.4], fov: 46 }, { f: sh.f1, pos: [0.2, 1.5, 2.6], look: [0, 1.2, -0.4], fov: 46 }]);
      focusPt = [0, 1, -0.4];
      const p = X.smooth(X.span(f, sh.f0, sh.f0 + 20));
      overlay = all(night(0.5), darkness(p, 560, 980, 420 - 60 * p), line("ZİFİRİ KARANLIK", 330, "#ffffff", 120));
      break;
    }
    case "seas": {
      R.moon.visible = R.glow.visible = false;
      A.push({ id: "sen", pos: [BX, 0, 0.4], st: st(151, { face: "think", arms: "hip", look: -0.4 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 1.6, 1.8, 4.6], look: [BX - 0.5, 1.2, -6], fov: 50 }, { f: sh.f1, pos: [BX + 1.3, 1.7, 4.0], look: [BX - 0.5, 1.2, -6], fov: 50 }]);
      focusPt = [BX, 0, 0];
      overlay = all(night(0.25), line("SONRA DENİZLER", 330, "#ffffff", 120));
      break;
    }
    case "tides": {
      R.bulge.visible = true; R.bulge.scale.set(1.12, 1, 1); R.earth.rotation.y = f * 0.01;
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 1.5, SY + 1.5, 4.6], look: [SX + 1.2, SY, -4], fov: 46 }, { f: sh.f1, pos: [SX + 1.6, SY + 1.4, 4.2], look: [SX + 1.4, SY, -4], fov: 46 }]);
      light = "day"; focusPt = [SX, SY, -4];
      overlay = all(line("GELGİTLERİN ÇOĞU", 330, "#ffffff", 110), line("AY'DAN", 450, ACC, 140, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "small": {
      const p = X.smooth(X.span(f, sh.f0 + 5, sw(3)));
      R.bulge.visible = true; R.bulge.scale.set(1.12 - 0.08 * p, 1, 1); R.earth.rotation.y = f * 0.01;
      R.moonS.scale.setScalar(Math.max(0.001, 1 - p));
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 1.6, SY + 1.4, 4.2], look: [SX + 1.4, SY, -4], fov: 46 }, { f: sh.f1, pos: [SX + 0.6, SY + 1.0, 4.0], look: [SX + 0.4, SY, -4], fov: 46 }]);
      light = "day"; focusPt = [SX, SY, -4];
      overlay = all(line("GELGİTLER KÜÇÜLÜR", 330, "#ffffff", 110), card("Ay olmasa", "gelgitler yaklaşık üçte birine iner"));
      break;
    }
    case "later": {
      R.moonS.visible = false; R.tilt.rotation.z = 0.41; R.earth.rotation.y = f * 0.05;
      cam = { pos: [SX, SY + 0.6, 6], look: [SX, SY, -4], fov: 46 }; light = "day"; focusPt = [SX, SY, -4];
      const n = Math.round(10 + 9990 * X.smooth(X.span(f, sh.f0 + 6, sh.f1 - 6)));
      overlay = all(line("ASIL SORUN", 330, "#ffffff", 120), yearsBox("BİNLERCE YIL SONRA", X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "anchor": {
      R.tilt.rotation.z = 0.41; R.earth.rotation.y = f * 0.02; R.moonS.position.set(SX + 3.2 * Math.cos(f / 40), SY + 0.3, -4 + 3.2 * Math.sin(f / 40));
      cam = E.camAt(f, [{ f: sh.f0, pos: [SX + 0.4, SY + 1.2, 6.5], look: [SX, SY, -4], fov: 50 }, { f: sh.f1, pos: [SX + 0.2, SY + 1.0, 5.8], look: [SX, SY, -4], fov: 50 }]);
      light = "day"; focusPt = [SX, SY, -4];
      overlay = all(line("AY = ÇAPA", 330, ACC, 140, X.span(f, sw(5) - 3, sw(5) + 5)), card("Ay", "Dünya'nın eksen eğimini sabit tutar"));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const wob = X.smooth(X.span(f, sh.f0, sw(3)));
        R.moonS.visible = false; R.tilt.rotation.z = 0.41 + wob * 0.5 * Math.sin(f / 5); R.tilt.rotation.x = wob * 0.35 * Math.cos(f / 6); R.earth.rotation.y = f * 0.05;
        cam = E.camAt(f, [{ f: sh.f0, pos: [SX, SY + 0.6, 6], look: [SX, SY, -4], fov: 46 }, { f: LOOP, pos: [SX, SY + 0.8, 7], look: [SX, SY, -4], fov: 46 }]);
        shake(sw(3), 0.03, 20); light = "day"; focusPt = [SX, SY, -4];
        overlay = all(line("EKSEN SALLANIR", 330, "#ffffff", 120), line("İKLİM ÇILDIRIR", 450, "#ff8a6a", 120, X.span(f, sw(6) - 3, sw(6) + 5)), seasons(f, X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        hookScene(E, f - (END - 1), A, FX, 0);
        cam = E.camAt(f, [{ f: LOOP, pos: [BX + 0.4, 1.7, 4.0], look: [BX + 1.0, 4.2, -20], fov: 50 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [BX, 1, 0.6];
        overlay = all(night(0.35 * back), hookQ("AY YOK OLSA", "İLK NEYİ FARK EDERDİN?", back));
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
// ayın eski yeri: kesik çizgili boş halka (ekran ortası)
const ring = (a) => (g, w, h) => { if (a <= 0.01) return; g.save(); g.globalAlpha = Math.min(1, a); g.setLineDash([22 * w / 1080, 16 * w / 1080]); g.lineWidth = 8 * w / 1080; g.strokeStyle = "#f4f0dc";
  g.beginPath(); g.arc(w / 2, h / 2, 120 * w / 1080, 0, 7); g.stroke(); g.setLineDash([]); g.font = FONT(900, 130 * w / 1080); g.fillStyle = "#f4f0dc"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", w / 2, h / 2 + 6); g.restore(); };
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
