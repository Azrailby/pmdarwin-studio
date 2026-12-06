// Uçuşan cisimler (göz içi gölgeler) — PMDARWIN (Barış anlatıcı sesi). Kaynak: American Academy of Ophthalmology.
// Güvenlik: "birden çoğalırsa / ışık çakması → hemen göz doktoru" ekranda maddeler hâlinde.
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "flee", "what", "jelly", "fibers", "shadow", "see", "harmless", "doctor"];
const INKC = "#121624", ACC = "#5ad0ff", CARDBG = "rgba(14,20,36,.88)", SUBC = "#e0eefc";
const PX = 0;     // park
const LX = 40;    // göz şeması
const DX = -40;   // göz doktoru
const EY = 2.0;   // göz merkezi yüksekliği
let R = {};

function makeEye(E) {
  const g = E.group(null, [LX, EY, -1.0]), T3 = E.THREE;
  const scl = E.sphere(0.9, E.mat("#ffffff", { transparent: true, opacity: 0.22 }), [0, 0, 0], { parent: g, seg: 40 }); scl.userData.noink = true;
  g.userData.jelly = E.sphere(0.86, E.mat("#bfe4ff", { transparent: true, opacity: 0.28 }), [0, 0, 0], { parent: g, seg: 32 }); g.userData.jelly.userData.noink = true;
  const ret = new T3.Mesh(new T3.SphereGeometry(0.875, 40, 20, Math.PI / 2, Math.PI), E.mat("#e8604a", { side: T3.DoubleSide })); E.add(ret, g);
  const iris = E.cyl(0.32, 0.32, 0.03, E.mat("#3a8ad0"), [-0.84, 0, 0], { parent: g, seg: 28, rot: [0, 0, Math.PI / 2], center: true });
  E.cyl(0.13, 0.13, 0.035, E.mat("#0a0a10"), [-0.845, 0, 0], { parent: g, seg: 24, rot: [0, 0, Math.PI / 2], center: true });
  const lens = E.sphere(0.24, E.mat("#e8f4ff", { transparent: true, opacity: 0.55 }), [-0.68, 0, 0], { parent: g, seg: 20, scale: [0.45, 1, 1] }); lens.userData.noink = true;
  const cor = E.sphere(0.42, E.mat("#e8f8ff", { transparent: true, opacity: 0.25 }), [-0.78, 0, 0], { parent: g, seg: 24, scale: [0.45, 1, 1] }); cor.userData.noink = true;
  E.cyl(0.07, 0.09, 0.9, E.mat("#f0c070"), [1.25, -0.05, 0], { parent: g, seg: 12, rot: [0, 0, Math.PI / 2], center: true });   // görme siniri
  // lifler ve kümeler
  g.userData.fibers = [];
  for (let k = 0; k < 6; k++) { const fib = E.group(g, [0, 0, 0]); for (let i = 0; i < 9; i++) E.sphere(0.022 + (k % 2) * 0.01, E.mat("#6a6a78", { transparent: true, opacity: 0.8 }), [i * 0.035, Math.sin(i * 0.9 + k) * 0.03, 0], { parent: fib, seg: 6 }); g.userData.fibers.push(fib); }
  // retina gölgeleri
  g.userData.shadows = [];
  for (let k = 0; k < 6; k++) { const s = E.sphere(0.07, E.flat("#4a1a18"), [0, 0, 0], { parent: g, seg: 10 }); s.userData.noink = true; g.userData.shadows.push(s); }
  return g;
}
function makeRays(E, n = 5) { const m = E.flat("#ffe680", { transparent: true, opacity: 0.85, fog: false }); const rs = []; for (let i = 0; i < n * 2; i++) { const s = E.box(1, 1, 1, m, [0, -50, 0], { center: true, noShadow: true }); s.userData.noink = true; rs.push(s); } return rs; }
function seg(s, a, b, th = 0.02) { const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); s.visible = true; s.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); s.scale.set(th, th, Math.max(0.001, len)); s.lookAt(b[0], b[1], b[2]); }
function chartTex(E) { return canvasTex(E, 300, 420, (c, w, h) => { c.fillStyle = "#fbfbf6"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.textAlign = "center"; [["E", 110, 100], ["F P", 70, 190], ["T O Z", 50, 260], ["L P E D", 36, 320], ["P E C F D", 26, 370]].forEach(([t, s, y]) => { c.font = `900 ${s}px sans-serif`; c.fillText(t, w / 2, y); }); }); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6aa04a"), 600, 0.25, [0, -0.02, 0]);
  for (let i = 0; i < 8; i++) S.tree(PX - 14 + i * 4, -12 - (i % 3) * 3, { s: 1.3 });
  S.bench(PX + 1.2, -2.2, 0); S.clouds({ n: 8, y: 30, z: -60, spread: 120 });
  // göz şeması
  S.room({ x: LX, w: 8, d: 6, h: 4.5, wall: T.wallpaper("#141c30", "#18223a", "dots"), floor: T.planks("#222a3a"), door: false, window: false });
  E.ground(T.planks("#222a3a"), 30, 0.3, [LX, -0.01, 0]);
  R.eye = makeEye(E); R.rays = makeRays(E, 5);
  // göz doktoru (DX)
  S.room({ x: DX, w: 7, d: 6, h: 3.2, wall: T.tiles("#eef4f8", "#d8e4ee", 8), floor: T.tiles("#dde4ea", "#c8d0d8", 6) });
  E.ground(T.tiles("#dde4ea", "#c8d0d8", 6), 20, 0.25, [DX, -0.01, 0]);
  E.plane(0.75, 1.05, E.flat("#ffffff", { map: chartTex(E) }), [DX + 1.0, 1.7, -2.95], { noShadow: true });
  S.desk(DX - 1.2, -2.2, {});
  E.actor("selin", { skin: "#f0c8a8", shirt: "#ff8ab0", pants: "#4a5a8a", hair: "long", hairCol: "#3a2010", seed: 1301 });
  E.actor("dr", { skin: "#d8a070", shirt: "#f8f8f8", pants: "#4a5a6a", hair: "short", hairCol: "#2a1a10", glasses: true, moustache: true, seed: 1302 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { R.eye.visible = false; R.rays.forEach((r) => (r.visible = false)); R.eye.userData.fibers.forEach((x) => (x.visible = false)); R.eye.userData.shadows.forEach((x) => (x.visible = false)); }
// 2D uçuşan iplikler: n adet, yavaş süzülür; dx = bakışla kaçma kayması
const floaters = (f, n = 5, a = 1, dx = 0, big = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.lineCap = "round";
  for (let i = 0; i < n; i++) { let s = i * 97 + 13; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const x0 = w * (0.15 + 0.7 * r()) + dx * w * (0.6 + 0.4 * r()) + Math.sin(f / 70 + i) * 40 * k, y0 = h * (0.25 + 0.5 * r()) + (f * 0.25 + i * 40) % 120 * k * 0.4, L = (260 + 300 * r()) * k * big;
    g.globalAlpha = a * (0.6 + 0.25 * r()); g.strokeStyle = "rgba(40,44,60,.5)"; g.lineWidth = (14 + 10 * r()) * k;
    g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + L * 0.4, y0 - L * 0.3 * Math.sin(f / 50 + i), x0 + L * 0.6, y0 + L * 0.4, x0 + L, y0 + L * 0.1 * Math.cos(f / 40 + i)); g.stroke();
    g.fillStyle = "rgba(40,44,60,.45)"; for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(x0 + L * (0.2 + j * 0.3), y0 + 10 * k * Math.sin(j + i), (16 + 14 * r()) * k * big, 0, 7); g.fill(); } }
  g.restore(); };
const blurEdge = (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, w * 0.35, w / 2, h / 2, w * 0.95); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(10,20,40,.45)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); };

// kanca: gözün gördüğü gökyüzü; önünde uçuşan iplikler
const HOOK_CAM = { pos: [PX, 1.6, 4], look: [PX + 2, 14, -30], fov: 55 };
const hookOv = (a = 1, f = 0) => all(floaters(f, 6, a), blurEdge, hookQ("GÖZÜNÜN ÖNÜNDE", "UÇUŞAN BU ŞEYLER NE?", a, "#ffffff", ACC));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      const B = sw(2) - 3; // "gözünün önünde" → Selin gökyüzüne bakıyor
      if (f < B || f >= sw(4) + 4) {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [PX, 1.6, 4], look: [PX + 3, 14.5, -30], fov: 55 }], { creep: 0 });
        overlay = f < B ? hookOv(1, f) : all(floaters(f, 6, 1, 0, 1.2), blurEdge, line("KÜÇÜK İPLER", 330, "#ffffff", 120), line("YÜZÜYOR", 450, ACC, 130));
      } else {
        A.push({ id: "selin", pos: [PX, 0, 0], st: st(1301, { face: "think", arms: "hang", look: 0.3, headTilt: -8 }) });
        cam = E.camAt(f, [{ f: B, pos: [PX + 0.2, 1.5, 2.2], look: [PX, 1.75, 0], fov: 48 }, { f: sw(4) + 4, pos: [PX + 0.2, 1.55, 1.8], look: [PX, 1.8, 0], fov: 48 }]);
        overlay = all(line("GÖKYÜZÜNE BAKINCA", 330, "#ffffff", 110));
      }
      focusPt = [PX, 1.8, 0];
      break;
    }
    case "flee": {
      // bakışı kaydırdıkça iplikler de kayıp kaçıyor
      const sweep = Math.sin((f - sh.f0) / 14);
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX, 1.6, 4], look: [PX + 3 + sweep * 6, 14, -30], fov: 55 }, { f: sh.f0 + 1, pos: [PX, 1.6, 4], look: [PX + 3 + sweep * 6, 14, -30], fov: 55 }], { creep: 0 });
      cam.look[0] = PX + 3 + sweep * 6;
      overlay = all(floaters(f, 6, 1, -sweep * 0.25 + Math.sin((f - sh.f0 - 6) / 14) * 0.12), blurEdge, line("BAKMAYA ÇALIŞTIKÇA", 330, "#ffffff", 110), line("KAÇIYORLAR", 450, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "what": {
      A.push({ id: "selin", pos: [PX, 0, 0], st: st(1301, { face: "nervous", arms: "shrug", look: 0 }) });
      FX.push({ kind: "question", pos: [PX + 0.35, 2.35, 0.1], size: 0.4 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX + 0.1, 1.65, 2.2], look: [PX, 1.65, 0], fov: 48 }, { f: sh.f1, pos: [PX + 0.1, 1.65, 1.9], look: [PX, 1.65, 0], fov: 48 }]);
      focusPt = [PX, 1.65, 0];
      overlay = stampTxt("BUNLAR NE?", 480, "#2a6ac8", 140, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.06);
      break;
    }
    case "jelly": {
      R.eye.visible = true; R.eye.rotation.y = 0.35 + 0.05 * Math.sin(f / 30);
      const wob = 1 + 0.02 * Math.sin(f / 3); R.eye.userData.jelly.scale.set(wob, 2 - wob, wob);
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.1, 5.0], look: [LX, 2.0, -1.0], fov: 46 }, { f: sh.f1, pos: [LX, 2.1, 4.5], look: [LX, 2.0, -1.0], fov: 46 }]);
      focusPt = [LX, 2, -1];
      overlay = all(line("GÖZÜNÜN İÇİ", 330, "#ffffff", 120), line("JÖLE KIVAMINDA SIVI", 450, ACC, 110, X.span(f, sw(2) - 3, sw(2) + 6)), card("VİTREUS", "Gözün içini dolduran berrak jöle", X.span(f, sw(4), sw(4) + 6)));
      break;
    }
    case "fibers": {
      R.eye.visible = true; R.eye.rotation.y = 0.35;
      const n = Math.ceil(6 * X.span(f, sw(2) - 4, sw(5) + 4));
      R.eye.userData.fibers.forEach((x, k) => { if (k >= n) return; x.visible = true; x.position.set(-0.35 + (k % 3) * 0.28 + 0.03 * Math.sin(f / 20 + k), -0.3 + Math.floor(k / 3) * 0.45 + 0.04 * Math.sin(f / 25 + k * 2), 0.1 * Math.sin(k)); x.rotation.z = 0.4 * Math.sin(f / 30 + k); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.05, 4.0], look: [LX, 2.0, -1.0], fov: 44 }, { f: sh.f1, pos: [LX, 2.05, 3.6], look: [LX, 2.0, -1.0], fov: 44 }]);
      focusPt = [LX, 2, -1];
      overlay = all(line("BU SIVIDA", 330, "#ffffff", 120), line("LİFLER VE KÜMELER OLUŞUR", 450, ACC, 92, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "shadow": {
      R.eye.visible = true; R.eye.rotation.y = 0;
      R.eye.userData.fibers.forEach((x, k) => { x.visible = true; x.position.set(-0.3 + (k % 3) * 0.3, -0.3 + Math.floor(k / 3) * 0.45, 0.1 * Math.sin(k)); x.rotation.z = 0.3 * Math.sin(f / 30 + k); });
      const p = X.smooth(X.span(f, sh.f0 + 2, sw(3)));
      const C = [LX, EY, -1.0];
      for (let i = 0; i < 5; i++) { const y0 = EY + (i - 2) * 0.28, a = [LX - 3.2, y0, -1.0], pu = [LX - 0.86, EY + (i - 2) * 0.03, -1.0], rt = [LX + 0.86, EY - (i - 2) * 0.22, -1.0];
        const e1 = [a[0] + (pu[0] - a[0]) * Math.min(1, p * 2), a[1] + (pu[1] - a[1]) * Math.min(1, p * 2), -1.0]; seg(R.rays[i * 2], a, e1, 0.025);
        if (p > 0.5) { const q = (p - 0.5) * 2; seg(R.rays[i * 2 + 1], pu, [pu[0] + (rt[0] - pu[0]) * q, pu[1] + (rt[1] - pu[1]) * q, -1.0], 0.018); } }
      const sv = X.span(f, sw(4) - 4, sw(4) + 6);
      R.eye.updateWorldMatrix(true, true); R.eye.userData.shadows.forEach((s, k) => { if (sv <= 0) return; s.visible = true; const v = new E.THREE.Vector3(0.75, 0.3 - (k % 3) * 0.3 + 0.04 * Math.sin(f / 30 + k), -0.25 + Math.floor(k / 3) * 0.5).normalize().multiplyScalar(0.84); s.position.copy(v); s.scale.set(2.2 * sv, 2.2 * sv, 0.3); s.lookAt(LX, EY, -1.0); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX - 0.6, 2.3, 4.6], look: [LX - 0.3, 2.0, -1.0], fov: 48 }, { f: sh.f1, pos: [LX - 1.6, 2.2, 2.6], look: [LX + 0.3, 2.0, -1.0], fov: 48 }]);
      focusPt = [LX, 2, -1];
      overlay = all(line("IŞIK GEÇERKEN", 330, "#ffffff", 120), line("RETİNAYA GÖLGE DÜŞER", 450, "#ff8a6a", 100, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "see": {
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, pos: [PX, 1.6, 4], look: [PX + 2.5, 14.5, -30], fov: 55 }], { creep: 0 });
      const lab = (g, w, h) => { const k = w / 1080, a = X.span(f, sw(2) - 3, sw(2) + 6); if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = "#fff"; g.lineWidth = 8 * k; g.setLineDash([16 * k, 12 * k]); g.beginPath(); g.ellipse(w * 0.45, h * 0.5, 260 * k, 200 * k, 0.2, 0, 7); g.stroke(); g.restore(); };
      overlay = all(floaters(f, 6, 1), blurEdge, lab, line("SEN DE", 330, "#ffffff", 120), line("GÖLGELERİ GÖRÜYORSUN", 450, ACC, 100, X.span(f, sw(2) - 3, sw(2) + 6)));
      break;
    }
    case "harmless": {
      A.push({ id: "selin", pos: [PX, 0, 0], st: st(1301, { face: "happy", arms: "hip" }) });
      FX.push({ kind: "check", pos: [PX + 0.45, 2.3, 0.1], size: 0.45 * X.back(X.span(f, sh.f0 + 2, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX + 0.1, 1.65, 2.4], look: [PX, 1.6, 0], fov: 48 }, { f: sh.f1, pos: [PX + 0.1, 1.65, 2.1], look: [PX, 1.6, 0], fov: 48 }]);
      focusPt = [PX, 1.6, 0];
      overlay = all(line("ÇOĞU", 330, "#ffffff", 130), line("ZARARSIZ", 450, "#5ad08a", 150, X.span(f, sh.f0 + 2, sh.f0 + 8)));
      break;
    }
    case "doctor": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      const B = sw(11) - 3; // "hemen göz doktoruna" → muayene
      if (f < B) {
        cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: B, pos: [PX, 1.6, 4], look: [PX + 2, 14, -30], fov: 55 }], { creep: 0 });
        const many = X.span(f, sw(3) - 4, sw(5));
        const fl = f > sw(8) - 2 && f < sw(10) && (f % 9 < 2);
        flash = fl ? 0.5 : 0;
        overlay = all(floaters(f, 6 + Math.round(16 * many), 1, 0, 0.8), blurEdge, line("BİRDEN ÇOK SAYIDA", 330, "#ffffff", 110), line("YA DA IŞIK ÇAKMASI?", 450, "#ff6a4a", 105, X.span(f, sw(8) - 3, sw(8) + 6)));
      } else if (f < LOOP) {
        A.push({ id: "selin", pos: [DX - 0.45, 0, -0.9], st: st(1301, { face: "nervous", arms: "hang", look: 0.5 }) });
        A.push({ id: "dr", pos: [DX + 0.45, 0, -1.1], st: st(1302, { face: "smile", arms: "holdR", prop: { kind: "magnifier" }, look: -0.5 }), flip: true });
        cam = E.camAt(f, [{ f: B, pos: [DX + 0.1, 1.6, 2.4], look: [DX + 0.1, 1.55, -1.0], fov: 48 }, { f: LOOP, pos: [DX + 0.1, 1.6, 2.1], look: [DX + 0.1, 1.55, -1.0], fov: 48 }]);
        focusPt = [DX, 1.55, -1];
        overlay = all(line("HEMEN", 330, "#ffffff", 130), line("GÖZ DOKTORUNA GİT", 450, "#5ad08a", 110), bullets(["BİRDEN ÇOĞALIRSA", "IŞIK ÇAKMASI VARSA", "→ HEMEN GÖZ DOKTORU"], 1400, [1, 1, X.span(f, B, B + 6)]));
      } else {
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back, f - (END - 1)));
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
