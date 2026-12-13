// Havuç ve gece görüşü — PMDARWIN (Barış anlatıcı sesi). Kaynak: Smithsonian Magazine.
// PLAN:
// hook — gece hava alanı, pilot havuç ısırıyor, gözlerinin yanında parıltı; "HAVUÇ YERSEN KARANLIKTA GÖRÜR MÜSÜN?"; sessiz arada havuç yakın planı
// secret — masada "ÇOK GİZLİ" dosya, "SAVAŞ SIRRI" damgası
// war — gece gökyüzünde iki uçak; düşman uçağına çarpı ve duman izi; "2. DÜNYA SAVAŞI · GECE"
// radar — dönen radar anteni + yeşil radar ekranı taraması; "ASIL SIR: RADAR"
// propaganda — gazete "PİLOTLAR ÇOK HAVUÇ YİYOR!" + havuçlu pilot göz kırpar; "SIRRI GİZLEMEK İÇİN"
// truth — gündüz, havuç: "GÖZE İYİ GELİR ✓" / "GECE GÖRÜŞÜ VERMEZ ✗"
// you — düşünen pilot "SEN BU EFSANEYE İNANMIŞ MIYDIN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 20, CTA_Y = 0.068;

const NAMES = ["hook", "secret", "war", "radar", "propaganda", "truth", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SKY = 150;   // gökyüzü sahnesi
let R = {};

function makeCarrot(E) { const g = E.group(null, [0, -50, 0]); const c = E.cone(0.06, 0.38, E.mat("#f08a2a"), [0, -0.38, 0], { parent: g, seg: 10 }); c.rotation.x = Math.PI; c.position.y = -0.19; for (let i = 0; i < 3; i++) { const l = E.cone(0.025, 0.18, E.mat("#4aa03a"), [0, 0, 0], { parent: g, seg: 5 }); l.rotation.z = (i - 1) * 0.4; } return g; }
function makePlane(E, col) {
  const g = E.group(null, [0, -50, 0]), m = E.mat(col);
  E.cyl(0.25, 0.15, 3.0, m, [0, 0, 0], { parent: g, center: true, rot: [0, 0, Math.PI / 2], seg: 12 });
  E.box(0.8, 0.06, 4.2, m, [0.3, 0, 0], { parent: g, center: true });
  E.box(0.4, 0.05, 1.4, m, [-1.35, 0.05, 0], { parent: g, center: true }); E.box(0.4, 0.6, 0.05, m, [-1.35, 0.3, 0], { parent: g, center: true });
  E.sphere(0.2, E.mat("#9fd0f0"), [0.5, 0.2, 0], { parent: g, scale: [1.4, 0.8, 0.8] });
  return g;
}

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.grass("#3a5a3a"), 600, 0.25, [0, -0.02, 0]);
  E.box(6, 0.02, 60, E.mat("#4a4a52"), [0, 0, -30]);
  R.parked = makePlane(E, "#6a7a5a"); R.parked.position.set(1.5, 1.0, -6); R.parked.rotation.y = 0.6; R.parked.scale.setScalar(1.6);
  S.building(-7, -14, { w: 8, d: 6, floors: 1, wall: "#8a8a7a", flatRoof: true });
  S.lamp(-2.5, -3, { on: true });
  for (let i = 0; i < 60; i++) { const m = E.sphere(0.2, E.flat("#ffffff", { fog: false }), [-120 + hsh(i, 1) * 240, 30 + hsh(i, 2) * 90, -150 - hsh(i, 3) * 20], { seg: 6 }); m.userData.noink = true; m.castShadow = false; }
  E.sphere(5, E.flat("#f4f0d8", { fog: false }), [30, 60, -140], { seg: 24 }).userData.noink = true;
  E.actor("pilot", { skin: "#f0c8a0", shirt: "#8a6a4a", jacket: "#6a4a2a", pants: "#4a4a3a", hat: "cap", hatCol: "#4a5a3a", moustache: "#5a3a20", seed: 1092 });
  R.carrot = makeCarrot(E); R.carrot2 = makeCarrot(E);
  // masa + dosya
  R.office = E.group(null, [40, 0, 0]);
  S.desk(0, -1.2, { parent: R.office }); E.plane(10, 6, E.mat("#4a4a3a"), [0, 2, -2.6], { parent: R.office });
  R.file = E.group(null, [0, -50, 0]);
  E.box(0.9, 0.04, 0.65, E.mat("#d8b878"), [0, 0, 0], { parent: R.file });
  E.plane(0.6, 0.18, E.mat("#ffffff", { map: canvasTex(E, 256, 80, (c, w, h) => { c.fillStyle = "#d8b878"; c.fillRect(0, 0, w, h); c.strokeStyle = "#c0302a"; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12); c.fillStyle = "#c0302a"; c.font = "900 44px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ÇOK GİZLİ", w / 2, h / 2 + 2); }) }), [0, 0.045, 0], { parent: R.file, rot: [-Math.PI / 2, 0, 0] });
  R.paper = E.plane(0.75, 1.0, E.mat("#ffffff", { map: T.newspaper("PİLOTLAR ÇOK HAVUÇ YİYOR!") }), [0, -50, 0], { noShadow: true });
  // gökyüzü
  R.p1 = makePlane(E, "#9ac0e8"); R.p2 = makePlane(E, "#c8c8c0");
  R.trail = []; for (let i = 0; i < 8; i++) { const m = E.sphere(0.25, E.flat("#6a6a72", { transparent: true, opacity: 0.6 }), [0, -50, 0], { seg: 8 }); m.userData.noink = true; R.trail.push(m); }
  // radar
  R.radar = E.group(null, [0, -50, 0]);
  E.cyl(0.12, 0.2, 2.2, E.mat("#6a6a62"), [0, 0, 0], { parent: R.radar });
  R.dish = E.group(R.radar, [0, 2.3, 0]);
  E.box(2.2, 1.2, 0.08, E.mat("#9a9a92"), [0, 0, 0], { parent: R.dish, center: true });
  for (let i = 0; i < 5; i++) E.cyl(0.02, 0.02, 1.2, E.mat("#4a4a42"), [-0.9 + i * 0.45, 0, 0.12], { parent: R.dish, center: true });
}

function reset() { hide(R.carrot, R.carrot2, R.file, R.paper, R.p1, R.p2, ...R.trail, R.radar); R.ground.visible = true; }
const HOOK_CAM = { pos: [0.1, 1.6, 1.2], look: [0.05, 1.5, -1.6], fov: 50 };
const hookOv = (a = 1) => all(line("HAVUÇ YERSEN", 310, "#ffffff", 115, a), line("KARANLIKTA GÖRÜR MÜSÜN?", 430, ACC, 92, a));
const radarScreen = (f, a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080, cx = 540 * k, cy = 1560 * k, r = 165 * k; g.save(); g.globalAlpha = a; g.fillStyle = "#06200e"; g.beginPath(); g.arc(cx, cy, r + 14 * k, 0, 7); g.fill(); g.strokeStyle = "#2aff6a"; g.lineWidth = 3 * k; for (const q of [0.33, 0.66, 1]) { g.beginPath(); g.arc(cx, cy, r * q, 0, 7); g.stroke(); }
  const an = f / 12; g.fillStyle = "rgba(42,255,106,.35)"; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, an - 0.6, an); g.closePath(); g.fill();
  for (const [x, y] of [[0.5, -0.4], [-0.3, 0.55], [0.15, 0.2]]) { g.fillStyle = "#aaffc0"; g.beginPath(); g.arc(cx + x * r, cy + y * r, 9 * k, 0, 7); g.fill(); } g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = NIGHTX(E.X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const pilot = (o, pos = [0.05, 0, -1.6], stz = st) => A.push({ id: "pilot", pos, st: stz(1092, o) });
  const hookScene = (t, stz) => {
    const bite = pm(t / 40) < 0.5;
    pilot({ face: "wow", arms: "holdR" }, [0.05, 0, -1.6], stz);
    put(R.carrot, 0.5, 1.32, -1.3, 0, 1); R.carrot.rotation.set(0, 0, -1.5 - (bite ? 0.1 : 0));
    FX.push({ kind: "sparkle", t: pm(t / 20), pos: [-0.22, 1.85, -1.4], size: 0.22 }); FX.push({ kind: "sparkle", t: pm(t / 20 + 0.5), pos: [0.32, 1.85, -1.4], size: 0.22 });
  };

  switch (sh.name) {
    case "hook": {
      const Q = Math.round(E.words[4].e * E.fps) + 6;
      hookScene(f, st);
      if (f < Q) cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: Q, pos: [0.1, 1.6, 1.0], look: [0.05, 1.5, -1.6], fov: 50 }], { creep: 0 });
      else cam = E.camAt(f, [{ f: Q, pos: [0.55, 1.6, -0.3], look: [0.25, 1.6, -1.4], fov: 50 }, { f: sh.f1, pos: [0.5, 1.62, -0.5], look: [0.25, 1.6, -1.4], fov: 50 }]);
      focusPt = [0.1, 1.5, -1.6];
      overlay = all(hookOv(f < Q ? 1 : 1 - X.span(f, Q, Q + 6)), f >= Q ? line("ÇITIR!", 1440, "#ff9a3a", 130, X.span(f, Q, Q + 5)) : null);
      break;
    }
    case "secret": {
      light = "dramatic"; R.ground.visible = false;
      put(R.file, 40, 0.97, -1.2, 0.2, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [40, 2.2, 0.2], look: [40, 0.95, -1.2], fov: 50 }, { f: sh.f1, pos: [40, 1.9, -0.2], look: [40, 0.95, -1.2], fov: 50 }]);
      focusPt = [40, 0.95, -1.2];
      overlay = all(line("BU EFSANENİN ARKASINDA", 310, "#ffffff", 84), stampTxt("SAVAŞ SIRRI", 1420, "#d0302a", 120, X.span(f, sw(4) - 2, sw(4) + 6)));
      break;
    }
    case "war": {
      R.ground.visible = false; light = { ...NIGHTX(X), amb: 0.6, hemiI: 1.4 };
      const D = sw(8) - 3;
      const t = X.span(f, sh.f0, sh.f1);
      put(R.p1, -2.5 + 4.5 * t, SKY + 0.6, 0, 0, 1); R.p1.rotation.set(0, 0, 0.05);
      const fall = X.smooth(X.span(f, D, sh.f1 + 10));
      put(R.p2, 0.6 + 2.0 * t, SKY + 2.0 - 3.5 * fall, -2, 0, 0.9); R.p2.rotation.set(0, 0, -0.7 * fall);
      if (f > D) { R.trail.forEach((m, i) => { const u = i / 8; put(m, 0.6 + 2.0 * t - 0.5 - u * 1.5, SKY + 2.0 - 3.5 * fall + 0.4 + u * 1.2, -2, 0, 0.6 + u); }); FX.push({ kind: "cross", pos: [0.6 + 2.0 * t, SKY + 2.6 - 3.5 * fall, -1.8], size: 0.6 * X.back(X.span(f, D, D + 8)) }); }
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, SKY + 1.0, 6.5], look: [0, SKY + 1.0, 0], fov: 50 }, { f: sh.f1, pos: [1.2, SKY + 0.6, 6], look: [1.2, SKY + 0.6, 0], fov: 50 }]);
      focusPt = [0, SKY, 0];
      overlay = all(line("2. DÜNYA SAVAŞI", 310, "#ffffff", 110), line("İNGİLİZ PİLOTLAR · GECE", 430, ACC, 80, X.span(f, sw(3) - 3, sw(3) + 5)), card("KARANLIKTA BİLE BULUYORLARDI", "Alman uçaklarını düşürüyorlardı", X.span(f, D - 6, D)));
      break;
    }
    case "radar": {
      R.radar.visible = true; R.radar.position.set(-0.6, 0, -4); R.dish.rotation.y = f / 15;
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.8, 2.2], look: [-0.4, 2.0, -4], fov: 50 }, { f: sh.f1, pos: [0.0, 1.9, 1.4], look: [-0.5, 2.1, -4], fov: 50 }]);
      focusPt = [-0.6, 2, -4];
      overlay = all(line("ASIL SIR", 310, "#ffffff", 120), line("YENİ BİR RADAR", 430, "#2aff6a", 110, X.span(f, sw(2) - 3, sw(2) + 5)), radarScreen(f, X.span(f, sh.f0 + 4, sh.f0 + 10)));
      break;
    }
    case "propaganda": {
      const W2 = sw(4) - 3; // "pilotların"
      pilot({ face: f > W2 ? "sly" : "smug", arms: "holdR" }, [0.45, 0, -1.6]);
      put(R.carrot, 0.75, 1.3, -1.35, 0, 1); R.carrot.rotation.set(0, 0, 0.3);
      put(R.paper, -0.28, 1.45, -1.3, 0.25, 0.9);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.55, 1.3], look: [0.05, 1.4, -1.5], fov: 50 }, { f: sh.f1, pos: [0.05, 1.55, 0.9], look: [0.05, 1.4, -1.5], fov: 50 }]);
      focusPt = [0.05, 1.4, -1.5];
      overlay = all(line("GİZLEMEK İÇİN", 310, "#ffffff", 115), line("HAVUÇ YALANI", 430, "#ff9a3a", 115, X.span(f, sw(6) - 3, sw(6) + 5)));
      break;
    }
    case "truth": {
      light = "day";
      const V = sw(4) - 3; // "ama"
      pilot({ face: "happy", arms: "holdR" }, [0.05, 0, -1.6]);
      put(R.carrot, 0.32, 1.35, -1.35, 0, 1.2); R.carrot.rotation.set(0, 0, 0.3);
      FX.push({ kind: "check", pos: [-0.5, 2.1, -1.5], size: 0.3 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 12)) });
      if (f > V) FX.push({ kind: "cross", pos: [0.6, 2.1, -1.5], size: 0.3 * X.back(X.span(f, V + 6, V + 14)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.05, 1.6, 1.3], look: [0.05, 1.5, -1.6], fov: 50 }, { f: sh.f1, pos: [0.05, 1.6, 1.0], look: [0.05, 1.5, -1.6], fov: 50 }]);
      focusPt = [0.05, 1.5, -1.6];
      overlay = all(line("GÖZE İYİ GELİR", 1380, "#6af08a", 96, X.span(f, sh.f0 + 4, sh.f0 + 10)), line("GECE GÖRÜŞÜ VERMEZ", 1490, "#ff6a5a", 92, X.span(f, V + 6, V + 12)));
      break;
    }
    case "you": {
      light = "day";
      pilot({ face: "think", arms: "chin" });
      FX.push({ kind: "question", pos: [0.6, 2.3, -1.6], size: 0.32 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.6, 1.2], look: [0.05, 1.5, -1.6], fov: 50 }, { f: sh.f1, pos: [0.1, 1.6, 0.9], look: [0.05, 1.5, -1.6], fov: 50 }]);
      focusPt = [0.05, 1.4, -1.6];
      overlay = all(line("SEN BU EFSANEYE", 330, "#ffffff", 110), line("İNANMIŞ MIYDIN?", 450, ACC, 115, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        light = "day";
        pilot({ face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.6, 0.9], look: [0.05, 1.5, -1.6], fov: 50 }, { f: LOOP, pos: [0.1, 1.6, 0.8], look: [0.05, 1.5, -1.6], fov: 50 }]);
        focusPt = [0.05, 1.4, -1.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10))));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.1, 1.5, -1.6];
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
