// Uzay İstasyonunu Gökyüzünde Görebilir misin? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA Spot the Station.
// PLAN:
// hook — gece tepede genç gökyüzünü gösteriyor, yıldızların arasından parlak nokta kayıyor; "UZAY İSTASYONUNU GÖKYÜZÜNDE GÖREBİLİR MİSİN?"
// star — gökyüzü yakın plan: yıldızlar titrer, istasyon sabit ışıkla kayar; "YANIP SÖNMEZ" / "HIZLA KAYAR"
// speed — uzay: Dünya'nın üstünde istasyon modeli süzülür; "28.000 KM/SA" sayaç, sonra Dünya çevresinde yörünge halkası "90 DAKİKADA 1 TUR"
// people — istasyonun içi: süzülen astronot el sallar, pencerede Dünya; sessiz arada istasyon yakın plan "ŞU AN İÇİNDE İNSANLAR VAR"
// app — tepede genç telefona bakar, ekranda geçiş saati kartı; "NE ZAMAN GEÇECEĞİNİ ÖĞREN"
// you — düşünen genç, gökyüzü; "SEN HİÇ GÖRDÜN MÜ?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 29, CTA_Y = 0.068;

const NAMES = ["hook", "star", "speed", "people", "app", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SP = 200;   // uzay sahnesi yüksekliği
const IN = 60;    // istasyon içi (x)
let R = {};

function makeISS(E) {
  const g = E.group(null, [0, -50, 0]);
  const wm = E.mat("#e8e8ea"), pm_ = E.mat("#2a4fa8", { map: canvasTex(E, 128, 256, (c, w, h) => { c.fillStyle = "#24408a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8aa8e8"; c.lineWidth = 3; for (let y = 0; y < h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke(); }) });
  E.box(6.4, 0.18, 0.22, E.mat("#b8b8bc"), [0, 0, 0], { parent: g, center: true });           // kafes
  E.cyl(0.28, 0.28, 2.4, wm, [0, -0.1, 0], { parent: g, center: true, rot: [Math.PI / 2, 0, 0], seg: 14 }); // modüller
  E.cyl(0.24, 0.24, 1.2, wm, [0, -0.1, 1.6], { parent: g, center: true, rot: [Math.PI / 2, 0, 0], seg: 14 });
  E.cyl(0.24, 0.24, 1.0, wm, [0.75, -0.1, -0.6], { parent: g, center: true, rot: [0, 0, Math.PI / 2], seg: 14 });
  for (const sx of [-1, 1]) for (const k of [2.0, 2.95]) for (const sz of [-1, 1]) E.box(0.8, 0.03, 1.9, pm_, [sx * k, 0, sz * 1.1], { parent: g, center: true });
  E.box(0.9, 0.03, 0.5, E.mat("#f0f0f0"), [0, 0.35, -0.3], { parent: g, center: true });
  return g;
}
function earthTex(E) {
  return canvasTex(E, 1024, 512, (c, w, h) => {
    c.fillStyle = "#2a6ad0"; c.fillRect(0, 0, w, h);
    const r = (s) => { let q = s; return () => ((q = (q * 1664525 + 1013904223) >>> 0) / 4294967296); }; const rn = r(11);
    c.fillStyle = "#4aa05a"; for (let i = 0; i < 14; i++) { c.beginPath(); const x = rn() * w, y = h * 0.2 + rn() * h * 0.6; for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2, rr = 40 + rn() * 70; k ? c.lineTo(x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr); } c.fill(); }
    c.fillStyle = "rgba(255,255,255,.75)"; for (let i = 0; i < 40; i++) { c.beginPath(); c.ellipse(rn() * w, rn() * h, 30 + rn() * 60, 8 + rn() * 10, 0, 0, 7); c.fill(); }
    c.fillStyle = "#f4f8ff"; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26);
  });
}

export function build(E) {
  const { S, T } = E;
  R.ground = E.ground(T.grass("#24402c"), 600, 0.25, [0, -0.02, 0]);
  R.night = E.group(null, [0, 0, 0]);
  for (let i = 0; i < 7; i++) S.tree(-9 + i * 3 + hsh(i, 1), -10 - hsh(i, 2) * 6, { type: "pine", s: 1.2 + hsh(i, 3) * 0.6, col: "#1e3a2a", parent: R.night });
  R.stars = [];
  for (let i = 0; i < 140; i++) { const m = E.sphere(0.09 + hsh(i, 4) * 0.08, E.flat("#ffffff", { fog: false }), [-28 + hsh(i, 1) * 56, 3 + hsh(i, 2) * 30, -30 - hsh(i, 3) * 4], { seg: 6 }); m.userData.noink = true; m.castShadow = false; R.stars.push(m); }
  R.dot = E.sphere(0.2, E.flat("#fffbe8", { fog: false }), [0, -50, 0], { seg: 10 }); R.dot.userData.noink = true;
  E.actor("gen", { skin: "#e8b890", shirt: "#3a6ab0", jacket: "#c0502a", pants: "#2a3040", hair: "short", hairCol: "#2a1a10", seed: 1093 });
  E.actor("astro", { skin: "#f0c8a0", shirt: "#f2f2f2", jacket: "#e8e8ea", pants: "#e0e0e4", hair: "short", hairCol: "#6a4a2a", seed: 1094 });
  // uzay
  R.earth = E.sphere(34, E.flat("#ffffff", { map: earthTex(E) }), [0, SP - 38, -14], { seg: 48 }); R.earth.userData.noink = true;
  R.spaceStars = []; for (let i = 0; i < 120; i++) { const m = E.sphere(0.12, E.flat("#ffffff", { fog: false }), [-40 + hsh(i, 6) * 80, SP - 4 + hsh(i, 7) * 40, -40 - hsh(i, 8) * 5], { seg: 5 }); m.userData.noink = true; R.spaceStars.push(m); }
  R.iss = makeISS(E);
  // istasyon içi
  R.inside = E.group(null, [IN, 0, 0]);
  S.room({ x: 0, z: -1, w: 5, d: 4, h: 3.2, wall: T.metal("#c8ccd4"), floor: T.metal("#9aa0aa"), window: false, door: false, parent: R.inside });
  for (let i = 0; i < 6; i++) { const col = ["#e04a3a", "#3ac06a", "#ffd24a", "#3a8ae0"][i % 4]; E.box(0.5, 0.35, 0.06, E.mat("#5a606a"), [-2 + i * 0.8, 2.5, -2.95], { parent: R.inside }); E.sphere(0.05, E.flat(col), [-2 + i * 0.8 + 0.12, 2.68, -2.9], { parent: R.inside, seg: 6 }); }
  R.win = E.plane(1.3, 1.3, E.flat("#ffffff", { map: canvasTex(E, 256, 256, (c, w, h) => { c.fillStyle = "#03040e"; c.fillRect(0, 0, w, h); c.fillStyle = "#2a6ad0"; c.beginPath(); c.arc(w * 0.6, h * 1.05, w * 0.7, 0, 7); c.fill(); c.fillStyle = "#4aa05a"; c.beginPath(); c.ellipse(w * 0.5, h * 0.7, 50, 22, 0.3, 0, 7); c.fill(); c.strokeStyle = "#d8dce4"; c.lineWidth = 22; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 11, 0, 7); c.stroke(); }) }), [IN + 1.3, 1.7, -2.95], { noShadow: true });
}

function reset() { hide(R.dot, R.iss); R.ground.visible = true; R.night.visible = true; R.earth.visible = false; R.spaceStars.forEach((m) => (m.visible = false)); R.stars.forEach((m) => (m.visible = true)); }
const HOOK_CAM = { pos: [1.0, 1.9, 2.6], look: [-0.2, 1.4, -3], fov: 50 };
const hookOv = (a = 1) => all(line("UZAY İSTASYONUNU", 310, "#ffffff", 100, a), line("GÖKYÜZÜNDE GÖREBİLİR MİSİN?", 425, ACC, 84, a));
const phone = (a) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 640 * k, y = 560 * k - (1 - a) * 120 * k, pw = 360 * k, ph = 560 * k; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = "#1a1d26"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(x, y, pw, ph, 40 * k); g.fill(); g.stroke();
  g.fillStyle = "#0c1840"; g.beginPath(); g.roundRect(x + 22 * k, y + 40 * k, pw - 44 * k, ph - 80 * k, 18 * k); g.fill();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = FONT(900, 34 * k); g.fillText("İSTASYON GEÇİŞİ", x + pw / 2, y + 110 * k);
  g.fillStyle = ACC; g.font = FONT(900, 92 * k); g.fillText("19:42", x + pw / 2, y + 230 * k);
  g.fillStyle = "#cfe0ff"; g.font = FONT(800, 36 * k); g.fillText("BU AKŞAM", x + pw / 2, y + 310 * k);
  g.strokeStyle = "#5a8aff"; g.lineWidth = 6 * k; g.beginPath(); g.arc(x + pw / 2, y + 440 * k, 80 * k, Math.PI, 0); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x + pw / 2 + 80 * k * Math.cos(Math.PI * 1.3), y + 440 * k + 80 * k * Math.sin(Math.PI * 1.3), 12 * k, 0, 7); g.fill(); g.restore();
};

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = NIGHTX(E.X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  const twinkle = (t) => R.stars.forEach((m, i) => m.scale.setScalar(0.6 + 0.6 * Math.abs(Math.sin(t / 5 + i * 1.7))));
  const hookScene = (t, stz) => {
    A.push({ id: "gen", pos: [0, 0, -1.6], st: stz(1093, { face: "wow", arms: "point" }) });
    put(R.dot, -6 + 12 * pm(t / 210), 4.6 + 2.2 * pm(t / 210), -20, 0, 1.2);
    FX.push({ kind: "sparkle", t: pm(t / 30), pos: [R.dot.position.x, R.dot.position.y, -19.8], size: 1.6 });
    twinkle(t);
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.9, 1.9, 2.3], look: [-0.2, 1.4, -3], fov: 50 }], { creep: 0 });
      focusPt = [0, 1.8, -1.6];
      overlay = all(hookOv(1), card("ÇIPLAK GÖZLE", "Teleskop gerekmez", X.span(f, WF(E, 2) - 3, WF(E, 2) + 6)));
      break;
    }
    case "star": {
      const t = X.span(f, sh.f0, sh.f1);
      twinkle(f);
      put(R.dot, -5 + 10 * t, 10 + 3 * t, -24, 0, 1.4);
      FX.push({ kind: "sparkle", t: pm(f / 30), pos: [R.dot.position.x, R.dot.position.y, -23.8], size: 1.8 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.6, 2], look: [-1.5, 9.5, -24], fov: 50 }, { f: sh.f1, pos: [0, 1.6, 2], look: [4.0, 12.5, -24], fov: 50 }], { creep: 0.02 });
      overlay = all(line("YANIP SÖNMEZ", 310, "#ffffff", 120, X.span(f, sh.f0 + 2, sh.f0 + 8)), line("HIZLA KAYAR", 1400, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "speed": {
      R.ground.visible = false; R.night.visible = false; R.stars.forEach((m) => (m.visible = false)); R.earth.visible = true; R.spaceStars.forEach((m) => (m.visible = true));
      light = SPACEX(X);
      const T26 = sw(11) - 3; // "doksan"
      R.earth.rotation.y = f / 400;
      put(R.iss, 0, SP + 0.6, -2, 0.5 + f / 300, 1); R.iss.rotation.z = 0.15;
      if (f < T26) cam = E.camAt(f, [{ f: sh.f0, pos: [1.5, SP + 4.5, 10], look: [0, SP - 0.4, -2], fov: 50 }, { f: T26, pos: [-1.2, SP + 3.2, 8.0], look: [0, SP - 0.4, -2], fov: 50 }]);
      else cam = E.camAt(f, [{ f: T26, pos: [0, SP + 30, 70], look: [0, SP - 30, -14], fov: 50 }, { f: sh.f1, pos: [0, SP + 34, 80], look: [0, SP - 32, -14], fov: 50 }]);
      const sp = Math.round(28000 * X.smooth(X.span(f, sw(2) - 3, sw(5)))).toLocaleString("tr-TR");
      overlay = all(f < T26 ? bigNum(sp, 330, ACC, 150, X.span(f, sw(2) - 4, sw(2))) : null, f < T26 ? line("KM / SAAT", 460, "#ffffff", 90, X.span(f, sw(2) - 4, sw(2))) : null,
        f >= T26 ? line("90 DAKİKADA", 310, ACC, 120, X.span(f, T26, T26 + 6)) : null, f >= T26 ? line("DÜNYA'YI 1 TUR", 430, "#ffffff", 96, X.span(f, T26, T26 + 6)) : null,
        f >= T26 ? orbit(X.span(f, T26, sh.f1)) : null);
      break;
    }
    case "people": {
      const S2 = sw(4) + 25; // cümle bitti → sessiz arada dış plan
      if (f < S2) {
        light = "day"; R.ground.visible = false; R.night.visible = false;
        A.push({ id: "astro", pos: [IN - 0.2, 0.5 + 0.12 * Math.sin(f / 14), -1.4], st: st(1094, { face: "happy", arms: "wave", phase: f / 12, legs: "walk" }), roll: 0.12 * Math.sin(f / 20), blob: false });
        cam = E.camAt(f, [{ f: sh.f0, pos: [IN + 0.3, 1.9, 3.4], look: [IN + 0.2, 1.3, -1.6], fov: 50 }, { f: S2, pos: [IN + 0.3, 1.9, 3.0], look: [IN + 0.2, 1.3, -1.6], fov: 50 }]);
        focusPt = [IN, 1.6, -1.4];
        overlay = all(line("İÇİNDE ŞU ANDA", 310, "#ffffff", 110, X.span(f, sh.f0 + 2, sh.f0 + 8)), line("İNSANLAR VAR", 430, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)));
      } else {
        R.ground.visible = false; R.night.visible = false; R.stars.forEach((m) => (m.visible = false)); R.earth.visible = true; R.spaceStars.forEach((m) => (m.visible = true));
        light = SPACEX(X); R.earth.rotation.y = f / 400;
        put(R.iss, 0, SP + 0.6, -2, 0.5 + f / 300, 1); R.iss.rotation.z = 0.15;
        cam = E.camAt(f, [{ f: S2, pos: [4.5, SP + 2.4, 6.0], look: [0, SP - 0.2, -2], fov: 50 }, { f: sh.f1, pos: [5.2, SP + 1.6, 4.0], look: [0, SP - 0.2, -2], fov: 50 }]);
        overlay = all(line("7/24 YAŞAM", 310, "#ffffff", 110, X.span(f, S2, S2 + 6)), card("YÖRÜNGEDEKİ EV", "Uyku, iş, deney: hepsi orada", X.span(f, S2 + 6, S2 + 12)));
      }
      break;
    }
    case "app": {
      A.push({ id: "gen", pos: [-0.35, 0, -1.6], st: st(1093, { face: "happy", arms: "holdR", prop: { kind: "phone" } }) });
      twinkle(f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.1, 1.9, 2.6], look: [0, 1.4, -3], fov: 50 }, { f: sh.f1, pos: [0.1, 1.9, 2.2], look: [0, 1.4, -3], fov: 50 }]);
      focusPt = [0.3, 1.6, -1.6];
      overlay = all(line("NE ZAMAN GEÇECEĞİNİ", 310, "#ffffff", 92, X.span(f, sh.f0 + 2, sh.f0 + 8)), line("TELEFONDAN ÖĞREN", 425, ACC, 100, X.span(f, sw(1) - 3, sw(1) + 5)), phone(X.back(X.span(f, sw(1), sw(1) + 12))));
      break;
    }
    case "you": {
      A.push({ id: "gen", pos: [0, 0, -1.6], st: st(1093, { face: "think", arms: "chin" }) });
      twinkle(f); put(R.dot, -3 + 4 * X.span(f, sh.f0, sh.f1), 4.5, -20, 0, 1.2);
      FX.push({ kind: "question", pos: [0.6, 2.4, -1.6], size: 0.36 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 1.9, 2.6], look: [0, 1.4, -3], fov: 50 }, { f: sh.f1, pos: [0.35, 1.9, 2.2], look: [0, 1.4, -3], fov: 50 }]);
      focusPt = [0, 1.7, -1.6];
      overlay = all(line("SEN HİÇ", 310, "#ffffff", 120), line("GÖRDÜN MÜ?", 435, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "gen", pos: [0, 0, -1.6], st: st(1093, { face: "smileOpen", arms: "wave", phase: f / 12 }) });
        twinkle(f);
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.35, 1.9, 2.2], look: [0, 1.4, -3], fov: 50 }, { f: LOOP, pos: [0.8, 1.9, 2.5], look: [-0.2, 1.4, -3], fov: 50 }]);
        focusPt = [0, 1.7, -1.6];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 380));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(f - END + 1, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1.8, -1.6];
        overlay = all(tint("#ffffff", 0.5 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// yörünge halkası (2D, Dünya'nın çevresinde)
const orbit = (p) => (g, w) => {
  if (p <= 0.01) return; const k = w / 1080, cx = 540 * k, cy = 1060 * k, rx = 470 * k, ry = 150 * k; g.save();
  g.strokeStyle = "rgba(255,210,74,.9)"; g.lineWidth = 8 * k; g.setLineDash([24 * k, 16 * k]); g.beginPath(); g.ellipse(cx, cy, rx, ry, -0.2, 0, 7); g.stroke(); g.setLineDash([]);
  const a = -Math.PI / 2 + p * Math.PI * 2; const x = cx + rx * Math.cos(a) * Math.cos(-0.2) - ry * Math.sin(a) * Math.sin(-0.2), y = cy + rx * Math.cos(a) * Math.sin(-0.2) + ry * Math.sin(a) * Math.cos(-0.2);
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 5 * k; g.beginPath(); g.arc(x, y, 20 * k, 0, 7); g.fill(); g.stroke(); g.restore();
};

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
