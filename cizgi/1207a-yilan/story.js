// Yılan ısırığı: zehri emmek — PMDARWIN (Barış anlatıcı sesi). Kaynak: CDC Venomous Snakes, WHO. Yara/kan/iğne yok; şema.
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "you", "dont", "spread", "bacteria", "band", "simple", "steps", "final"];
const INKC = "#1a120a", ACC = "#ffd24a", CARDBG = "rgba(30,20,10,.88)", SUBC = "#f4e6cc";
const CX = 100;
let R = {};

function makeSnake(E, n = 16) {
  const g = E.group(null, [0, -50, 0]), segs = [];
  const tex = canvasTex(E, 128, 64, (c, w, h) => { c.fillStyle = "#8a7a3a"; c.fillRect(0, 0, w, h); c.fillStyle = "#4a3a1a"; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(i * 24, 0); c.lineTo(i * 24 + 12, h / 2); c.lineTo(i * 24, h); c.lineTo(i * 24 - 12, h / 2); c.fill(); } });
  const M = E.mat("#ffffff", { map: tex });
  for (let i = 0; i < n; i++) segs.push(E.sphere(0.12 * (1 - i / n * 0.6), M, [0, 0, 0], { parent: g, seg: 12 }));
  const head = E.group(g, [0, 0, 0]);
  E.sphere(0.15, M, [0, 0, 0], { parent: head, seg: 14, scale: [1.5, 0.8, 1.1] });
  for (const s of [-1, 1]) { E.sphere(0.04, E.mat("#ffe04a"), [0.1, 0.07, s * 0.09], { parent: head, seg: 8 }); E.sphere(0.02, E.mat("#120c10"), [0.12, 0.08, s * 0.1], { parent: head, seg: 6 }); }
  const tg = E.box(0.16, 0.01, 0.03, E.mat("#d0304a"), [0.27, -0.03, 0], { parent: head, center: true });
  g.userData = { segs, head, tg }; return g;
}
// S-biçimli kıvrım; rise: baş yükselir (0..1)
function snakePose(sn, x, z, yaw, f, rise = 0, s = 1) {
  put(sn, x, 0, z, yaw, s); const { segs, head, tg } = sn.userData, n = segs.length;
  segs.forEach((m, i) => { const u = i / n; const px = -u * 1.6, pz = 0.22 * Math.sin(u * 9 - f * 0.15); const py = 0.1 + rise * Math.max(0, 1 - u * 3) * 0.55; m.position.set(px, py, pz); });
  head.position.set(0.12, 0.12 + rise * 0.62, 0.22 * Math.sin(-f * 0.15)); head.rotation.set(0, 0, rise * 0.3);
  tg.visible = Math.sin(f * 0.7) > 0.2;
}
// şema panosu (bacak + ısırık noktası)
function drawBoard(mode, t, f) {
  const g = R.bc.getContext("2d"), w = 512, h = 768;
  g.fillStyle = "#f4efe2"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2a2a2a"; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
  // bacak konturu
  g.lineWidth = 8; g.strokeStyle = "#3a3a3a"; g.fillStyle = "#f2cfae"; g.beginPath(); g.moveTo(190, 60); g.quadraticCurveTo(170, 380, 200, 600); g.lineTo(180, 690); g.lineTo(360, 690); g.lineTo(300, 600); g.quadraticCurveTo(330, 380, 320, 60); g.closePath(); g.fill(); g.stroke();
  const bx = 262, by = 560; g.fillStyle = "#7a2a2a"; g.beginPath(); g.arc(bx - 10, by, 6, 0, 7); g.arc(bx + 12, by, 6, 0, 7); g.fill();
  if (mode === "spread") { const r = 20 + 220 * t; const gr = g.createRadialGradient(bx, by, 4, bx, by, r); gr.addColorStop(0, "rgba(90,200,60,.75)"); gr.addColorStop(1, "rgba(90,200,60,0)"); g.fillStyle = gr; g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill();
    for (let i = 0; i < 10; i++) { const a = i * 0.63 + f * 0.02, rr = r * (0.4 + 0.5 * ((i * 37) % 10) / 10); g.fillStyle = "#3a9a2a"; g.beginPath(); g.arc(bx + Math.cos(a) * rr * 0.5, by - Math.abs(Math.sin(a)) * rr, 7, 0, 7); g.fill(); } }
  if (mode === "bacteria") { for (let i = 0; i < 9; i++) { const k = Math.min(1, Math.max(0, t * 1.4 - i * 0.05)); const x = 440 + (bx - 440) * k + 18 * Math.sin(i * 2 + f * 0.2), y = 120 + (by - 120) * k + 14 * Math.cos(i * 3 + f * 0.2);
      g.fillStyle = i % 2 ? "#8a4ad0" : "#d07a2a"; g.strokeStyle = "#2a2a2a"; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 16, 10, i, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = "#e07a8a"; g.strokeStyle = "#2a2a2a"; g.lineWidth = 5; g.beginPath(); g.ellipse(440, 110, 50, 26, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(400, 110); g.lineTo(480, 110); g.stroke(); }
  R.bt.needsUpdate = true;
}

export function build(E) {
  const { S, T } = E;
  E.ground(T.sand("#d8b27a"), 600, 0.25, [0, -0.02, 0]);
  S.mountains({ z: -160, col: "#c08a6a" }); S.clouds({ y: 34 });
  const rk = E.mat("#a8988a", { map: T.stone("#a8988a") });
  [[-2.4, -3, 1.0], [2.8, -4, 1.3], [-4, -8, 2], [4.5, -9, 1.6], [1.2, -2.6, 0.5]].forEach(([x, z, s]) => E.sphere(s, rk, [x, s * 0.4, z], { scale: [1.3, 0.8, 1] }));
  for (const [x, z, s] of [[-3.2, -5.5, 1.2], [3.6, -6.5, 1.4], [-1.6, -9, 1]]) { const cm = E.mat("#4a8a4a"); E.cyl(0.22 * s, 0.25 * s, 2.4 * s, cm, [x, 0, z]); E.cyl(0.14 * s, 0.14 * s, 0.9 * s, cm, [x + 0.45 * s, 1.0 * s, z]); E.cyl(0.14 * s, 0.14 * s, 0.35 * s, cm, [x + 0.3 * s, 0.95 * s, z], { rot: [0, 0, Math.PI / 2] }); }
  R.snake = makeSnake(E);
  R.rope = E.group(null, [0, -50, 0]); const rm = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.16, 0.035, 8, 24), E.mat("#c8a46a")); R.rope.add(rm); E.box(0.05, 0.5, 0.05, E.mat("#c8a46a"), [0.12, -0.5, 0], { parent: R.rope });
  // klinik (x=CX)
  S.room({ x: CX, w: 7, d: 5, h: 3.8, wall: T.tiles("#eaf2f4", "#d4e2e6", 10), floor: T.tiles("#c8d4d8", "#aebcc2", 6), window: true, door: true });
  R.bc = document.createElement("canvas"); R.bc.width = 512; R.bc.height = 768; R.bt = new E.THREE.CanvasTexture(R.bc); R.bt.colorSpace = E.THREE.SRGBColorSpace;
  E.box(1.5, 2.15, 0.08, E.mat("#5a4a3a"), [CX + 0.4, 0.55, -2.35]);
  E.plane(1.36, 2.04, E.flat("#ffffff", { map: R.bt }), [CX + 0.4, 1.62, -2.3], { noShadow: true, noink: true });
  R.vial = E.group(null, [0, -50, 0]); E.cyl(0.16, 0.16, 0.5, E.mat("#cfe8ff", { transparent: true, opacity: 0.85 }), [0, 0, 0], { parent: R.vial, seg: 18 }); E.cyl(0.13, 0.13, 0.3, E.mat("#ffd24a", { emissive: "#a06a00", glow: 0.5 }), [0, 0.03, 0], { parent: R.vial, seg: 18 }); E.cyl(0.1, 0.1, 0.12, E.mat("#2a5ab0"), [0, 0.5, 0], { parent: R.vial, seg: 14 });
  E.label(T.sign("PANZEHİR", { bg: "#ffffff", fg: "#1a3a7a" }), 0.42, 0.14, [0, 0.25, 0.165], { parent: R.vial });
  S.table(CX - 0.4, -1.4, { w: 1.6, d: 0.8, col: "#e8ecf0" });
  E.actor("cowboy", { skin: "#e9c3a0", shirt: "#b8862a", jacket: "#7a4a26", pants: "#3a4a6a", hat: "fedora", hatCol: "#7a5a3a", moustache: "#5a3a20", seed: 5 });
  E.actor("friend", { skin: "#f2cfae", shirt: "#c23b3b", pants: "#3a3a4a", hat: "cap", hatCol: "#2a5aa0", seed: 17 });
  E.actor("sen", { skin: "#f0c8a0", shirt: "#2f8a7a", pants: "#4a4a5a", hair: "short", hairCol: "#2a1a10", seed: 33 });
  E.actor("doc", { skin: "#d9a57e", shirt: "#ffffff", jacket: "#f4f4f2", pants: "#3a3a44", hair: "bun", hairCol: "#2a1a10", seed: 52 });
}

function reset() { hide(R.snake, R.rope, R.vial); }

const HOOK_CAM = { pos: [0.4, 1.55, 5.0], look: [0.0, 1.3, -0.5], fov: 46 };
function hookScene(E, lf, A, FX) {
  snakePose(R.snake, 0.75, -0.7, -Math.PI / 2 - 0.6, lf, 0.85, 1.25);
  A.push({ id: "friend", pos: [-0.55, 0, -0.9], st: { face: "scared", arms: "up", legs: "sit", look: 0.8, blink: 0, bob: 0, tilt: 0, headTilt: 0, sweat: 1 } });
  A.push({ id: "cowboy", pos: [0.05, 0, -0.2], st: { face: "determined", arms: "reach", lean: 14, look: -0.8, blink: 0, bob: 0, tilt: 0, headTilt: 0 } });
}
const film = (a = 1) => (g, w, h) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = a; g.fillStyle = "rgba(60,40,10,.12)"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#0a0a0a"; g.fillRect(0, 0, 36 * k, h); g.fillRect(w - 36 * k, 0, 36 * k, h); g.fillStyle = "#f4efe2"; for (let y = 20; y < 1920; y += 70) { g.fillRect(9 * k, y * k, 18 * k, 34 * k); g.fillRect(w - 27 * k, y * k, 18 * k, 34 * k); }
  g.font = FONT(900, 40 * k); g.textAlign = "left"; g.fillStyle = "#f4efe2"; g.fillText("FİLM SAHNESİ", 60 * k, 1300 * k); g.restore(); };

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();

  switch (sh.name) {
    case "hook": {
      hookScene(E, f, A, FX);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.35, 1.55, 4.5], look: [0.0, 1.3, -0.5], fov: 46 }], { creep: 0 });
      light = "golden"; focusPt = [0, 0, -0.5];
      overlay = all(film(), hookQ("YILAN ISIRIRSA", "ZEHRİ EMMEK?"));
      break;
    }
    case "you": {
      A.push({ id: "sen", pos: [0, 0, 0.2], st: st(33, { face: "think", arms: "chin", look: 0.5 }) });
      snakePose(R.snake, 1.0, -1.2, -Math.PI / 2 - 1.2, f, 0.2);
      FX.push({ kind: "question", pos: [0.55, 2.5, 0.2], size: 0.55 * X.back(X.span(f, sh.f0 + 4, sh.f0 + 14)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.7, 3.2], look: [0.2, 1.4, -0.3], fov: 46 }, { f: sh.f1, pos: [0.2, 1.7, 2.7], look: [0.2, 1.45, -0.3], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = line("SEN DE YAPAR MISIN?", 330, "#ffffff", 100);
      break;
    }
    case "dont": {
      A.push({ id: "sen", pos: [0, 0, 0.2], st: st(33, { face: "shock", arms: "shrug", look: 0.5 }) });
      snakePose(R.snake, 1.0, -1.2, -Math.PI / 2 - 1.2, f, 0.2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 1.65, 2.6], look: [0.2, 1.45, -0.3], fov: 46 }, { f: sh.f1, pos: [0.2, 1.65, 2.4], look: [0.2, 1.45, -0.3], fov: 46 }]);
      shake(sh.f0 + 4, 0.04, 10); focusPt = [0, 0, 0];
      overlay = stampTxt("YAPMA!", 400, "#d02a2a", 160, X.span(f, sh.f0 + 1, sh.f0 + 8));
      break;
    }
    case "spread": {
      drawBoard("spread", X.smooth(X.span(f, sw(1), sw(4))), f);
      const no = X.span(f, sw(6) - 2, sw(6) + 6); // "emerek"
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.4, 1.6, 1.6], look: [CX + 0.4, 1.6, -2.3], fov: 46 }, { f: sh.f1, pos: [CX + 0.4, 1.55, 1.2], look: [CX + 0.4, 1.55, -2.3], fov: 46 }]);
      light = "interior"; focusPt = [CX, 0, -2];
      overlay = all(line("SANİYELER İÇİNDE YAYILIR", 330, ACC, 84), stampTxt("EMEREK ÇIKMAZ", 1250, "#d02a2a", 90, no), note("ŞEMA", 1, 860, 470, "#ffffff", "#2a2a2a"));
      break;
    }
    case "bacteria": {
      drawBoard("bacteria", X.span(f, sw(1), sh.f1 - 6), f);
      cam = E.camAt(f, [{ f: sh.f0, pos: [CX + 0.5, 1.75, 1.4], look: [CX + 0.5, 1.75, -2.3], fov: 46 }, { f: sh.f1, pos: [CX + 0.45, 1.7, 1.1], look: [CX + 0.45, 1.7, -2.3], fov: 46 }]);
      light = "interior"; focusPt = [CX, 0, -2];
      overlay = all(line("AĞIZ BAKTERİLERİ", 330, "#ffffff", 100), line("YARAYA GEÇER", 450, "#ff7a5a", 100, X.span(f, sw(3) - 3, sw(3) + 5)));
      break;
    }
    case "band": {
      A.push({ id: "sen", pos: [0, 0, 0.2], st: st(33, { face: "nervous", arms: [[30, 70], [60, 60]], look: -0.4 }) });
      put(R.rope, -0.42, 1.35, 0.35, 0, 1); R.rope.rotation.set(0.3, 0, 0.6);
      FX.push({ kind: "cross", pos: [0.6, 2.4, 0.3], size: 0.5 * X.back(X.span(f, sw(4) - 3, sw(4) + 6)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.0, 1.6, 3.0], look: [0.0, 1.35, 0], fov: 46 }, { f: sh.f1, pos: [0.0, 1.6, 2.6], look: [0.0, 1.35, 0], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(line("SIKICA BAĞLAMAK?", 330, "#ffffff", 100), stampTxt("ÖNERİLMİYOR", 470, "#d02a2a", 100, X.span(f, sw(4) - 3, sw(4) + 5)), card("Turnike / sıkı bağ", "zehri hapsedip dokuya zarar verebilir"));
      break;
    }
    case "simple": {
      A.push({ id: "sen", pos: [0, 0, 0.2], st: st(33, { face: "happy", arms: "present", look: 0 }) });
      FX.push({ kind: "idea", pos: [0.0, 2.6, 0.2], size: 0.5 * X.back(X.span(f, sh.f0 + 3, sh.f0 + 12)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.7, 3.6], look: [0.0, 1.4, 0], fov: 46 }, { f: sh.f1, pos: [0.2, 1.7, 3.2], look: [0.0, 1.4, 0], fov: 46 }]);
      light = ["golden", "day", X.span(f, sh.f0, sh.f1)]; focusPt = [0, 0, 0];
      overlay = line("DOĞRUSU BASİT", 330, ACC, 110);
      break;
    }
    case "steps": {
      const ph = f > sw(10);
      A.push({ id: "sen", pos: [0, 0, 0.0], st: st(33, { face: "determined", arms: ph ? "holdR" : [[10, 4], [40, 60]], legs: "sit", prop: ph ? { kind: "phone", hand: "r" } : null, bob: 0 }) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.5, 3.4], look: [0.0, 1.0, 0], fov: 46 }, { f: sh.f1, pos: [0.3, 1.45, 3.0], look: [0.0, 1.0, 0], fov: 46 }]);
      focusPt = [0, 0, 0];
      overlay = all(bullets(["SAKİN KAL", "KALP HİZASINDA TUT", "KIPIRDAMA", "112'Yİ ARA"], 330, [X.span(f, sw(0) - 2, sw(0) + 6), X.span(f, sw(2) - 2, sw(2) + 6), X.span(f, sw(6) - 2, sw(6) + 6), X.span(f, sw(8) - 2, sw(8) + 6)]), card("İlk yardım", "hemen tıbbi yardım: panzehiri hastane verir"));
      break;
    }
    case "final": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        const pz = f > sw(4) - 4;
        put(R.vial, CX - 0.45, 0.95, -1.3, f / 25, pz ? 1 + 0.1 * Math.sin(f / 4) : 0.9);
        A.push({ id: "doc", pos: [CX + 0.3, 0, -1.1], st: st(52, { face: "happy", arms: "present", look: -0.6 }) });
        if (pz) FX.push({ kind: "sparkle", pos: [CX - 0.4, 1.7, -1.1], size: 0.5, t: (f % 24) / 24 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [CX - 0.05, 1.7, 3.0], look: [CX - 0.05, 1.45, -1.3], fov: 46 }, { f: LOOP, pos: [CX - 0.1, 1.65, 2.6], look: [CX - 0.1, 1.4, -1.3], fov: 46 }]);
        light = "interior"; focusPt = [CX, 0, -1.2];
        overlay = all(line("FİLM SAHNESİ DEĞİL", 330, "#ffffff", 96), line("PANZEHİR", 450, ACC, 130, X.span(f, sw(4) - 3, sw(4) + 5)));
      } else {
        hookScene(E, f - (END - 1), A, FX);
        cam = E.camAt(f, [{ f: LOOP, pos: [0.35, 1.55, 4.5], look: [0.0, 1.3, -0.5], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        light = "golden"; focusPt = [0, 0, -0.5];
        overlay = all(film(back), hookQ("YILAN ISIRIRSA", "ZEHRİ EMMEK?", back));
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
