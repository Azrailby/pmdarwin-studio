// Nefes tutma rekoru — PMDARWIN (Barış anlatıcı sesi). Kaynak: Guinness Dünya Rekorları (2021).
// Gerçek kişi birebir çizilmez (temsilî dalgıç). Güvenlik: "asla yalnız deneme" maddeleri ekranda. Boğulma/beden gösterilmez.
export const meta = { fps: 30 };
const BEGEN_KELIME = 33, CTA_Y = 0.068;

const NAMES = ["hook", "record", "sobat", "normal", "co2", "warn", "water", "alone"];
const INKC = "#0e1622", ACC = "#5ad0ff", CARDBG = "rgba(10,22,36,.88)", SUBC = "#d8f0ff";
const PZ = -4.6;   // havuz merkezi (z)
const WY = 0.5;    // su yüzeyi
const LX = 40;     // şema odası
let R = {};

function brainTex(E) {
  return canvasTex(E, 512, 512, (c, w, h) => { c.fillStyle = "#f4a8b8"; c.fillRect(0, 0, w, h); let sd = 7; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    c.strokeStyle = "#c86a84"; c.lineWidth = 9; c.lineCap = "round";
    for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h, a = r() * 6.28; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 2.2; x += Math.cos(a) * 16; y += Math.sin(a) * 16; c.lineTo(x, y); } c.stroke(); } });
}
function makeBrain(E) {
  const g = E.group(null, [0, -50, 0]), m = E.mat("#ffffff", { map: brainTex(E) });
  for (const sx of [-1, 1]) E.sphere(0.5, m, [sx * 0.21, 0, 0], { parent: g, seg: 32, scale: [0.55, 0.72, 1.0] });
  E.sphere(0.24, E.mat("#e898a8"), [0, -0.3, -0.32], { parent: g, seg: 16, scale: [1.4, 0.7, 0.9] });
  return g;
}
function makeGauge(E, col) {
  const g = E.group(null, [0, -50, 0]);
  const glass = E.cyl(0.16, 0.16, 1.3, E.mat("#e8f4ff", { transparent: true, opacity: 0.25 }), [0, 0, 0], { parent: g, seg: 20 }); glass.userData.noink = true;
  g.userData.fill = E.cyl(0.13, 0.13, 1.0, E.mat(col, { emissive: col, glow: 0.5 }), [0, 0.5, 0], { parent: g, seg: 20, center: true });
  E.cyl(0.2, 0.2, 0.08, E.mat("#2a3040"), [0, -0.04, 0], { parent: g, seg: 20 });
  return g;
}
function setGauge(g, v) { const fl = g.userData.fill; fl.scale.y = Math.max(0.01, v * 1.25); fl.position.y = 0.5 * fl.scale.y; }
function makeMedal(E) {
  const g = E.group(null, [0, -50, 0]);
  E.cyl(0.32, 0.32, 0.06, E.mat("#f0c040", { emissive: "#a07010", glow: 0.4 }), [0, 0, 0], { parent: g, seg: 32, rot: [Math.PI / 2, 0, 0], center: true });
  E.cyl(0.22, 0.22, 0.07, E.mat("#ffd860"), [0, 0, 0.01], { parent: g, seg: 32, rot: [Math.PI / 2, 0, 0], center: true });
  E.box(0.12, 0.5, 0.02, E.mat("#2a6ac8"), [-0.08, 0.32, -0.02], { parent: g }).rotation.z = 0.3;
  E.box(0.12, 0.5, 0.02, E.mat("#e03a3a"), [0.08, 0.32, -0.02], { parent: g }).rotation.z = -0.3;
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.tiles("#e8f0f4", "#c8dce8", 10), 600, 0.25, [0, -0.02, 0]);
  S.room({ w: 12, d: 16, h: 4.5, wall: T.tiles("#e0f0f8", "#a8d0e8", 8), floor: T.tiles("#e8f0f4", "#c8dce8", 10), door: false });
  // havuz (yükseltilmiş kenar, su y=WY)
  const tile = E.mat("#ffffff", { map: T.tiles("#ffffff", "#5ab0e0", 4) });
  E.box(8.4, 0.62, 0.3, tile, [0, 0, PZ + 3.15]); E.box(8.4, 0.62, 0.3, tile, [0, 0, PZ - 3.15]);
  E.box(0.3, 0.62, 6.6, tile, [-4.05, 0, PZ]); E.box(0.3, 0.62, 6.6, tile, [4.05, 0, PZ]);
  const wt = T.water("#3aa0e0").clone(); wt.needsUpdate = true; wt.repeat.set(3, 3); R.wtex = wt;
  R.water = E.plane(7.8, 6.0, E.mat("#ffffff", { map: wt, transparent: true, opacity: 0.85 }), [0, WY, PZ], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  R.waterUnder = E.plane(7.8, 6.0, E.flat("#4ab0e8", { transparent: true, opacity: 0.35, side: E.THREE.DoubleSide }), [0, WY - 0.01, PZ], { rot: [Math.PI / 2, 0, 0], noShadow: true }); R.waterUnder.userData.noink = true;
  for (let i = 0; i < 6; i++) E.box(0.1, 0.06, 6.0, E.mat(i % 2 ? "#ffffff" : "#e03a3a"), [-3 + i * 1.2, WY + 0.02, PZ]);   // kulvar ipleri
  // havuz başı: kürsü, saat
  E.box(1.2, 0.5, 0.8, E.mat("#2a6ac8"), [2.6, 0, -0.6]);
  R.clockFace = canvasTex(E, 256, 256, (c, w, h) => { c.fillStyle = "#fff"; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = "#1a2030"; c.stroke(); for (let i = 0; i < 60; i += 5) { const a = i / 60 * 6.283; c.beginPath(); c.moveTo(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); c.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112); c.stroke(); } });
  E.plane(1.2, 1.2, E.flat("#ffffff", { map: R.clockFace }), [-2.5, 3.0, -7.9], { noShadow: true });
  R.hand = E.box(0.04, 0.5, 0.02, E.mat("#e03a3a"), [-2.5, 3.0, -7.86], { center: true });
  R.medal = makeMedal(E);
  R.tank = E.group(null, [0, -50, 0]); E.cyl(0.13, 0.13, 0.7, E.mat("#2a9a5a"), [0, 0, 0], { parent: R.tank, seg: 16 }); E.sphere(0.13, E.mat("#2a9a5a"), [0, 0.7, 0], { parent: R.tank, seg: 14 }); E.cyl(0.03, 0.03, 0.12, E.mat("#8a8a8a"), [0, 0.8, 0], { parent: R.tank, seg: 8 });
  R.bubbles = []; for (let i = 0; i < 14; i++) R.bubbles.push(E.sphere(0.03 + (i % 3) * 0.015, E.mat("#e8f8ff", { transparent: true, opacity: 0.7 }), [0, -50, 0], { seg: 8 }));
  // şema odası (LX): beyin + O2 / CO2 göstergeleri
  S.room({ x: LX, w: 8, d: 6, h: 4.5, wall: T.wallpaper("#1a2a40", "#1e3048", "dots"), floor: T.planks("#2a3448"), door: false, window: false });
  E.ground(T.planks("#2a3448"), 30, 0.3, [LX, -0.01, 0]);
  R.brain = makeBrain(E); R.gO = makeGauge(E, "#3a9aff"); R.gC = makeGauge(E, "#ff5a3a");
  R.labO = E.label(labTex(E, "O₂", "#2a7ad0"), 0.5, 0.26, [0, -50, 0], { lit: false });
  R.labC = E.label(labTex(E, "CO₂", "#d04a2a"), 0.6, 0.26, [0, -50, 0], { lit: false });
  E.actor("can", { skin: "#f0c8a0", shirt: "#ff8a3a", pants: "#2a5aa8", hair: "short", hairCol: "#3a2414", seed: 1241 });
  E.actor("dalgic", { skin: "#e0b890", shirt: "#1a1e2a", pants: "#1a1e2a", hair: "short", hairCol: "#2a1a10", hat: "cap", hatCol: "#1a1e2a", seed: 1242 });
  E.actor("nur", { skin: "#c88a60", shirt: "#e03a3a", pants: "#e03a3a", hair: "bun", hairCol: "#2a1a10", seed: 1243 });
}
function labTex(E, txt, col) { return canvasTex(E, 256, 132, (g, w, h) => { g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 8; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 22); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = FONT(900, 70); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2 + 4); }); }

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.medal, R.tank, R.brain, R.gO, R.gC, R.labO, R.labC, ...R.bubbles); R.waterUnder.visible = false; }
function bubbles(f, x, y, z, n = 10) { for (let i = 0; i < n; i++) { const t = pm(f * 0.02 + i * 0.137); put(R.bubbles[i], x + Math.sin(i * 3 + f / 9) * 0.12, y + t * (WY - y + 0.05), z + Math.cos(i * 2) * 0.08, 0, 1); } }
// kronometre (sn cinsinden)
const watch = (sec, a = 1, x = 540, y = 1480, red = false, sc = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080 * sc; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * w / 1080, y * w / 1080);
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60), txt = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  g.fillStyle = red ? "#c0302a" : "rgba(10,22,36,.9)"; g.strokeStyle = "#ffffff"; g.lineWidth = 6 * k; g.beginPath(); g.roundRect(-230 * k, -80 * k, 460 * k, 160 * k, 30 * k); g.fill(); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-160 * k, 0, 46 * k, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6 * k; g.stroke();
  g.beginPath(); g.moveTo(-160 * k, 0); g.lineTo(-160 * k + Math.sin(sec / 60 * 6.283) * 36 * k, -Math.cos(sec / 60 * 6.283) * 36 * k); g.strokeStyle = "#e03a3a"; g.stroke();
  g.font = FONT(900, 96 * k); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 50 * k, 6 * k); g.restore(); };

// kanca: Can havuz kenarında yanakları şişkin nefesini tutuyor, kronometre başlıyor
const HOOK_CAM = { pos: [0.15, 1.75, 1.6], look: [0, 1.7, -0.9], fov: 48 };
function hookScene(E, lf, A) {
  A.push({ id: "can", pos: [0, 0, -0.9], st: { face: "determined", arms: "hip", blush: 1, look: 0, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
}
const hookOv = (a = 1, sec = 0) => all(hookQ("NEFESİNİ TUT!", "NE KADAR DAYANIRSIN?", a, "#ffffff", ACC), watch(sec, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  R.wtex.offset.set(f * 0.002, f * 0.001);
  R.hand.rotation.z = -f / 30 / 60 * 6.283 * 6;

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.15, 1.75, 1.35], look: [0, 1.7, -0.9], fov: 48 }], { creep: 0 });
      focusPt = [0, 1.7, -0.9];
      overlay = hookOv(1, f / 30);
      break;
    }
    case "record": {
      A.push({ id: "dalgic", pos: [-0.3, 0, -0.9], st: st(1242, { face: "determined", arms: "cheer" }) });
      put(R.medal, 0.55, 1.95 + 0.05 * Math.sin(f / 8), -0.8, 0.4 * Math.sin(f / 15), 0.6 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 14)));
      FX.push({ kind: "sparkle", pos: [0.6, 2.1, -0.5], size: 0.5, t: pm(f / 30) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.6, 2.7], look: [0.1, 1.55, -0.8], fov: 48 }, { f: sh.f1, pos: [0.1, 1.6, 2.3], look: [0.1, 1.55, -0.8], fov: 48 }]);
      focusPt = [0, 1.6, -0.8];
      overlay = all(line("DÜNYA REKORU", 330, "#ffffff", 120), stampTxt("24 DAKİKA", 480, "#2a7ad0", 115, X.span(f, sw(4) - 2, sw(4) + 6), -0.06));
      break;
    }
    case "sobat": {
      const B = sw(8) - 3; // "ve yirmi dört dakikadan fazla" → su altı
      if (f < B) {
        // havuz kenarında oksijen soluyor
        A.push({ id: "dalgic", pos: [-0.3, 0, -0.9], st: st(1242, { face: "sleep", arms: "hold", look: 0.2 }) });
        put(R.tank, 0.35, 0, -0.75, 0, 1);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.6, 2.4], look: [0.0, 1.4, -0.8], fov: 48 }, { f: B, pos: [0.25, 1.6, 2.0], look: [0.0, 1.4, -0.8], fov: 48 }]);
        focusPt = [0, 1.4, -0.8];
        overlay = all(line("ÖNCE SAF OKSİJEN", 330, "#ffffff", 115, X.span(f, sw(4) - 3, sw(4) + 6)), card("HIRVAT DALGIÇ · 2021", "Budimir Šobat (temsilî çizim)", X.span(f, sh.f0 + 2, sh.f0 + 10)));
      } else {
        // su altı: dalgıç yüzüstü süzülüyor, saat hızla akıyor
        R.waterUnder.visible = true;
        A.push({ id: "dalgic", pos: [0, 0.25, PZ + 0.5], st: st(1242, { face: "sleep", arms: "hang", blink: 0 }) });
        bubbles(f, 0.1, 1.9, PZ + 0.6, 6);
        cam = E.camAt(f, [{ f: B, pos: [0.4, 0.35, PZ + 2.9], look: [0, 1.0, PZ + 0.5], fov: 50 }, { f: sh.f1, pos: [0.3, 0.35, PZ + 2.5], look: [0, 1.0, PZ + 0.5], fov: 50 }], { creep: 0.05 });
        focusPt = [0, 1, PZ + 0.5];
        const sec = Math.min(24 * 60 + 37, Math.pow(X.span(f, B, sh.f1 - 8), 0.8) * (24 * 60 + 37));
        overlay = all(tint("#1a6ab0", 0.28), line("24 DAKİKA 37 SANİYE", 330, "#ffffff", 100, X.span(f, sw(10) - 3, sw(10) + 6)), watch(sec, 1, 540, 1480, false, 1));
      }
      break;
    }
    case "normal": {
      // sıradan biri: Can 1 dakikayı zor geçer
      const B = sw(7) + 10; // "geçer." sonrası nefes bırakma
      const sec = Math.min(62, X.span(f, sh.f0, B) * 62);
      const out = f >= B;
      A.push({ id: "can", pos: [0, 0, -0.9], st: st(1241, { face: out ? "shock" : "nervous", arms: out ? "up" : "hip", blush: out ? 0 : 1, sweat: out ? 0 : 1 }) });
      if (out) FX.push({ kind: "puff", pos: [0.15, 1.7, -0.6], size: 0.7 * X.span(f, B, B + 10), t: X.span(f, B, B + 25) });
      cam = out ? E.camAt(f, [{ f: B, pos: [0.15, 1.75, 2.2], look: [0, 1.6, -0.9], fov: 48 }, { f: sh.f1, pos: [0.15, 1.75, 2.5], look: [0, 1.6, -0.9], fov: 48 }])
                : E.camAt(f, [{ f: sh.f0, pos: [0.15, 1.75, 1.7], look: [0, 1.7, -0.9], fov: 48 }, { f: B, pos: [0.15, 1.75, 1.3], look: [0, 1.75, -0.9], fov: 48 }]);
      focusPt = [0, 1.7, -0.9];
      const cmp = (g, w) => { if (!out) return; const k = w / 1080, a = X.span(f, B + 4, B + 12); g.save(); g.globalAlpha = a; g.fillStyle = "rgba(10,22,36,.85)"; g.beginPath(); g.roundRect(80 * k, 1360 * k, 920 * k, 230 * k, 24 * k); g.fill();
        [["REKOR", 1, "#5ad0ff", "24 dk"], ["SIRADAN BİRİ", 1 / 24.6, "#ffb03a", "~1 dk"]].forEach(([t, v, col, lab], i) => { const y = (1400 + i * 100) * k, p = X.smooth(X.span(f, B + 6 + i * 6, B + 26 + i * 6)); g.font = FONT(900, 36 * k); g.fillStyle = "#fff"; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText(t, 380 * k, y + 28 * k);
          g.fillStyle = col; g.fillRect(400 * k, y, Math.max(12 * k, 440 * k * v * p), 56 * k); g.textAlign = "left"; g.fillStyle = "#fff"; g.fillText(lab, (414 + Math.max(12, 440 * v * p)) * k, y + 28 * k); }); g.restore(); };
      overlay = all(line("SIRADAN BİRİ İSE", 330, "#ffffff", 115), line("1 DAKİKAYI ZOR GEÇER", 450, "#ffb03a", 105, X.span(f, sw(5) - 3, sw(5) + 6)), out ? cmp : watch(sec, 1, 540, 1480, sec > 50));
      break;
    }
    case "co2": {
      put(R.brain, LX, 1.65, -0.8, 0.15 * Math.sin(f / 30), 0.9);
      const o2 = 1 - 0.25 * X.span(f, sh.f0, sh.f1), co = 0.15 + 0.8 * X.smooth(X.span(f, sw(4) - 6, sh.f1 - 10));
      put(R.gO, LX - 0.75, 0.9, -0.5, 0, 1); setGauge(R.gO, o2);
      put(R.gC, LX + 0.75, 0.9, -0.5, 0, 1); setGauge(R.gC, co);
      put(R.labO, LX - 0.75, 2.45, -0.4, 0, 1); put(R.labC, LX + 0.75, 2.45, -0.4, 0, 1);
      const alarm = f > sw(4) + 8;
      if (alarm) FX.push({ kind: "exclaim", pos: [LX + 1.25, 1.9, -0.3], size: 0.45 * (1 + 0.15 * Math.sin(f / 2)) });
      if (f < sw(4) - 4) FX.push({ kind: "cross", pos: [LX - 0.75, 3.05, -0.4], size: 0.35 * X.back(X.span(f, sw(3) - 4, sw(3) + 4)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LX, 2.6, 4.0], look: [LX, 1.9, -0.6], fov: 48 }, { f: sh.f1, pos: [LX, 2.5, 3.6], look: [LX, 1.9, -0.6], fov: 48 }]);
      focusPt = [LX, 1.9, -0.6];
      overlay = all(tint("#ff3a20", alarm ? 0.08 + 0.05 * Math.sin(f / 3) : 0), line("BEYNİ UYARAN: O₂ DEĞİL", 330, "#ffffff", 100), line("CO₂ ARTIŞI", 450, "#ff6a4a", 130, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "warn": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.2, 1.5], look: [0, 0.6, PZ], fov: 50 }, { f: sh.f1, pos: [0, 2.0, 1.0], look: [0, 0.6, PZ], fov: 50 }]);
      focusPt = [0, 0.6, PZ];
      overlay = all(tint("#c0302a", 0.18), stampTxt("DİKKAT!", 520, "#c0302a", 170, X.span(f, sh.f0 + 1, sh.f0 + 8), -0.08));
      break;
    }
    case "water": {
      // su altı: yüzücünün gözleri kapanıyor (uyarı yok) — şema niteliğinde
      R.waterUnder.visible = true;
      const t = X.span(f, sh.f0, sh.f1);
      A.push({ id: "can", pos: [0.3, 0.25, PZ + 0.4], st: st(1241, { face: t < 0.45 ? "determined" : "sleep", arms: "hang", blink: 0 }) });
      if (t > 0.5) FX.push({ kind: "zzz", pos: [0.75, 2.3, PZ + 0.5], size: 0.45, t: pm(f / 40) });
      bubbles(f, 0.35, 1.9, PZ + 0.5, 4);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 0.4, PZ + 3.0], look: [0.3, 1.1, PZ + 0.4], fov: 50 }, { f: sh.f1, pos: [0.5, 0.4, PZ + 2.5], look: [0.3, 1.1, PZ + 0.4], fov: 50 }], { creep: 0.05 });
      focusPt = [0.3, 1.1, PZ + 0.4];
      overlay = all(tint("#0a3a70", 0.25 + t * 0.2), line("SUDA NEFES TUTMAK", 330, "#ffffff", 110), line("UYARMADAN BAYILTABİLİR", 450, "#ff6a4a", 95, X.span(f, sw(4) - 3, sw(4) + 6)), card("BAYILMA", "Hiçbir his uyarmaz — bu yüzden çok tehlikeli", X.span(f, sw(5), sw(5) + 6)));
      break;
    }
    case "alone": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "can", pos: [-0.45, 0, -0.9], st: st(1241, { face: "happy", arms: "hang" }) });
        A.push({ id: "nur", pos: [0.55, 0, -1.0], st: st(1243, { face: "smile", arms: "point", look: -0.4 }), flip: true });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.05, 1.7, 2.6], look: [0, 1.6, -0.9], fov: 48 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [0, 1.6, -0.9];
        overlay = all(line("BUNU ASLA", 330, "#ffffff", 120), line("YALNIZ DENEME", 450, "#ff6a4a", 120, X.span(f, sw(2) - 3, sw(2) + 6)), bullets(["ASLA YALNIZ", "GÖZETMEN YANINDA", "SUDA ZORLAMA"], 1380, [X.span(f, sh.f0, sh.f0 + 6), X.span(f, sh.f0 + 6, sh.f0 + 12), X.span(f, sh.f0 + 12, sh.f0 + 18)]));
      } else {
        hookScene(E, 0, A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.7, -0.9];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back, 0));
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
