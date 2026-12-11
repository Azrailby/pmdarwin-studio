// Sobalı evde uyumak (karbonmonoksit) — PMDARWIN (Barış anlatıcı sesi). Kaynak: T.C. Sağlık Bakanlığı, ABD CDC.
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "nosmell", "fill", "brain", "advice", "you", "cta"];
const INKC = "#0e0c18", ACC = "#ffd24a", CARDBG = "rgba(14,14,30,.88)", SUBC = "#e6e6ff";
const BX = -0.45, SLZ = -2.8, SLY = -0.14, HY = 1.32; // yatak + uyuyan (başı ≈ HY)
const SX = 0.75, SZ = -2.7;                          // soba
const RX = 40;                                       // dış: çatı + baca
const NG = 26;                                       // gaz molekülü sayısı
let R = {};

function makeCO(E, mc, mo) {
  const g = E.group(null, [0, -50, 0]);
  const c = E.sphere(0.075, mc, [-0.05, 0, 0], { parent: g, seg: 12 }), o = E.sphere(0.068, mo, [0.06, 0, 0], { parent: g, seg: 12 });
  c.userData.noink = o.userData.noink = true; c.castShadow = o.castShadow = false;
  return g;
}

export function build(E) {
  const { S, T, THREE } = E;
  R.ground = E.ground(T.planks("#5a4030"), 600, 0.3, [0, -0.03, 0]);
  // ---- yatak odası (gece) ----
  S.room({ x: 0, z: -1, w: 5, d: 5, h: 3.2, wall: T.wallpaper("#4a5a82", "#44527a", "dots"), floor: T.planks("#6a4a3a"), door: false, window: false });
  S.window(-1.75, 1.1, -3.48, { w: 1.0, h: 1.2, night: true });
  const wd = E.mat("#7a5232", { map: T.wood("#7a5232") });
  E.box(1.6, 0.45, 2.4, wd, [BX, 0, -2.0]);
  E.box(1.6, 1.3, 0.12, wd, [BX, 0, -3.22]);
  E.box(1.5, 0.2, 2.3, E.mat("#e8e4f0"), [BX, 0.45, -2.0]);
  E.box(1.0, 0.3, 0.4, E.mat("#f4f0f8"), [BX, 0.62, -2.95]);
  E.box(1.56, 0.32, 1.95, E.mat("#c8584a"), [BX, 0.62, -1.82]);
  E.box(1.56, 0.06, 0.12, E.mat("#f0f0f8"), [BX, 0.92, -2.74]);
  S.rug(0.2, -0.6, 2.6, 1.8, "#5a3a6a");
  // soba (silindir sac soba + boru)
  const iron = E.mat("#34343c"), iron2 = E.mat("#4a4a54");
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) E.cyl(0.025, 0.025, 0.18, iron, [SX + a * 0.17, 0, SZ + b * 0.17], { seg: 6 });
  E.cyl(0.29, 0.29, 0.78, iron2, [SX, 0.16, SZ], { seg: 22 });
  E.cyl(0.33, 0.33, 0.05, iron, [SX, 0.94, SZ], { seg: 22 });
  E.cyl(0.075, 0.075, 1.86, iron, [SX, 0.99, SZ], { seg: 12 });
  E.cyl(0.075, 0.075, 0.82, iron, [SX, 2.85, (SZ - 3.5) / 2 - 0.0], { seg: 12, center: true, rot: [Math.PI / 2, 0, 0] });
  E.box(0.3, 0.26, 0.04, iron, [SX, 0.36, SZ + 0.28]);
  R.flameMat = E.flat("#ff8a2a", { fog: false });
  R.flame = E.plane(0.22, 0.18, R.flameMat, [SX, 0.5, SZ + 0.305], { noink: true, noShadow: true });
  R.glow = new THREE.PointLight(0xff9a50, 4, 5, 2); R.glow.position.set(SX, 0.7, SZ + 0.6); E.scene.add(R.glow);
  // CO dedektörü (duvarda)
  R.det = E.group(null, [-0.45, 2.15, -3.46]);
  E.box(0.26, 0.26, 0.06, E.mat("#f4f4f0"), [0, 0, 0], { parent: R.det, center: true });
  E.label(T.sign("CO", { bg: "#f4f4f0", fg: "#1a1a22", size: 220, border: null }), 0.16, 0.08, [0, -0.04, 0.035], { parent: R.det });
  R.led = E.sphere(0.022, E.flat("#3aff6a", { fog: false }), [0.07, 0.07, 0.035], { parent: R.det, seg: 8 }); R.led.userData.noink = true;
  E.actor("uyuyan", { skin: "#f0c8a0", shirt: "#7aa0d8", pants: "#4a5a8a", hair: "short", hairCol: "#3a2414", seed: 1011 });
  E.actor("adam", { skin: "#f0c8a0", shirt: "#7aa0d8", pants: "#4a5a8a", hair: "short", hairCol: "#3a2414", seed: 1012 });
  // gaz molekülleri
  R.mc = E.mat("#5a5a64", { transparent: true, opacity: 0.6 }); R.mo = E.mat("#e04a3a", { transparent: true, opacity: 0.6 });
  R.gas = []; for (let i = 0; i < NG; i++) R.gas.push(makeCO(E, R.mc, R.mo));
  // ---- dış: karlı çatı + baca ----
  const snow = E.mat("#eef2f8");
  E.box(6, 3, 4, E.mat("#c8b89a", { map: T.plaster("#c8b89a") }), [RX, 0, -2.2]);
  E.box(6.6, 0.25, 2.6, snow, [RX, 3.35, -1.2], { rot: [0.42, 0, 0] });
  E.box(6.6, 0.25, 2.6, snow, [RX, 3.35, -3.2], { rot: [-0.42, 0, 0] });
  E.box(0.7, 1.7, 0.7, E.mat("#a8604a", { map: T.brick("#a8604a") }), [RX + 0.6, 3.0, -2.2]);
  E.box(0.82, 0.1, 0.82, E.mat("#7a4a3a"), [RX + 0.6, 4.7, -2.2]);
  R.nest = E.group(null, [RX + 0.6, 4.8, -2.2]);
  E.sphere(0.36, E.mat("#6a4a2a"), [0, 0, 0], { parent: R.nest, seg: 14, scale: [1, 0.38, 1] });
  E.sphere(0.24, E.mat("#2a2420"), [0, 0.06, 0], { parent: R.nest, seg: 12, scale: [1, 0.3, 1] });
  R.brush = E.group(null, [RX + 0.6, -50, -2.2]);
  E.cyl(0.02, 0.02, 1.6, E.mat("#8a6a46"), [0, 0, 0], { parent: R.brush, seg: 6 });
  E.sphere(0.2, E.mat("#1a1a20"), [0, 0, 0], { parent: R.brush, seg: 10, scale: [1, 0.6, 1] });
  E.sphere(0.9, E.flat("#f4f0d8", { fog: false }), [RX - 6, 12, -30], { seg: 16 }).userData.noink = true;
  E.ground(T.sand("#eef2f8"), 40, 0.25, [RX, 0.01, -2]);
  S.tree(RX - 4.5, -6, { type: "pine", s: 1.2, col: "#2a4a3a" }); S.tree(RX + 5, -7, { type: "pine", s: 1.4, col: "#2a4a3a" });
}

function reset() { hide(...R.gas, R.brush); R.nest.visible = true; R.mc.opacity = R.mo.opacity = 0.6; R.led.material.color.set("#3aff6a"); }
// stove: k = alev boyu (0 = sönük); weak = isli/kötü yanma
function stove(f, k = 1, weak = 0) {
  R.flame.visible = k > 0.02; R.flame.scale.set(1, Math.max(0.01, k * (0.85 + 0.15 * Math.sin(f * 0.7) + 0.08 * Math.sin(f * 1.9))), 1);
  R.flameMat.color.set(weak > 0.5 ? "#c8582a" : "#ff8a2a"); R.glow.intensity = 4 * k * (1 - 0.4 * weak);
}
// gaz: n molekül sobadan yayılır; fill 0..1 odayı doldurma oranı; op görünürlük
function gas(t, n = NG, fill = 0.3, op = 0.6) {
  R.mc.opacity = R.mo.opacity = op;
  for (let i = 0; i < Math.min(n, NG); i++) {
    const u = pm(hsh(i, 1) + t / (260 + 120 * hsh(i, 2))), spread = 0.35 + fill * 1.6;
    const x = SX + (hsh(i, 3) - 0.62) * 2 * spread * Math.min(1, u * 2.2) + 0.12 * Math.sin(t / 30 + i);
    const y = 0.9 + (0.3 + 1.4 * hsh(i, 4)) * Math.min(1, u * 1.6) + 0.06 * Math.sin(t / 22 + i * 2);
    const z = SZ + 0.25 + (hsh(i, 5)) * (0.4 + fill * 2.4) * Math.min(1, u * 2);
    put(R.gas[i], x, y, z, t / 40 + i, 0.85 + 0.3 * hsh(i, 6)); R.gas[i].rotation.z = t / 33 + i;
  }
}
const sleeper = (A, st, o = {}) => A.push({ id: "uyuyan", pos: [BX, SLY, SLZ], blob: false, st: st(1011, { face: "sleep", headTilt: 4, ...o }) });

const HOOK_CAM = { pos: [0.2, 1.55, 0.9], look: [0.15, 1.15, -2.7], fov: 50 };
const hookOv = (a = 1) => hookQ("SOBALI EVDE UYURSAN", "NEDEN UYANMAYABİLİRSİN?", a, "#ffffff", ACC);
const night = (a = 0.2) => tint("#1a2a6a", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const hookScene = (t, stz) => { sleeper(A, stz); stove(t, 1); gas(t, 14, 0.25, 0.55); FX.push({ kind: "zzz", t: pm(t / 45), pos: [BX + 0.45, 1.6, SLZ], size: 0.35 }); };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.15, 1.5, 0.4], look: [0.1, 1.15, -2.7], fov: 50 }], { creep: 0 });
      focusPt = [0, 1, -2.6];
      overlay = all(night(), hookOv(), card("GÖRÜNMEZ TEHLİKE", "Karbonmonoksit (CO)", X.span(f, sw(5) - 3, sw(5) + 6)));
      break;
    }
    case "nosmell": {
      const C = sw(4) - 3; // "rengi"
      stove(f, 1); gas(f, NG, 0.4, f < C ? 0.6 : 0.6 - 0.45 * X.smooth(X.span(f, C, C + 18)));
      A.push({ id: "adam", pos: [0.8, 0, -1.4], st: st(1012, { face: f < C ? "think" : "shock", arms: f < C ? "chin" : "shrug", look: 0.5 }) });
      FX.push({ kind: "question", pos: [1.3, 2.4, -1.4], size: 0.32 * X.back(X.span(f, sw(2) - 3, sw(2) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.55, 1.6, 2.5], look: [0.6, 1.3, -2.0], fov: 50 }, { f: sh.f1, pos: [0.55, 1.55, 2.0], look: [0.6, 1.3, -2.0], fov: 50 }]);
      focusPt = [SX - 0.4, 1.2, SZ + 0.6];
      overlay = all(night(0.15), line("KARBONMONOKSİT", 330, "#ffffff", 110),
        bullets(["KOKUSU YOK", "RENGİ YOK"], 1380, [X.span(f, sw(2) - 3, sw(2) + 5), X.span(f, C, C + 8)], "#ffffff", "rgba(14,20,30,.85)", 58));
      break;
    }
    case "fill": {
      const B = sw(5) - 3, G = sw(7) - 3; // "baca" → dış, "gaz" → oda dolar
      if (f < B) {
        stove(f, 0.55, 1); gas(f, 8, 0.15, 0.55);
        FX.push({ kind: "puff", t: pm(f / 36), pos: [SX, 0.7, SZ + 0.4], size: 0.22 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [SX - 0.3, 1.05, SZ + 2.7], look: [SX, 0.75, SZ], fov: 50 }, { f: B, pos: [SX - 0.25, 1.0, SZ + 2.2], look: [SX, 0.75, SZ], fov: 50 }]);
        focusPt = [SX, 0.5, SZ];
        overlay = all(night(0.12), line("SOBA İYİ YANMAZSA", 330, "#ff9a5a", 110));
      } else if (f < G) {
        light = NIGHTX(E.X);
        FX.push({ kind: "puff", t: pm(f / 30), pos: [RX + 0.6, 4.75 - 0.4 * pm(f / 30), -2.0], size: 0.5 });
        FX.push({ kind: "exclaim", pos: [RX + 1.25, 5.25, -2.1], size: 0.3 * X.back(X.span(f, B + 4, B + 12)) });
        cam = E.camAt(f, [{ f: B, pos: [RX + 0.6, 4.75, 1.0], look: [RX + 0.6, 4.45, -2.2], fov: 50 }, { f: G, pos: [RX + 0.6, 4.7, 0.6], look: [RX + 0.6, 4.45, -2.2], fov: 50 }]);
        focusPt = [RX + 0.6, 4.6, -2.2];
        overlay = all(tint("#1a2a6a", 0.12), line("BACA TIKALIYSA", 330, "#ffffff", 120), card("DUMAN DIŞARI ÇIKAMAZ", "Gaz geri, odaya döner"));
      } else {
        const fl = X.smooth(X.span(f, G, sh.f1));
        sleeper(A, st); stove(f, 0.6, 1); gas(f + 200, NG, 0.4 + 0.6 * fl, 0.6);
        cam = E.camAt(f, [{ f: G, pos: [0.2, 1.6, 1.4], look: [0.1, 1.1, -2.6], fov: 52 }, { f: sh.f1, pos: [0.2, 1.65, 2.0], look: [0.1, 1.1, -2.6], fov: 52 }]);
        focusPt = [0, 1, -2.5];
        overlay = all(night(0.2), tint("#6a6a7a", 0.12 * fl), line("GAZ SESSİZCE", 330, "#ffffff", 120), line("ODAYA DOLAR", 450, "#ff6a5a", 120, X.span(f, sw(9) - 3, sw(9) + 5)));
      }
      break;
    }
    case "brain": {
      const Bn = sw(6) - 3; // "beyin"
      const lv = 1 - 0.75 * X.smooth(X.span(f, Bn, sh.f1 - 4));
      sleeper(A, st, { face: f < Bn ? "sleep" : "sleep", headTilt: 4 + 3 * Math.sin(f / 20) });
      stove(f, 0.5, 1); gas(f + 400, NG, 0.9, 0.5);
      if (f < Bn) FX.push({ kind: "anger", pos: [BX + 0.32, HY + 0.32, SLZ + 0.25], size: 0.22 * (0.9 + 0.1 * Math.sin(f / 3)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [BX + 0.2, 1.55, -0.45], look: [BX + 0.05, 1.15, SLZ], fov: 50 }, { f: sh.f1, pos: [BX + 0.18, 1.5, -0.8], look: [BX + 0.05, 1.15, SLZ], fov: 50 }]);
      focusPt = [BX, HY, SLZ];
      overlay = all(night(0.2), tint("#3a4a8a", 0.2 * (1 - lv)), f < Bn ? line("BAŞ AĞRISI?", 330, "#ffffff", 120) : line("BEYİN", 330, "#ffffff", 120),
        f < Bn ? line("FARK ETMEZSİN", 450, ACC, 110, X.span(f, sw(4) - 3, sw(4) + 6)) : line("OKSİJENSİZ KALIR", 450, "#ff6a5a", 110, X.span(f, sw(9) - 3, sw(9) + 5)),
        meter("BEYNE GİDEN OKSİJEN", lv, X.span(f, Bn - 2, Bn + 6)));
      break;
    }
    case "advice": {
      const B = sw(3) - 3, D = sw(5) - 3; // "bacanı", "bir ... dedektörü"
      const ps = [X.span(f, sh.f0 + 4, sh.f0 + 12), X.span(f, B, B + 8), X.span(f, D, D + 8)];
      if (f < B) {
        const off = X.smooth(X.span(f, sw(2) - 4, sw(2) + 8));
        stove(f, 1 - off); if (off > 0.95) FX.push({ kind: "check", pos: [SX, 1.35, SZ + 0.3], size: 0.3 * X.back(X.span(f, sw(2) + 6, sw(2) + 14)) });
        A.push({ id: "adam", pos: [1.45, 0, -2.0], st: st(1012, { face: "determined", arms: "point", look: -0.6 }), flip: true });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.95, 1.5, 1.5], look: [1.05, 1.1, -2.4], fov: 50 }, { f: B, pos: [0.95, 1.45, 1.1], look: [1.05, 1.1, -2.4], fov: 50 }]);
        focusPt = [SX - 0.3, 1, SZ + 0.5];
      } else if (f < D) {
        light = NIGHTX(E.X); R.nest.visible = false;
        put(R.brush, RX + 0.6, 4.85 + 0.3 * Math.abs(Math.sin(f / 5)), -2.2);
        FX.push({ kind: "puff", t: pm(f / 28), pos: [RX + 0.6, 5.1 + 0.6 * pm(f / 28), -2.2], size: 0.5 });
        if (f > B + 18) FX.push({ kind: "check", pos: [RX + 1.3, 5.3, -2.1], size: 0.3 * X.back(X.span(f, B + 18, B + 26)) });
        cam = E.camAt(f, [{ f: B, pos: [RX + 0.6, 4.75, 1.0], look: [RX + 0.6, 4.6, -2.2], fov: 50 }, { f: D, pos: [RX + 0.6, 4.75, 0.6], look: [RX + 0.6, 4.6, -2.2], fov: 50 }]);
        focusPt = [RX + 0.6, 4.6, -2.2];
      } else {
        R.led.material.color.set(Math.floor(f / 12) % 2 ? "#3aff6a" : "#1a8a3a");
        FX.push({ kind: "check", pos: [-0.28, 1.88, -3.3], size: 0.12 * X.back(X.span(f, D + 10, D + 18)) });
        cam = E.camAt(f, [{ f: D, pos: [-0.4, 2.05, -1.9], look: [-0.45, 1.95, -3.46], fov: 50 }, { f: sh.f1, pos: [-0.4, 2.05, -2.3], look: [-0.45, 1.95, -3.46], fov: 50 }]);
        focusPt = [-0.45, 2.1, -3.4];
      }
      overlay = all(f >= B && f < D ? tint("#1a2a6a", 0.1) : night(0.12), line("YATMADAN ÖNCE", 330, "#ffffff", 115),
        bullets(["SOBAYI SÖNDÜR", "BACAYI TEMİZLET", "CO DEDEKTÖRÜ TAK"], 1330, ps, "#ffffff", "rgba(14,20,30,.88)", 56));
      break;
    }
    case "you": {
      stove(f, 0.3);
      A.push({ id: "adam", pos: [0.75, 0, -1.1], st: st(1012, { face: "think", arms: "shrug" }) });
      FX.push({ kind: "question", pos: [1.25, 2.4, -1.1], size: 0.35 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.65, 1.7, 2.3], look: [0.7, 1.45, -1.1], fov: 50 }, { f: sh.f1, pos: [0.65, 1.7, 1.9], look: [0.7, 1.45, -1.1], fov: 50 }]);
      focusPt = [0.75, 1.5, -1.1];
      overlay = all(night(0.12), line("SEN OLSAN", 330, "#ffffff", 125), line("NE YAPARDIN?", 450, ACC, 125, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        stove(f, 0.3);
        A.push({ id: "adam", pos: [0.75, 0, -1.1], st: st(1012, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.65, 1.7, 1.9], look: [0.7, 1.45, -1.1], fov: 50 }, { f: LOOP, pos: [0.65, 1.7, 1.75], look: [0.7, 1.45, -1.1], fov: 50 }]);
        focusPt = [0.75, 1.5, -1.1];
        overlay = all(night(0.12), bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10))));
      } else {
        const t = f - END, st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(t, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, -2.6];
        overlay = all(tint("#ffffff", 0.7 * (1 - back)), night(0.2), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
const NIGHTX = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.8, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#060a24", bot: "#24305a", fog: "#1a2040", fogNear: 40, fogFar: 160, card: "#e0e4ff", sat: 1.05, warm: -0.02, con: 1.06, vig: 0.4 });
const SPACEX = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.6, az: -60, el: 20, sky: "#8890c0", ground: "#202030", hemiI: 0.7, amb: 0.25, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.08, vig: 0.45 });
// ölçü çubuğu (alt kart bölgesi): lv 0..1, etiket, renk eşikleri
const meter = (title, lv, a = 1, txt = null, cols = ["#ff4a3a", "#ffc23a", "#3ad06a"]) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 140 * k, y = 1385 * k, bw = 800 * k, bh = 64 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x - 30 * k, y - 70 * k, bw + 60 * k, bh + 100 * k, 22 * k); g.fill();
  g.font = FONT(900, 42 * k); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(title, x, y - 32 * k);
  g.fillStyle = "#2a2a3a"; g.beginPath(); g.roundRect(x, y, bw, bh, 14 * k); g.fill();
  const c = lv > 0.6 ? cols[2] : lv > 0.35 ? cols[1] : cols[0]; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, Math.max(20 * k, bw * Math.max(0, Math.min(1, lv))), bh, 14 * k); g.fill();
  g.font = FONT(900, 40 * k); g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText(txt ?? ("%" + Math.round(lv * 100)), x + bw - 16 * k, y + bh / 2 + 2 * k); g.restore();
};
// konuşma balonu (x,y: 1080 tabanlı)
const bubble = (txt, a, x = 540, y = 420, fg = "#c0302a", size = 70) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, sc = 0.6 + 0.4 * Math.min(1, a); g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.78); const tw = g.measureText(txt).width; g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 8 * k;
  g.beginPath(); g.roundRect(-tw / 2 - 40 * k, -s * 0.86 * k, tw + 80 * k, s * 1.72 * k, 40 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-30 * k, s * 0.84 * k); g.lineTo(-70 * k, s * 1.7 * k); g.lineTo(10 * k, s * 0.84 * k); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// büyük sayaç/sayı (ör. "8:20")
const bigNum = (txt, y, col, size, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, size * k); g.lineJoin = "round"; g.lineWidth = 22 * k; g.strokeStyle = INKC; g.strokeText(txt, w / 2, y * k); g.fillStyle = col; g.fillText(txt, w / 2, y * k); g.restore(); };
// ok (2D, ekranda): x0,y0 → x1,y1 (1080 tabanlı)
const arrow2d = (x0, y0, x1, y1, col, a = 1, wd = 18) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.strokeStyle = INKC; g.fillStyle = col; g.lineCap = "round";
  const ang = Math.atan2(y1 - y0, x1 - x0), L = 46; for (const [lw, c] of [[wd + 10, INKC], [wd, col]]) { g.lineWidth = lw * k; g.strokeStyle = c; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo((x1 - Math.cos(ang) * L * 0.6) * k, (y1 - Math.sin(ang) * L * 0.6) * k); g.stroke(); }
  g.beginPath(); g.moveTo(x1 * k, y1 * k); g.lineTo((x1 - Math.cos(ang - 0.5) * L) * k, (y1 - Math.sin(ang - 0.5) * L) * k); g.lineTo((x1 - Math.cos(ang + 0.5) * L) * k, (y1 - Math.sin(ang + 0.5) * L) * k); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 5 * k; g.strokeStyle = INKC; g.stroke(); g.restore(); };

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
