// Arılar Yok Olsa Sofranda Ne Kalır? — PMDARWIN (Barış anlatıcı sesi). Kaynak: BM Gıda ve Tarım Örgütü (FAO).
// PLAN:
// hook — mutfakta dolu sofra, endişeli çocuk, sofranın üstünde vızıldayan arı; "ARILAR YOK OLSA / SOFRANDA NE KALIRDI?"
// bread — ekmek yakın planı "EKMEK KALIR ✓"; "buğday"da rüzgârda dalgalanan buğday tarlası + rüzgâr çizgileri "RÜZGÂRLA TOZLAŞIR"
// fruits — sofra: elma, kiraz, badem, kabak sırayla parlar; "azalır"da küçülüp kaybolur, "pahalanırdı"da "ÇOK PAHALI!" etiketi
// stat — 2D: 3/4 dolan pasta grafiği + "3/4"; "arı gibi"de çiçekte polen toplayan arı yakın planı
// you — çocuk elma ile kiraz arasında düşünür; "SEN HANGİSİNDEN VAZGEÇEMEZDİN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 32, CTA_Y = 0.068;

const NAMES = ["hook", "bread", "fruits", "stat", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const TZ = -2.4, TY = 0.95, FX0 = 60; // masa z, masa üstü, tarla x
let R = {};

function beeMk(E) {
  const g = E.group(null, [0, -50, 0]);
  const tex = canvasTex(E, 256, 128, (c, w, h) => { c.fillStyle = "#f6c21a"; c.fillRect(0, 0, w, h); c.fillStyle = "#1a1410"; for (const x of [70, 130, 190]) c.fillRect(x, 0, 28, h); });
  E.sphere(0.1, E.mat("#ffffff", { map: tex }), [0, 0, 0], { parent: g, scale: [1.5, 1, 1], seg: 18 });
  E.sphere(0.065, E.mat("#1a1410"), [0.15, 0.01, 0], { parent: g, seg: 12 });
  for (const z of [0.035, -0.035]) { E.sphere(0.02, E.mat("#ffffff"), [0.2, 0.03, z], { parent: g, seg: 8 }); E.sphere(0.011, E.mat("#000000"), [0.215, 0.03, z * 1.1], { parent: g, seg: 6 }); }
  E.cone(0.025, 0.06, E.mat("#1a1410"), [-0.17, 0, 0], { parent: g, rot: [0, 0, Math.PI / 2], seg: 8 });
  const wings = []; for (const s of [1, -1]) { const p = E.group(g, [0, 0.08, s * 0.03]); const m = E.sphere(0.08, E.mat("#e8f4ff", { transparent: true, opacity: 0.7 }), [-0.02, 0, s * 0.07], { parent: p, scale: [1, 0.15, 0.6], seg: 12 }); m.userData.noink = true; wings.push([p, s]); }
  g.userData = { wings }; return g;
}
function beeAt(b, x, y, z, yaw, s, f) { put(b, x, y, z, yaw, s); b.userData.wings.forEach(([p, sd]) => (p.rotation.x = sd * (0.5 + 0.5 * Math.sin(f * 2.6)))); }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#7ab84a"), 600, 0.25, [0, -0.04, 0]);
  S.room({ w: 9, d: 7, x: 0, z: -3, wall: T.wallpaper("#f6e6c4", "#f0d8a8"), floor: T.tiles("#f1efe8", "#d8c8a8", 10) });
  S.table(0, TZ, { w: 2.4, d: 1.2, cloth: "#e8f0ff" }); E.cyl(0.3, 0.32, 0.42, E.mat("#8a5a36", { map: T.wood("#8a5a36") }), [0.05, 0, TZ - 0.95], { seg: 16 });
  S.shelf(-3.2, -6.2); S.frame(2.6, 2.1, -6.4, { kind: "landscape" });
  const F = (c) => E.mat(c);
  R.food = {};
  R.food.bread = E.group(null, [-0.75, TY, TZ - 0.15]); E.sphere(0.24, F("#c88a3a"), [0, 0.12, 0], { parent: R.food.bread, scale: [1.6, 0.7, 0.9], seg: 18 }); for (let i = 0; i < 3; i++) E.box(0.03, 0.02, 0.3, F("#e8c080"), [-0.18 + i * 0.18, 0.26, 0], { parent: R.food.bread, rot: [0, 0.4, 0] });
  R.food.apple = E.group(null, [-0.2, TY, TZ + 0.3]); for (const [x, z] of [[0, 0], [0.18, -0.08], [0.06, -0.2]]) { E.sphere(0.1, F("#d8302a"), [x, 0.1, z], { parent: R.food.apple, seg: 14 }); E.cyl(0.008, 0.008, 0.05, F("#5a3a1a"), [x, 0.19, z], { parent: R.food.apple, seg: 4 }); }
  R.food.cherry = E.group(null, [0.3, TY, TZ + 0.35]); for (let i = 0; i < 6; i++) E.sphere(0.045, F("#9a0a20"), [(i % 3) * 0.08, 0.045, Math.floor(i / 3) * 0.08], { parent: R.food.cherry, seg: 10 });
  R.food.almond = E.group(null, [0.25, TY, TZ - 0.25]); E.cyl(0.16, 0.1, 0.07, F("#f4f4f4"), [0, 0, 0], { parent: R.food.almond, seg: 16 }); for (let i = 0; i < 7; i++) E.sphere(0.035, F("#a8703a"), [(hsh(i, 1) - 0.5) * 0.18, 0.08, (hsh(i, 2) - 0.5) * 0.18], { parent: R.food.almond, scale: [1.5, 0.7, 0.9], seg: 8 });
  R.food.pumpkin = E.group(null, [0.85, TY, TZ - 0.05]); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; E.sphere(0.16, F("#e8862a"), [Math.cos(a) * 0.07, 0.15, Math.sin(a) * 0.07], { parent: R.food.pumpkin, scale: [0.7, 0.9, 0.7], seg: 12 }); } E.cyl(0.02, 0.025, 0.08, F("#4a6a2a"), [0, 0.29, 0], { parent: R.food.pumpkin, seg: 6 });
  for (const k in R.food) R.food[k].userData.p0 = R.food[k].position.clone();
  // buğday tarlası
  R.wheat = [];
  for (let i = 0; i < 140; i++) { const x = FX0 - 4 + hsh(i, 3) * 8, z = -2 - hsh(i, 4) * 8; const w = E.group(null, [x, 0, z]); E.cyl(0.012, 0.015, 0.9, F("#c8a84a"), [0, 0, 0], { parent: w, seg: 4 }); E.sphere(0.04, F("#e0b84a"), [0, 0.98, 0], { parent: w, scale: [1, 2.4, 1], seg: 8 }); R.wheat.push([w, hsh(i, 5) * 6]); }
  // çiçek
  R.flower = E.group(null, [FX0 - 3, 0, 4]); E.cyl(0.02, 0.025, 1.0, F("#3a7a2a"), [0, 0, 0], { parent: R.flower, seg: 6 }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; E.sphere(0.12, F("#ffffff"), [Math.cos(a) * 0.14, 1.02, Math.sin(a) * 0.14], { parent: R.flower, scale: [1, 0.3, 0.6], seg: 10 }).rotation.y = -a; } E.sphere(0.08, F("#f6b81a"), [0, 1.05, 0], { parent: R.flower, scale: [1, 0.6, 1], seg: 12 });
  R.bee = beeMk(E);
  E.actor("cocuk", { skin: "#f6dcc0", shirt: "#e85a8a", pants: "#3a4a6a", hair: "long", hairCol: "#6a3a1a", build: "kid", seed: 1282 });
}

function reset() { hide(R.bee); for (const k in R.food) { const o = R.food[k]; o.visible = true; o.position.copy(o.userData.p0); o.scale.setScalar(1); } }
const HOOK_CAM = { pos: [0.1, 1.55, 0.3], look: [0.1, 1.05, TZ - 1], fov: 50 };
const hookOv = (a = 1) => all(line("ARILAR YOK OLSA", 300, "#ffffff", 104, a), line("SOFRANDA NE KALIRDI?", 412, ACC, 96, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = { ...X.LIGHTS.interior, sunI: 1.1 }, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const kid = (stz, o = {}) => A.push({ id: "cocuk", pos: [0.05, 0.42, TZ - 0.95], blob: false, st: stz(1282, { face: "nervous", arms: "hang", ...o }) });
  const hookScene = (t, stz) => {
    kid(stz, { face: "nervous", arms: "shrug" });
    beeAt(R.bee, 0.62 + 0.15 * Math.sin(t / 11), 1.45 + 0.08 * Math.sin(t / 5), TZ + 0.3, 2.6 + 0.4 * Math.sin(t / 11), 1.2, t);
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.5, -0.1], look: [0.1, 1.05, TZ - 1], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.1, TZ];
      overlay = all(hookOv(), note("BZZZ!", 1, 780, 560, "#fff27a", "#1a1410"));
      break;
    }
    case "bread": {
      const W = sw(5) - 3; // "buğday"
      if (f < W) {
        kid(st, { face: "happy", arms: "hang" });
        cam = E.camAt(f, [{ f: sh.f0, pos: [-0.5, 1.75, TZ + 1.9], look: [-0.5, TY + 0.25, TZ - 0.3], fov: 50 }, { f: W, pos: [-0.5, 1.7, TZ + 1.6], look: [-0.5, TY + 0.25, TZ - 0.3], fov: 50 }]);
        focusPt = [-0.75, TY, TZ];
        overlay = all(line("EKMEĞİN ÇOĞU", 300, "#ffffff", 110), line("KALIRDI ✓", 420, "#6af08a", 124, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        R.wheat.forEach(([w, s]) => (w.rotation.z = 0.18 * Math.sin(f / 7 + s) + 0.12));
        cam = E.camAt(f, [{ f: W, pos: [FX0 - 0.5, 1.6, 2.2], look: [FX0, 0.9, -4], fov: 50 }, { f: sh.f1, pos: [FX0 + 0.3, 1.5, 1.6], look: [FX0, 0.9, -4], fov: 50 }]);
        focusPt = [FX0, 0.9, -3];
        light = { ...X.LIGHTS.day, el: 40 };
        overlay = all(line("BUĞDAY VE PİRİNÇ", 300, "#ffffff", 100), line("RÜZGÂRLA TOZLAŞIR", 420, ACC, 104, X.span(f, sw(8) - 3, sw(8) + 5)), wind(f));
      }
      break;
    }
    case "fruits": {
      const K = [sw(1), sw(2), sw(3), sw(4)], Az = sw(12) - 3, Ph = sw(16) - 3; // elma kiraz badem kabak; azalır; pahalanırdı
      const keys = ["apple", "cherry", "almond", "pumpkin"];
      const shrink = X.smooth(X.span(f, Az, Az + 20));
      keys.forEach((k, i) => { const o = R.food[k]; const pop = f >= K[i] ? 1 + 0.35 * Math.exp(-(f - K[i]) / 5) * Math.sin((f - K[i]) / 2) : 1; o.scale.setScalar(Math.max(0.001, pop * (1 - shrink * (i % 2 ? 1 : 0.75)))); });
      kid(st, { face: f < Az ? "wow" : "sad", arms: f < Az ? "present" : "shrug" });
      const lookX = f < K[1] ? -0.2 : f < K[2] ? 0.35 : f < K[3] ? 0.25 : 0.4;
      const FP = [[-0.1, TZ + 0.22], [0.38, TZ + 0.38], [0.25, TZ - 0.25], [0.85, TZ - 0.05]];
      const ck = [{ f: sh.f0, pos: [FP[0][0], 1.75, FP[0][1] + 1.05], look: [FP[0][0], TY, FP[0][1]], fov: 50 }];
      FP.forEach(([x, z], i) => { if (i) ck.push({ f: K[i] + 2, pos: [x, 1.75, z + 1.05], look: [x, TY, z], fov: 50 }); ck.push({ f: (K[i + 1] || Az) - 1, pos: [x, 1.72, z + 0.95], look: [x, TY, z], fov: 50 }); });
      ck.push({ f: Az + 8, pos: [0.3, 1.9, TZ + 1.7], look: [0.3, TY + 0.15, TZ], fov: 50 }, { f: sh.f1, pos: [0.2, 1.9, TZ + 2.0], look: [0.2, TY + 0.15, TZ], fov: 50 });
      cam = E.camAt(f, ck);
      focusPt = [lookX, TY, TZ];
      const lab = f >= K[3] ? "KABAK" : f >= K[2] ? "BADEM" : f >= K[1] ? "KİRAZ" : f >= K[0] ? "ELMA" : "";
      overlay = all(line("AMA", 300, "#ffffff", 120), f < Az ? line(lab, 420, ACC, 130, lab ? 1 : 0) : line("YA AZALIR…", 420, "#ff6a5a", 110, X.span(f, Az, Az + 5)),
        f >= Ph ? stampTxt("ÇOK PAHALI!", 1420, "#c0302a", 100, X.span(f, Ph, Ph + 7), -0.08) : null);
      break;
    }
    case "stat": {
      const B = sw(7) - 3; // "arı gibi"
      if (f < B) {
        kid(st, { face: "think", arms: "chin" });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.55, 0.3], look: [0.1, 1.05, TZ - 1], fov: 50 }, { f: B, pos: [0.1, 1.55, 0.6], look: [0.1, 1.05, TZ - 1], fov: 50 }]);
        focusPt = [0, 1, TZ];
        const p = X.smooth(X.span(f, sw(4) - 3, sw(5) + 6));
        overlay = all(tint("#141024", 0.72), line("ÖNEMLİ GIDA BİTKİLERİNİN", 300, "#ffffff", 70), pie(p), bigNum("3/4", 1420, ACC, 140, X.back(X.span(f, sw(5) - 3, sw(5) + 8))));
      } else {
        const t = f - B;
        beeAt(R.bee, FX0 - 3 + 0.05 * Math.sin(t / 8), 1.12, 4.0, -Math.PI / 2 + 0.3, 1.1, f);
        FX.push({ kind: "sparkle", t: pm(f / 12), pos: [FX0 - 3, 1.2, 4.05], size: 0.3 });
        cam = E.camAt(f, [{ f: B, pos: [FX0 - 2.7, 1.35, 4.9], look: [FX0 - 3, 1.08, 4], fov: 50 }, { f: sh.f1, pos: [FX0 - 2.75, 1.3, 4.7], look: [FX0 - 3, 1.08, 4], fov: 50 }]);
        focusPt = [FX0 - 3, 1.1, 4]; light = { ...X.LIGHTS.day, el: 40 };
        overlay = all(line("ARI GİBİ", 300, "#ffffff", 120), line("TOZLAŞTIRICILAR SAYESİNDE", 420, ACC, 76, X.span(f, sw(9) - 3, sw(9) + 5)), card("ÇİÇEKTEN ÇİÇEĞE POLEN TAŞIRLAR", "Meyve ve tohum böyle oluşur", X.span(f, B + 10, B + 18)));
      }
      break;
    }
    case "you": {
      kid(st, { face: "think", arms: "chin" });
      FX.push({ kind: "question", pos: [0.6, 2.3, TZ - 0.95], size: 0.3 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.4, TZ + 1.4], look: [0.1, 1.15, TZ - 1], fov: 50 }, { f: sh.f1, pos: [0.1, 1.4, TZ + 1.1], look: [0.1, 1.15, TZ - 1], fov: 50 }]);
      focusPt = [0, 1.2, TZ - 0.9];
      overlay = all(line("SEN HANGİSİNDEN", 300, "#ffffff", 104), line("VAZGEÇEMEZDİN?", 415, ACC, 110, X.span(f, sw(1) - 3, sw(1) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        kid(st, { face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.4, TZ + 1.1], look: [0.1, 1.15, TZ - 1], fov: 50 }, { f: LOOP, pos: [0.1, 1.5, 0.0], look: [0.1, 1.05, TZ - 1], fov: 50 }]);
        focusPt = [0, 1.2, TZ - 0.9];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 420));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.1, TZ];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back), note("BZZZ!", back, 780, 560, "#fff27a", "#1a1410"));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// rüzgâr çizgileri
const wind = (f) => (g, w) => { const k = w / 1080; g.save(); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 7 * k; g.lineCap = "round"; for (let i = 0; i < 9; i++) { const y = (620 + hsh(i, 7) * 600) * k, x = (pm(hsh(i, 8) + f / 40) * 1400 - 200) * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 80 * k, y - 30 * k, x + 160 * k, y + 30 * k, x + 240 * k, y); g.stroke(); } g.restore(); };
// pasta grafiği (3/4)
const pie = (p) => (g, w) => { const k = w / 1080, cx = 540 * k, cy = 860 * k, r = 280 * k; g.save();
  g.fillStyle = "#3a3450"; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
  g.fillStyle = "#f6c21a"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.5 * p); g.closePath(); g.fill();
  g.strokeStyle = INKC; g.lineWidth = 10 * k; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  g.fillStyle = "#1a1410"; g.font = FONT(900, 44 * k); g.textAlign = "center"; g.textBaseline = "middle"; if (p > 0.6) g.fillText("TOZLAŞMADAN", cx - 20 * k, cy + 60 * k);
  g.fillStyle = "#ffffff"; g.font = FONT(800, 40 * k); g.fillText("fayda görür", cx - 20 * k, cy + 110 * k); g.restore(); };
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
