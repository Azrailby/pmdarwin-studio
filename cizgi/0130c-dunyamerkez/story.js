// Dünya'nın Merkezine Bir Taş Atsan Ne Olur? — PMDARWIN (Barış anlatıcı sesi). Kaynak: Klotz, American Journal of Physics 2015.
// PLAN:
// hook — uzayda kesitli Dünya; kuzey kutbundaki tünel ağzında kâşif çocuk, taşı tünele bırakır; soru kartı
// speed — geniş kesit: taş merkeze doğru hızlanarak düşer, HIZ ölçeri dolar; sessiz arada merkezden geçiş yakın planı 'MERKEZ'
// slow — taş yavaşlar, öbür uçta durur ('DURUR!'), geri düşer (yukarı ok)
// forever — sürtünmesiz: taş iki uç arasında gidip gelir, '∞ SONSUZA KADAR'
// stuck — sürtünmeyle salınım küçülür, taş merkezde asılı kalır 'MERKEZDE ASILI!'
// time — taş bir uçtan öbürüne düşerken sayaç 0→42 DAKİKA
// you — tünel ağzında aşağı bakan düşünceli çocuk 'SEN O TÜNELE BAKMAK İSTER MİYDİN?'
// cta — çocuk el sallar 'YORUMLARA YAZ!'; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 22, CTA_Y = 0.068;

const NAMES = ["hook", "speed", "slow", "forever", "stuck", "time", "you", "cta"];
const INKC = "#0e1020", ACC = "#ffd24a", CARDBG = "rgba(10,12,30,.88)", SUBC = "#e4e8ff";
const SY = 200, ER = 3; // Dünya merkezi yüksekliği, yarıçap
const BAD = "#e04a3a", OK = "#3ac46a";
let R = {};

function earthTex(E) {
  return canvasTex(E, 512, 256, (g, w, h) => { g.fillStyle = "#2a6ad0"; g.fillRect(0, 0, w, h); g.fillStyle = "#4aa05a";
    for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(hsh(i, 1) * w, (0.2 + hsh(i, 2) * 0.6) * h, 30 + hsh(i, 3) * 60, 20 + hsh(i, 4) * 40, hsh(i, 5) * 3, 0, 7); g.fill(); }
    g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); });
}
function layerTex(E) {
  return canvasTex(E, 1024, 1024, (g, w, h) => {
    const c = w / 2, ring = (r, a, b) => { const gr = g.createRadialGradient(c, c, 0, c, c, r * c); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.beginPath(); g.arc(c, c, r * c, 0, 7); g.fill(); g.strokeStyle = "rgba(20,10,10,.55)"; g.lineWidth = 5; g.stroke(); };
    g.clearRect(0, 0, w, h);
    ring(1.0, "#8a6a4a", "#6a4a32"); ring(0.965, "#e8783a", "#b8402a"); ring(0.55, "#ffc04a", "#f08a2a"); ring(0.2, "#fff6c0", "#ffd84a");
    // tünel
    const tw = 0.07 * c; g.fillStyle = "#1a1424"; g.fillRect(c - tw, 0, tw * 2, h); g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(c - tw, 0, 6, h); g.fillRect(c + tw - 6, 0, 6, h);
    g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 3; for (let y = 20; y < h; y += 46) { g.beginPath(); g.moveTo(c - tw, y); g.lineTo(c + tw, y); g.stroke(); }
  });
}

export function build(E) {
  const { THREE, T } = E;
  // yıldızlar
  for (let i = 0; i < 120; i++) { const m = E.sphere(0.12 + hsh(i, 3) * 0.12, E.flat("#ffffff", { fog: false }), [-70 + hsh(i, 1) * 140, SY - 60 + hsh(i, 2) * 120, -60 - hsh(i, 4) * 30], { seg: 6 }); m.userData.noink = true; m.castShadow = false; }
  // Dünya: arka yarım küre + kesit diski
  const back = new THREE.Mesh(new THREE.SphereGeometry(ER, 48, 24, Math.PI, Math.PI), E.mat("#ffffff", { map: earthTex(E) })); back.position.set(0, SY, 0); E.add(back); back.castShadow = false;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(ER, 72), E.flat("#ffffff", { map: layerTex(E), transparent: true })); disc.material.alphaTest = 0.5; disc.position.set(0, SY, 0.005); E.add(disc); disc.castShadow = false;
  // kutup kapakları: çimenli zemin parçaları (ortada tünel ağzı)
  const GM = E.mat("#6ab04a", { map: T.grass("#6ab04a") }), DM = E.mat("#8a6a4a", { map: T.dirt("#8a6a4a") });
  for (const sy of [1, -1]) for (const s of [-1, 1]) E.box(0.95, 0.14, 0.9, sy > 0 ? [DM, DM, GM, DM, DM, DM] : [DM, DM, DM, GM, DM, DM], [s * 0.67, SY + sy * (ER - 0.06), 0.25], { center: true });
  for (const sy of [1, -1]) E.cyl(0.21, 0.21, 0.02, E.mat("#120c18"), [0, SY + sy * (ER + 0.02), 0.25], { seg: 20, center: true });
  // taş + iz
  R.stone = E.sphere(0.12, E.mat("#8a8a90", { map: T.stone("#8a8a90") }), [0, -50, 0], { seg: 14 });
  R.trail = []; for (let i = 0; i < 5; i++) { const m = E.sphere(0.1, E.flat("#ffe6a0", { transparent: true, opacity: 0.5 - i * 0.08 }), [0, -50, 0], { seg: 8 }); m.userData.noink = true; m.castShadow = false; R.trail.push(m); }
  E.actor("kasif", { build: "kid", skin: "#e9c3a0", shirt: "#2a8ac8", pants: "#4a3a2a", hair: "short", hairCol: "#2a1a10", seed: 1304 }, { h: 1.0 });
}

function reset() { hide(R.stone); R.trail.forEach((m) => hide(m)); }
const LIGHT = (X) => ({ ...X.LIGHTS.day, sun: "#fff4e0", sunI: 1.5, az: -40, el: 35, sky: "#8890c0", ground: "#202030", hemiI: 0.9, amb: 0.3, top: "#02030a", bot: "#0c1030", fog: "#02030a", fogNear: 400, fogFar: 900, card: "#ffffff", sat: 1.1, warm: 0, con: 1.06, vig: 0.42 });
const TOP = SY + ER; // tünel ağzı (kuzey)
const HOOK_CAM = { pos: [0.25, TOP + 0.4, 3.3], look: [-0.12, TOP - 0.1, 0], fov: 46 };
const WIDE = (dz = 0) => ({ pos: [3.2, SY + 1.4, 13.2 - dz], look: [0, SY + 1.0, 0], fov: 46 });
const hookOv = (a = 1) => hookQ("DÜNYA'NIN MERKEZİNE", "BİR TAŞ ATSAN NE OLUR?", a);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X; const sh = shotAt(f), A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = LIGHT(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = [0, SY, 0];
  reset();
  const kid = (o = {}, ff = f) => A.push({ id: "kasif", pos: [-0.38, TOP + 0.01, 0.3], blob: false, st: { blink: Math.abs(ff) < 3 ? 0 : E.blink(ff, 1304), ...E.idle(ff, 1304), face: "wow", arms: "point", ...o } });
  // taş: y (merkeze göre), ölçek, iz yönü
  let lastY = null;
  const stone = (y, s = 1, vy = 0) => { put(R.stone, 0, SY + y, 0.3, 0, s); if (Math.abs(vy) > 0.01) R.trail.forEach((m, i) => put(m, 0, SY + y - Math.sign(vy) * (i + 1) * 0.09 * s * Math.min(1.6, Math.abs(vy) * 4), 0.28, 0, s * (0.9 - i * 0.14))); };
  const hookScene = (ff) => {
    const t = Math.max(0, ff - 8) / 30, y = ER + 0.42 - 2.2 * t * t;
    stone(y, 1, t > 0 ? -1 : 0);
    kid({ face: t > 0.2 ? "shock" : "wow", arms: "point", lean: 8 }, ff);
    FX.push({ kind: "question", pos: [0.55, TOP + 0.7, 0.3], size: 0.35, t: 0 });
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.22, TOP + 0.35, 2.9], look: [-0.12, TOP - 0.1, 0], fov: 46 }], { creep: 0 });
      focusPt = [0, TOP, 0];
      overlay = all(hookOv(), note("DİPSİZ TÜNEL!", 1, 540, 1440, "#ffffff", BAD));
      break;
    }
    case "speed": {
      const C = sw(3) + 22; // merkez yakın planı (sessiz ara)
      if (f < C) {
        const p = X.span(f, sh.f0 + 2, C), y = ER * Math.cos(p * Math.PI / 2), v = Math.sin(p * Math.PI / 2);
        stone(y, 2.2, -v);
        cam = E.camAt(f, [{ f: sh.f0, ...WIDE(-1) }, { f: C, ...WIDE(1) }]);
        overlay = all(line("MERKEZE KADAR", 300, "#ffffff", 110), line("HIZLANIR!", 415, ACC, 130, X.span(f, sw(3) - 3, sw(3) + 5)), meter("HIZ", v * 0.98, 1, "↑ ARTIYOR", ["#3ad06a", "#ffc23a", "#ff4a3a"]));
      } else {
        const p = X.span(f, C, sh.f1 + 8), y = 0.5 - 0.8 * p;
        stone(y, 1.2, -1);
        cam = E.camAt(f, [{ f: C, pos: [0.9, SY + 0.4, 3.4], look: [0, SY, 0], fov: 46 }, { f: sh.f1, pos: [-0.6, SY + 0.2, 3.0], look: [0, SY, 0], fov: 46 }]);
        flash = 0.25 * (1 - Math.min(1, Math.abs(y) * 3));
        overlay = all(line("MERKEZ", 300, ACC, 130), note("EN HIZLI NOKTA", X.back(X.span(f, C + 8, C + 16)), 540, 1440, "#ffffff", BAD));
      }
      break;
    }
    case "slow": {
      const Tm = sw(3) - 2, Du = sw(6) - 3, Gd = sw(8) - 3; // tam, durur, geri
      let y;
      if (f < Tm) { const p = X.span(f, sh.f0, Tm); y = -0.3 - (ER - 0.3) * Math.sin(p * Math.PI / 2); }
      else if (f < Gd) y = -ER;
      else { const t = (f - Gd) / 30; y = -ER + 1.1 * t * t; }
      const lv = f < Tm ? 1 - X.span(f, sh.f0, Tm) : 0;
      stone(y, 1.4, f < Tm ? -lv : f >= Gd ? 1 : 0);
      if (f < Tm) {
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY - 0.6, 6.2], look: [0, SY - 1.2, 0], fov: 46 }, { f: Tm, pos: [0, SY - 2.0, 4.4], look: [0, SY - 2.4, 0], fov: 46 }]);
        overlay = all(line("MERKEZİ GEÇİNCE", 300, "#ffffff", 110), line("YAVAŞLAR", 415, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 5)), meter("HIZ", lv * 0.98, 1, "↓ AZALIYOR", ["#3ad06a", "#ffc23a", "#ff4a3a"]));
      } else {
        cam = E.camAt(f, [{ f: Tm, pos: [0.5, SY - ER - 0.2, 2.9], look: [0, SY - ER + 0.35, 0], fov: 46 }, { f: sh.f1, pos: [0.4, SY - ER - 0.1, 3.3], look: [0, SY - ER + 0.55, 0], fov: 46 }]);
        focusPt = [0, SY - ER, 0];
        overlay = all(line("ÖBÜR UÇTA", 300, "#ffffff", 120), stampTxt("DURUR!", 450, BAD, 130, X.span(f, Du, Du + 7), -0.08), line("GERİ DÜŞER", 1440, ACC, 100, X.span(f, Gd, Gd + 5)), arrow2d(880, 1000, 880, 640, ACC, X.span(f, Gd, Gd + 8), 22));
      }
      break;
    }
    case "forever": {
      const So = sw(7) - 3; // sonsuza
      const ph = (f - sh.f0) / 34 * Math.PI;
      stone(ER * Math.cos(ph), 2.2, -Math.sin(ph));
      cam = E.camAt(f, [{ f: sh.f0, ...WIDE(0) }, { f: sh.f1, ...WIDE(1.5) }]);
      overlay = all(line("SÜRTÜNME OLMASAYDI", 300, "#ffffff", 96), line("SONSUZA KADAR", 415, ACC, 120, X.span(f, So, So + 6)), bigNum("∞", 1440, "#ffffff", 200, X.back(X.span(f, So, So + 8))),
        arrow2d(180, 720, 180, 1100, "#bfe6ff", X.span(f, sh.f0 + 10, sh.f0 + 20), 18), arrow2d(180, 1100, 180, 720, "#bfe6ff", X.span(f, sh.f0 + 20, sh.f0 + 30), 18));
      break;
    }
    case "stuck": {
      const t = (f - sh.f0) / 30, amp = ER * Math.exp(-t * 1.6);
      const y = amp * Math.cos(t * Math.PI * 2.2) + 0.03 * Math.sin(f * 0.15);
      stone(y, 2.0 - 0.8 * X.span(f, sw(3), sh.f1), amp > 0.4 ? -Math.sin(t * Math.PI * 2.2) : 0);
      cam = E.camAt(f, [{ f: sh.f0, ...WIDE(0) }, { f: sw(3), ...WIDE(1) }, { f: sh.f1, pos: [0.3, SY + 0.35, 3.2], look: [0, SY, 0], fov: 46 }]);
      flash = 0.12 * X.span(f, sw(4), sw(4) + 6) * (1 - X.span(f, sw(4) + 6, sw(4) + 16));
      overlay = all(line("SÜRTÜNMEYLE", 300, "#ffffff", 120), line("MERKEZDE", 415, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)), note("ASILI KALIR!", X.back(X.span(f, sw(4), sw(4) + 8)), 540, 1440, "#ffffff", "#1a4a8a"));
      break;
    }
    case "time": {
      const p = X.span(f, sh.f0 + 4, sw(7)), y = ER * Math.cos(p * Math.PI);
      stone(y, 2.2, -Math.sin(p * Math.PI));
      cam = E.camAt(f, [{ f: sh.f0, ...WIDE(1) }, { f: sh.f1, ...WIDE(0) }]);
      const m = Math.round(42 * X.smooth(p));
      overlay = all(line("HAYALİ YOLCULUK", 300, "#ffffff", 110), bigNum((m >= 42 ? "≈ " : "") + m + " DAKİKA", 1440, ACC, 130, X.span(f, sh.f0, sh.f0 + 6)));
      break;
    }
    case "you": {
      kid({ face: "think", arms: "chin" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, TOP + 0.4, 2.9], look: [-0.15, TOP + 0.2, 0], fov: 46 }, { f: sh.f1, pos: [0.2, TOP + 0.4, 2.6], look: [-0.15, TOP + 0.2, 0], fov: 46 }]);
      focusPt = [0, TOP, 0];
      const Q = sw(5);
      overlay = all(line("SEN O TÜNELE", 300, "#ffffff", 110), line("BAKMAK İSTER MİYDİN?", 415, ACC, 100, X.span(f, sw(3) - 3, sw(3) + 5)),
        note("EVET!", X.back(X.span(f, Q, Q + 8)), 300, 1440, "#ffffff", "#1a6a3a"), note("ASLA!", X.back(X.span(f, Q + 8, Q + 16)), 780, 1440, "#ffffff", BAD));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        kid({ face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, TOP + 0.4, 2.6], look: [-0.15, TOP + 0.2, 0], fov: 46 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [0, TOP, 0];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 600, 400));
      } else {
        hookScene(f - END);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, TOP, 0];
        overlay = all(tint("#e8ecff", 0.35 * (1 - back)), hookOv(back), note("DİPSİZ TÜNEL!", back, 540, 1440, "#ffffff", BAD));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
// ---------- kit: ortak sahne yardımcıları (Ocak 2027 serisi) ----------
const pm = (x) => ((x % 1) + 1) % 1;
const hsh = (i, k) => pm(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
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
