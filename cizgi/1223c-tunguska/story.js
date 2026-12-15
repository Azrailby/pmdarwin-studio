// Tunguska 1908 — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA; Britannica – Tunguska event.
// Silah çizilmez: "atom bombası" karşılaştırması yalnız kare ızgara ile. İnsan/beden yok.
export const meta = { fps: 30 };
const BEGEN_KELIME = 29, CTA_Y = 0.068;

const NAMES = ["hook", "nocrater", "how", "airburst", "power", "forest", "radial", "nobody"];
const INKC = "#141210", ACC = "#ffb03a", CARDBG = "rgba(24,20,16,.88)", SUBC = "#f2e8d8";
const C = [0, 0, -40];   // patlama merkezi (yer)
const BY = 13;           // patlama yüksekliği (sahne ölçeği)
const SY = 200;          // uzay
let R = {};

function makeTree(E, h, mats) {
  const outer = E.group(null, [0, 0, 0]), inner = E.group(outer, [0, 0, 0]);
  E.cyl(0.1 * h / 5, 0.16 * h / 5, h * 0.55, mats[0], [0, 0, 0], { parent: inner, seg: 6 });
  E.cone(0.9 * h / 5, h * 0.45, mats[1], [0, h * 0.3, 0], { parent: inner, seg: 7 });
  E.cone(0.7 * h / 5, h * 0.35, mats[2], [0, h * 0.55, 0], { parent: inner, seg: 7 });
  outer.userData.inner = inner; outer.castShadow = false;
  return outer;
}
function makeRock(E) {
  const g = E.group(null, [0, -50, 0]);
  E.sphere(1, E.mat("#5a4a40"), [0, 0, 0], { parent: g, seg: 14, scale: [1.1, 0.9, 1] });
  for (let i = 0; i < 6; i++) E.sphere(0.25, E.mat("#3a302a"), [Math.cos(i * 2.1) * 0.85, Math.sin(i * 1.3) * 0.6, 0.5], { parent: g, seg: 8, scale: [1, 1, 0.4] });
  g.userData.trail = [];
  for (let i = 0; i < 6; i++) { const t = E.sphere(1.1 - i * 0.12, E.mat(i < 2 ? "#fff0a0" : i < 4 ? "#ffa030" : "#ff5a20", { emissive: i < 2 ? "#ffe080" : "#ff6a10", glow: 1.4 }), [0, 0, 0], { parent: g, seg: 12 }); t.userData.noink = true; g.userData.trail.push(t); }
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#5a7a3a"), 600, 0.25, [0, -0.02, 0]);
  S.mountains({ z: -190, col: "#7a8aa8" }); S.hills({ z: -120, col: "#4a6a3a" }); S.clouds({ n: 6, y: 50, z: -160 });
  // tayga: merkez etrafında halkalar halinde ağaçlar
  const mats = [E.mat("#6a4a2a"), E.mat("#2f5a2a"), E.mat("#3a6a32")];
  R.trees = [];
  let s = 3; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 230; i++) {
    const r = 3 + Math.sqrt(rnd()) * 52, a = rnd() * Math.PI * 2;
    const x = C[0] + Math.cos(a) * r, z = C[2] + Math.sin(a) * r * 0.9;
    const t = makeTree(E, 4 + rnd() * 2.5, mats); t.position.set(x, 0, z);
    t.rotation.y = Math.atan2(-(z - C[2]), x - C[0]); t.userData.r = r; t.userData.j = rnd();
    R.trees.push(t);
  }
  R.rock = makeRock(E);
  R.fire = E.group(null, [0, -50, 0]); const fc = E.sphere(0.6, E.flat("#fffbe0", { fog: false }), [0, 0, 0], { parent: R.fire, seg: 20 }); fc.userData.noink = true; const fo = E.sphere(1, E.flat("#ff9a30", { transparent: true, opacity: 0.75, fog: false }), [0, 0, 0], { parent: R.fire, seg: 20 }); fo.userData.noink = true; const fo2 = E.sphere(1.5, E.flat("#ff5a20", { transparent: true, opacity: 0.35, fog: false }), [0, 0, 0], { parent: R.fire, seg: 20 }); fo2.userData.noink = true;
  R.wave = E.sphere(1, E.flat("#fff0d0", { transparent: true, opacity: 0.25, fog: false }), [0, -50, 0], { seg: 28 }); R.wave.userData.noink = true; R.wave.castShadow = false;
  R.ringC = new E.THREE.Mesh(new E.THREE.TorusGeometry(1, 0.06, 6, 60), E.flat("#ff4a3a", { fog: false })); R.ringC.userData.noink = true; E.add(R.ringC); R.ringC.rotation.x = Math.PI / 2;
  // uzay
  const stars = canvasTex(E, 1024, 512, (c, w, h) => { c.fillStyle = "#070a1e"; c.fillRect(0, 0, w, h); let q = 5; const r = () => ((q = (q * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; c.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2.5); } });
  const sky = E.sphere(60, E.flat("#ffffff", { map: stars, side: E.THREE.BackSide, fog: false }), [0, SY, 0], { seg: 32 }); sky.userData.noink = true; sky.castShadow = false;
  const earth = canvasTex(E, 512, 256, (c, w, h) => { c.fillStyle = "#2a6ac8"; c.fillRect(0, 0, w, h); c.fillStyle = "#5a9a4a"; c.beginPath(); c.ellipse(300, 90, 160, 60, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(120, 140, 70, 50, 0.4, 0, 7); c.fill(); });
  R.earth = E.sphere(14, E.mat("#ffffff", { map: earth }), [0, SY - 15, -14], { seg: 48 });
  // kulübe (bölge boş)
  R.hut = E.group(null, [-14, 0, 17]); E.box(2.4, 1.8, 2, E.mat("#7a5232", { map: T.planks("#7a5232") }), [0, 0, 0], { parent: R.hut });
  const rf = E.box(2.8, 0.15, 1.5, E.mat("#5a3a22"), [0, 2.15, 0.5], { parent: R.hut }); rf.rotation.x = 0.6; const rf2 = E.box(2.8, 0.15, 1.5, E.mat("#5a3a22"), [0, 2.15, -0.5], { parent: R.hut }); rf2.rotation.x = -0.6;
}

const pm = (x) => ((x % 1) + 1) % 1;
// ağaçlar: dalga yarıçapı rw'ye kadar devrilir (0 = hepsi ayakta)
function fell(rw, soft = 4) { R.trees.forEach((t) => { const k = Math.max(0, Math.min(1, (rw - t.userData.r) / soft)); t.userData.inner.rotation.z = -k * (Math.PI / 2 - 0.05 - t.userData.j * 0.1); }); }
function reset() { hide(R.rock, R.fire, R.wave); R.ringC.visible = false; fell(0); }
function fireball(p, f) { put(R.fire, C[0], BY, C[2], f * 0.05, Math.max(0.001, p * (6 + 0.4 * Math.sin(f)))); }
function meteor(x, y, z, dx, dy, dz, s = 1, f = 0) { put(R.rock, x, y, z, 0, s); R.rock.lookAt(x + dx, y + dy, z + dz); R.rock.userData.trail.forEach((t, i) => { t.position.set(0, 0, -(i + 1) * 1.2); t.scale.setScalar(1 + 0.1 * Math.sin(f / 2 + i)); }); }

// kanca: tayga üstünden; sağ üstten alevli göktaşı geliyor, merkezde patlıyor, ağaçlar dışa doğru devriliyor
const HOOK_CAM = { pos: [10, 20, 18], look: [0, 6, -40], fov: 54 };
function hookScene(E, lf, f) {
  // lf: kanca içi kare (0..). 0-24 göktaşı iner, 24'te patlar, sonra dalga
  const t = X0.span(lf, 0, 24);
  if (lf < 24) meteor(C[0] + 11 * (1 - t), BY + 7 * (1 - t), C[2] + 4 * (1 - t), -11, -7, -4, 2, f);
  const b = X0.span(lf, 22, 34); if (lf >= 22) fireball(1 - X0.span(lf, 40, 70) * 0.8, f);
  fell(Math.max(0, (lf - 24) * 0.7));
}
let X0 = null;
const hookOv = (a = 1) => all(hookQ("80 MİLYON AĞAÇ DEVRİLDİ", "AMA KRATER YOK?", a, "#ffffff", ACC));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = []; X0 = X;
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = sw(7) - 3; // "yere yattı" → alçak açı, devrilen ağaçlar
      hookScene(E, f, f);
      flash = 0.8 * (1 - X.span(f, 22, 34)) * (f >= 22 ? 1 : 0);
      if (f < B) cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: B, pos: [10, 19, 12], look: [0, 6, -40], fov: 54 }], { creep: 0 });
      else cam = E.camAt(f, [{ f: B, pos: [20, 12, -8], look: [0, 0, -40], fov: 54 }, { f: sh.f1, pos: [18, 11, -12], look: [0, 0, -40], fov: 54 }]);
      focusPt = [0, 4, -40];
      overlay = f < B ? all(tint("#ff7a20", f >= 22 ? 0.18 * (1 - X.span(f, 30, 60)) : 0), hookOv()) : all(line("80 MİLYON AĞAÇ YERDE", 330, "#ffffff", 105), line("SEBEBİ NE?", 450, ACC, 130, X.span(f, sw(9) - 3, sw(9) + 6)));
      break;
    }
    case "nocrater": {
      fell(60);
      R.ringC.visible = true; R.ringC.position.set(C[0], 0.15, C[2]); R.ringC.scale.setScalar(5);
      FX.push({ kind: "cross", pos: [C[0], 3.5, C[2]], size: 3.5 * X.back(X.span(f, sw(2) - 2, sw(2) + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [6, 9, -24], look: [0, 0, -40], fov: 52 }, { f: sh.f1, pos: [5, 8, -27], look: [0, 0, -40], fov: 52 }]);
      focusPt = [0, 0, -40];
      overlay = all(line("AMA YERDE", 330, "#ffffff", 120), line("KRATER YOK", 450, "#ff6a4a", 140, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "how": {
      fell(60);
      cam = E.camAt(f, [{ f: sh.f0, pos: [4, 2.5, -20], look: [0, 14, -40], fov: 54 }, { f: sh.f1, pos: [4, 2.5, -22], look: [0, 16, -40], fov: 54 }]);
      FX.push({ kind: "question", pos: [0, 12, -40], size: 5 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      overlay = stampTxt("NASIL?", 480, "#2a6ac8", 170, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.06);
      break;
    }
    case "airburst": {
      const B = sw(13) - 4; // "yere çarpmadan" → yan görünüm
      if (f < B) {
        // uzay: göktaşı / kuyruklu yıldız Dünya'ya doğru
        const t = X.span(f, sh.f0, B);
        meteor(2.2 - t * 3, SY + 3.0 - t * 1.6, -2 - t * 2, -1, -0.7, -0.5, 0.35, f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [2, SY + 4, 12], look: [1, SY + 1, -4], fov: 50 }, { f: B, pos: [1, SY + 3.5, 10], look: [0, SY, -4], fov: 50 }], { creep: 0.05 });
        focusPt = [2, SY + 3, -3];
        overlay = all(card("1908 · SİBİRYA", "Tunguska ormanı", X.span(f, sh.f0, sh.f0 + 8)), line("UZAYDAN GELEN", 330, "#ffffff", 115, X.span(f, sw(5) - 3, sw(5) + 6)), line("GÖKTAŞI YA DA", 450, ACC, 110, X.span(f, sw(8) - 3, sw(8) + 6)), line("KUYRUKLU YILDIZ", 570, ACC, 110, X.span(f, sw(11) - 3, sw(11) + 6)));
      } else {
        // yan görünüm: yere varmadan havada patlar
        const P = sw(15) + 2, t = X.span(f, B, P);
        if (f < P) meteor(C[0] + 22 * (1 - t), BY + 18 * (1 - t), C[2], -22, -18, 0, 1.1, f);
        else { fireball(X.back(X.span(f, P, P + 8)), f); flash = 0.7 * (1 - X.span(f, P, P + 12)); fell((f - P) * 0.6); }
        cam = E.camAt(f, [{ f: B, pos: [4, 9, 6], look: [4, 10, -40], fov: 54 }, { f: sh.f1, pos: [4, 8, 2], look: [2, 9, -40], fov: 54 }]);
        focusPt = [0, BY, -40];
        const alt = (g, w) => { if (f < P - 6) return; const k = w / 1080, a = X.span(f, P - 6, P + 4); g.save(); g.globalAlpha = a; g.setLineDash([22 * k, 16 * k]); g.lineWidth = 8 * k; g.strokeStyle = "#ffffff"; g.beginPath(); g.moveTo(300 * k, 820 * k); g.lineTo(300 * k, 1260 * k); g.stroke(); g.setLineDash([]); g.font = FONT(900, 46 * k); g.fillStyle = "#fff"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.textAlign = "left"; g.strokeText("HAVADA!", 330 * k, 1050 * k); g.fillText("HAVADA!", 330 * k, 1050 * k); g.restore(); };
        overlay = all(line("YERE ÇARPMADAN", 330, "#ffffff", 115), line("HAVADA PATLADI", 450, "#ff6a4a", 115, X.span(f, sw(16) - 3, sw(16) + 6)));
      }
      break;
    }
    case "power": {
      const B = sw(4) + 18; // sessizlik → şok dalgası ikinci açı
      const t = X.span(f, sh.f0, sh.f1);
      fireball(0.8, f); fell(18 + t * 40);
      put(R.wave, C[0], BY * 0.5, C[2], 0, 6 + t * 50); R.wave.material.opacity = 0.28 * (1 - t);
      flash = 0.35 * (1 - X.span(f, sh.f0, sh.f0 + 10));
      cam = f < B ? E.camAt(f, [{ f: sh.f0, pos: [30, 14, 10], look: [0, 10, -40], fov: 54 }, { f: B, pos: [28, 13, 6], look: [0, 10, -40], fov: 54 }])
                  : E.camAt(f, [{ f: B, pos: [-24, 5, -14], look: [0, 6, -40], fov: 54 }, { f: sh.f1, pos: [-26, 6, -10], look: [0, 6, -40], fov: 54 }]);
      focusPt = [0, 8, -40];
      const grid = (g, w) => { const k = w / 1080, a = X.span(f, sw(1) - 2, sw(1) + 6); if (a <= 0) return; g.save(); g.globalAlpha = a;
        g.fillStyle = "rgba(24,20,16,.85)"; g.beginPath(); g.roundRect(140 * k, 1320 * k, 800 * k, 300 * k, 24 * k); g.fill();
        const n = Math.floor(200 * X.smooth(X.span(f, sw(1), sw(4) + 20)));
        for (let i = 0; i < 200; i++) { const cx = 170 * k + (i % 25) * 30 * k, cy = 1345 * k + Math.floor(i / 25) * 30 * k; g.fillStyle = i < n ? "#ffb03a" : "rgba(255,255,255,.12)"; g.fillRect(cx, cy, 22 * k, 22 * k); }
        g.font = FONT(800, 32 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.fillText("■ = 1 atom bombası gücü", 540 * k, 1600 * k); g.restore(); };
      overlay = all(line("YÜZLERCE", 330, "#ffffff", 130), line("ATOM BOMBASI GÜCÜ", 450, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 6)), grid);
      break;
    }
    case "forest": {
      fell(60);
      const p = X.smooth(X.span(f, sh.f0, sw(7)));
      R.ringC.visible = true; R.ringC.position.set(C[0], 0.4, C[2]); R.ringC.scale.set(56 * p, 50 * p, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 50, 30], look: [0, 0, -38], fov: 56 }, { f: sh.f1, pos: [0, 58, 26], look: [0, 0, -38], fov: 56 }]);
      focusPt = [0, 0, -40];
      overlay = all(line("2.000 KM²'DEN FAZLA", 330, "#ffffff", 110), line("ORMAN BİR ANDA DEVRİLDİ", 450, ACC, 95, X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "radial": {
      fell(60);
      const sp = X.span(f, sh.f0, sh.f1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 70, -39], look: [0, 0, -40], fov: 50 }, { f: sh.f1, pos: [0, 60, -39.5], look: [0, 0, -40], fov: 50 }], { creep: 0.02 });
      focusPt = [0, 0, -40];
      FX.push({ kind: "burst", pos: [0, 2, -40], size: 4, opt: { col: "#ff6a3a" } });
      const arrows = (g, w, h) => { const k = w / 1080, a = X.span(f, sw(2) - 4, sw(2) + 6); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(w / 2, h * 0.5); g.strokeStyle = "#ffffff"; g.fillStyle = "#ffffff"; g.lineWidth = 12 * k;
        for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2 + 0.2, r0 = 120 * k, r1 = (200 + 180 * pm(sp * 2 + i * 0.07)) * k; g.beginPath(); g.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); g.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); g.stroke();
          g.beginPath(); g.moveTo(Math.cos(an) * (r1 + 30 * k), Math.sin(an) * (r1 + 30 * k)); g.lineTo(Math.cos(an + 0.1) * r1, Math.sin(an + 0.1) * r1); g.lineTo(Math.cos(an - 0.1) * r1, Math.sin(an - 0.1) * r1); g.fill(); } g.restore(); };
      overlay = all(line("AĞAÇLAR MERKEZDEN", 330, "#ffffff", 110), line("DIŞARIYA DOĞRU YATTI", 450, ACC, 105, X.span(f, sw(3) - 3, sw(3) + 6)), arrows);
      break;
    }
    case "nobody": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        fell(60);
        FX.push({ kind: "puff", pos: [-13.4, 3.0, 17], size: 1.0, t: pm(f / 50) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [-9, 2.6, 27], look: [-14, 1.8, 15], fov: 52 }, { f: LOOP, pos: [-10, 2.8, 25], look: [-14, 1.8, 15], fov: 52 }]);
        focusPt = [-14, 1, 17];
        overlay = all(line("NEYSE Kİ BÖLGEDE", 330, "#ffffff", 105), line("NEREDEYSE KİMSE YAŞAMIYORDU", 450, "#5ad08a", 85, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        hookScene(E, 0, f);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 4, -40];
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
