// Uzayda yılbaşı — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA – ISS.
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "howmany", "orbit", "sunrise", "zones", "gmt", "window"];
const INKC = "#0c0c18", ACC = "#ffd24a", CARDBG = "rgba(10,12,28,.88)", SUBC = "#e6e8ff";
const SY = 200, ER = 6;   // uzay: Dünya merkezi (0, SY, 0)
const MZ = 0;             // modül içi (yerde, x=40)
const MX = 40;
let R = {};

function earthTex(E, zones = false) {
  return canvasTex(E, 1024, 512, (c, w, h) => {
    c.fillStyle = "#1e5ab8"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#3a9a4a"; [[160, 180, 120, 80], [300, 320, 80, 100], [600, 160, 160, 90], [660, 340, 80, 70], [860, 240, 100, 60], [480, 120, 60, 40]].forEach(([x, y, rx, ry]) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0.4, 0, 7); c.fill(); });
    c.fillStyle = "rgba(255,255,255,.8)"; for (let i = 0; i < 22; i++) { c.beginPath(); c.ellipse((i * 197) % w, (i * 113) % h, 70, 14, 0.2, 0, 7); c.fill(); }
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26);
    if (zones) { for (let i = 0; i < 24; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.10)" : "rgba(0,0,30,.12)"; c.fillRect(i * w / 24, 0, w / 24, h); c.strokeStyle = "rgba(255,230,120,.6)"; c.lineWidth = 3; c.beginPath(); c.moveTo(i * w / 24, 0); c.lineTo(i * w / 24, h); c.stroke(); } }
  });
}
function windowTex(E) { return canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#02030c"; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = "#fff"; c.fillRect((i * 137) % w, (i * 71) % (h * 0.5), 2, 2); } const gr = c.createRadialGradient(w / 2, h * 1.35, h * 0.5, w / 2, h * 1.35, h * 1.0); gr.addColorStop(0, "#1e5ab8"); gr.addColorStop(0.9, "#3a8ae8"); gr.addColorStop(1, "rgba(120,180,255,0)"); c.fillStyle = gr; c.beginPath(); c.arc(w / 2, h * 1.35, h * 1.0, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(80 + i * 55, h * 0.62 + (i % 3) * 30, 40, 9, 0.1, 0, 7); c.fill(); } }); }
function makeStation(E) {
  const g = E.group(null, [0, -50, 0]), wm = E.mat("#e8e8ee"), pm_ = E.mat("#2a4ab8", { emissive: "#10206a", glow: 0.3 });
  E.box(2.4, 0.12, 0.12, wm, [0, 0, 0], { parent: g, center: true });
  for (const s of [-1, 1]) for (const z of [-1, 1]) E.box(0.5, 0.02, 0.9, pm_, [s * 1.0, 0, z * 0.6], { parent: g, center: true });
  E.cyl(0.14, 0.14, 0.8, wm, [0, 0, 0], { parent: g, rot: [Math.PI / 2, 0, 0], center: true, seg: 12 });
  E.cyl(0.12, 0.12, 0.6, wm, [0.25, 0, 0], { parent: g, rot: [0, 0, Math.PI / 2], center: true, seg: 12 });
  return g;
}
const onSphere = (lat, lon, r = ER) => [Math.cos(lat) * Math.sin(lon) * r, SY + Math.sin(lat) * r, Math.cos(lat) * Math.cos(lon) * r];

export function build(E) {
  const { S, T, THREE } = E;
  R.ground = E.ground(T.planks("#5a5a66"), 600, 0.3, [0, -0.03, 0]);
  // ---- istasyon modülü (iç) ----
  S.room({ x: MX, z: -1, w: 5, d: 4.4, h: 3.2, wall: T.tiles("#e8eaf0", "#d8dce4", 6), floor: T.tiles("#c8ccd4", "#b8bcc6", 6), door: false, window: false, ceiling: false });
  for (let i = 0; i < 5; i++) E.box(0.06, 0.06, 4, E.mat("#e8b83a"), [MX - 2.3, 0.6 + i * 0.55, -1], { center: true });
  for (let i = 0; i < 4; i++) E.box(0.5, 0.35, 0.05, E.mat(["#3a6ad0", "#e84a4a", "#3ab04a", "#f0c83a"][i]), [MX - 1.6 + i * 1.05, 2.5, -3.17]);
  R.win = E.cyl(0.75, 0.75, 0.05, E.flat("#ffffff", { map: windowTex(E) }), [MX + 0.6, 1.5, -3.15], { rot: [Math.PI / 2, 0, 0], center: true, seg: 32 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.08, 10, 32), E.mat("#9aa0ac")); ring.position.set(MX + 0.6, 1.5, -3.1); E.add(ring);
  E.label(T.sign("MUTLU YILLAR · 2027", { bg: "#d8303a", fg: "#ffe680", size: 120 }), 1.7, 0.32, [MX + 0.6, 2.55, -3.1], {});
  // saat (GMT)
  R.clock = E.group(null, [MX - 1.4, 1.5, -3.1]);
  E.cyl(0.45, 0.45, 0.06, E.mat("#f4f4f8"), [0, 0, 0], { parent: R.clock, rot: [Math.PI / 2, 0, 0], center: true, seg: 28 });
  E.label(T.sign("GMT", { bg: "#2a3a6a", fg: "#ffffff", size: 160, border: null }), 0.32, 0.12, [0, -0.2, 0.05], { parent: R.clock });
  R.hh = E.box(0.04, 0.24, 0.02, E.mat("#1a1a1a"), [0, 0, 0.06], { parent: R.clock, center: true }); R.mh = E.box(0.03, 0.36, 0.02, E.mat("#d8303a"), [0, 0, 0.065], { parent: R.clock, center: true });
  R.conf = []; for (let i = 0; i < 40; i++) { const m = E.plane(0.06, 0.03, E.flat(["#ff4a6a", "#ffd24a", "#4ad0ff", "#7aff6a", "#c87aff"][i % 5], { side: THREE.DoubleSide }), [0, -50, 0], { noink: true, noShadow: true }); R.conf.push(m); }
  E.actor("astronot", { skin: "#f0c8a0", shirt: "#2a4a8a", pants: "#2a4a8a", shoes: "#e8e8ee", hair: "short", hairCol: "#4a2a14", seed: 3111 });
  E.actor("astronot2", { skin: "#c98f66", shirt: "#3a6a4a", pants: "#3a6a4a", shoes: "#e8e8ee", hair: "bun", hairCol: "#1a1010", seed: 3112 });
  // ---- uzay ----
  const sm = E.flat("#ffffff", { fog: false });
  for (let i = 0; i < 220; i++) { const a = i * 2.399, el = Math.acos(1 - 2 * ((i + 0.5) / 220)), r = 90; const s = E.sphere(0.15 + (i % 3) * 0.08, sm, [Math.sin(el) * Math.cos(a) * r, SY + Math.cos(el) * r, Math.sin(el) * Math.sin(a) * r - 20], { seg: 5 }); s.userData.noink = true; s.castShadow = false; }
  R.earth = E.sphere(ER, E.mat("#ffffff", { map: earthTex(E) }), [0, SY, 0], { seg: 48 });
  R.earthZ = E.sphere(ER * 1.002, E.mat("#ffffff", { map: earthTex(E, true) }), [0, -50, 0], { seg: 48 });
  R.atmo = E.sphere(ER * 1.04, E.flat("#7ab8ff", { transparent: true, opacity: 0.18, fog: false }), [0, SY, 0], { seg: 40 }); R.atmo.userData.noink = true; R.atmo.castShadow = false;
  R.orbit = new THREE.Mesh(new THREE.TorusGeometry(ER + 1.4, 0.03, 6, 120), E.flat("#ffd24a", { fog: false })); R.orbit.position.set(0, SY, 0); R.orbit.rotation.x = Math.PI / 2 - 0.4; R.orbit.userData.noink = true; E.add(R.orbit);
  R.sta = makeStation(E);
  R.sun = E.sphere(3, E.flat("#fff2b0", { fog: false }), [0, -50, 0], { seg: 24 }); R.sun.userData.noink = true;
}

const pm = (x) => ((x % 1) + 1) % 1;
const SPACE = (X) => ({ ...X.LIGHTS.day, sun: "#fff6e8", sunI: 1.8, az: -40, el: 25, sky: "#8090c0", ground: "#101020", hemiI: 0.55, amb: 0.25, top: "#01020a", bot: "#060a1e", fog: "#01020a", fogNear: 400, fogFar: 600, card: "#ffffff", sat: 1.12, warm: 0.0, con: 1.08, vig: 0.4 });
function reset() { R.ground.visible = true; hide(R.sta, R.sun, R.earthZ, ...R.conf); R.earth.visible = true; R.orbit.visible = false; R.earth.rotation.set(0, 0, 0); }
function confetti(f) { R.conf.forEach((m, i) => { const u = pm(f * 0.003 + i * 0.137); m.visible = true; m.position.set(MX - 1.8 + ((i * 0.53) % 1) * 3.6 + 0.2 * Math.sin(f / 30 + i), 0.5 + ((i * 0.37 + u) % 1) * 2.4, -2.6 + ((i * 0.71) % 1) * 2.4); m.rotation.set(f * 0.02 + i, f * 0.03 + i * 2, f * 0.01); m.scale.setScalar(1.6); }); }
function stationOn(t) { const a = t * Math.PI * 2, r = ER + 1.4; const p = [Math.cos(a) * r, SY + Math.sin(a) * r * Math.cos(Math.PI / 2 - 0.4) * 0 + Math.sin(a) * r * 0.39, Math.sin(a) * r * 0.92]; put(R.sta, p[0], p[1], p[2], -a, 1.8); return p; }
const astro = (A, f, st, o = {}) => A.push({ id: "astronot", pos: [MX - 0.2, 0.55 + 0.08 * Math.sin(f / 18), -1.2], st: st(3111, { face: "happy", arms: "cheer", tilt: 6 * Math.sin(f / 25), ...o }) });

const HOOK_CAM = { pos: [MX + 0.15, 1.55, 2.2], look: [MX + 0.1, 1.55, -2.5], fov: 52 };
const hookOv = (a = 1) => hookQ("UZAYDA YENİ YILA", "KAÇ KEZ GİRERSİN?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      astro(A, f, st); confetti(f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [MX + 0.15, 1.55, 1.8], look: [MX + 0.1, 1.55, -2.5], fov: 52 }], { creep: 0 });
      focusPt = [MX, 1.4, -1.2];
      overlay = all(hookOv(), card("ULUSLARARASI UZAY İSTASYONU", "Yılbaşı gecesi", X.span(f, sw(2), sw(2) + 6)));
      break;
    }
    case "howmany": {
      astro(A, f, st, { face: "think", arms: "count" }); confetti(f);
      FX.push({ kind: "question", pos: [MX + 0.4, 2.45, -1.2], size: 0.45 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 0.1, 1.45, 1.6], look: [MX - 0.15, 1.5, -1.2], fov: 50 }, { f: sh.f1, pos: [MX - 0.1, 1.45, 1.3], look: [MX - 0.15, 1.5, -1.2], fov: 50 }]);
      focusPt = [MX - 0.2, 1.4, -1.2];
      overlay = all(line("KAÇ KEZ", 330, "#ffffff", 130), line("\"MUTLU YILLAR\" DERSİN?", 450, ACC, 100, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "orbit": {
      light = SPACE(X); R.orbit.visible = true;
      const laps = 0.08 + X.span(f, sh.f0, sh.f1) * 0.38; stationOn(laps);
      R.earth.rotation.y = f * 0.004;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY + 4, 24], look: [0, SY, 0], fov: 50 }, { f: sh.f1, pos: [0, SY + 5, 22], look: [0, SY, 0], fov: 50 }]);
      focusPt = [0, SY, 0];
      const n = Math.min(16, Math.round(16 * X.smooth(X.span(f, sw(3), sw(7) + 6))));
      const cnt = (g, w) => { const k = w / 1080; g.save(); g.font = FONT(900, 120 * k); g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.fillStyle = ACC; const t = n + " TUR / GÜN"; g.strokeText(t, 540 * k, 1500 * k); g.fillText(t, 540 * k, 1500 * k); g.restore(); };
      overlay = all(line("İSTASYON DÜNYA'NIN ÇEVRESİNİ", 330, "#ffffff", 85), line("GÜNDE 16 KEZ DOLAŞIYOR", 450, ACC, 100, X.span(f, sw(5) - 3, sw(5) + 6)), cnt);
      break;
    }
    case "sunrise": {
      light = SPACE(X);
      const t = X.span(f, sh.f0, sh.f1), up = Math.sin(t * Math.PI);  // doğup batıyor
      put(R.sun, -2, SY + ER - 3.2 + up * 5.0, -30, 0, 1);
      put(R.sta, 0.6, SY + ER + 1.3, 6.5, 0.3, 1.2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, SY + ER + 1.0, 12], look: [0, SY + ER + 1.0, -10], fov: 50 }, { f: sh.f1, pos: [0.4, SY + ER + 1.0, 11.4], look: [0, SY + ER + 1.0, -10], fov: 50 }]);
      focusPt = [0.6, SY + ER + 1.3, 6.5];
      const sunrise = sw(5) - 3;
      overlay = all(tint(f < sunrise ? "#ff9a3a" : "#3a2a8a", 0.12 + 0.1 * up), line("HER 90 DAKİKADA", 330, "#ffffff", 120), line(f < sunrise ? "BİR GÜN DOĞUMU" : "BİR GÜN BATIMI", 450, f < sunrise ? "#ffb04a" : "#b89aff", 125));
      break;
    }
    case "zones": {
      light = SPACE(X);
      R.earth.visible = false; put(R.earthZ, 0, SY, 0, 0, 1); R.earthZ.rotation.y = -0.6 + f * 0.003;
      const t = X.span(f, sh.f0, sh.f1); const sp = stationOn(0.1 + t * 0.35);
      for (let i = 0; i < 5; i++) { const lon = -1.2 + i * 0.5 + t * 0.6, p = onSphere(0.35 - (i % 3) * 0.2, lon, ER + 0.1); if (Math.cos(lon) > 0.2 && pm(f * 0.04 + i * 0.3) < 0.6) FX.push({ kind: "burst", t: 0, pos: p, size: 0.7, opt: { col: ["#ffd24a", "#ff6a8a", "#6ad0ff", "#9aff6a", "#c88aff"][i] }, rot: f * 0.1 + i }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY + 2, 18], look: [0, SY + 1, 0], fov: 50 }, { f: sh.f1, pos: [0, SY + 2.5, 16.5], look: [0, SY + 1, 0], fov: 50 }]);
      focusPt = [0, SY, 0];
      overlay = all(line("GECE BOYUNCA ONLARCA", 330, "#ffffff", 105), line("SAAT DİLİMİNİN ÜSTÜNDEN", 450, ACC, 100, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "gmt": {
      astro(A, f, st, { face: "talk", talk: E.talk(f) * 0.5, arms: "point", look: -0.6 }); confetti(f);
      A.push({ id: "astronot2", pos: [MX + 0.9, 0.45 + 0.08 * Math.sin(f / 20 + 1), -1.6], st: st(3112, { face: "happy", arms: "wave", phase: f / 20 }), flip: true });
      R.hh.rotation.z = 0; R.mh.rotation.z = -(f - sh.f0) * 0.01;
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 1.0, 1.45, 1.0], look: [MX - 1.25, 1.45, -3.1], fov: 50 }, { f: sh.f1, pos: [MX - 1.05, 1.45, 0.6], look: [MX - 1.3, 1.45, -3.1], fov: 50 }]);
      focusPt = [MX - 0.8, 1.4, -1.8];
      overlay = all(line("RESMÎ SAAT:", 330, "#ffffff", 120), line("GREENWICH (GMT)", 450, ACC, 115, X.span(f, sw(3) - 3, sw(3) + 6)), card("İSTASYONDA ORTAK SAAT", "Astronotlar GMT kullanıyor"));
      break;
    }
    case "window": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      const B = sw(3) - 3; // "aşağıda" → dışarıdan Dünya, şehirler birer birer
      if (f < B || f >= LOOP) {
        if (f >= LOOP) { const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o }); astro(A, 0, st0); confetti(0); } else { astro(A, f, st, { face: "wow", arms: "reach", look: 0.6 }); confetti(f); }
        if (f < LOOP) { cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.7, 1.55, 0.6], look: [MX + 0.6, 1.5, -3.1], fov: 50 }, { f: B, pos: [MX + 0.65, 1.55, -0.6], look: [MX + 0.6, 1.5, -3.1], fov: 50 }]); overlay = all(line("PENCEREDEN BAKINCA", 330, "#ffffff", 110)); }
        else { cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 }); overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back)); }
        focusPt = [MX, 1.4, -1.2];
      } else {
        light = SPACE(X);
        R.earth.rotation.y = f * 0.004;
        const t = X.span(f, B, LOOP);
        const n = Math.floor(t * 8);
        for (let i = 0; i <= n && i < 8; i++) { const p = onSphere(0.5 - (i % 3) * 0.22, -0.9 + i * 0.24, ER + 0.1); FX.push({ kind: "burst", t: 0, pos: p, size: 0.9 + 0.3 * Math.sin(f * 0.4 + i), opt: { col: ["#ffd24a", "#ff6a8a", "#6ad0ff", "#9aff6a"][i % 4] }, rot: f * 0.1 + i }); }
        cam = E.camAt(f, [{ f: B, pos: [0, SY + 1.5, 14], look: [0, SY + 0.8, 0], fov: 50 }, { f: LOOP, pos: [0, SY + 1.5, 12.8], look: [0, SY + 0.8, 0], fov: 50 }]);
        focusPt = [0, SY + ER, 2];
        overlay = all(line("YENİ YILA GİREN ŞEHİRLER", 330, "#ffffff", 95), line("BİRER BİRER!", 450, ACC, 130, X.span(f, sw(8) - 3, sw(8) + 6)));
      }
      break;
    }
  }
  if (typeof light === "object" && light.top === "#01020a") R.ground.visible = false;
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
