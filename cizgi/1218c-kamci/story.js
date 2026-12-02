// Kamçı sesi — PMDARWIN (Barış anlatıcı sesi). Kaynak: Goriely & McMillen 2002, Physical Review Letters.
// Kamçı yalnız havada şaklatılır; hayvana/insana yönelik değil.
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "taper", "squeeze", "mach", "kmh", "jet", "ancient"];
const INKC = "#1a120a", ACC = "#ffcf3a", CARDBG = "rgba(30,20,10,.88)", SUBC = "#fff0d8";
const N = 26, WL = 2.6; // kamçı parça sayısı, uzunluk
let R = {};

function makeWhip(E) {
  const segs = [], m = E.mat("#6a3a1a");
  for (let i = 0; i < N; i++) segs.push(E.cyl(1, 1, 1, m, [0, -50, 0], { seg: 8, center: true }));
  const handle = E.cyl(0.035, 0.03, 0.4, E.mat("#2a1a0a"), [0, -50, 0], { seg: 10, center: true });
  return { segs, handle };
}
// p: 0 (kamçı geride) → 1 (tamamen açıldı, uç patlar). Kök (x0,y0,z0), +x yönüne şaklar.
function whipPose(E, W, root, p, dir = 1, lift = 0) {
  const s = WL * Math.min(1, p * p), h = 0.45 * (1 - p) + 0.03;
  const P = [];
  for (let i = 0; i <= N; i++) { const u = (i / N) * WL; let x, y;
    if (u <= s) { x = u; y = 0.12 * Math.sin(u / WL * Math.PI) * (1 - p); }
    else { const d = u - s, k = Math.min(1, d / (h * 1.6)); x = s - d + h * 0.8 * Math.sin(k * Math.PI) * 0.5; y = -h * (1 - Math.cos(k * Math.PI)) * 0.5; }
    P.push([root[0] + dir * x, root[1] + y + lift * u * 0.1, root[2]]); }
  const V = E.THREE.Vector3;
  W.segs.forEach((m, i) => { const A = new V(...P[i]), B = new V(...P[i + 1]), d = B.clone().sub(A), L = Math.max(0.001, d.length()); m.visible = true; m.position.copy(A.add(B).multiplyScalar(0.5)); const r = 0.05 * (1 - i / N) + 0.007; m.scale.set(r, L * 1.02, r); m.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize()); });
  W.handle.visible = true; W.handle.position.set(root[0] - dir * 0.18, root[1] - 0.05, root[2]); W.handle.rotation.set(0, 0, dir * (Math.PI / 2 + 0.3));
  return P[N];
}
function makeJet(E) {
  const g = E.group(null, [0, -50, 0]), M = E.mat("#d8dde4"), D = E.mat("#3a4a5a");
  E.cyl(0.35, 0.35, 5, M, [0, 0, 0], { parent: g, seg: 16, center: true, rot: [0, 0, Math.PI / 2] });
  E.cone(0.35, 1.2, M, [2.5, -0.6, 0], { parent: g, seg: 16, rot: [0, 0, -Math.PI / 2] }).position.set(3.1, 0, 0);
  E.box(1.6, 0.08, 4.2, M, [0.2, -0.05, 0], { parent: g, center: true }); E.box(0.6, 1.2, 0.08, M, [-2.2, 0.5, 0], { parent: g, center: true });
  E.box(0.7, 0.25, 0.4, D, [1.9, 0.25, 0], { parent: g, center: true });
  const cone = E.cone(1.4, 2.6, E.mat("#ffffff", { transparent: true, opacity: 0.45 }), [0, 0, 0], { parent: g, seg: 24 }); cone.rotation.z = Math.PI / 2; cone.position.set(0.6, 0, 0); cone.userData.noink = true; g.userData.cone = cone;
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.dirt("#c8a070"), 600, 0.25, [0, -0.02, 0]);
  S.fence(-8, 8, -4, { col: "#a8784a" }); S.hills({ z: -70, col: "#a8b870" }); S.clouds({ n: 6 });
  const barn = E.group(null, [-5, 0, -9]); E.box(6, 4, 4, E.mat("#b03a2a", { map: T.planks("#b03a2a") }), [0, 0, 0], { parent: barn }); E.box(6.4, 0.3, 4.4, E.mat("#5a3a2a"), [0, 4, 0], { parent: barn });
  for (let i = 0; i < 4; i++) S.tree(4 + i * 3, -10 - (i % 2) * 2, { s: 1.1 });
  R.W = makeWhip(E); R.W2 = makeWhip(E);
  R.ring = new E.THREE.Mesh(new E.THREE.TorusGeometry(1, 0.02, 8, 40), E.flat("#ffffff", { transparent: true, opacity: 0.8 })); R.ring.userData.noink = true; E.add(R.ring); R.ring.position.y = -50;
  R.ring2 = new E.THREE.Mesh(new E.THREE.TorusGeometry(1, 0.02, 8, 40), E.flat("#ffffff", { transparent: true, opacity: 0.6 })); R.ring2.userData.noink = true; E.add(R.ring2); R.ring2.position.y = -50;
  R.glow = E.sphere(0.06, E.mat("#ffe040", { emissive: "#ffc020", glow: 1.2 }), [0, -50, 0], { seg: 12 });
  R.jet = makeJet(E);
  E.actor("bora", { skin: "#e9c3a0", shirt: "#c84a2a", pants: "#4a5a8a", hat: "fedora", hatCol: "#8a5a2a", hair: "short", hairCol: "#3a2414", belt: "#3a2a1a", seed: 1831 });
  E.actor("coban", { skin: "#c98f66", shirt: "#d8c8a0", pants: "#8a7a5a", hat: "turban", hatCol: "#e8e0d0", beard: true, hair: "short", hairCol: "#2a1a10", seed: 1832 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.ring, R.ring2, R.glow, R.jet); [R.W, R.W2].forEach((W) => { W.segs.forEach((m) => (m.visible = false)); W.handle.visible = false; }); }
const ROOT = [0.72, 1.12, -0.7];
function crackFx(FX, tip, q, ring = R.ring) { if (q <= 0 || q >= 1) return; ring.visible = true; ring.position.set(...tip); ring.rotation.set(0, Math.PI / 2, 0); ring.scale.setScalar(0.05 + q * 0.9); ring.material.opacity = 0.8 * (1 - q); FX.push({ kind: "burst", pos: [tip[0], tip[1], tip[2] + 0.05], size: 0.7 * (1 - q * 0.6), opt: { col: "#fff3a8", text: "ŞAK!", size: 120 } }); }

// kanca: çiftlikte Bora kamçıyı havada şaklatıyor; döngü 45 karelik
const HOOK_CAM = { pos: [3.3, 1.75, 1.9], look: [1.0, 1.4, -0.6], fov: 50 };
const hookP = (lf) => pm(lf / 45 + 0.86);
function hookScene(E, lf, A, FX) {
  A.push({ id: "bora", pos: [0.15, 0, -0.75], st: { face: "determined", arms: "point", look: 0.6, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  const p = hookP(lf), q = Math.min(1, p / 0.8);
  const tip = whipPose(E, R.W, ROOT, q);
  if (p > 0.8) crackFx(FX, [Math.min(tip[0], 1.7), tip[1] + 0.25, tip[2]], (p - 0.8) / 0.2);
}
const hookOv = (a = 1) => all(hookQ("KAMÇI ŞAKLAYINCA", "ASLINDA NE OLUR?", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
      focusPt = [1.6, 1.4, -0.6];
      overlay = all(hookOv(), line("KÜÇÜK BİR SES PATLAMASI", 1100, ACC, 80, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "taper": {
      // düz yatan kamçı: kalın saptan ince uca kamera kayar
      whipPose(E, R.W, [-1.2, 0.9, -0.6], 1);
      const t = X.span(f, sh.f0, sh.f1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.1, 1.05, 0.5], look: [-1.0, 0.9, -0.6], fov: 40 }, { f: sh.f1, pos: [1.2, 1.0, 0.25], look: [1.3, 0.9, -0.6], fov: 40 }], { creep: 0 });
      focusPt = [-1.0 + t * 2.3, 0.9, -0.6];
      overlay = all(line("SAPTAN UCA", 330, "#ffffff", 120), line(t < 0.5 ? "KALIN" : "İNCE", 450, t < 0.5 ? "#ff9a4a" : "#7ad0ff", 140));
      break;
    }
    case "squeeze": {
      const p = X.span(f, sh.f0 + 6, sh.f1 - 4) * 0.97;
      const tip = whipPose(E, R.W, [-0.4, 1.5, -0.6], p);
      const s = WL * p * p; put(R.glow, -0.4 + s, 1.5 - 0.02, -0.55, 0, 0.6 + 2.2 * (1 - p));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.5, 4.6], look: [0.3, 1.4, -0.6], fov: 48 }, { f: sh.f1, pos: [0.6, 1.5, 4.0], look: [0.6, 1.4, -0.6], fov: 48 }]);
      focusPt = [0.1, 1.3, -0.6];
      FX.push({ kind: "lines", pos: [-0.4 + s - 0.25, 1.6, -0.5], size: 0.4 + p * 0.4, t: f / 30 });
      overlay = all(line("AYNI ENERJİ", 330, "#ffffff", 120), line("DAHA KÜÇÜK PARÇAYA", 450, ACC, 100, X.span(f, sw(5) - 3, sw(5) + 6)), stampTxt("HIZLANIR!", 1080, "#d0402a", 100, X.span(f, sw(10) - 2, sw(10) + 6), 0.05));
      break;
    }
    case "mach": {
      const p = Math.min(1, 0.75 + 0.25 * X.span(f, sh.f0, sw(4))), tip = whipPose(E, R.W, [-0.4, 1.5, -0.6], p);
      if (f >= sw(4)) crackFx(FX, tip, X.span(f, sw(4), sw(4) + 16));
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.6, 1.6, 1.6], look: [2.0, 1.45, -0.6], fov: 46 }, { f: sh.f1, pos: [2.5, 1.6, 1.3], look: [2.05, 1.45, -0.6], fov: 46 }]);
      focusPt = [2.1, 1.45, -0.6];
      const v = Math.min(1.05, X.span(f, sh.f0, sw(4)) * 1.05);
      overlay = all(line("SONUNDA UÇ", 330, "#ffffff", 120), line("SES HIZINI GEÇER", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 6)), gauge(v));
      break;
    }
    case "kmh": {
      const tip = whipPose(E, R.W, [-0.4, 1.5, -0.6], 1); const q = pm((f - sh.f0) / 24);
      crackFx(FX, tip, q); R.ring2.visible = true; R.ring2.position.set(...tip); R.ring2.rotation.set(0, Math.PI / 2, 0); R.ring2.scale.setScalar(0.05 + pm(q + 0.5) * 0.9); R.ring2.material.opacity = 0.6 * (1 - pm(q + 0.5));
      cam = E.camAt(f, [{ f: sh.f0, pos: [2.8, 1.6, 1.8], look: [2.1, 1.45, -0.6], fov: 46 }, { f: sh.f1, pos: [2.6, 1.55, 1.5], look: [2.1, 1.45, -0.6], fov: 46 }]);
      focusPt = [2.1, 1.45, -0.6];
      overlay = all(line("SAATTE", 330, "#ffffff", 110), line("1.200+ KM", 470, "#ff6a3a", 170, X.span(f, sw(1) - 2, sw(1) + 6)));
      break;
    }
    case "jet": {
      // uçak ses duvarını aşar → kamçı ucu aynı şeyin minik kopyası
      const B = sw(4);
      if (f < B + 20) {
        const t = X.span(f, sh.f0, B + 20); put(R.jet, -14 + t * 28, 26, -30, 0, 1); R.jet.userData.cone.visible = t > 0.35; R.jet.userData.cone.scale.setScalar(t > 0.35 ? 1 : 0.01);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 6], look: [-4, 22, -30], fov: 50 }, { f: B + 20, pos: [0, 1.6, 6], look: [6, 23, -30], fov: 50 }], { creep: 0 });
        focusPt = [0, 26, -30]; flash = 0.25 * (1 - X.span(f, sh.f0 + 18, sh.f0 + 26)) * (f > sh.f0 + 18 ? 1 : 0);
        overlay = all(line("ŞAK SESİ =", 330, "#ffffff", 120), line("UÇAĞIN SES DUVARI", 450, ACC, 100, X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        const tip = whipPose(E, R.W, [-0.4, 1.5, -0.6], 1); crackFx(FX, tip, pm((f - B) / 24));
        cam = E.camAt(f, [{ f: B + 20, pos: [2.6, 1.6, 1.6], look: [2.0, 1.45, -0.6], fov: 46 }, { f: sh.f1, pos: [1.5, 1.55, 0.9], look: [1.35, 1.45, -0.6], fov: 46 }]);
        focusPt = [2.1, 1.45, -0.6];
        overlay = all(line("MİNİK BİR", 330, "#ffffff", 120), line("KOPYASI", 450, ACC, 150));
      }
      break;
    }
    case "ancient": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "coban", pos: [0.1, 0, -0.75], st: st(1832, { face: "determined", arms: "point", look: 0.6 }) });
        const p = pm((f - sh.f0) / 40 + 0.3), q = Math.min(1, p / 0.8), tip = whipPose(E, R.W, ROOT, q); if (p > 0.8) crackFx(FX, tip, (p - 0.8) / 0.2);
        cam = E.camAt(f, [{ f: sh.f0, pos: [1.2, 1.6, 3.6], look: [1.0, 1.4, -0.6], fov: 50 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [1.0, 1.4, -0.6];
        overlay = all(tint("#a8783a", 0.32), line("HEM DE", 330, "#ffffff", 120), line("BİNLERCE YIL ÖNCESİNDEN", 450, ACC, 100, X.span(f, sw(2) - 3, sw(2) + 6)), card("İNSANIN İLK SES-ÜSTÜ HAREKETİ", "kamçının ucu"));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [1.4, 1.4, -0.6];
        overlay = all(tint("#a8783a", 0.32 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// hız göstergesi: v=1 → ses hızı çizgisi
const gauge = (v) => (g, w) => { const k = w / 1080, cx = 540 * k, cy = 900 * k, r = 200 * k; g.save();
  g.fillStyle = "rgba(255,255,255,.9)"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = "#e04a2a"; g.lineWidth = 16 * k; g.beginPath(); g.arc(cx, cy, r * 0.82, -Math.PI * 0.2, 0); g.stroke();
  const a = Math.PI + Math.PI * Math.min(1.05, v) * 0.82; g.strokeStyle = INKC; g.lineWidth = 12 * k; g.lineCap = "round"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); g.stroke();
  g.font = FONT(900, 38 * k); g.fillStyle = "#e04a2a"; g.textAlign = "center"; g.fillText("SES HIZI", cx + r * 0.62, cy - r * 0.9); g.restore(); };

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
