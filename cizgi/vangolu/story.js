// Van Gölü inci kefali — PMDARWIN (Barış anlatıcı sesi)
export const meta = { fps: 30 };
const BEGEN_KELIME = null, CTA_Y = 0.068;

const NAMES = ["hook", "map", "soda", "volcano", "adapt", "eggs", "migrate", "end"];
const INKC = "#0a1a2a", ACC = "#e8f4ff", CARDBG = "rgba(8,24,40,.88)", SUBC = "#cfeeff";
const MX = 100, VX = 200, DX = 300, WX = 400;
let R = {}, UNDER = null;

function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; return t; }
function makeFish(E, col = "#d8e4f0", glow = 0.2, s = 1) {
  const g = E.group(null, [0, -50, 0]); const m = E.mat(col, { emissive: col, glow });
  const b = E.sphere(0.25 * s, m, [0, 0, 0], { parent: g, seg: 18 }); b.scale.set(1.9, 0.85, 0.5);
  const t = E.cone(0.2 * s, 0.3 * s, m, [0, 0, 0], { parent: g, seg: 4 }); t.rotation.z = Math.PI / 2; t.position.set(-0.6 * s, 0, 0); t.scale.z = 0.3;
  const d = E.cone(0.12 * s, 0.18 * s, E.mat("#9ab0c8"), [0, 0, 0], { parent: g, seg: 4 }); d.position.set(-0.05 * s, 0.2 * s, 0); d.scale.z = 0.2;
  E.sphere(0.055 * s, E.mat("#ffffff"), [0.3 * s, 0.05 * s, 0.1 * s], { parent: g, seg: 10 }); E.sphere(0.03 * s, E.mat("#1a1a2a"), [0.33 * s, 0.05 * s, 0.14 * s], { parent: g, seg: 8 });
  E.box(0.7 * s, 0.03 * s, 0.26 * s, E.mat("#8aa0b8"), [-0.05 * s, -0.02 * s, 0], { parent: g, center: true });
  g.userData.tail = t; return g;
}
function swim(fi, f, k = 1) { fi.userData.tail.rotation.y = 0.5 * Math.sin(f / 3 * k); }

export function build(E) {
  const { S, T } = E, L = E.X.LIGHTS;
  UNDER = { ...L.day, sky: "#8fd0f0", top: "#0a4a7a", bot: "#2a9ad0", fog: "#1a6a9a", fogNear: 5, fogFar: 26, sunI: 1.3, hemiI: 1.0, amb: 0.3, sat: 1.05, vig: 0.4 };
  E.ground(T.sand("#c8c0a0"), 600, 0.3);
  // ---- göl dibi (x=0) ----
  for (let i = 0; i < 12; i++) { const c = E.sphere(0.4 + (i % 3) * 0.3, E.mat("#f4f4ee"), [-6 + i * 1.1, 0, -3 - (i % 4) * 1.6], { scale: [1.6, 0.45, 1] }); }
  for (let i = 0; i < 7; i++) { const w = E.cyl(0.04, 0.06, 1 + (i % 3) * 0.5, E.mat("#4a9a6a"), [-3 + i, 0, -1.5 - (i % 2) * 3], { seg: 6 }); w.rotation.z = 0.2 * Math.sin(i); }
  R.hero = makeFish(E, "#e8eef6", 0.35, 1.3);
  R.others = []; for (let i = 0; i < 4; i++) R.others.push(makeFish(E, ["#ff9a4a", "#7ad06a", "#ffd34a", "#c87ad0"][i], 0.1, 0.8));
  R.fizz = []; for (let i = 0; i < 20; i++) { const b = E.sphere(0.03 + (i % 3) * 0.015, E.mat("#ffffff", { transparent: true, opacity: 0.75 }), [0, -50, 0], { seg: 8 }); b.userData.noink = true; R.fizz.push(b); }
  R.eggs = []; for (let i = 0; i < 6; i++) R.eggs.push(E.sphere(0.07, E.mat("#ffd36a", { emissive: "#c88a00", glow: 0.5 }), [0, -50, 0], { seg: 10 }));
  // ---- harita (x=MX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#4a8ac8"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0c890"; g.strokeStyle = "#0a1a2a"; g.lineWidth = 8;
    g.beginPath(); [[60, 380], [200, 330], [420, 340], [620, 310], [840, 330], [980, 380], [960, 560], [820, 620], [560, 640], [320, 650], [140, 600], [80, 500]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#1aa8e8"; g.beginPath(); g.ellipse(860, 470, 55, 32, -0.3, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "#0a1a2a"; g.font = "900 60px CizgiFont, Nunito, sans-serif"; g.textAlign = "center"; g.fillText("TÜRKİYE", 480, 500); g.font = "900 44px CizgiFont, Nunito, sans-serif"; g.fillText("VAN", 860, 560);
  }) }), [MX, 3, -2], { noShadow: true });
  R.ring = new E.THREE.Mesh(new E.THREE.TorusGeometry(0.35, 0.04, 8, 30), E.mat("#ffe27a", { emissive: "#ffc23a", glow: 1.5 })); E.add(R.ring); R.ring.position.set(MX + 2.05, 3.2, -1.9);
  // ---- yanardağ (x=VX) ----
  const wt = T.water("#1a8ad0").clone(); wt.needsUpdate = true; wt.repeat.set(10, 10);
  E.plane(40, 30, E.mat("#ffffff", { map: wt }), [VX - 8, 0.03, -12], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  R.volc = E.cone(7, 6, E.mat("#6a5a50"), [VX + 6, 0, -16], { seg: 16 });
  E.cone(2.2, 1.0, E.mat("#ff6a1a", { emissive: "#ff3a00", glow: 1.2 }), [VX + 6, 5.3, -16], { seg: 16 });
  R.lava = E.box(3.5, 0.6, 2.2, E.mat("#ff6a1a", { emissive: "#ff3a00", glow: 1.0 }), [VX + 3, 0, -9]); R.lava.scale.x = 0.001;
  const rv = T.water("#3a9ad8").clone(); rv.needsUpdate = true; rv.repeat.set(1, 4); E.plane(2, 10, E.mat("#ffffff", { map: rv }), [VX + 3.2, 0.04, -4], { rot: [-Math.PI / 2, 0, 0.3], noShadow: true });
  S.mountains({ z: -120, col: "#a8b0c0" });
  // ---- dere (x=DX) ----
  const ct = T.water("#5ac0d0").clone(); ct.needsUpdate = true; ct.repeat.set(1, 6); R.creekTex = ct;
  E.plane(2.4, 20, E.mat("#ffffff", { map: ct }), [DX, 0.05, -6], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  for (let i = 0; i < 14; i++) E.sphere(0.25 + (i % 3) * 0.12, E.mat("#8a8a84"), [DX + (i % 2 ? 1.35 : -1.35), 0.05, -i * 1.2], { scale: [1.2, 0.6, 1] });
  for (let i = 0; i < 12; i++) { const fl = E.sphere(0.1, E.mat(["#ffd34a", "#ff8ac0", "#ffffff"][i % 3]), [DX + (i % 2 ? 2.2 : -2.2) + 0.3 * Math.sin(i), 0.25, -i * 1.4], { seg: 8 }); E.cyl(0.015, 0.015, 0.25, E.mat("#4a8a3a"), [fl.position.x, 0, fl.position.z], { seg: 4 }); }
  for (let i = 0; i < 6; i++) S.tree(DX + (i % 2 ? 4 : -4), -2 - i * 3, { s: 1.1, col: "#6ab04a" });
  R.jumpers = []; for (let i = 0; i < 8; i++) R.jumpers.push(makeFish(E, "#e8eef6", 0.3, 0.6));
  // ---- dünya (x=WX) ----
  E.plane(6, 6, E.mat("#ffffff", { map: canvasTex(E, 1024, 1024, (g, w, h) => {
    g.fillStyle = "#1a4a7a"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8b888"; g.strokeStyle = "#0a1a2a"; g.lineWidth = 8;
    const blob = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
    blob([[80, 300], [300, 240], [380, 330], [300, 460], [220, 470], [120, 420]]); blob([[260, 520], [360, 540], [340, 760], [280, 800], [250, 640]]);
    blob([[470, 280], [600, 250], [610, 340], [520, 380], [460, 340]]); blob([[480, 420], [620, 400], [650, 560], [580, 720], [520, 640], [470, 520]]);
    blob([[620, 240], [900, 230], [940, 380], [820, 470], [680, 420], [620, 340]]); blob([[820, 640], [940, 630], [950, 720], [840, 740]]);
  }) }), [WX, 3, -2], { noShadow: true });
  R.vanDot = E.sphere(0.12, E.mat("#ffe27a", { emissive: "#ffc23a", glow: 2 }), [WX + 0.55, 3.75, -1.9], { seg: 14 });
}

const phGauge = (a) => (g, w) => { if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.min(1, a);
  g.fillStyle = "rgba(8,24,40,.85)"; g.beginPath(); g.roundRect(680 * k, 560 * k, 340 * k, 140 * k, 24 * k); g.fill();
  const gr = g.createLinearGradient(710 * k, 0, 990 * k, 0); ["#e63946", "#ffd34a", "#5ad08a", "#3a8ad0", "#7a3ad0"].forEach((c, i) => gr.addColorStop(i / 4, c)); g.fillStyle = gr; g.fillRect(710 * k, 660 * k, 280 * k, 20 * k);
  g.fillStyle = "#fff"; g.beginPath(); g.moveTo((710 + 280 * 0.68) * k, 650 * k); g.lineTo((700 + 280 * 0.68) * k, 625 * k); g.lineTo((720 + 280 * 0.68) * k, 625 * k); g.fill();
  g.font = `900 ${56 * k}px CizgiFont, Nunito, sans-serif`; g.textAlign = "center"; g.fillText("pH 9,5", 850 * k, 605 * k); g.restore(); };

function reset() { hide(R.others, R.fizz, R.eggs, R.jumpers); R.hero.position.y = -50; R.lava.scale.x = 0.001; R.hero.scale.setScalar(1); }

const HOOK_CAM = { pos: [0.1, 1.45, 3.9], look: [0, 1.3, -1], fov: 46 };
function hookScene(E, lf) {
  put(R.hero, 0.05 + 0.25 * Math.sin(lf / 40), 1.25 + 0.06 * Math.sin(lf / 15), -0.6, 0.35 * Math.cos(lf / 40) - 0.2, 0.8); swim(R.hero, lf);
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), t = sh.t, A = [], FX = [];
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = UNDER, dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  const shake = (f0, a, d) => { const s = E.shake(f, f0, a, d); cam.pos = cam.pos.map((v, i) => v + s[i]); };
  reset();
  R.creekTex.offset.y = f * 0.02;
  const under = (a = 0.14) => tint("#0a5a9a", a);

  switch (sh.name) {
    case "hook": {
      hookScene(E, f);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.1, 1.45, 3.4], look: [0, 1.3, -1], fov: 46 }], { creep: 0 });
      focusPt = [0, 0, -1]; dof = { focus: [0, 1.25, -0.6], amount: 3 };
      overlay = all(under(), line("TEK BALIK", 330, ACC, 160));
      break;
    }
    case "map": {
      R.ring.scale.setScalar(1 + 0.25 * Math.abs(Math.sin(f / 6)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [MX + 0.3, 3, 4.8], look: [MX + 0.3, 3, -2], fov: 46 }, { f: sh.f1, pos: [MX + 1.8, 3.1, 3.0], look: [MX + 1.8, 3.1, -2], fov: 46 }]);
      light = "day"; focusPt = [MX, 0, -2];
      overlay = all(line("EN BÜYÜK", 330, "#ffe27a", 140, X.span(f, sw(3) - 4, sw(3) + 4)), line("SODALI GÖL", 470, ACC, 110, X.span(f, sw(4) - 2, sw(4) + 6)));
      break;
    }
    case "soda": {
      hookScene(E, f);
      R.others.forEach((o, i) => { const q = ((f - sh.f0) / 55 + i * 0.25) % 1, d = Math.sin(q * Math.PI); put(o, X.lerp(-2.4, -0.7, d) + (i % 2) * 0.1, 0.9 + i * 0.25, -1.0 - (i % 2) * 0.5, d > 0.95 || q > 0.5 ? Math.PI : 0, 1); swim(o, f, 2);
        if (d > 0.85) FX.push({ kind: "cross", pos: [-0.6, 1.2 + i * 0.25, -0.8], size: 0.25 }); });
      R.fizz.forEach((b, i) => { const q = ((f + i * 7) % 50) / 50; b.visible = true; b.position.set(-1.4 + (i * 0.17) % 2.8, 0.3 + q * 2.4, -0.8 + (i % 3) * 0.2); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.4, 1.5, 3.6], look: [-0.5, 1.3, -1], fov: 46 }, { f: sh.f1, pos: [-0.3, 1.5, 3.2], look: [-0.4, 1.3, -1], fov: 46 }]);
      focusPt = [0, 0, -1];
      overlay = all(under(), phGauge(X.span(f, sw(3) - 4, sw(3) + 4)), card("Sodalı su", "çoğu balık dayanamaz"));
      break;
    }
    case "volcano": {
      const boom = sw(4); // "patlaması"
      if (f >= boom - 2) FX.push({ kind: "puff", pos: [VX + 6, 7.5, -15], size: 6, t: X.span(f, boom - 2, boom + 30) * 0.8 });
      R.lava.scale.x = Math.max(0.001, X.smooth(X.span(f, sw(5), sw(7) + 8))); // "gölün" → "kapattı"
      cam = E.camAt(f, [{ f: sh.f0, pos: [VX - 2, 3.2, 6], look: [VX + 3, 3, -12], fov: 52 }, { f: sh.f1, pos: [VX - 1.5, 4.5, 4], look: [VX + 3, 0.5, -8], fov: 52 }]);
      shake(boom, 0.1, 16); light = ["day", "dramatic", 0.5]; focusPt = [VX + 3, 0, -10];
      if (f >= boom && f < boom + 6) flash = 0.3;
      overlay = all(line("YÜZ BİNLERCE", 330, "#ffd38a", 110, X.span(f, sh.f0, sh.f0 + 8)), line("YIL ÖNCE", 450, "#ffffff", 90, X.span(f, sh.f0 + 4, sh.f0 + 12)), card("Nemrut yanardağı", "gölün çıkışını kapattı"));
      break;
    }
    case "adapt": {
      hookScene(E, f); R.hero.scale.setScalar(0.8 * (1 + 0.08 * Math.sin(f / 5)));
      FX.push({ kind: "sparkle", pos: [0.3, 1.6, -0.4], size: 0.8, t: t / 12 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.6, 1.5, 2.6], look: [0.05, 1.25, -0.6], fov: 44 }, { f: sh.f1, pos: [0.4, 1.4, 2.2], look: [0.05, 1.25, -0.6], fov: 44 }]);
      focusPt = [0, 0, -0.6];
      overlay = all(under(), card("İnci kefali", "Alburnus tarichi · sodaya uyum sağladı"));
      break;
    }
    case "eggs": {
      hookScene(E, f);
      R.eggs.forEach((e, i) => { const fade = 1 - X.span(f, sw(1) + i * 3, sw(1) + 14 + i * 3); e.visible = fade > 0.02; e.position.set(-0.6 + (i % 3) * 0.3, 0.5 + Math.floor(i / 3) * 0.25, -0.3); e.scale.setScalar(Math.max(0.001, fade)); });
      if (f > sw(3)) FX.push({ kind: "cross", pos: [0.32, 0.42, -0.1], size: 0.26 * X.back(X.span(f, sw(3), sw(3) + 8)) }); // "bırakamıyor"
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.1, 1.2, 2.6], look: [-0.1, 0.9, -0.5], fov: 46 }, { f: sh.f1, pos: [-0.1, 1.2, 2.3], look: [-0.1, 0.9, -0.5], fov: 46 }]);
      focusPt = [0, 0, -0.5];
      overlay = all(under(), card("Yumurta", "bu suda gelişemiyor"));
      break;
    }
    case "migrate": {
      R.jumpers.forEach((j, i) => { const q = ((f - sh.f0) / 22 + i * 0.37) % 1, z = -1 - i * 1.3 - q * 0.8; put(j, DX - 0.6 + (i % 3) * 0.6, 0.15 + 0.9 * Math.sin(q * Math.PI), z, -Math.PI / 2, 1); j.rotation.z = 0.9 * Math.cos(q * Math.PI); swim(j, f, 2); if (q < 0.08) FX.push({ kind: "puff", pos: [j.position.x, 0.2, z], size: 0.5, t: q * 10 }); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [DX + 1.2, 1.6, 3.0], look: [DX, 0.6, -5], fov: 50 }, { f: sh.f1, pos: [DX + 1.0, 1.5, 2.2], look: [DX, 0.6, -6], fov: 50 }]);
      light = "day"; focusPt = [DX, 0, -4];
      overlay = card("Her bahar", "akıntıya karşı zıplayarak derelere göç");
      break;
    }
    case "end": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        R.vanDot.scale.setScalar(1 + 0.4 * Math.abs(Math.sin(f / 6)));
        cam = E.camAt(f, [{ f: sh.f0, pos: [WX, 3, 4.6], look: [WX, 3, -2], fov: 46 }, { f: LOOP, pos: [WX + 0.4, 3.4, 3.4], look: [WX + 0.45, 3.5, -2], fov: 46 }]);
        light = "day"; focusPt = [WX, 0, -2];
        overlay = all(line("SADECE VAN'DA", 330, "#ffe27a", 130, X.span(f, sh.f0 + 2, sh.f0 + 10)));
      } else {
        hookScene(E, f - (END - 1));
        cam = E.camAt(f, [{ f: LOOP, pos: [0.1, 1.45, 3.4], look: [0, 1.3, -1], fov: 46 }, { f: END - 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0, -1]; dof = { focus: [0, 1.25, -0.6], amount: 3 * back };
        overlay = all(under(), line("TEK BALIK", 330, ACC, 160, back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}

// ---------- ortak: çekim zamanlaması + 2D katman ----------
let SHOTS = null, END = 1100, SW = [];
function buildShots(E) {
  const fps = E.fps, w = E.words; SHOTS = [[0, NAMES[0]]]; SW = [0];
  for (let i = 0; i < w.length - 1 && SHOTS.length < NAMES.length; i++)
    if (/[.?!…]["']?$/.test(w[i].w)) { SHOTS.push([Math.round(w[i + 1].s * fps) - 3, NAMES[SHOTS.length]]); SW.push(i + 1); }
  while (SHOTS.length < NAMES.length) SHOTS.push([SHOTS[SHOTS.length - 1][0] + 90, NAMES[SHOTS.length]]);
  END = w.length ? Math.ceil((w[w.length - 1].e + 0.7) * fps) : 1100;
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const fit = (g, txt, size, k, maxW, wt = 900) => { let s = size; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; while (g.measureText(txt).width > maxW && s > 30) { s -= 4; g.font = `${wt} ${s * k}px CizgiFont, Nunito, sans-serif`; } return s; };
const line = (txt, y, col, size, a = 1, sc = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a)); g.textAlign = "center"; g.textBaseline = "middle";
  g.translate(w / 2, y * k); g.scale(sc, sc);
  fit(g, txt, size, k, w * 0.86 / sc); g.lineJoin = "round"; g.lineWidth = 18 * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
const card = (title, sub, a = 1) => (g, w) => {
  if (a <= 0.01) return; const k = w / 1080, x = 70 * k, y = 1390 * k; g.save(); g.globalAlpha = Math.max(0, Math.min(1, a));
  const ts = fit(g, title, 46, k, w * 0.78); const tw = g.measureText(title).width; const ss = fit(g, sub, 30, k, w * 0.78, 700); const sw = g.measureText(sub).width;
  const pw = Math.max(420 * k, Math.max(tw, sw) + 70 * k);
  g.fillStyle = CARDBG; g.beginPath(); g.roundRect(x, y, pw, 112 * k, 22 * k); g.fill(); g.fillStyle = ACC; g.fillRect(x, y, 10 * k, 112 * k);
  g.textBaseline = "middle"; g.textAlign = "left"; g.font = `900 ${ts * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = "#fff"; g.fillText(title, x + 34 * k, y + 40 * k);
  g.font = `700 ${ss * k}px CizgiFont, Nunito, sans-serif`; g.fillStyle = SUBC; g.fillText(sub, x + 34 * k, y + 82 * k); g.restore();
};
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const stampTxt = (txt, y, col, size, p, rot = -0.12) => (g, w) => { // damga: büyükten oturur
  if (p <= 0.01) return; const k = w / 1080, sc = 1 + 1.4 * Math.pow(1 - Math.min(1, p), 2); g.save(); g.globalAlpha = Math.min(1, p * 2); g.translate(w / 2, y * k); g.rotate(rot); g.scale(sc, sc);
  const s = fit(g, txt, size, k, w * 0.7); const tw = g.measureText(txt).width;
  g.lineWidth = 12 * k; g.strokeStyle = col; g.strokeRect(-tw / 2 - 30 * k, -s * k * 0.62, tw + 60 * k, s * k * 1.24);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(txt, 0, s * k * 0.04); g.restore();
};
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
function put(o, x, y, z, yaw = 0, s = 1) { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.setScalar(Math.max(0.001, s)); o.visible = true; }
function hide(...os) { os.flat().forEach((o) => { o.visible = false; o.position.y = -50; o.scale.setScalar(1); o.rotation.set(0, 0, 0); }); }
const fin = (story, overlay, f, E, BEGEN_KELIME, CTA_Y) => ({ ...story, overlay: (g, w, h, s) => { if (overlay) overlay(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } });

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
