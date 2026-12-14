// Apollo 13'te Olsaydın Dünya'ya Nasıl Dönerdin? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA.
// PLAN:
// hook — kapsül içinde kırmızı alarm, sarsıntı; kasklı astronot şaşkın, camda uzay; "APOLLO 13'TE OLSAYDIN DÜNYA'YA NASIL DÖNERDİN?"; kart "1970 · OKSİJEN TANKI PATLADI"
// problem — dıştan: servis modülünden gaz fışkıran uzay aracı, önde Ay; "AY'A İNİŞ İPTAL · DÖNÜŞ DE ZOR"
// slingshot — 2D yörünge: Dünya'dan çıkan araç Ay'ın arkasından dolanıp geri fırlar "AY'IN YERÇEKİMİYLE GERİ"
// lm — buz tutmuş dar Ay modülünde üç astronot, nefes buharı; maddeler "SOĞUK · AZ HAVA · 4 GÜN"
// home — üç paraşütle okyanusa inen kapsül "ÜÇÜ DE SAĞ DÖNDÜ!"
// you — düşünen astronot "SEN OLSAN NE YAPARDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 27, CTA_Y = 0.068;

const NAMES = ["hook", "problem", "slingshot", "lm", "home", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SP = 400, LMX = [-40, 0, 0];
let R = {};

function winTex(g, w, h) { g.fillStyle = "#03040e"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; for (let i = 0; i < 40; i++) g.fillRect(hsh(i, 1) * w, hsh(i, 2) * h, 2, 2); g.fillStyle = "#2a6ad0"; g.beginPath(); g.arc(w * 0.65, h * 0.6, 34, 0, 7); g.fill(); g.fillStyle = "#4aa05a"; g.beginPath(); g.arc(w * 0.6, h * 0.55, 14, 0, 7); g.fill(); g.strokeStyle = "#9aa0aa"; g.lineWidth = 18; g.strokeRect(0, 0, w, h); }
function panelTex(g, w, h) { g.fillStyle = "#4a5058"; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = (i % 10) * w / 10 + 12, y = Math.floor(i / 10) * h / 6 + 12; g.fillStyle = "#2a2e34"; g.fillRect(x, y, w / 10 - 24, h / 6 - 24); g.fillStyle = ["#e8e8e0", "#ffd24a", "#5ad06a", "#ff5a3a"][i % 4]; g.beginPath(); g.arc(x + 20, y + 20, 8, 0, 7); g.fill(); } }
export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.sand("#c8c0a8"), 600, 0.25, [0, -0.02, 0]);
  const wt = T.water("#2a6ab0").clone(); wt.needsUpdate = true; wt.repeat.set(60, 60);
  R.ocean = E.plane(600, 600, E.mat("#ffffff", { map: wt }), [0, 0.05, -100], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  // kapsül içi (x=0,z=0)
  E.plane(6, 4, E.flat("#ffffff", { map: canvasTex(E, 1024, 640, panelTex) }), [0, 2, -3]);
  R.win = E.plane(0.8, 0.8, E.flat("#ffffff", { map: canvasTex(E, 256, 256, winTex) }), [1.05, 1.35, -2.98], { noShadow: true });
  E.box(6, 0.1, 4, E.mat("#5a6068"), [0, 0, -1]);
  // uzay (y = SP)
  R.moon = E.sphere(30, E.mat("#b8b8b4"), [40, SP, -160], { seg: 40 }); for (let i = 0; i < 9; i++) E.sphere(3 + hsh(i, 4) * 4, E.mat("#9a9a96"), [40 + (hsh(i, 1) - 0.5) * 36, SP + (hsh(i, 2) - 0.5) * 36, -132], { scale: [1, 1, 0.3] });
  R.earth = E.sphere(14, E.flat("#2a6ad0"), [-60, SP + 20, -220], { seg: 32 }); R.earth.userData.noink = true;
  R.ship = E.group(null, [0, SP, -40]); E.cyl(2, 2, 7, E.mat("#d8dce4", { map: T.metal("#d8dce4") }), [0, 0, 0], { parent: R.ship, center: true, rot: [0, 0, Math.PI / 2] });
  E.cone(2, 3.2, E.mat("#e8e8ee"), [5, 0, 0], { parent: R.ship, rot: [0, 0, -Math.PI / 2] }); R.ship.children[1].position.set(5.1, 0, 0);
  E.cone(1.4, 2, E.mat("#5a5a60"), [-4.5, 0, 0], { parent: R.ship, rot: [0, 0, Math.PI / 2] }); R.ship.children[2].position.set(-4.4, 0, 0);
  R.gas = []; for (let i = 0; i < 12; i++) { const m = E.sphere(0.9, E.flat("#e8f0ff", { transparent: true, opacity: 0.6, fog: false }), [0, -50, 0], { seg: 8 }); m.userData.noink = true; R.gas.push(m); }
  // Ay modülü içi
  const lm = E.group(null, LMX); E.plane(5, 4, E.flat("#ffffff", { map: canvasTex(E, 1024, 640, panelTex) }), [0, 2, -2.2], { parent: lm }); E.box(5, 0.1, 4, E.mat("#8a7a4a"), [0, 0, -0.5], { parent: lm });
  E.box(0.1, 4, 4, E.mat("#c8a040", { map: T.metal("#c8a040") }), [-2.4, 0, -0.5], { parent: lm }); E.box(0.1, 4, 4, E.mat("#c8a040", { map: T.metal("#c8a040") }), [2.4, 0, -0.5], { parent: lm });
  // kapsül + paraşüt
  R.cap = E.group(null, [0, -50, 0]); E.cone(1.6, 2.2, E.mat("#d8d8dc"), [0, 0, 0], { parent: R.cap, seg: 20 });
  for (let i = 0; i < 3; i++) { const p = E.group(R.cap, [(i - 1) * 3.2, 9, (i === 1 ? -0.8 : 0.6)]); const T3 = E.THREE; const dome = new T3.Mesh(new T3.SphereGeometry(2.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), E.mat(i % 2 ? "#ffffff" : "#e0402a", { side: T3.DoubleSide })); p.add(dome); for (let s = 0; s < 4; s++) { const c = E.cyl(0.02, 0.02, 7.5, E.mat("#e8e8e8"), [0, 0, 0], { parent: p, seg: 4 }); c.position.set(Math.cos(s * 1.57) * 2.2 * 0.5 - (i - 1) * 1.6, -3.8, Math.sin(s * 1.57) * 1.1); c.rotation.z = (i - 1) * 0.35; } }
  for (const [id, seed] of [["ast", 1184], ["a2", 1185], ["a3", 1186]]) E.actor(id, { skin: "#f0c8a0", shirt: "#f4f4f0", jacket: "#e8e8e4", pants: "#e8e8e4", hair: "short", hairCol: "#5a3a20", seed });
}

function reset() { hide(R.gas, R.cap); R.ship.visible = true; }
const SPACE = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.7, az: -60, el: 20, hemiI: 0.6, amb: 0.22, top: "#02030a", bot: "#0a0c20", fog: "#02030a", fogNear: 600, fogFar: 1200, sat: 1.1, vig: 0.45 });
const HOOK_CAM = { pos: [0.3, 1.85, 2.4], look: [0, 1.45, -3], fov: 50 };
const hookOv = (a = 1) => all(line("APOLLO 13'TE OLSAYDIN", 300, "#ffffff", 92, a), line("DÜNYA'YA", 410, "#8ac8ff", 116, a), line("NASIL DÖNERDİN?", 522, ACC, 106, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const ast = (o, pos = [0, 0, -1.6], stz = st, id = "ast", seed = 1184) => A.push({ id, pos, st: stz(seed, o) });
  const hookScene = (t, stz) => { ast({ face: "shock", arms: "up", sweat: 1 }, [-0.15, 0, -1.6], stz); FX.push({ kind: "burst", t: 0, pos: [0.62, 1.55, -2.2], size: 0.45 + 0.06 * Math.sin(t / 3), opt: { col: "#ffb03a" } }); FX.push({ kind: "puff", t: pm(t / 30), pos: [0.8, 1.2, -2.4], size: 0.7 }); };
  const alarm = (t) => tint("#ff2a1a", 0.10 + 0.12 * (Math.floor(t / 8) % 2));

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      const c = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.85, 2.0], look: [0, 1.45, -3], fov: 50 }], { creep: 0 });
      if (f > 0) { c.pos[0] += 0.03 * Math.sin(f * 2.5); c.roll = 0.015 * Math.sin(f * 1.7); } cam = c;
      focusPt = [0, 1.6, -1.6];
      overlay = all(alarm(f), hookOv(1), card("1970 · OKSİJEN TANKI PATLADI", "Ay yolunda, Dünya'dan 300.000 km uzakta", X.span(f, sw(7) - 3, sw(7) + 6)));
      break;
    }
    case "problem": {
      light = SPACE(X);
      R.gas.forEach((m, i) => { const q = pm(f / 40 + i / 12); put(m, -1 + q * 2, SP + 1.6 + q * 9, -40 + (hsh(i, 1) - 0.5) * 3 * q, 0, 0.5 + q * 1.8); });
      R.ship.rotation.z = 0.05 * Math.sin(f / 30);
      cam = E.camAt(f, [{ f: sh.f0, pos: [-6, SP + 3, -18], look: [10, SP + 2, -80], fov: 50 }, { f: sh.f1, pos: [-4, SP + 4, -22], look: [14, SP + 2, -90], fov: 50 }]);
      overlay = all(starsL(f), line("AY'A İNİŞ İPTAL", 300, "#ff6a5a", 104, X.span(f, sw(1) - 3, sw(1) + 5)), line("DÖNÜŞ DE ZOR", 412, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "slingshot": {
      cam = E.camAt(f, [{ f: sh.f0, ...HOOK_CAM }, { f: sh.f1, ...HOOK_CAM }]);
      overlay = all(tint("#03040e", 1), starsL(f), orbit(f, X.span(f, sh.f0 + 4, sh.f1 + 10)), stampTxt("ÇÖZÜM", 320, "#2a9a4a", 110, X.span(f, sh.f0, sh.f0 + 8)), line("AY'IN YERÇEKİMİYLE GERİ", 1560, ACC, 80, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "lm": {
      light = { ...X.LIGHTS.interior, sunI: 0.6, warm: -0.08, sat: 0.8 };
      const cold = f > sw(7) - 3;
      [["ast", 1184, -0.62], ["a2", 1185, 0], ["a3", 1186, 0.62]].forEach(([id, seed, x], i) => A.push({ id, pos: [LMX[0] + x, 0, -1.2 - (i === 1 ? 0.3 : 0)], st: st(seed, { face: cold ? "sad" : "determined", arms: cold ? "cross" : "hang" }) }));
      if (cold) [-1, 0, 1].forEach((x, i) => FX.push({ kind: "puff", t: pm(f / 40 + i * 0.3), pos: [LMX[0] + x + 0.25, 2.0, -1.0], size: 0.35 }));
      cam = E.camAt(f, [{ f: sh.f0, pos: [LMX[0] + 0.2, 1.8, 3.0], look: [LMX[0], 1.4, -2], fov: 50 }, { f: sh.f1, pos: [LMX[0] + 0.1, 1.7, 2.6], look: [LMX[0], 1.4, -2], fov: 50 }]);
      focusPt = [LMX[0], 1.5, -1.3];
      overlay = all(cold ? frost(X.span(f, sw(7) - 3, sw(7) + 20)) : null, line("KÜÇÜK AY MODÜLÜNE", 300, "#ffffff", 92, X.span(f, sh.f0, sh.f0 + 6)), line("GEÇTİLER", 412, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 5)), bullets(["SOĞUK", "AZ HAVA", "4 GÜN"], 1380, [X.span(f, sw(7) - 2, sw(7) + 5), X.span(f, sw(9) - 2, sw(9) + 5), X.span(f, sw(11) - 2, sw(11) + 5)], "#ffffff", "rgba(30,60,120,.92)", 60));
      break;
    }
    case "home": {
      light = "day"; R.ship.visible = false;
      const q = X.span(f, sh.f0, sh.f1 + 10); put(R.cap, 0, 18 - 15 * q, -30, 0, 1); R.cap.rotation.z = 0.05 * Math.sin(f / 12);
      const cy = 18 - 15 * q + 3; cam = { pos: [0, cy - 1, 2], look: [0, cy, -30], fov: 55, roll: 0 };
      overlay = all(line("ÜÇÜ DE", 300, "#ffffff", 130, X.span(f, sh.f0, sh.f0 + 6)), line("SAĞ DÖNDÜ!", 420, "#5ad07a", 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "you": {
      ast({ face: "think", arms: "chin" });
      FX.push({ kind: "question", pos: [0.6, 2.5, -1.6], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.6], look: [0, 1.4, -3], fov: 50 }, { f: sh.f1, pos: [0.3, 1.9, 2.0], look: [0, 1.4, -3], fov: 50 }]);
      focusPt = [0, 1.6, -1.6];
      overlay = all(line("SEN OLSAN", 300, "#ffffff", 116), line("NE YAPARDIN?", 415, ACC, 116, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        ast({ face: "happy", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.9, 2.0], look: [0, 1.4, -3], fov: 50 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [0, 1.6, -1.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.6, -1.6];
        overlay = all(alarm(0), tint("#ffffff", 0.4 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
const starsL = (f) => (g, w, h) => { g.save(); for (let i = 0; i < 110; i++) { g.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(f / 15 + i)); g.fillStyle = "#fff"; g.beginPath(); g.arc(hsh(i, 1) * w, hsh(i, 2) * h, (1 + hsh(i, 3) * 2) * w / 1080, 0, 7); g.fill(); } g.restore(); };
// serbest dönüş yörüngesi (sekiz biçimi): p 0..1
const orbit = (f, p) => (g, w) => { const k = w / 1080, ex = 300 * k, ey = 960 * k, mx = 800 * k, my = 640 * k; g.save();
  g.fillStyle = "#2a6ad0"; g.beginPath(); g.arc(ex, ey, 110 * k, 0, 7); g.fill(); g.fillStyle = "#4aa05a"; g.beginPath(); g.ellipse(ex - 20 * k, ey - 20 * k, 50 * k, 30 * k, 0.5, 0, 7); g.fill();
  g.fillStyle = "#c8c8c4"; g.beginPath(); g.arc(mx, my, 70 * k, 0, 7); g.fill();
  const P = (t) => { // Dünya → Ay arkası → Dünya
    const a = t * Math.PI * 2; const x = (ex + mx) / 2 + Math.sin(a) * ((mx - ex) / 2 + 90 * k), y = (ey + my) / 2 - Math.sin(a * 2) * 150 * k + Math.cos(a) * ((ey - my) / 2 + 30 * k) * 0.0 + (1 - Math.cos(a)) * 0; return [x - Math.cos(a) * 0 , y]; };
  g.strokeStyle = "rgba(255,255,255,.35)"; g.setLineDash([14 * k, 12 * k]); g.lineWidth = 6 * k; g.beginPath(); for (let i = 0; i <= 100; i++) { const [x, y] = P(i / 100); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
  g.strokeStyle = ACC; g.lineWidth = 10 * k; g.beginPath(); for (let i = 0; i <= 100 * p; i++) { const [x, y] = P(i / 100); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  const [sx, sy] = P(p); g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 6 * k; g.beginPath(); g.arc(sx, sy, 20 * k, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#fff"; g.font = FONT(900, 46 * k); g.textAlign = "center"; g.fillText("DÜNYA", ex, ey - 140 * k); g.fillText("AY", mx, my - 100 * k); g.restore(); };
const frost = (a) => (g, w, h) => { g.save(); const r = g.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.8); r.addColorStop(0, "rgba(200,230,255,0)"); r.addColorStop(1, `rgba(200,230,255,${0.55 * a})`); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); };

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
