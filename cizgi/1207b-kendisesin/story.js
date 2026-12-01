// Kayıtta kendi sesin — PMDARWIN (Barış anlatıcı sesi). Kemik iletimi; Holzman & Rousey 1966.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "twoways", "air", "bone", "deep", "record", "real", "final"];
const INKC = "#120e1e", ACC = "#ffd24a", CARDBG = "rgba(18,14,40,.88)", SUBC = "#e0dcff";
let R = {};

// ekran şeması: kafa profili, havadan (mavi) ve kemikten (turuncu) yol
function drawScreen(mode, t, f) {
  const g = R.sc.getContext("2d"), w = 768, h = 640;
  g.fillStyle = "#101a30"; g.fillRect(0, 0, w, h);
  const cx = 360, cy = 330;
  g.lineWidth = 10; g.strokeStyle = "#e8eef8"; g.fillStyle = "#26365a";
  g.beginPath(); g.moveTo(cx - 170, cy - 40); g.bezierCurveTo(cx - 180, cy - 240, cx + 160, cy - 260, cx + 170, cy - 40); g.lineTo(cx + 175, cy + 60); g.lineTo(cx + 215, cy + 90); g.lineTo(cx + 175, cy + 110); g.lineTo(cx + 165, cy + 170); g.quadraticCurveTo(cx + 60, cy + 210, cx - 60, cy + 190); g.lineTo(cx - 140, cy + 60); g.closePath(); g.fill(); g.stroke();
  const mouth = [cx + 185, cy + 120], ear = [cx - 70, cy + 10];
  g.fillStyle = "#e8eef8"; g.beginPath(); g.ellipse(ear[0], ear[1], 22, 34, 0, 0, 7); g.fill();
  const air = mode === "both" || mode === "air" || mode === "rec", bone = mode === "both" || mode === "bone" || mode === "deep", crossBone = mode === "rec";
  if (air) { g.strokeStyle = "#5ac8ff"; g.lineWidth = 12; g.setLineDash([22, 16]); g.lineDashOffset = -f * 3; g.beginPath(); g.moveTo(mouth[0] + 20, mouth[1]); g.bezierCurveTo(cx + 330, cy + 300, cx - 260, cy + 330, ear[0] - 30, ear[1] + 30); g.stroke(); g.setLineDash([]);
    g.font = FONT(900, 46); g.fillStyle = "#5ac8ff"; g.textAlign = "center"; g.fillText("HAVA", cx + 40, cy + 300); }
  if (bone || crossBone) { const k = mode === "deep" ? 1.6 : 1; g.strokeStyle = crossBone ? "rgba(255,160,60,.35)" : "#ffa03c"; g.lineWidth = 12 * k;
    g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, x = mouth[0] - 10 + (ear[0] + 25 - mouth[0] + 10) * u, y = mouth[1] - 20 + (ear[1] - mouth[1] + 20) * u + Math.sin(u * 30 - f * 0.6) * 10 * k; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.font = FONT(900, 46); g.fillStyle = crossBone ? "rgba(255,160,60,.4)" : "#ffa03c"; g.textAlign = "center"; g.fillText("KEMİK", cx + 60, cy - 120);
    if (crossBone) { g.strokeStyle = "#ff3a3a"; g.lineWidth = 16; g.beginPath(); g.moveTo(cx - 40, cy - 60); g.lineTo(cx + 160, cy + 120); g.moveTo(cx + 160, cy - 60); g.lineTo(cx - 40, cy + 120); g.stroke(); } }
  if (mode === "rec") { g.fillStyle = "#e8eef8"; g.beginPath(); g.roundRect(620, 420, 60, 110, 30); g.fill(); g.fillRect(645, 530, 10, 60); g.font = FONT(900, 34); g.fillText("MİKROFON", 650, 625); }
  R.st.needsUpdate = true;
}
function makeMic(E) { const g = E.group(null, [0, -50, 0]); E.cyl(0.25, 0.3, 0.05, E.mat("#2a2a34"), [0, 0, 0], { parent: g }); E.cyl(0.025, 0.025, 1.45, E.mat("#5a5a64"), [0, 0, 0], { parent: g, seg: 8 }); E.sphere(0.11, E.mat("#9aa0aa", { map: E.T.metal("#9aa0aa") }), [0, 1.6, 0], { parent: g, seg: 14, scale: [1, 1.35, 1] }); return g; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.grass("#6a9a4a"), 600, 0.25, [0, -0.02, 0]);
  S.room({ x: 0, w: 8, d: 5.5, h: 4, wall: T.wallpaper("#3a2a5a", "#33244f", "stripe"), floor: T.planks("#7a5a3a"), window: false, door: true });
  S.rug(0, -0.4, 4, 2.6, "#a8343e");
  for (let i = 0; i < 5; i++) E.box(0.6, 0.6, 0.12, E.mat("#2a2238"), [-3.2 + i * 0.4 + (i % 2) * 6, 1.6 + (i % 3) * 0.7, -2.7]); // akustik pano
  R.sc = document.createElement("canvas"); R.sc.width = 768; R.sc.height = 640; R.st = new E.THREE.CanvasTexture(R.sc); R.st.colorSpace = E.THREE.SRGBColorSpace;
  E.box(2.3, 1.95, 0.1, E.mat("#1a1a22"), [1.0, 1.1, -2.6]);
  E.plane(2.15, 1.8, E.flat("#ffffff", { map: R.st }), [1.0, 2.07, -2.54], { noShadow: true, noink: true });
  R.mic = makeMic(E);
  R.rings = []; for (let i = 0; i < 4; i++) { const m = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.3, 0.025, 6, 40), E.flat("#5ac8ff", { transparent: true, opacity: 0.8 })); m.userData.noink = true; E.scene.add(m); R.rings.push(m); }
  E.actor("sen", { skin: "#f2cfae", shirt: "#e0782a", pants: "#2f3f6a", shoes: "#2a2a2a", hair: "spiky", hairCol: "#2a1a10", seed: 12 });
  E.actor("a1", { skin: "#d9a57e", shirt: "#3aa07a", pants: "#2a2a3a", hair: "bun", hairCol: "#2a1a10", seed: 27 });
  E.actor("a2", { skin: "#f6dcc0", shirt: "#4a6ac0", pants: "#3a3a44", hair: "part", hairCol: "#8a5a2a", glasses: true, seed: 44 });
}

function reset() { hide(R.mic); R.rings.forEach((r) => (r.visible = false)); }
function rings(f, x, y, z, col = "#5ac8ff", dir = [0.6, 0, 0.6]) { R.rings.forEach((r, i) => { const u = ((f / 24 + i / 4) % 1); r.visible = true; r.material.color.set(col); r.material.opacity = 0.85 * (1 - u); r.position.set(x + dir[0] * u, y + dir[1] * u, z + dir[2] * u); r.scale.setScalar(0.35 + u * 1.0); r.lookAt(x + dir[0] * 3, y, z + 3); }); }

const HOOK_CAM = { pos: [0.1, 1.65, 3.0], look: [0, 1.5, 0], fov: 46 };
function hookScene(E, lf, A, FX) {
  A.push({ id: "sen", pos: [0, 0, 0.3], st: { face: "shock", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.3, blink: 0, bob: 0, tilt: 0, headTilt: 0, sweat: 1 } });
  rings(lf, 0.5, 1.45, 0.45, "#ffd24a", [0.45, 0.35, 0.2]);
  FX.push({ kind: "question", pos: [-0.5, 2.55, 0.3], size: 0.45 });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset(); drawScreen("none", 0, f);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.65, 2.6], look: [0, 1.5, 0], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, 0];
      overlay = hookQ("KAYITTA SESİN", "NEDEN TUHAF?");
      break;
    }
    case "twoways": {
      drawScreen("both", 1, f);
      A.push({ id: "sen", pos: [-0.9, 0, -0.6], st: st(12, { face: "talk", arms: "present", talk: E.talk(f, sh.f0, sh.f1), look: 0.6 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.7, 3.8], look: [0.2, 1.6, -1.5], fov: 46 }, { f: sh.f1, pos: [0.3, 1.75, 3.3], look: [0.3, 1.7, -1.5], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = line("2 YOLDAN DUYARSIN", 330, ACC, 100, X.span(f, sw(4) - 3, sw(4) + 5));
      break;
    }
    case "air": {
      drawScreen("air", 1, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [1.0, 2.0, 1.2], look: [1.0, 2.05, -2.6], fov: 46 }, { f: sh.f1, pos: [1.0, 2.05, 0.9], look: [1.0, 2.05, -2.6], fov: 46 }]);
      focusPt = [1, 0, -2.5];
      overlay = line("1. HAVADAN", 330, "#5ac8ff", 120);
      break;
    }
    case "bone": {
      drawScreen("bone", 1, f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.9, 2.05, 1.0], look: [0.9, 2.05, -2.6], fov: 46 }, { f: sh.f1, pos: [0.95, 2.1, 0.75], look: [0.95, 2.1, -2.6], fov: 46 }]);
      shake(sh.f0, 0.008, sh.f1 - sh.f0); focusPt = [1, 0, -2.5];
      overlay = all(line("2. KEMİKTEN", 330, "#ffa03c", 120), card("Kemik iletimi", "ses kafatasından titreşimle iç kulağa gider"));
      break;
    }
    case "deep": {
      A.push({ id: "sen", pos: [0, 0, 0.2], st: st(12, { face: "happy", arms: "cheer", talk: E.talk(f, sh.f0, sh.f1) }) });
      rings(f, 0, 1.75, -0.35, "#ffa03c", [0, 0, 0]);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.7, 3.4], look: [0, 1.5, 0], fov: 46 }, { f: sh.f1, pos: [0.2, 1.65, 2.9], look: [0, 1.5, 0], fov: 46 }]);
      focusPt = [0, 0, 0];
      const eq = (g, w) => { const k = w / 1080; g.save(); for (let i = 0; i < 12; i++) { const low = i < 5, hh = (low ? 260 : 110) * (0.6 + 0.4 * Math.abs(Math.sin(f / 4 + i))) * X.span(f, sh.f0, sh.f0 + 10);
        g.fillStyle = low ? "#ffa03c" : "#7a8aa8"; g.strokeStyle = INKC; g.lineWidth = 5 * k; g.beginPath(); g.roundRect((150 + i * 66) * k, (1300 - hh) * k, 48 * k, hh * k, 10 * k); g.fill(); g.stroke(); } g.restore(); };
      overlay = all(line("DAHA KALIN", 330, "#ffa03c", 110, X.span(f, sw(3) - 3, sw(3) + 5)), line("DAHA DOLGUN", 450, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 5)), eq);
      break;
    }
    case "record": {
      drawScreen("rec", 1, f);
      put(R.mic, -0.5, 0, -0.4, 0, 1);
      A.push({ id: "sen", pos: [-1.1, 0, -0.9], st: st(12, { face: "talk", arms: "hang", talk: E.talk(f, sh.f0, sh.f1), look: 0.7 }) });
      rings(f, -0.85, 1.75, -0.65, "#5ac8ff", [0.4, -0.1, 0.3]);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.7, 3.6], look: [0.1, 1.6, -1.5], fov: 46 }, { f: sh.f1, pos: [0.4, 1.75, 3.1], look: [0.3, 1.7, -1.5], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = all(line("KAYITTA SADECE HAVA", 330, "#5ac8ff", 96), card("Mikrofon kemik titreşimini duymaz", "kayıt, başkalarının duyduğu sesi verir"));
      break;
    }
    case "real": {
      A.push({ id: "sen", pos: [0, 0, 0.3], st: st(12, { face: f > sw(5) ? "wow" : "nervous", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.3 }) });
      rings(f, 0.5, 1.45, 0.45, "#ffd24a", [0.45, 0.35, 0.2]);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.7, 3.2], look: [0, 1.5, 0], fov: 46 }, { f: sh.f1, pos: [0.2, 1.65, 2.8], look: [0, 1.5, 0], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(line("TUHAF AMA...", 330, "#ffffff", 110), stampTxt("GERÇEK SESİN", 470, "#2a9a4a", 110, X.span(f, sw(6) - 3, sw(6) + 5)));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        A.push({ id: "sen", pos: [0, 0, 0.1], st: st(12, { face: "happy", arms: "shrug" }) });
        A.push({ id: "a1", pos: [-0.9, 0, -0.6], st: st(27, { face: "happy", arms: "wave", phase: f / 30, look: 0.6 }) });
        A.push({ id: "a2", pos: [0.9, 0, -0.7], st: st(44, { face: "laugh", arms: "present", look: -0.6 }) });
        FX.push({ kind: "hearts", pos: [0, 2.6, 0.1], size: 0.5, t: (f % 30) / 30 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 1.8, 4.6], look: [0, 1.4, -0.3], fov: 46 }, { f: LOOP, pos: [0.1, 1.7, 3.4], look: [0, 1.5, 0], fov: 46 }]);
        focusPt = [0, 0, 0];
        overlay = line("HERKES SENİ BÖYLE DUYUYOR", 330, ACC, 84);
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.1, 1.65, 2.6], look: [0, 1.5, 0], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, 0];
        overlay = hookQ("KAYITTA SESİN", "NEDEN TUHAF?", back);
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
