// Kuduz — PMDARWIN (Barış anlatıcı sesi). Kaynak: WHO – Rabies.
// HASSAS: yara/kan/iğne yok. Isırık sembolik ("!"), aşı küçük bir şişe + koruma kalkanı olarak gösterilir.
export const meta = { fps: 30 };
const BEGEN_KELIME = 24, CTA_Y = 0.068;

const NAMES = ["hook", "mistake", "nerve", "weeks", "late", "good", "vaccine", "go"];
const INKC = "#0e1416", ACC = "#ffd24a", CARDBG = "rgba(12,20,24,.88)", SUBC = "#d8f0ff";
const MX = 40, CX = 80;
let R = {};

function makeDog(E) {
  const g = E.group(null, [0, -50, 0]), B = E.mat("#a8743a"), L = E.mat("#e8c89a"), D = E.mat("#1a1210");
  const b = E.group(g, [0, 0, 0]); g.userData.b = b;
  E.sphere(0.2, B, [0, 0.42, 0], { parent: b, seg: 18, scale: [1.6, 0.9, 0.9] });
  const head = E.group(b, [0.32, 0.62, 0]); g.userData.head = head;
  E.sphere(0.15, B, [0, 0, 0], { parent: head, seg: 18 });
  E.sphere(0.09, L, [0.16, -0.04, 0], { parent: head, seg: 14, scale: [1.7, 0.75, 0.85] });
  E.sphere(0.035, D, [0.31, -0.01, 0], { parent: head, seg: 8 });
  const jaw = E.sphere(0.07, L, [0.12, -0.1, 0], { parent: head, seg: 12, scale: [1.3, 0.4, 0.8] }); g.userData.jaw = jaw;
  for (const s of [-1, 1]) { const ear = E.sphere(0.06, E.mat("#6a4420"), [-0.02, -0.02, s * 0.14], { parent: head, seg: 10, scale: [0.7, 1.7, 0.35] }); ear.rotation.x = s * 0.25;
    E.sphere(0.025, D, [0.1, 0.05, s * 0.06], { parent: head, seg: 8 }); }
  g.userData.legs = [];
  for (const [x, z] of [[0.2, 0.09], [0.2, -0.09], [-0.2, 0.09], [-0.2, -0.09]]) { const hip = E.group(b, [x, 0.38, z]); E.cyl(0.04, 0.035, 0.36, B, [0, -0.36, 0], { parent: hip, seg: 8 }); g.userData.legs.push(hip); }
  const tail = E.group(b, [-0.3, 0.5, 0]); E.cyl(0.025, 0.015, 0.22, B, [0, 0, 0], { parent: tail, seg: 8 }); tail.rotation.z = 0.8; g.userData.tail = tail;
  return g;
}
function dogPose(d, f, run = 0, snap = 0) {
  d.userData.legs.forEach((l, i) => (l.rotation.z = run * 0.5 * Math.sin(f / 3 + (i % 2 ? 0 : Math.PI) + (i > 1 ? 1.5 : 0))));
  d.userData.tail.rotation.z = 0.8 + 0.3 * Math.sin(f / 2.5); d.userData.jaw.position.y = -0.1 - snap * 0.05; d.userData.head.rotation.z = snap * 0.2;
  d.userData.b.position.y = run * 0.04 * Math.abs(Math.sin(f / 3));
}
function seg(E, a, b, r, mat, parent) {
  const T = E.THREE, A = new T.Vector3(...a), Bv = new T.Vector3(...b), d = Bv.clone().sub(A), len = d.length();
  const m = new T.Mesh(new T.CylinderGeometry(r, r, len, 10), mat); m.position.copy(A.clone().add(Bv).multiplyScalar(0.5));
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); E.add(m, parent); return m;
}
// sinir yolu: el → dirsek → omuz → boyun → beyin (MX'e göre)
const PATH = [[0.95, 1.02, 0.09], [0.78, 1.4, 0.09], [0.45, 1.78, 0.1], [0.12, 1.98, 0.12], [0.02, 2.2, 0.1]];
const LENS = (() => { const l = [0]; for (let i = 1; i < PATH.length; i++) l.push(l[i - 1] + Math.hypot(...PATH[i].map((v, k) => v - PATH[i - 1][k]))); return l; })();
function pathAt(p) { const L = LENS[LENS.length - 1] * Math.max(0, Math.min(1, p)); let i = 1; while (i < LENS.length - 1 && LENS[i] < L) i++; const t = (L - LENS[i - 1]) / (LENS[i] - LENS[i - 1]); return PATH[i].map((v, k) => MX * (k === 0) + PATH[i - 1][k] + (v - PATH[i - 1][k]) * t); }

function calTex(E) { return canvasTex(E, 512, 512, (g, w, h) => drawCal(g, w, h, "HAFTA 1")); }
function drawCal(g, w, h, txt) { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#d83a3a"; g.fillRect(0, 0, w, 130); g.fillStyle = "#fff"; g.font = FONT(900, 70); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("TAKVİM", w / 2, 68);
  g.fillStyle = "#1a2a3a"; g.font = FONT(900, 92); g.fillText(txt, w / 2, 300); g.strokeStyle = "#c8d0d8"; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(60, 400 + i * 25); g.lineTo(w - 60, 400 + i * 25); g.stroke(); } }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  // park
  E.box(30, 0.03, 2.2, E.mat("#d8c8a0", { map: T.dirt("#d8c8a0") }), [0, 0, 0.6]);
  for (let i = 0; i < 7; i++) S.tree(-9 + i * 3, -4.5 - (i % 2) * 2, { s: 1.1 });
  S.bench(-1.8, -1.2); S.lamp(2.6, -1.0); S.fence(-12, 12, -8);
  S.row(-30, 30, -18, { seed: 4 });
  // şema odası (MX): koyu mavi
  S.room({ x: MX, w: 8, d: 6, h: 4, wall: T.wallpaper("#1c3448", "#183044", "dots"), floor: T.planks("#3a4a5a"), door: false, window: false });
  E.ground(T.stone("#5a6a78"), 30, 0.3, [MX, -0.03, 0]);
  const body = E.mat("#bfe0f0"), gl = E.mat("#bfe0f0", { transparent: true, opacity: 0.35 });
  E.cyl(0.32, 0.28, 0.95, body, [MX, 0.95, 0], { seg: 20 });
  E.cyl(0.11, 0.11, 0.95, body, [MX - 0.14, 0, 0], { seg: 12 }); E.cyl(0.11, 0.11, 0.95, body, [MX + 0.14, 0, 0], { seg: 12 });
  E.cyl(0.08, 0.1, 0.18, body, [MX, 1.88, 0], { seg: 12 });
  const head = E.sphere(0.25, gl, [MX + 0.02, 2.2, 0], { seg: 24 }); head.userData.noink = false;
  E.sphere(0.25, E.mat("#9ac0d4"), [MX + 0.02, 2.2, -0.04], { seg: 24, scale: [1, 1, 0.2] });
  for (let i = 1; i < 3; i++) seg(E, [MX + PATH[i - 1][0], PATH[i - 1][1], 0], [MX + PATH[i][0], PATH[i][1], 0], 0.08, body);
  seg(E, [MX - 0.3, 1.75, 0], [MX - 0.62, 1.32, 0], 0.08, body); seg(E, [MX - 0.62, 1.32, 0], [MX - 0.7, 0.98, 0], 0.08, body);
  E.sphere(0.1, body, [MX + 0.95, 0.98, 0], { seg: 12 }); E.sphere(0.1, body, [MX - 0.7, 0.95, 0], { seg: 12 });
  R.brain = []; const bm = E.mat("#f0a0b0", { emissive: "#ff3040", glow: 0 }).clone(); R.brainMat = bm;
  for (let i = 0; i < 6; i++) R.brain.push(E.sphere(0.085, bm, [MX + 0.02 + (i % 3 - 1) * 0.08, 2.25 + Math.floor(i / 3) * 0.06 - 0.03, 0.06], { seg: 12 }));
  const nm = E.mat("#ffd84a", { emissive: "#ffb020", glow: 0.4 });
  for (let i = 1; i < PATH.length; i++) seg(E, [MX + PATH[i - 1][0], PATH[i - 1][1], PATH[i - 1][2]], [MX + PATH[i][0], PATH[i][1], PATH[i][2]], 0.018, nm);
  R.virus = []; for (let i = 0; i < 7; i++) { const v = E.group(null, [0, -50, 0]); E.sphere(0.04, E.mat("#6ad03a", { emissive: "#3a9a10", glow: 0.6 }), [0, 0, 0], { parent: v, seg: 10 });
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; E.sphere(0.012, E.mat("#2a8a10"), [Math.cos(a) * 0.045, Math.sin(a) * 0.045, 0.01], { parent: v, seg: 6 }); } R.virus.push(v); }
  R.shield = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.15, 0.025, 12, 32), E.mat("#4ae08a", { emissive: "#20c060", glow: 0.7 })); E.add(R.shield); R.shield.position.y = -50;
  R.cal = calTex(E); R.calTxt = ""; R.calM = E.label(R.cal, 1.3, 1.3, [MX - 1.1, 2.35, -2.9], { lit: false });
  // klinik (CX)
  S.room({ x: CX, w: 9, d: 7, h: 3.4, wall: T.tiles("#eef6f4", "#d6ece6", 6), floor: T.tiles("#e0e8ea", "#cad4d8", 6), door: true, window: true });
  E.ground(T.stone("#9a9a96"), 30, 0.3, [CX, -0.03, 0]);
  S.desk(CX + 1.6, -1.6); S.shelf(CX + 3.2, -3.2);
  R.vial = E.group(null, [0, -50, 0]); E.cyl(0.05, 0.05, 0.16, E.mat("#d8f0ff", { transparent: true, opacity: 0.7 }), [0, 0, 0], { parent: R.vial, seg: 12 }); E.cyl(0.035, 0.035, 0.06, E.mat("#3a8ae0"), [0, 0.16, 0], { parent: R.vial, seg: 12 }); E.cyl(0.048, 0.048, 0.07, E.mat("#4ae08a"), [0, 0.05, 0], { parent: R.vial, seg: 12 });
  R.sign = E.label(canvasTex(E, 512, 192, (g, w, h) => { g.fillStyle = "#e8f4ff"; g.fillRect(0, 0, w, h); g.strokeStyle = "#d83a3a"; g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = "#d83a3a"; g.font = FONT(900, 100); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ACİL", w / 2, h / 2 + 6); }), 1.4, 0.52, [CX - 2.7, 2.6, -3.45], { lit: false });
  E.actor("ali", { skin: "#f0c8a0", shirt: "#3a7ac8", pants: "#3a3a4a", hair: "short", hairCol: "#2a1a10", seed: 1701 });
  E.actor("doktor", { skin: "#c98f66", shirt: "#ffffff", jacket: "#f4f8fa", pants: "#4a6a8a", hair: "bun", hairCol: "#1a1a1a", glasses: true, seed: 1702 });
  R.dog = makeDog(E);
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.dog, R.vial, R.shield, ...R.virus); R.brainMat.emissiveIntensity = 0; }
function virusAt(p, n = 7, f = 0) { R.virus.forEach((v, i) => { if (i >= n) return; const q = Math.max(0, p - i * 0.06); const pos = pathAt(q); put(v, pos[0], pos[1], pos[2] + 0.03, f * 0.05 + i, 0.5); }); }
function setCal(txt) { if (txt === R.calTxt) return; R.calTxt = txt; drawCal(R.cal.userData.c.getContext("2d"), 512, 512, txt); R.cal.needsUpdate = true; }

// kanca: parkta köpek Ali'nin eline atılıyor
const HOOK_CAM = { pos: [0.55, 1.35, 3.6], look: [0.1, 0.95, 0.2], fov: 48 };
function hookScene(E, lf, A) {
  const s = 0.5 + 0.5 * Math.sin(lf / 4);
  put(R.dog, -0.75 + s * 0.08, 0, 0.5, 0, 1.15); dogPose(R.dog, lf, 0.3, s);
  A.push({ id: "ali", pos: [0.55, 0, 0.4], st: { face: "shock", arms: "reach", look: -0.6, blink: 0, bob: 0, tilt: -4, headTilt: 0 }, flip: true });
}
const hookOv = (a = 1) => all(hookQ("KÖPEK ISIRDI…", "BEKLEMELİ MİSİN?", a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      FX.push({ kind: "exclaim", pos: [0.25, 2.05, 0.45], size: 0.45 });
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.55, 1.4, 3.2], look: [0.1, 1.0, 0.2], fov: 48 }], { creep: 0 });
      focusPt = [0, 0.9, 0.4];
      overlay = all(hookOv(), line("GEÇER Mİ?", 1100, "#ffffff", 90, X.span(f, sw(4), sw(4) + 6)));
      break;
    }
    case "mistake": {
      // Ali el sallar, yoluna devam eder; köpek uzaklaşır
      put(R.dog, -1.6 - (f - sh.f0) * 0.03, 0, 0.0, Math.PI, 1.15); dogPose(R.dog, f, 1, 0);
      A.push({ id: "ali", pos: [0.4, 0, 0.4], st: st(1701, { face: "smug", arms: "shrug", look: 0.2 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.5, 3.0], look: [0.1, 1.3, 0.2], fov: 48 }, { f: sh.f1, pos: [0.4, 1.55, 2.6], look: [0.2, 1.4, 0.2], fov: 48 }]);
      focusPt = [0.4, 1.4, 0.4];
      overlay = all(line("KUDUZDA BU HATA", 330, "#ffffff", 110), line("GERİ DÖNMÜYOR", 450, "#ff5a4a", 130, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "nerve": {
      const p = 0.5 * X.smooth(X.span(f, sw(2), sh.f1));
      virusAt(p, 7, f); setCal("HAFTA 1");
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.9, 1.15, 1.3], look: [MX + 0.9, 1.05, 0], fov: 44 }, { f: sh.f1, pos: [MX + 0.45, 1.9, 1.6], look: [MX + 0.4, 1.7, 0], fov: 46 }]);
      focusPt = [MX + 0.6, 1.5, 0];
      light = "interior";
      overlay = all(line("VİRÜS SİNİRDEN", 330, "#ffffff", 110), line("BEYNE TIRMANIR", 450, "#7ae04a", 120, X.span(f, sw(7) - 3, sw(7) + 6)));
      break;
    }
    case "weeks": {
      // 9.2–14.8 sn: sessizlikte takvim sayfaları ve yavaş ilerleyen virüs
      const t = X.span(f, sh.f0, sh.f1), p = 0.5 + 0.38 * t;
      virusAt(p, 7, f);
      setCal(t < 0.2 ? "HAFTA 2" : t < 0.4 ? "HAFTA 5" : t < 0.6 ? "AY 2" : t < 0.8 ? "AY 3" : "AY 4");
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX - 0.5, 2.1, 2.4], look: [MX - 0.7, 2.1, -1.5], fov: 50 }, { f: sh.f0 + 70, pos: [MX - 0.3, 2.1, 2.4], look: [MX - 0.5, 2.0, -1.5], fov: 50 }, { f: sh.f1, pos: [MX + 0.35, 2.0, 1.4], look: [MX + 0.25, 1.95, 0], fov: 46 }]);
      focusPt = f < sh.f0 + 70 ? [MX - 1.1, 2.35, -2.9] : [MX + 0.2, 1.95, 0];
      light = "interior";
      overlay = all(line("HAFTALAR…", 330, "#ffffff", 120), line("HATTA AYLAR", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)), line("SESSİZCE İLERLER", 1100, "#7ae04a", 80, X.span(f, sh.f0 + 75, sh.f0 + 85)));
      break;
    }
    case "late": {
      const p = 0.88 + 0.12 * X.span(f, sh.f0, sw(1)); virusAt(p, 7, f);
      R.brainMat.emissiveIntensity = 0.9 * X.span(f, sw(1), sw(1) + 10) * (0.7 + 0.3 * Math.sin(f / 3));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.15, 2.15, 1.1], look: [MX + 0.05, 2.15, 0], fov: 46 }, { f: sh.f1, pos: [MX + 0.1, 2.15, 0.85], look: [MX + 0.03, 2.18, 0], fov: 46 }]);
      focusPt = [MX + 0.03, 2.2, 0];
      light = "interior";
      overlay = all(tint("#5a0a0a", 0.18 * X.span(f, sw(1), sw(1) + 10)), line("BELİRTİLER BAŞLARSA", 330, "#ffffff", 100), line("TEDAVİ NEREDEYSE İMKÂNSIZ", 450, "#ff5a4a", 100, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "good": {
      A.push({ id: "doktor", pos: [CX + 0.2, 0, -1.0], st: st(1702, { face: "happy", arms: "wave", look: 0.1 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.3, 1.7, 2.6], look: [CX + 0.2, 1.5, -1], fov: 48 }, { f: sh.f1, pos: [CX + 0.3, 1.65, 2.1], look: [CX + 0.2, 1.5, -1], fov: 48 }]);
      focusPt = [CX + 0.2, 1.5, -1];
      light = "interior";
      overlay = all(line("AMA İYİ HABER", 330, "#5ad08a", 130));
      break;
    }
    case "vaccine": {
      const B = sw(4) + 2; // "aşı"
      if (f < B) {
        A.push({ id: "doktor", pos: [CX + 0.2, 0, -1.0], st: st(1702, { face: "talk", talk: E.talk(f), arms: "present", look: 0.3 }) });
        A.push({ id: "ali", pos: [CX - 0.7, 0, -0.8], st: st(1701, { face: "nervous", arms: "hang", look: 0.5 }) });
        put(R.vial, CX + 0.42, 1.22, -0.45, 0, 2.2); FX.push({ kind: "sparkle", pos: [CX + 0.42, 1.5, -0.4], size: 0.5, t: f / 30 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX - 0.1, 1.6, 2.4], look: [CX - 0.1, 1.4, -1], fov: 48 }, { f: B, pos: [CX - 0.1, 1.6, 2.0], look: [CX - 0.1, 1.4, -1], fov: 48 }]);
        focusPt = [CX, 1.4, -0.9];
        light = "interior";
        overlay = all(line("ISIRIKTAN HEMEN SONRA", 330, "#ffffff", 100), line("AŞI", 460, "#5ad08a", 150, X.span(f, sw(4) - 3, sw(4) + 4)));
      } else {
        // kalkan dirsekte virüsü durdurur
        const ps = X.back(X.span(f, B, B + 10)), stop = 0.3;
        virusAt(Math.min(stop, 0.12 + (f - B) * 0.006), 7, f);
        const c = pathAt(0.36); put(R.shield, c[0], c[1], c[2] - 0.08, 0, Math.max(0.001, ps)); R.shield.rotation.set(Math.PI / 2, 0, 0.42);
        cam = E.camAt(f, [{ f: B, pos: [MX + 0.95, 1.45, 1.75], look: [MX + 0.7, 1.4, 0], fov: 46 }, { f: sh.f1, pos: [MX + 0.9, 1.45, 1.5], look: [MX + 0.68, 1.42, 0], fov: 46 }]);
        focusPt = [MX + 0.8, 1.3, 0.1];
        light = "interior";
        overlay = all(line("VİRÜS BEYNE VARMADAN", 330, "#ffffff", 100), stampTxt("DURDURUR", 470, "#1f9a4a", 120, X.span(f, sw(9) - 2, sw(9) + 6), -0.06));
      }
      break;
    }
    case "go": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const w = X.span(f, sh.f0, LOOP);
        A.push({ id: "ali", pos: [CX - 1.0 - w * 1.4, 0, 0.6 - w * 2.6], st: { ...st(1701, { face: "determined", arms: "hang" }), legs: "walk", phase: f / 14 } });
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.4, 1.8, 3.2], look: [CX - 1.8, 1.85, -2.5], fov: 52 }, { f: LOOP, pos: [CX + 0.1, 1.8, 2.8], look: [CX - 2.1, 1.9, -2.8], fov: 52 }]);
        focusPt = [CX - 1.8, 1.4, -1.5];
        light = "interior";
        overlay = all(line("ISIRIK KÜÇÜK OLSA BİLE", 330, "#ffffff", 100), bullets(["BEKLEME", "HEMEN DOKTORA GİT"], 560, [X.span(f, sw(7) - 3, sw(7) + 6), X.span(f, sw(8) - 3, sw(8) + 6)], "#ffffff", "rgba(10,40,24,.88)", 62));
      } else {
        hookScene(E, f - (END - 1), A);
        FX.push({ kind: "exclaim", pos: [0.25, 2.05, 0.45], size: 0.45 * back });
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0.9, 0.4];
        overlay = all(tint("#ffffff", 0.9 * (1 - back)), hookOv(back));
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
