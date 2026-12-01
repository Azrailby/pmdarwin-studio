// Kendini gıdıklayamamak — PMDARWIN (Barış anlatıcı sesi). Kaynak: Blakemore ve ark. (UCL, 1998–2000).
export const meta = { fps: 30 };
const BEGEN_KELIME = 26, CTA_Y = 0.068;

const NAMES = ["hook", "nothing", "brain", "cerebellum", "robot", "delay", "laugh", "surprise", "final"];
const INKC = "#1a1022", ACC = "#ffd24a", CARDBG = "rgba(30,16,40,.88)", SUBC = "#f2e0ff";
const BX = 100, LX = -100;
let R = {};

function makeBrain(E) {
  const g = E.group(null, [0, -50, 0]);
  const tex = canvasTex(E, 512, 256, (c, w, h) => { c.fillStyle = "#f2a0b4"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c86a86"; c.lineWidth = 7; c.lineCap = "round";
    let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 70; y += (r() - 0.5) * 50; c.quadraticCurveTo(x + 20, y - 20, x, y); } c.stroke(); } });
  E.sphere(0.55, E.mat("#ffffff", { map: tex }), [0, 0, 0], { parent: g, seg: 28, scale: [1.3, 0.95, 1.0] });
  g.userData.cb = E.sphere(0.26, E.mat("#e48aa4", { emissive: "#ffd24a", glow: 0 }), [-0.5, -0.4, 0], { parent: g, seg: 18, scale: [1.2, 0.8, 1.1] });
  E.cyl(0.1, 0.08, 0.5, E.mat("#e8a0b0"), [-0.25, -0.85, 0], { parent: g, seg: 10 });
  return g;
}
function makeRobot(E) {
  const g = E.group(null, [0, -50, 0]), Mt = E.mat("#9aa4b4", { map: E.T.metal("#9aa4b4") }), Or = E.mat("#e07a2a");
  E.cyl(0.35, 0.42, 0.25, E.mat("#3a4050"), [0, 0, 0], { parent: g, seg: 20 });
  E.cyl(0.12, 0.12, 0.9, Or, [0, 0.25, 0], { parent: g, seg: 12 });
  const j = E.group(g, [0, 1.15, 0]); E.sphere(0.16, Mt, [0, 0, 0], { parent: j, seg: 14 });
  E.box(0.9, 0.14, 0.14, Or, [0.45, 0, 0], { parent: j, center: true });
  const j2 = E.group(j, [0.9, 0, 0]); E.sphere(0.12, Mt, [0, 0, 0], { parent: j2, seg: 12 });
  E.box(0.6, 0.1, 0.1, Mt, [0.3, 0, 0], { parent: j2, center: true });
  E.sphere(0.12, E.mat("#ffffff"), [0.7, 0, 0], { parent: j2, seg: 12, scale: [2.0, 0.35, 0.8] }); // tüy
  g.userData.j = j; g.userData.j2 = j2; return g;
}
function makeStick(E) { const g = E.group(null, [0, -50, 0]); E.box(0.4, 0.12, 0.3, E.mat("#2a2a34"), [0, 0, 0], { parent: g }); const s = E.group(g, [0, 0.12, 0]); E.cyl(0.025, 0.025, 0.3, E.mat("#5a5a64"), [0, 0, 0], { parent: s, seg: 8 }); E.sphere(0.06, E.mat("#d02a2a"), [0, 0.3, 0], { parent: s, seg: 10 }); g.userData.s = s; return g; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -80 }); S.clouds({ y: 30 });
  // oturma odası (x=0)
  S.room({ x: 0, w: 7, d: 5, h: 3.8, wall: T.wallpaper("#f6dca8", "#ecc890", "dots"), floor: T.planks("#b07a4a"), window: true, door: true });
  S.rug(0, -0.6, 3.6, 2.4, "#6a3a8a"); S.frame(1.6, 2.4, -2.45, { kind: "landscape" });
  const sofa = E.group(null, [-1.6, 0, -1.8]); E.box(2.2, 0.5, 0.9, E.mat("#3a7ab0"), [0, 0, 0], { parent: sofa }); E.box(2.2, 0.6, 0.25, E.mat("#2f6a9a"), [0, 0.5, -0.33], { parent: sofa });
  // beyin sahnesi (x=BX): koyu mor oda
  S.room({ x: BX, w: 8, d: 6, h: 5, wall: T.wallpaper("#2a1a4a", "#24163f", "diamond"), floor: T.tiles("#2a1a3a", "#221430", 8), window: false, door: false });
  R.brain = makeBrain(E);
  R.bl = new E.THREE.PointLight(0xffd0e0, 3, 5, 2); R.bl.position.set(BX + 0.6, 2.4, 0.6); E.scene.add(R.bl);
  // laboratuvar (x=LX)
  S.room({ x: LX, w: 8, d: 6, h: 4, wall: T.tiles("#e4eef4", "#ccdce6", 10), floor: T.tiles("#c8d0d8", "#aab4c0", 6), window: false, door: true });
  S.table(LX + 0.2, -0.9, { w: 2.6, d: 1.0, col: "#e8ecf0" }); S.shelf(LX - 2.6, -2.7, {});
  R.robot = makeRobot(E); R.stick = makeStick(E);
  E.label(T.sign("LAB · 1998", { bg: "#2a4a7a", fg: "#ffffff" }), 1.6, 0.5, [LX + 1.6, 3.2, -2.95], { lit: false });
  E.actor("ali", { skin: "#f2cfae", shirt: "#f2b632", pants: "#3b4f7a", shoes: "#2a2a2a", hair: "spiky", hairCol: "#5a3a20", seed: 14 });
  E.actor("friend", { skin: "#d9a57e", shirt: "#3aa07a", pants: "#2a2a3a", hair: "bun", hairCol: "#2a1a10", seed: 27 });
  E.actor("sci", { skin: "#e9c3a0", shirt: "#ffffff", jacket: "#f4f4f2", pants: "#3a3a44", hair: "short", hairCol: "#7a5a3a", glasses: true, seed: 8 });
  E.actor("subj", { skin: "#f6dcc0", shirt: "#c0405a", pants: "#2a3a5a", hair: "long", hairCol: "#3a2414", seed: 41 });
}

function reset() { hide(R.brain, R.robot, R.stick); R.bl.intensity = 0; }

// kendini gıdıklama kolları (sol kol yukarı, sağ el koltuk altında kıpırdar)
const tickleArms = (f) => [[150, 10], [-14, -136 + 10 * Math.sin(f * 0.9)]];
const HOOK_CAM = { pos: [0, 1.55, 3.4], look: [0, 1.35, 0], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "ali", pos: [0, 0, 0.2], st: { face: "neutral", arms: tickleArms(lf), look: 0, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
  FX.push({ kind: "lines", pos: [-0.35, 1.75, 0.3], size: 0.5, t: (((lf % 10) + 10) % 10) / 10 });
}
// gıdıklanma ölçeri (sağ kenar)
const meter = (v, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, x = 940 * k, y0 = 1180 * k, H = 520 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(255,255,255,.9)"; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x - 42 * k, y0 - H, 84 * k, H, 30 * k); g.fill(); g.stroke();
  const vv = Math.max(0, Math.min(1, v)); g.fillStyle = vv > 0.6 ? "#ff4a6a" : vv > 0.25 ? "#ffb02a" : "#7ac0ff"; g.beginPath(); g.roundRect(x - 30 * k, y0 - 12 * k - (H - 24 * k) * vv, 60 * k, (H - 24 * k) * vv + 1, 20 * k); g.fill();
  g.translate(x, y0 + 50 * k); g.font = FONT(900, 34 * k); g.textAlign = "center"; g.fillStyle = "#fff"; g.lineWidth = 8 * k; g.strokeText("GIDIK", 0, 0); g.fillText("GIDIK", 0, 0); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0, 1.6, 3.0], look: [0, 1.4, 0], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, 0];
      overlay = all(hookQ("KENDİNİ", "GIDIKLAYABİLİR MİSİN?"), meter(0.04));
      break;
    }
    case "nothing": {
      A.push({ id: "ali", pos: [0, 0, 0.2], st: st(14, { face: f > sw(3) ? "sad" : "think", arms: tickleArms(f), look: 0.3 }) });
      FX.push({ kind: "question", pos: [0.45, 2.45, 0.3], size: 0.55 * X.back(X.span(f, sw(1) - 3, sw(1) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 1.7, 2.6], look: [0, 1.5, 0], fov: 46 }, { f: sh.f1, pos: [0.4, 1.7, 2.2], look: [0, 1.55, 0], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(line("HİÇBİR ŞEY?", 330, "#ffffff", 120), meter(0.04 + 0.03 * Math.sin(f / 3)));
      break;
    }
    case "brain": {
      const p = X.span(f, sh.f0, sh.f1);
      put(R.brain, BX, 1.6, -0.4, f / 40, 1.1);
      R.bl.intensity = 3 + 2 * Math.sin(f / 4);
      const catchA = X.back(X.span(f, sw(3) - 3, sw(3) + 6)); // "önceden"
      FX.push({ kind: "exclaim", pos: [BX + 0.9, 2.5, -0.2], size: 0.6 * catchA });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX, 1.8, 4.4], look: [BX, 1.6, -0.4], fov: 46 }, { f: sh.f1, pos: [BX, 1.7, 3.4], look: [BX, 1.6, -0.4], fov: 46 }]);
      focusPt = [BX, 0, 0];
      overlay = all(tint("#3a0a5a", 0.08), line("BEYNİN", 330, "#ffffff", 110), line("ÖNCEDEN BİLİYOR", 450, ACC, 100, catchA));
      break;
    }
    case "cerebellum": {
      put(R.brain, BX, 1.65, -0.4, 0.35 + 0.1 * Math.sin(f / 30), 1.1);
      const hl = X.span(f, sw(4) - 4, sw(4) + 6); // "beyincik"
      R.brain.userData.cb.material.emissiveIntensity = 0.8 * hl * (0.7 + 0.3 * Math.sin(f / 3));
      R.bl.intensity = 3;
      const down = X.smooth(X.span(f, sw(11), sw(13) + 6)); // "hissi kısıyor"
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX - 0.3, 1.5, 3.2], look: [BX - 0.2, 1.45, -0.4], fov: 46 }, { f: sh.f1, pos: [BX - 0.5, 1.4, 2.7], look: [BX - 0.4, 1.35, -0.4], fov: 46 }]);
      focusPt = [BX, 0, 0];
      overlay = all(tint("#3a0a5a", 0.08), bullets(["EL HAREKET EDER", "BEYİNCİK TAHMİN EDER", "HİS KISILIR"], 330, [X.span(f, sw(0) - 2, sw(0) + 6), X.span(f, sw(4) - 2, sw(4) + 6), X.span(f, sw(11) - 2, sw(11) + 6)]), meter(0.7 - 0.66 * down), card("Beyincik", "kendi hareketinin sonucunu önceden hesaplar", hl));
      break;
    }
    case "robot": {
      put(R.robot, LX + 0.9, 0.95, -0.9, Math.PI, 1);
      R.robot.userData.j.rotation.set(0, 0, 0.3 + 0.15 * Math.sin(f / 10)); R.robot.userData.j2.rotation.set(0, 0, -0.6 + 0.2 * Math.sin(f / 7));
      A.push({ id: "sci", pos: [LX - 0.7, 0, -0.2], st: st(8, { face: "happy", arms: "present", talk: 0 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.1, 1.8, 4.0], look: [LX + 0.1, 1.4, -0.8], fov: 46 }, { f: sh.f1, pos: [LX + 0.2, 1.7, 3.4], look: [LX + 0.2, 1.4, -0.8], fov: 46 }]);
      focusPt = [LX, 0, -0.5];
      overlay = all(line("ROBOT DENEYİ", 330, ACC, 110), card("Blakemore ve ekibi, UCL", "1998–2000 · Londra"));
      break;
    }
    case "delay": {
      const mv = f > sw(1) ? Math.sin((f - sw(1)) / 5) : 0, lag = f > sw(6) ? 6 : 0; // "elini" / "robot"
      const mvL = f - lag > sw(1) ? Math.sin((f - lag - sw(1)) / 5) : 0;
      put(R.stick, LX - 0.35, 0.95, -0.7, 0, 1); R.stick.userData.s.rotation.z = 0.4 * mv;
      put(R.robot, LX + 1.15, 0.95, -1.0, Math.PI * 0.85, 1);
      R.robot.userData.j.rotation.set(0, 0, 0.25 + 0.12 * mvL); R.robot.userData.j2.rotation.set(0, 0, -0.85 + 0.2 * mvL);
      A.push({ id: "subj", pos: [LX - 0.15, 0, -0.25], st: st(41, { face: "think", arms: [[18, 92], [30, 60 + 20 * mv]], look: -0.4 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX + 0.3, 1.6, 3.4], look: [LX + 0.3, 1.3, -0.7], fov: 46 }, { f: sh.f1, pos: [LX + 0.4, 1.55, 2.9], look: [LX + 0.4, 1.3, -0.7], fov: 46 }]);
      focusPt = [LX, 0, -0.5];
      const dl = X.back(X.span(f, sw(8) - 3, sw(8) + 6)); // "geciktirdi"
      overlay = all(line("+ ÇOK KÜÇÜK GECİKME", 330, "#7ad0ff", 84, dl), card("Kişi kolu oynatır", "robot dokunuşu saniyenin kesri kadar geç yapar"));
      break;
    }
    case "laugh": {
      const mv = Math.sin(f / 5);
      put(R.stick, LX - 0.35, 0.95, -0.7, 0, 1); R.stick.userData.s.rotation.z = 0.4 * mv;
      put(R.robot, LX + 1.15, 0.95, -1.0, Math.PI * 0.85, 1);
      R.robot.userData.j.rotation.set(0, 0, 0.25 + 0.12 * Math.sin((f - 6) / 5)); R.robot.userData.j2.rotation.set(0, 0, -0.85 + 0.2 * Math.sin((f - 6) / 5));
      const lg = f > sw(2) - 4;
      A.push({ id: "subj", pos: [LX - 0.15, 0, -0.25], st: st(41, { face: lg ? "laugh" : "think", arms: [[18, 92], [30, 60 + 20 * mv]], bob: lg ? 10 * Math.sin(f / 2) : 0, look: -0.4 }) });
      if (lg) FX.push({ kind: "burst", pos: [LX - 0.5, 2.0, -0.2], size: 0.55 * X.back(X.span(f, sw(2) - 4, sw(2) + 6)), opt: { text: "HA HA!" } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX - 0.1, 1.7, 2.8], look: [LX - 0.1, 1.5, -0.5], fov: 46 }, { f: sh.f1, pos: [LX - 0.1, 1.7, 2.4], look: [LX - 0.1, 1.55, -0.5], fov: 46 }]);
      shake(sw(2), 0.02, 10); focusPt = [LX, 0, -0.3];
      overlay = all(line("GIDIKLANDILAR!", 330, ACC, 110, X.span(f, sw(2) - 4, sw(2) + 4)), meter(0.1 + 0.85 * X.smooth(X.span(f, sw(1), sw(3)))));
      break;
    }
    case "surprise": {
      const p = X.span(f, sh.f0, sw(3)), got = f > sw(3) - 4; // "sürpriz"
      A.push({ id: "ali", pos: [0.25, 0, 0.3], st: st(14, { face: got ? "laugh" : "neutral", arms: got ? "cheer" : "hang", bob: got ? 10 * Math.sin(f / 2) : 0 }) });
      A.push({ id: "friend", pos: [-1.2 + p * 0.75, 0, -0.3], st: st(27, { face: "sly", arms: "reach", legs: got ? "stand" : "walk", phase: f / 10 }) });
      if (got) FX.push({ kind: "exclaim", pos: [0.6, 2.5, 0.3], size: 0.6 * X.back(X.span(f, sw(3) - 4, sw(3) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.7, 4.0], look: [-0.3, 1.3, -0.2], fov: 46 }, { f: sh.f1, pos: [0, 1.6, 3.4], look: [-0.2, 1.35, -0.1], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(stampTxt("SÜRPRİZ ŞART", 360, "#d02a6a", 110, X.span(f, sw(3) - 4, sw(3) + 4)), meter(got ? 0.95 : 0.05));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "ali", pos: [0, 0, 0.2], st: st(14, { face: "sad", arms: tickleArms(f), look: 0 }) });
        put(R.brain, -0.62, 1.25, -0.4, f / 30, 0.35);
        FX.push({ kind: "cross", pos: [-0.62, 1.25, -0.1], size: 0.35 * X.back(X.span(f, sw(1) - 3, sw(1) + 6)) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.8, 3.8], look: [0.2, 1.6, 0], fov: 46 }, { f: LOOP, pos: [0, 1.6, 3.2], look: [0, 1.4, 0], fov: 46 }]);
        focusPt = [0, 0, 0];
        overlay = all(line("BEYNİNİ", 330, "#ffffff", 110), line("KANDIRAMAZSIN", 450, ACC, 110, X.span(f, sw(1) - 3, sw(1) + 5)), meter(0.04));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0, 1.6, 3.2], look: [0, 1.4, 0], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, 0];
        overlay = all(hookQ("KENDİNİ", "GIDIKLAYABİLİR MİSİN?", back), meter(0.04));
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
