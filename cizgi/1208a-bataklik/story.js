// Bataklık kumu — PMDARWIN (Barış anlatıcı sesi). Kaynak: Bonn ve ark., Nature 2005. Efsane → gerçek.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "q", "no", "dense", "body", "waist", "danger", "suction", "final"];
const INKC = "#1a140a", ACC = "#ffcf4a", CARDBG = "rgba(30,24,12,.88)", SUBC = "#f0e4c8";
const DX = 40, OX = -40;
let R = {};

function makeScale(E) {
  const g = E.group(null, [0, -50, 0]), Mt = E.mat("#6a6a72"), Br = E.mat("#c89a3a");
  E.cyl(0.5, 0.6, 0.15, Mt, [0, 0, 0], { parent: g, seg: 20 });
  E.cyl(0.06, 0.06, 1.8, Mt, [0, 0.15, 0], { parent: g, seg: 10 });
  const beam = E.group(g, [0, 1.95, 0]); g.userData.beam = beam;
  E.box(2.4, 0.08, 0.12, Br, [0, 0, 0], { parent: beam, center: true });
  g.userData.pans = [];
  for (const s of [-1, 1]) {
    const hang = E.group(beam, [s * 1.1, 0, 0]);
    E.cyl(0.012, 0.012, 0.7, Mt, [0, -0.7, 0], { parent: hang, seg: 6 });
    E.cyl(0.38, 0.3, 0.06, Br, [0, -0.75, 0], { parent: hang, seg: 18 });
    const cube = E.box(0.42, 0.42, 0.42, E.mat(s < 0 ? "#4a9ae0" : "#9a7a4a", s > 0 ? { map: E.T.dirt("#9a7a4a") } : {}), [0, -0.48, 0], { parent: hang, center: true });
    g.userData.pans.push({ hang, cube });
  }
  return g;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#4f6a32"), 600, 0.25, [0, -0.02, 0]);
  S.hills({ z: -80, col: "#3f5a2a" }); S.clouds({ y: 30 });
  // bataklık çukuru
  R.pit = E.cyl(3.2, 3.2, 0.03, E.mat("#ffffff", { map: T.dirt("#8a6a3e") }), [0, 0.0, -0.6], { seg: 40 }); R.pit.castShadow = false;
  E.cyl(3.3, 3.3, 0.02, E.mat("#5a4426"), [0, -0.005, -0.6], { seg: 40 }).castShadow = false;
  const tp = [[-3.6, -3.2], [3.8, -3.6], [-4.8, -6.5], [4.6, -7], [-2.2, -7.8], [1.8, -8.5], [-5.6, -1], [5.4, -0.8]];
  tp.forEach(([x, z], i) => S.tree(x, z, { s: 1.3 + (i % 3) * 0.25, col: ["#3f6a2a", "#4a7a30", "#355a24"][i % 3] }));
  for (let i = 0; i < 7; i++) S.bush(-4 + i * 1.35, -4.6 - (i % 2) * 0.8, 0.7, "#3a5a26");
  for (let i = 0; i < 6; i++) E.cyl(0.03, 0.03, 0.9 + (i % 3) * 0.3, E.mat("#6a7a3a"), [-3 + i * 1.2, 0, -3.4 + (i % 2) * 0.4], { seg: 5 });
  // terazi alanı
  R.scale = makeScale(E);
  E.box(3.2, 0.9, 1.4, E.mat("#8a6a4a", { map: T.planks("#8a6a4a") }), [DX, 0, -0.4], {});
  // havuz (su)
  const wt = T.water("#3f8fd0").clone(); wt.needsUpdate = true; wt.repeat.set(4, 4); R.wt = wt;
  E.plane(14, 14, E.mat("#ffffff", { map: wt }), [OX, 0.04, -2], { rot: [-Math.PI / 2, 0, 0] }).castShadow = false;
  E.actor("sen", { skin: "#f2cfae", shirt: "#e0783a", pants: "#4a5a7a", shoes: "#3a2a1a", hair: "short", hairCol: "#3a2414", hat: "fedora", hatCol: "#8a6a3a", seed: 31 });
}

function reset() { hide(R.scale); }

const HOOK_CAM = { pos: [0.3, 1.0, 2.9], look: [0, 0.62, -0.6], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0, -1.18 + 0.03 * Math.sin(lf / 9), -0.4], blob: false, st: { face: "scared", arms: "up", look: 0, blink: 0, bob: 0, tilt: 0.05 * Math.sin(lf / 7), headTilt: 0, sweat: 1 } });
  FX.push({ kind: "dust", pos: [0, 0.05, -0.2], size: 1.0, t: ((lf % 30) + 30) % 30 / 30 });
}
const film = (a = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(60,40,10,.12)"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#0a0a0a"; g.fillRect(0, 0, 36 * k, h); g.fillRect(w - 36 * k, 0, 36 * k, h); g.fillStyle = "#f4efe2"; for (let y = 20; y < 1920; y += 70) { g.fillRect(9 * k, y * k, 18 * k, 34 * k); g.fillRect(w - 27 * k, y * k, 18 * k, 34 * k); }
  g.font = FONT(900, 40 * k); g.textAlign = "left"; g.fillStyle = "#f4efe2"; g.fillText("FİLM SAHNESİ", 60 * k, 1500 * k); g.restore(); };
const tag = (txt, x, y, col, a = 1) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.font = FONT(900, 60 * k); g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(txt).width; g.fillStyle = col; g.strokeStyle = INKC; g.lineWidth = 7 * k; g.beginPath(); g.roundRect(x * k - tw / 2 - 26 * k, y * k - 44 * k, tw + 52 * k, 88 * k, 20 * k); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.fillText(txt, x * k, y * k + 3 * k); g.restore(); };
// kesit şeması: bacak + kumu sıkıştıran oklar
const section = (a, pull, t) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a;
  const x0 = 140 * k, y0 = 560 * k, W = 800 * k, H = 760 * k;
  g.fillStyle = "rgba(10,8,4,.55)"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#c9a56a"; g.strokeStyle = INKC; g.lineWidth = 8 * k; g.beginPath(); g.roundRect(x0, y0, W, H, 30 * k); g.fill(); g.stroke();
  g.fillStyle = "#8ab8e0"; g.fillRect(x0 + 4 * k, y0 + 4 * k, W - 8 * k, 70 * k);
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 3 ? "#a8844a" : "#e0c48a"; g.beginPath(); g.arc(x0 + 20 * k + r() * (W - 40 * k), y0 + 90 * k + r() * (H - 110 * k), (4 + r() * 6) * k, 0, 7); g.fill(); }
  const lx = w / 2, ly = y0 - 80 * k - pull * 40 * k;
  g.fillStyle = "#4a5a7a"; g.beginPath(); g.roundRect(lx - 60 * k, ly, 120 * k, 620 * k, 40 * k); g.fill(); g.stroke();
  g.fillStyle = "#3a2a1a"; g.beginPath(); g.roundRect(lx - 70 * k, ly + 560 * k, 170 * k, 80 * k, 30 * k); g.fill(); g.stroke();
  g.fillStyle = "#e03a2a"; g.strokeStyle = "#e03a2a"; g.lineWidth = 14 * k;
  for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) { const yy = y0 + (220 + i * 170) * k, off = (40 + 30 * Math.sin(t * 0.3 + i)) * k, xa = lx + sd * (300 * k + off), xb = lx + sd * (110 * k);
    g.beginPath(); g.moveTo(xa, yy); g.lineTo(xb + sd * 30 * k, yy); g.stroke(); g.beginPath(); g.moveTo(xb, yy); g.lineTo(xb + sd * 44 * k, yy - 26 * k); g.lineTo(xb + sd * 44 * k, yy + 26 * k); g.fill(); }
  g.fillStyle = "#ffffff"; g.strokeStyle = INKC; g.lineWidth = 10 * k; g.font = FONT(900, 70 * k); g.textAlign = "center";
  g.lineJoin = "round"; g.strokeText("↑ ÇEK", lx + 260 * k, ly + 40 * k); g.fillText("↑ ÇEK", lx + 260 * k, ly + 40 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.wt.offset.set(f * 0.0015, f * 0.001);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.28, 0.95, 2.5], look: [0, 0.62, -0.6], fov: 46 }], { creep: 0 });
      light = "golden"; focusPt = [0, 0, -0.4];
      overlay = all(film(), hookQ("BATAKLIK KUMU", "SENİ YUTAR MI?"));
      break;
    }
    case "q": {
      A.push({ id: "sen", pos: [0, -1.1, -0.4], blob: false, st: st(31, { face: "think", arms: "up", look: 0.3 }) });
      FX.push({ kind: "question", pos: [0.55, 1.15, -0.3], size: 0.45 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 14)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.0, 2.6], look: [0, 0.6, -0.6], fov: 46 }, { f: sh.f1, pos: [0.4, 1.0, 2.2], look: [0, 0.6, -0.6], fov: 46 }]);
      focusPt = [0, 0, -0.4];
      overlay = all(line("GERÇEKTE?", 330, ACC, 130));
      break;
    }
    case "no": {
      const up = X.smooth(X.span(f, sh.f0 + 10, sh.f0 + 40));
      A.push({ id: "sen", pos: [0, -1.1 + 0.25 * up, -0.4], blob: false, st: st(31, { face: up > 0.5 ? "happy" : "wow", arms: up > 0.5 ? "hip" : "up" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.2, 3.6], look: [0, 0.6, -0.6], fov: 46 }, { f: sh.f1, pos: [0.3, 1.5, 4.6], look: [0, 0.6, -0.6], fov: 46 }]);
      focusPt = [0, 0, -0.4];
      overlay = all(film(1 - X.span(f, sh.f0, sh.f0 + 8)), line("HAYIR!", 330, "#ffffff", 150, X.span(f, sh.f0, sh.f0 + 5)), stampTxt("EFSANE", 560, "#d02a2a", 140, X.span(f, sh.f0 + 8, sh.f0 + 16)));
      break;
    }
    case "dense": {
      const tilt = 0.28 * X.smooth(X.span(f, sw(3), sw(6)));
      put(R.scale, DX, 0.9, -0.4, 0, 1);
      R.scale.userData.beam.rotation.z = -tilt; R.scale.userData.pans.forEach((p) => (p.hang.rotation.z = tilt));
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX - 0.8, 2.3, 7.2], look: [DX, 1.85, -0.4], fov: 46 }, { f: sh.f1, pos: [DX + 0.6, 2.2, 6.6], look: [DX, 1.85, -0.4], fov: 46 }]);
      focusPt = [DX, 0, -0.4]; light = "interior";
      overlay = all(line("2 KAT YOĞUN", 330, ACC, 130, X.span(f, sw(4) - 3, sw(4) + 5)), tag("SU", 300, 620, "#3a7ac0", X.span(f, sh.f0, sh.f0 + 8)), tag("KUM ~2×", 790, 760, "#8a6a3a", X.span(f, sw(3) - 2, sw(3) + 6)),
        card("Aynı hacim", "bataklık kumu sudan yaklaşık 2 kat ağır"));
      break;
    }
    case "body": {
      A.push({ id: "sen", pos: [OX, -0.95 + 0.05 * Math.sin(f / 12), -1], blob: false, st: st(31, { face: "happy", arms: [[100, 10], [100, 10]], look: 0 }) });
      FX.push({ kind: "sparkle", pos: [OX + 0.6, 0.9, -0.9], size: 0.3, t: (f % 24) / 24 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [OX + 0.4, 1.3, 2.6], look: [OX, 0.6, -1], fov: 46 }, { f: sh.f1, pos: [OX + 0.2, 1.2, 2.2], look: [OX, 0.6, -1], fov: 46 }]);
      focusPt = [OX, 0, -1];
      overlay = all(line("VÜCUT SUDAN", 330, "#ffffff", 110), line("BİRAZ HAFİF", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 5)), card("Su: yüzersin", "akciğerlerdeki hava da kaldırır"));
      break;
    }
    case "waist": {
      const sink = X.smooth(X.span(f, sh.f0, sw(5)));
      A.push({ id: "sen", pos: [0, -0.3 - 0.62 * sink, -0.4], blob: false, st: st(31, { face: sink > 0.9 ? "nervous" : "scared", arms: "up" }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.6, 1.0, 3.6], look: [0, 0.6, -0.4], fov: 46 }, { f: sh.f1, pos: [1.3, 0.9, 3.2], look: [0, 0.6, -0.4], fov: 46 }]);
      focusPt = [0, 0, -0.4];
      overlay = all(line("EN FAZLA", 330, "#ffffff", 110), line("BELİNE KADAR", 450, ACC, 120, X.span(f, sw(4) - 3, sw(4) + 5)), card("Yoğun kum seni yüzdürür", "tamamen batmazsın"));
      break;
    }
    case "danger": {
      A.push({ id: "sen", pos: [0, -0.92 + 0.04 * Math.sin(f / 2), -0.4], blob: false, st: st(31, { face: "angry", arms: "reach", sweat: 1, tilt: 0.1 * Math.sin(f / 3) }) });
      FX.push({ kind: "sweat", pos: [0.4, 1.0, -0.3], size: 0.2, t: (f % 18) / 18 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.5, 1.1, 3.0], look: [0, 0.7, -0.4], fov: 46 }, { f: sh.f1, pos: [-0.3, 1.0, 2.6], look: [0, 0.7, -0.4], fov: 46 }]);
      shake(sh.f0, 0.02, sh.f1 - sh.f0); focusPt = [0, 0, -0.4];
      overlay = all(tint("#6a1a0a", 0.12), line("ASIL TEHLİKE", 330, "#ffffff", 120), line("ÇIKAMAMAK", 450, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "suction": {
      A.push({ id: "sen", pos: [0, -0.92, -0.4], blob: false, st: st(31, { face: "angry", arms: "reach" }) });
      cam = { pos: [0.2, 1.0, 2.8], look: [0, 0.7, -0.4], fov: 46 }; focusPt = [0, 0, -0.4]; dof = { focus: 1, amount: 0.6 };
      const pull = Math.max(0, Math.sin((f - sh.f0) / 6));
      overlay = all(section(X.span(f, sh.f0, sh.f0 + 8), pull, f), line("ÇEKTİKÇE SIKIŞIR", 330, ACC, 110), note("HIZLI ÇEKME", X.span(f, sw(3), sw(3) + 6), 780, 1450));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const p = X.smooth(X.span(f, sw(2) - 4, sw(4))), free = X.smooth(X.span(f, sw(6), LOOP));
        A.push({ id: "sen", pos: [-0.6 * p - 0.1 * free, -0.92 + 0.45 * p + 0.15 * free, -0.4], blob: false, roll: 0.6 * p, st: st(31, { face: free > 0.3 ? "happy" : "determined", arms: [[100, 10], [100, 10]] }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.6, 3.8], look: [0, 0.5, -0.4], fov: 46 }, { f: LOOP, pos: [0.4, 1.5, 3.6], look: [0, 0.6, -0.4], fov: 46 }]);
        focusPt = [0, 0, -0.4];
        overlay = all(line("ÇÖZÜM", 330, ACC, 130), bullets(["SIRTÜSTÜ YAT", "AĞIRLIĞINI YAY", "BACAKLAR YAVAŞ YAVAŞ"], 470, [X.span(f, sw(2) - 2, sw(2) + 6), X.span(f, sw(4) - 2, sw(4) + 6), X.span(f, sw(7) - 2, sw(7) + 6)]));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.28, 0.95, 2.5], look: [0, 0.62, -0.6], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        light = "golden"; focusPt = [0, 0, -0.4];
        overlay = all(film(back), hookQ("BATAKLIK KUMU", "SENİ YUTAR MI?", back));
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
