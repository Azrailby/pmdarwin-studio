// Kutup gecesi (Utqiağvik, Alaska) — PMDARWIN (Barış anlatıcı sesi). Kaynak: NOAA; Britannica – Utqiaġvik.
// Şehir temsilî çizim; gerçek kişi yok.
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "name", "set", "noon", "school", "lamp", "sunrise"];
const INKC = "#0a0e1e", ACC = "#ffc84a", CARDBG = "rgba(10,14,30,.88)", SUBC = "#dce6ff";
const IX = 40; // ev içi
let R = {};

function house(E, x, z, col, rot = 0) { const g = E.group(null, [x, 0, z], rot);
  E.box(4, 2.6, 3.2, E.mat(col), [0, 0.6, 0], { parent: g }); for (const px of [-1.6, 0, 1.6]) E.box(0.25, 0.6, 0.25, E.mat("#5a5a5a"), [px, 0, 0], { parent: g });
  E.box(4.4, 0.35, 3.6, E.mat("#f4f8fc"), [0, 3.2, 0], { parent: g });
  const wm = E.mat("#ffd890", { emissive: "#ffb040", glow: 1.0 }); for (const wx of [-1, 1]) E.box(0.7, 0.6, 0.05, wm, [wx, 1.6, 1.61], { parent: g });
  E.box(0.8, 1.6, 0.05, E.mat("#6a3a2a"), [0, 0.6, 1.61], { parent: g }); return g; }

export function build(E) {
  const { S, T } = E;
  E.ground(T.dirt("#e8eef6"), 600, 0.2, [0, -0.02, 0]);
  const cols = ["#3a6ab0", "#c84a3a", "#e0b03a", "#4a9a6a", "#8a5ab0", "#d8d0c0"];
  for (let i = 0; i < 6; i++) house(E, -12 + i * 5, -8 - (i % 2) * 2, cols[i]);
  for (let i = 0; i < 6; i++) house(E, -14 + i * 5.5, -18 - (i % 2) * 2, cols[(i + 3) % 6]);
  for (let i = 0; i < 6; i++) S.lamp(-10 + i * 4.5, -3.5, { on: true });
  R.sign = S.signpost(3.2, 2.0, "UTQIAĞVIK");
  R.sun = E.sphere(6, E.flat("#ffb850", { fog: false }), [0, -50, 0], { seg: 24 });
  R.glowBand = E.plane(400, 30, E.flat("#6a7ab8", { transparent: true, opacity: 0.0, fog: false }), [0, 8, -120]); R.glowBand.userData.noink = true;
  R.stars = []; for (let i = 0; i < 60; i++) R.stars.push(E.sphere(0.22, E.flat("#ffffff", { fog: false }), [-70 + ((i * 37) % 140), 20 + ((i * 53) % 45), -100], { seg: 6 }));
  R.aurora = []; for (let i = 0; i < 5; i++) { const a = E.plane(30, 8, E.flat(["#5affb0", "#4ae0d0", "#7affa0"][i % 3], { transparent: true, opacity: 0.25, fog: false, side: E.THREE.DoubleSide }), [-30 + i * 15, 40 + (i % 2) * 4, -95]); a.rotation.z = 0.2 * Math.sin(i); a.userData.noink = true; R.aurora.push(a); }
  // ev içi (IX)
  S.room({ x: IX, w: 7, d: 6, h: 3.2, wall: T.wallpaper("#e8dcc8", "#e0d0b8"), floor: T.planks("#9a6a4a"), door: false, window: true, night: true });
  E.ground(T.stone("#9a9a96"), 30, 0.3, [IX, -0.03, 0]);
  S.table(IX, -1.2, { w: 1.8, d: 1 });
  R.lamp = E.box(0.5, 0.65, 0.06, E.mat("#ffffff", { emissive: "#eaf4ff", glow: 1.4 }), [IX + 0.55, 0.92, -1.4]); E.box(0.56, 0.06, 0.2, E.mat("#d8dce4"), [IX + 0.55, 0.9, -1.38]);
  E.cyl(0.07, 0.06, 0.12, E.mat("#ffffff"), [IX - 0.3, 0.92, -1.0], { seg: 12 });
  E.actor("aput", { skin: "#c8946a", shirt: "#3a7ac8", jacket: "#c83a3a", pants: "#2a2a3a", hat: "cap", hatCol: "#e8e0d0", hair: "short", hairCol: "#1a1a1a", seed: 2121 });
  E.actor("nuna", { build: "kid", skin: "#c8946a", shirt: "#e0b03a", jacket: "#8a5ab0", pants: "#2a2a3a", hat: "cap", hatCol: "#e05a5a", hair: "long", hairCol: "#1a1a1a", seed: 2122 });
  E.actor("tuli", { build: "kid", skin: "#c8946a", shirt: "#4a9a6a", jacket: "#3a6ab0", pants: "#2a2a3a", hat: "cap", hatCol: "#3ab0c0", hair: "short", hairCol: "#1a1a1a", seed: 2123 });
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(R.sun); R.glowBand.material.opacity = 0; R.stars.forEach((s) => (s.visible = true)); R.aurora.forEach((a) => (a.visible = true)); }
const dark = (a = 0.45) => tint("#060a24", a);
const clock = (txt, a = 1, sub = "") => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(10,14,30,.85)"; g.beginPath(); g.roundRect(680 * k, 560 * k, 340 * k, 140 * k, 24 * k); g.fill();
  g.fillStyle = ACC; g.font = FONT(900, 72 * k); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 850 * k, 615 * k); if (sub) { g.fillStyle = "#fff"; g.font = FONT(800, 30 * k); g.fillText(sub, 850 * k, 672 * k); } g.restore(); };

// kanca: öğlen 12:00 ama karanlık kasaba, kuzey ışıkları
const HOOK_CAM = { pos: [1.0, 1.7, 8], look: [0, 4, -30], fov: 52 };
function hookScene(E, lf, A) {
  R.aurora.forEach((a, i) => (a.position.y = 40 + (i % 2) * 4 + Math.sin(lf / 40 + i) * 1.5));
  A.push({ id: "aput", pos: [0.65, 0, 4.2], st: { face: "neutral", arms: "hip", look: 0.4, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
}
const hookOv = (a = 1) => all(dark(0.4 * a), hookQ("GÜNEŞİN 65 GÜN", "DOĞMADIĞI ŞEHİR", a), clock("12:00", a, "öğlen"));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "dramatic", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [1.0, 1.8, 6.8], look: [0, 4.5, -30], fov: 52 }], { creep: 0 });
      focusPt = [0.65, 1.4, 4.2];
      overlay = all(hookOv(), line("ALASKA", 1100, "#9ad0ff", 90, X.span(f, sw(0) - 3, sw(0) + 6)));
      break;
    }
    case "name": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [4.2, 1.8, 6.2], look: [3.2, 1.8, 2], fov: 48 }, { f: sh.f1, pos: [4.0, 1.8, 5.4], look: [3.2, 1.8, 2], fov: 48 }]);
      focusPt = [3.2, 1.8, 2];
      overlay = all(dark(0.35), line("ADI:", 330, "#ffffff", 110), line("UTQIAĞVIK", 450, ACC, 140), card("ALASKA, ABD", "kuzey kutup dairesinin üstünde"));
      break;
    }
    case "set": {
      const t = X.span(f, sh.f0, sw(4)); put(R.sun, 6, 16 - t * 22, -110, 0, 1);
      R.stars.forEach((s) => (s.visible = t > 0.8)); R.aurora.forEach((a) => (a.visible = false));
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.5, 10], look: [4, 6, -30], fov: 52 }, { f: sh.f1, pos: [0, 2.5, 9], look: [4, 5, -30], fov: 52 }]);
      focusPt = [0, 3, -10];
      light = t < 0.6 ? "golden" : "dramatic";
      overlay = all(dark(0.45 * t), line("KASIM SONU: BATIYOR", 330, "#ffffff", 100), line("OCAK SONUNA KADAR", 450, ACC, 110, X.span(f, sw(5) - 3, sw(5) + 6)), card("UFKUN ALTINDA", "yaklaşık 65 gün"));
      break;
    }
    case "noon": {
      R.glowBand.material.opacity = 0.55 + 0.1 * Math.sin(f / 20); R.aurora.forEach((a) => (a.visible = false));
      cam = E.camAt(f, [{ f: sh.f0, pos: [-2, 2, 9], look: [0, 6, -40], fov: 52 }, { f: sh.f1, pos: [-1.5, 2, 8], look: [0, 6, -40], fov: 52 }]);
      focusPt = [0, 4, -20];
      overlay = all(dark(0.3), line("ÖĞLEN BİLE", 330, "#ffffff", 120), line("SADECE ALACAKARANLIK", 450, "#9ab8ff", 95, X.span(f, sw(4) - 3, sw(4) + 6)), clock("12:00", 1, "öğlen"));
      break;
    }
    case "school": {
      const w = (f - sh.f0) / 30;
      A.push({ id: "nuna", pos: [-1.3 + w * 0.5, 0, 0.6], st: { ...st(2122, { face: "happy", arms: "hang", prop: { kind: "bag" } }), legs: "walk", phase: f / 14 }, flip: true });
      A.push({ id: "tuli", pos: [-1.9 + w * 0.5, 0, 0.2], st: { ...st(2123, { face: "neutral", arms: "hang" }), legs: "walk", phase: f / 14 + 0.5 }, flip: true });
      A.push({ id: "aput", pos: [1.5 - w * 0.4, 0, -0.6], st: { ...st(2121, { face: "neutral", arms: "holdR", prop: { kind: "briefcase" } }), legs: "walk", phase: f / 15 } });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-1.0, 1.6, 5.4], look: [-0.5, 1.3, 0], fov: 52 }, { f: sh.f1, pos: [0.4, 1.6, 5.2], look: [0.6, 1.3, 0], fov: 52 }]);
      focusPt = [-0.5, 1.2, 0.3];
      overlay = all(dark(0.4), line("OKULA, İŞE", 330, "#ffffff", 120), line("KARANLIKTA", 450, "#9ab8ff", 130, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "lamp": {
      A.push({ id: "aput", pos: [IX - 0.2, 0, -1.9], st: st(2121, { face: "happy", arms: "hold", prop: { kind: "cup" }, legs: "sit", look: 0.5 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [IX + 0.4, 1.4, 1.6], look: [IX + 0.1, 1.05, -1.5], fov: 48 }, { f: sh.f1, pos: [IX + 0.3, 1.35, 1.2], look: [IX + 0.1, 1.05, -1.5], fov: 48 }]);
      focusPt = [IX + 0.2, 1.0, -1.5];
      light = "interior";
      overlay = all(line("IŞIK LAMBALARIYLA", 330, "#ffffff", 110), line("UYKU DÜZENİ", 450, ACC, 130, X.span(f, sw(4) - 3, sw(4) + 6)), card("IŞIK TERAPİSİ LAMBASI", "sabah, güneş yerine"));
      break;
    }
    case "sunrise": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const t = X.span(f, sh.f0, sw(4) + 10); put(R.sun, 4, 2 + t * 14, -110, 0, 1); R.stars.forEach((s) => (s.visible = false)); R.aurora.forEach((a) => (a.visible = false));
        [["aput", -1.2, 2.6], ["nuna", 0, 2.2], ["tuli", 1.0, 2.6]].forEach(([id, x, z], i) => A.push({ id, pos: [x, 0, z], st: st(2121 + i, { face: "laugh", arms: "cheer" }) }));
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.4, 7.6], look: [1, 3, -30], fov: 52 }, { f: LOOP, ...HOOK_CAM }]);
        focusPt = [0, 1.3, 2.4];
        light = "golden";
        overlay = all(line("GÜNEŞ İLK KEZ DOĞUNCA", 330, "#ffffff", 100), line("HERKES DIŞARIDA!", 450, ACC, 120, X.span(f, sw(5) - 3, sw(5) + 6)));
      } else {
        hookScene(E, f - (END - 1), A);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0.65, 1.4, 4.2];
        overlay = all(tint("#ffffff", 0.8 * (1 - back)), hookOv(back));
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
