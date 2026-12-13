// Satürn küvette yüzer mi — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA.
// PLAN:
// hook — uzayda dev küvet, Satürn suyun üstünde inip kalkıyor, yanında küçük ördek; "SATÜRN'Ü KÜVETE KOYSAN YÜZER Mİ?"
// density — Satürn yakın plan suda yüzer; "YOĞUNLUK": SU 1,0 · SATÜRN 0,69 çubukları
// gas — Satürn'ün yanında minik Dünya ("DEV"), sonra etrafında H / He kabarcıkları "HİDROJEN + HELYUM"
// tub — kamera geri çekilir, küvet uzayda; "OLAMAZ" damgası; sessiz arada Güneş'e doğru geniş plan
// lowest — gezegen dizisi, Satürn öne çıkar, "EN DÜŞÜK YOĞUNLUK"
// you — banyoda küvet başında adam, suda oyuncak Satürn; "SEN BUNA İNANIR MIYDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "density", "gas", "tub", "lowest", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SY = 200;
let R = {};

function satTex(E) { return canvasTex(E, 512, 256, (c, w, h) => { const cols = ["#e8d0a0", "#d8b880", "#f0dcb0", "#c8a070", "#e4c894", "#b89060", "#ecd4a4"]; for (let i = 0; i < 16; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(0, (i / 16) * h, w, h / 16 + 1); } }); }
function ringTex(E) { return canvasTex(E, 256, 16, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#c8b088"); g.addColorStop(0.4, "#f0e0c0"); g.addColorStop(0.55, "#8a7a60"); g.addColorStop(0.65, "#e8d4b0"); g.addColorStop(1, "#b8a080"); c.fillStyle = g; c.fillRect(0, 0, w, h); }); }
function letterTex(E, t, col) { return canvasTex(E, 128, 128, (c, w, h) => { c.fillStyle = col; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = "#0e1220"; c.stroke(); c.fillStyle = "#0e1220"; c.font = "900 62px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, 64, 68); }); }

function makeSaturn(E, r, pos) {
  const g = E.group(null, pos);
  const b = E.sphere(r, E.mat("#ffffff", { map: satTex(E) }), [0, 0, 0], { parent: g, seg: 40 });
  const ring = new E.THREE.Mesh(new E.THREE.RingGeometry(r * 1.3, r * 2.1, 64, 1), E.mat("#ffffff", { map: ringTex(E), side: E.THREE.DoubleSide }));
  const uv = ring.geometry.attributes.uv, ps = ring.geometry.attributes.position; for (let i = 0; i < uv.count; i++) { const d = Math.hypot(ps.getX(i), ps.getY(i)); uv.setXY(i, (d - r * 1.3) / (r * 0.8), 0.5); }
  ring.rotation.x = -Math.PI / 2 + 0.38; ring.rotation.y = 0.15; E.add(ring, g); ring.castShadow = false;
  g.userData.body = b; return g;
}

export function build(E) {
  const { S, T } = E;
  // ---- uzay ----
  for (let i = 0; i < 120; i++) { const m = E.sphere(0.05 + hsh(i, 4) * 0.05, E.flat("#ffffff", { fog: false }), [-40 + hsh(i, 1) * 80, SY - 30 + hsh(i, 2) * 60, -25 - hsh(i, 3) * 15], { seg: 6 }); m.userData.noink = true; m.castShadow = false; }
  R.tub = E.group(null, [0, SY, 0]);
  const tm = E.mat("#f4f6fa");
  E.box(7, 0.4, 4.6, tm, [0, -1.6, 0], { parent: R.tub });
  E.box(7, 2.0, 0.3, tm, [0, -1.4, -2.15], { parent: R.tub }); E.box(7, 2.0, 0.3, tm, [0, -1.4, 2.15], { parent: R.tub });
  E.box(0.3, 2.0, 4.6, tm, [-3.35, -1.4, 0], { parent: R.tub }); E.box(0.3, 2.0, 4.6, tm, [3.35, -1.4, 0], { parent: R.tub });
  for (const x of [-3, 3]) for (const z of [-1.9, 1.9]) E.sphere(0.25, E.mat("#d8b040"), [x, -1.75, z], { parent: R.tub, seg: 10 });
  R.water = E.box(6.4, 0.05, 4.0, E.mat("#ffffff", { map: E.T.water("#5ab0e8") }), [0, 0.2, 0], { parent: R.tub, center: true });
  E.cyl(0.08, 0.08, 0.9, E.mat("#c8ccd4"), [-3.1, 0.6, -1.8], { parent: R.tub }); E.cyl(0.07, 0.07, 0.6, E.mat("#c8ccd4"), [-2.85, 1.45, -1.8], { parent: R.tub, rot: [0, 0, Math.PI / 2], center: true });
  R.sat = makeSaturn(E, 0.85, [0, SY, 0]);
  R.duck = E.group(null, [0, -50, 0]); E.sphere(0.22, E.mat("#ffd23a"), [0, 0, 0], { parent: R.duck, scale: [1.3, 0.8, 1] }); E.sphere(0.14, E.mat("#ffd23a"), [0.18, 0.22, 0], { parent: R.duck }); E.cone(0.05, 0.12, E.mat("#f08a2a"), [0.33, 0.18, 0], { parent: R.duck, rot: [0, 0, -Math.PI / 2] });
  R.earth = E.sphere(0.11, E.mat("#3a7ad0"), [0, -50, 0], { seg: 16 });
  R.sun = E.sphere(6, E.flat("#ffd27a", { fog: false }), [-30, SY + 4, -60], { seg: 32 }); R.sun.userData.noink = true;
  R.HHe = []; for (let i = 0; i < 10; i++) { const m = E.plane(0.36, 0.36, E.flat("#ffffff", { map: letterTex(E, i % 2 ? "He" : "H", i % 2 ? "#ffb0d0" : "#a0e0ff"), transparent: true }), [0, -50, 0], { noink: true }); m.material.alphaTest = 0.5; R.HHe.push(m); }
  // gezegen dizisi
  const PL = [["#a8a8a8", 0.25], ["#e8c070", 0.4], ["#3a7ad0", 0.42], ["#d06a3a", 0.32], ["#d8a878", 0.95], [null, 0.55], ["#8ad8e8", 0.6], ["#4a6ad8", 0.58]];
  R.planets = PL.map(([c, r], i) => c ? E.sphere(r, E.mat(c), [0, -50, 0], { seg: 24 }) : makeSaturn(E, r, [0, -50, 0]));
  // ---- banyo ----
  R.room = S.room({ x: 0, z: -1, w: 6, d: 5, h: 3.2, wall: T.tiles("#eef4f8", "#cfe0ea", 10), floor: T.tiles("#d8dce4", "#c0c6d0", 8), door: false, window: false });
  R.btub = E.group(null, [0.95, 0, -1.9]);
  E.box(1.4, 0.65, 0.95, E.mat("#ffffff"), [0, 0, 0], { parent: R.btub });
  E.box(1.2, 0.04, 0.75, E.mat("#ffffff", { map: E.T.water("#7ac0ee") }), [0, 0.62, 0], { parent: R.btub, center: true });
  R.toy = makeSaturn(E, 0.11, [0, -50, 0]);
  E.actor("adam", { skin: "#e8b48a", shirt: "#f4f4f8", pants: "#3a4a6a", hair: "part", hairCol: "#2a1a10", glasses: true, seed: 1073 });
}

function reset() { hide(R.duck, R.earth, ...R.HHe, ...R.planets, R.toy); R.tub.visible = true; R.sat.visible = true; R.sat.scale.setScalar(1); R.room.visible = true; }
const bobY = (t) => SY + 0.45 + 0.08 * Math.sin(t / 12);
const satAt = (x, y, z, s = 1, t = 0) => { R.sat.position.set(x, y, z); R.sat.scale.setScalar(s); R.sat.userData.body.rotation.y = t / 60; R.sat.visible = true; };
const HOOK_CAM = { pos: [0, SY + 6.2, 6.6], look: [0, SY + 0.1, -0.6], fov: 50 };
const hookOv = (a = 1) => all(line("SATÜRN'Ü KÜVETE KOYSAN", 310, "#ffffff", 92, a), line("YÜZER Mİ?", 430, ACC, 130, a));
const bars = (a, k) => (g, w) => { if (a <= 0.01) return; const s = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(110 * s, 1300 * s, 860 * s, 300 * s, 24 * s); g.fill();
  [["SU", 1.0, "#5ab0e8", "1,0"], ["SATÜRN", 0.69, ACC, "0,69"]].forEach(([n, v, c, t], i) => { const y = (1365 + i * 120) * s; g.font = FONT(900, 46 * s); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(n, 140 * s, y);
    g.fillStyle = "#2a2a3a"; g.fillRect(380 * s, y - 28 * s, 440 * s, 56 * s); g.fillStyle = c; g.fillRect(380 * s, y - 28 * s, 440 * s * v * Math.min(1, k * (i ? 1 : 1)), 56 * s); g.fillStyle = "#fff"; g.textAlign = "right"; g.fillText(t, 950 * s, y); }); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = SPACEX(E.X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const space = () => { R.room.visible = false; };
  const hookScene = (t) => { space(); satAt(0.2, bobY(t), 0, 1, t); put(R.duck, -1.9, SY + 0.32 + 0.05 * Math.sin(t / 9 + 1), 0.6, 0.4, 1); };

  switch (sh.name) {
    case "hook": {
      hookScene(f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0, SY + 5.4, 5.8], look: [0, SY + 0.1, -0.6], fov: 50 }], { creep: 0 });
      focusPt = [0, SY, 0];
      overlay = all(hookOv(), line("SUYUN ÜSTÜNDE!", 1440, "#6af08a", 90, X.span(f, sw(5) - 3, sw(5) + 5)));
      break;
    }
    case "density": {
      hookScene(f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.0, SY + 3.4, 4.6], look: [0.2, SY + 0.2, -0.3], fov: 50 }, { f: sh.f1, pos: [-0.6, SY + 3.0, 4.2], look: [0.2, SY + 0.3, 0], fov: 50 }]);
      focusPt = [0, SY, 0];
      overlay = all(line("ORTALAMA YOĞUNLUK", 320, "#ffffff", 96), line("SUDAN DÜŞÜK", 440, ACC, 120, X.span(f, sw(4) - 3, sw(4) + 5)), bars(X.span(f, sw(2) - 3, sw(2) + 4), X.smooth(X.span(f, sw(2), sw(5)))));
      break;
    }
    case "gas": {
      space(); R.tub.visible = false;
      const G = sw(4) - 3; // "ama büyük kısmı"
      satAt(0, SY, 0, 1, f);
      if (f < G) put(R.earth, 1.45, SY + 0.1, 0.8, 0, 1);
      else R.HHe.forEach((m, i) => { const a = (i / R.HHe.length) * Math.PI * 2 + f / 40, rr = 1.55 + 0.15 * Math.sin(i * 2 + f / 15), k = X.back(X.span(f, G + i * 2, G + i * 2 + 8)); if (k > 0) { put(m, Math.cos(a) * rr, SY + Math.sin(a) * rr * 1.2, 0.6, 0, k); } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY + 0.2, 6.0], look: [0, SY, 0], fov: 50 }, { f: G, pos: [0.6, SY + 0.2, 4.6], look: [0.5, SY, 0], fov: 50 }, { f: sh.f1, pos: [0, SY + 0.4, 6.2], look: [0, SY, 0], fov: 50 }]);
      focusPt = [0, SY, 0];
      overlay = f < G ? all(line("DEV BİR GEZEGEN", 320, "#ffffff", 105), note("DÜNYA", X.span(f, sh.f0 + 6, sh.f0 + 12), 820, 820)) : all(line("BÜYÜK KISMI GAZ", 320, "#ffffff", 105), card("HİDROJEN + HELYUM", "Hafif gazlar → düşük yoğunluk", X.span(f, sw(7) - 3, sw(7) + 5)));
      break;
    }
    case "tub": {
      hookScene(f);
      const Q = Math.round(E.words[30].e * E.fps) + 4;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY + 2.4, 9], look: [0, SY, 0], fov: 50 }, { f: Q, pos: [2, SY + 6, 22], look: [0, SY, 0], fov: 50 }, { f: sh.f1, pos: [6, SY + 4, 26], look: [-10, SY + 2, -30], fov: 55 }]);
      focusPt = [0, SY, 0];
      overlay = all(line("BÖYLE BİR KÜVET", 320, "#ffffff", 105), stampTxt("OLAMAZ", 540, "#d0302a", 140, X.span(f, sw(4) - 2, sw(4) + 6)), f > Q ? card("SATÜRN ≈ 9 DÜNYA GENİŞLİĞİNDE", "Ona göre bir küvet hayal bile edilemez", X.span(f, Q, Q + 8)) : null);
      break;
    }
    case "lowest": {
      space(); R.tub.visible = false; R.sat.visible = false;
      const H = sw(5) - 3;
      R.planets.forEach((p, i) => { const r = Math.floor(i / 2), c = i % 2; const x = (c ? 1 : -1) * 1.15, y = SY + 2.2 - r * 1.8; const sat = i === 5; const k = sat ? 1 + 0.35 * X.back(X.span(f, H, H + 10)) : 1 - 0.4 * X.span(f, H, H + 10); put(p, x, y, 0, 0, k); if (p.userData.body) p.userData.body.rotation.y = f / 50; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY - 0.4, 10.5], look: [0, SY - 0.4, 0], fov: 50 }, { f: H, pos: [0, SY - 0.4, 10.0], look: [0, SY - 0.4, 0], fov: 50 }, { f: sh.f1, pos: [0.9, SY - 2.2, 5.5], look: [1.15, SY - 2.4, 0], fov: 50 }]);
      focusPt = [0, SY, 0];
      overlay = all(line("GÜNEŞ SİSTEMİ'NDE", 300, "#ffffff", 96), line("EN DÜŞÜK YOĞUNLUK", 410, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 5)), card("SATÜRN: 0,69 g/cm³", "Su: 1 g/cm³", X.span(f, H + 8, H + 16)));
      break;
    }
    case "you": {
      light = "interior"; R.tub.visible = false; R.sat.visible = false;
      put(R.toy, 0.75, 0.68 + 0.02 * Math.sin(f / 10), -1.8, 0, 1); R.toy.userData.body.rotation.y = f / 40;
      A.push({ id: "adam", pos: [-0.3, 0, -1.6], st: st(1073, { face: "think", arms: "chin" }) });
      FX.push({ kind: "question", pos: [0.15, 2.3, -1.6], size: 0.32 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 1.55, 1.7], look: [0.15, 1.2, -1.7], fov: 50 }, { f: sh.f1, pos: [0.25, 1.55, 1.4], look: [0.15, 1.2, -1.7], fov: 50 }]);
      focusPt = [0, 1.2, -1.7];
      overlay = all(line("SEN BUNA", 330, "#ffffff", 120), line("İNANIR MIYDIN?", 450, ACC, 120, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        light = "interior"; R.tub.visible = false; R.sat.visible = false;
        put(R.toy, 0.75, 0.68 + 0.02 * Math.sin(f / 10), -1.8, 0, 1);
        A.push({ id: "adam", pos: [-0.3, 0, -1.6], st: st(1073, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.25, 1.55, 1.4], look: [0.15, 1.2, -1.7], fov: 50 }, { f: LOOP, pos: [0.25, 1.55, 1.3], look: [0.15, 1.2, -1.7], fov: 50 }]);
        focusPt = [0, 1.2, -1.7];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10))));
      } else {
        hookScene(f - END + 1);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, SY, 0];
        overlay = all(tint("#ffffff", 0.7 * (1 - back)), hookOv(back));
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
