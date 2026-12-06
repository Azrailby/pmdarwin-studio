// Havai fişek renkleri — PMDARWIN (Barış anlatıcı sesi). Kaynak: American Chemical Society.
export const meta = { fps: 30 };
const BEGEN_KELIME = 20, CTA_Y = 0.068;

const NAMES = ["hook", "salts", "burn", "colors", "hard", "heat", "master"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const WX = 60;            // atölye (iç mekân)
const FZ = -25;           // havai fişeklerin patladığı düzlem
const COL = { red: "#ff3b3b", green: "#3dff6e", yellow: "#ffd23a", blue: "#3a6bff", pink: "#ff6ad8", pale: "#dfe4ff" };
const PALS = [COL.red, COL.green, COL.yellow, COL.blue, COL.pink];
const DISH = [[-0.42, COL.red, "Sr"], [-0.14, COL.green, "Ba"], [0.14, COL.yellow, "Na"], [0.42, COL.blue, "Cu"]];
let R = {};

function glowTex(E) { return canvasTex(E, 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }); }
function windowsTex(E, seed) { return canvasTex(E, 256, 512, (c, w, h) => { c.fillStyle = "#1a2040"; c.fillRect(0, 0, w, h); let s = seed; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); for (let y = 20; y < h - 20; y += 44) for (let x = 18; x < w - 30; x += 50) { c.fillStyle = r() < 0.55 ? "#ffd98a" : "#2a3260"; c.fillRect(x, y, 28, 24); } }); }
function posterTex(E) {
  return canvasTex(E, 1024, 1024, (c, w, h) => {
    c.fillStyle = "#f4ead0"; c.fillRect(0, 0, w, h); c.strokeStyle = "#0e1220"; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#0e1220"; c.font = "900 70px CizgiFont, Nunito, sans-serif"; c.fillText("HAVAİ FİŞEK KESİTİ", w / 2, 90);
    const cx = w / 2, cy = 540;
    c.fillStyle = "#b8864a"; c.beginPath(); c.arc(cx, cy, 330, 0, 7); c.fill(); c.lineWidth = 10; c.stroke();
    c.fillStyle = "#4a4a52"; c.beginPath(); c.arc(cx, cy, 285, 0, 7); c.fill(); c.stroke();
    const cols = PALS.slice(0, 4);
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 18 - ring * 6; i++) { const a = (i / (18 - ring * 6)) * Math.PI * 2 + ring * 0.2, rr = 230 - ring * 80; c.fillStyle = cols[(i + ring) % 4]; c.beginPath(); c.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 36, 0, 7); c.fill(); c.lineWidth = 6; c.stroke(); }
    c.fillStyle = "#222"; c.beginPath(); c.arc(cx, cy, 70, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.font = "900 44px CizgiFont, Nunito, sans-serif"; c.fillText("BARUT", cx, cy);
    c.fillStyle = "#c0202a"; c.font = "900 58px CizgiFont, Nunito, sans-serif"; c.fillText("RENKLİ YILDIZLAR = METAL TUZU", w / 2, 950);
  });
}

function makeFw(E, THREE) {
  const g = E.group(null, [0, -80, 0]), mat = E.flat("#ffffff", { fog: false }), parts = [], N = 46;
  for (let k = 0; k < N; k++) { const y = 1 - (2 * (k + 0.5)) / N, r = Math.sqrt(1 - y * y), a = k * 2.39996; const m = E.sphere(0.17, mat, [0, 0, 0], { parent: g, seg: 6 }); m.castShadow = false; m.userData.noink = true; m.userData.dir = [r * Math.cos(a), y, r * Math.sin(a) * 0.6]; parts.push(m); }
  const rocket = E.sphere(0.16, E.flat("#fff2c0", { fog: false }), [0, -80, 0], { seg: 6 }); rocket.castShadow = false; rocket.userData.noink = true;
  const gm = new THREE.MeshBasicMaterial({ map: R.glowT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0.6 });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), gm); glow.userData.noink = true; glow.renderOrder = 2; E.scene.add(glow);
  return { g, mat, parts, rocket, glow, gm };
}
// t: fırlatmadan beri kare; c: patlama merkezi; rad: yarıçap
function fwDraw(fw, t, c, col, rad = 3.5, bright = 1) {
  const RISE = 16, DUR = 44;
  if (t < 0 || t > RISE + DUR) return;
  if (t < RISE) { const u = t / RISE, y = c[1] - 9 + 9 * (1 - Math.pow(1 - u, 2)); fw.rocket.position.set(c[0], y, c[2]); fw.rocket.visible = true; return; }
  const tt = t - RISE, r = rad * (1 - Math.pow(1 - Math.min(1, tt / 20), 3)), drop = 0.0035 * tt * tt * (rad / 3.5), fade = 1 - Math.max(0, (tt - 22) / (DUR - 22));
  fw.mat.color.set(col); fw.g.visible = true; fw.g.position.set(c[0], c[1] - drop, c[2]);
  fw.parts.forEach((m) => { const d = m.userData.dir; m.position.set(d[0] * r, d[1] * r, d[2] * r); m.scale.setScalar(Math.max(0.001, fade * (rad / 3.5))); });
  fw.glow.visible = true; fw.glow.position.set(c[0], c[1] - drop * 0.5, c[2] - 0.5); fw.glow.scale.setScalar(rad * 2.8 * (0.5 + 0.5 * Math.min(1, tt / 8))); fw.gm.color.set(col); fw.gm.opacity = 0.75 * bright * Math.max(0, 1 - tt / 34);
}
// otomatik gösteri (kanca + son): t negatif olabilir (döngü dönüşü)
function autoShow(t, k = 1) {
  const P = 60, OFF = [30, 52, 8, 42];
  for (let i = 0; i < 4; i++) {
    const n = Math.floor((t + OFF[i]) / P), age = t + OFF[i] - n * P, m = ((n % 5) + 5) % 5;
    const x = [-3.2, 3.4, -0.3, 4.6][i] + (((n * 37) % 5 + 5) % 5 - 2) * 0.7, y = [10.2, 9.0, 11.2, 7.8][i];
    fwDraw(R.fw[i], age, [x, y, FZ], PALS[(m * 3 + i) % 5], 3.4 * k);
  }
}

export function build(E) {
  const { S, T, THREE } = E;
  R.glowT = glowTex(E);
  R.ground = E.ground(T.grass("#2f5a34"), 600, 0.25, [0, -0.02, 0]);
  // ---- gece tepesi ----
  for (let i = 0; i < 14; i++) { const h = 4 + ((i * 7) % 9), w = 4 + (i % 3) * 1.5; E.box(w, h, 4, E.flat("#ffffff", { map: windowsTex(E, i + 3) }), [-36 + i * 5.4, 0, -62 - (i % 3) * 4]); }
  E.box(1.3, 0.45, 0.8, E.mat("#8a8a90", { map: T.stone("#8a8a90") }), [-0.55, 0, -0.1]);
  S.bush(-2.4, -1.2, 1, "#2f6a3a"); S.bush(2.6, -1.5, 1.1, "#2f6a3a"); S.tree(-4.5, -5, { type: "pine", s: 1.1, col: "#2a5a3a" }); S.tree(5, -6, { type: "pine", s: 1.2, col: "#2a5a3a" });
  E.actor("cocuk", { build: "kid", skin: "#f0c8a0", shirt: "#e84a5a", pants: "#3a4a7a", hair: "spiky", hairCol: "#3a2414", seed: 3131 });
  E.actor("anne", { skin: "#e8b48a", shirt: "#3a8ad0", pants: "#2a2a3a", hair: "long", hairCol: "#5a3018", seed: 3132 });
  R.fw = []; for (let i = 0; i < 5; i++) R.fw.push(makeFw(E, THREE));
  // ---- atölye ----
  S.room({ x: WX, z: -1, w: 6, d: 5, h: 3.4, wall: T.brick("#8a5a48"), floor: T.planks("#7a5a3a"), door: false, window: false });
  E.ground(T.planks("#7a5a3a"), 6, 0.35, [WX, 0.001, -1]);
  S.table(WX, -1.6, { w: 2.4, d: 1.0, col: "#7a4a2a" });
  S.shelf(WX - 2.1, -3.2, { seed: 7 });
  R.poster = E.label(posterTex(E), 1.2, 1.2, [WX + 1.5, 1.85, -3.45], {});
  R.jars = DISH.map(([dx, col, sym], i) => { const g = E.group(null, [WX - 1.05 + i * 0.2, 0.95, -1.85]); E.cyl(0.08, 0.08, 0.2, E.mat(col), [0, 0, 0], { parent: g, seg: 14 }); E.cyl(0.085, 0.085, 0.05, E.mat("#e8e0d0"), [0, 0.2, 0], { parent: g, seg: 14 }); E.label(T.sign(sym, { bg: "#ffffff", fg: "#0e1220", size: 200, border: null }), 0.12, 0.08, [0, 0.1, 0.085], { parent: g }); return g; });
  R.flames = DISH.map(([dx, col, sym]) => {
    E.cyl(0.1, 0.07, 0.04, E.mat("#5a5a62"), [WX + dx, 0.95, -1.3], { seg: 16 });
    E.label(T.sign(sym, { bg: "#fff4d8", fg: "#0e1220", size: 200 }), 0.16, 0.1, [WX + dx, 1.03, -1.12], {});
    const g = E.group(null, [WX + dx, 0.99, -1.3]), om = E.flat(col, { fog: false }), im = E.flat("#ffffff", { fog: false });
    const o = E.cone(0.075, 0.34, om, [0, 0, 0], { parent: g, seg: 12 }), n = E.cone(0.035, 0.16, im, [0, 0, 0.02], { parent: g, seg: 10 });
    o.userData.noink = n.userData.noink = true; o.castShadow = n.castShadow = false;
    return { g, om, col };
  });
  R.thermo = E.group(null, [WX + 0.78, 0.95, -1.35]);
  E.box(0.18, 0.04, 0.12, E.mat("#4a4a52"), [0, 0, 0], { parent: R.thermo });
  E.cyl(0.035, 0.035, 0.72, E.mat("#f4f4f8"), [0, 0.06, 0], { parent: R.thermo, seg: 12 });
  E.sphere(0.065, E.mat("#e8303a"), [0, 0.1, 0.0], { parent: R.thermo, seg: 12 });
  R.fill = E.group(R.thermo, [0, 0.1, 0.012]); E.cyl(0.024, 0.024, 1, E.mat("#e8303a"), [0, 0, 0], { parent: R.fill, seg: 10 });
  E.actor("usta", { skin: "#d8a07a", shirt: "#4a6a8a", pants: "#3a3a42", apron: "#c8b898", glasses: true, hat: "beret", hatCol: "#2a2a30", hair: "short", hairCol: "#6a6a6a", moustache: true, seed: 3133 });
}

const pm = (x) => ((x % 1) + 1) % 1;
const NIGHT = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.9, az: 30, el: 40, sky: "#6a78b0", ground: "#2a2a3a", hemiI: 1.0, amb: 0.32, top: "#040618", bot: "#1e2450", fog: "#141838", fogNear: 70, fogFar: 260, card: "#e0e0ff", sat: 1.12, warm: -0.02, con: 1.08, vig: 0.4 });
function reset() {
  R.fw.forEach((w) => { w.g.visible = false; w.rocket.visible = false; w.glow.visible = false; });
  R.flames.forEach((fl) => { fl.g.visible = false; fl.om.color.set(fl.col); });
  R.fill.scale.set(1, 0.08, 1);
}
function flames(f, on = [1, 1, 1, 1], k = 1) { R.flames.forEach((fl, i) => { if (!on[i]) return; fl.g.visible = true; const s = k * (on[i] === true ? 1 : on[i]); fl.g.scale.set(s, s * (1 + 0.18 * Math.sin(f * 0.9 + i * 2) + 0.08 * Math.sin(f * 2.3 + i)), s); }); }
const family = (A, f, st, o = {}) => {
  A.push({ id: "cocuk", pos: [-0.55, 0.45, -0.1], st: st(3131, { face: "smileOpen", arms: "cheer", phase: f / 16, ...o.kid }) });
  A.push({ id: "anne", pos: [0.6, 0, 0.1], st: st(3132, { face: "happy", arms: "hip", ...o.mom }) });
};

const HOOK_CAM = { pos: [0, 0.95, 6.2], look: [0, 5, -20], fov: 55 };
const hookOv = (a = 1) => hookQ("HAVAİ FİŞEK RENKLERİ", "NEREDEN GELİYOR?", a, "#ffffff", ACC);

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "interior", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();

  switch (sh.name) {
    case "hook": {
      light = NIGHT(X); autoShow(f); family(A, f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0, 0.95, 5.6], look: [0, 5, -20], fov: 55 }], { creep: 0 });
      focusPt = [0, 1, 0];
      overlay = all(hookOv(), card("HER RENK = BİR METAL", "Stronsiyum · Baryum · Sodyum · Bakır", X.span(f, sw(7) - 3, sw(7) + 5)));
      break;
    }
    case "salts": {
      const B = sw(3) - 3; // "metal tuzları" → kesit posteri
      if (f < B) {
        A.push({ id: "usta", pos: [WX + 0.15, 0, -2.5], st: st(3133, { face: "smile", arms: "present", look: -0.6 }) });
        cam = E.camAt(f, [{ f: sh.f0, pos: [WX - 0.2, 1.45, 1.1], look: [WX - 0.2, 1.15, -2.4], fov: 50 }, { f: B, pos: [WX - 0.2, 1.4, 0.6], look: [WX - 0.2, 1.15, -2.4], fov: 50 }]);
        focusPt = [WX, 1, -2];
        overlay = all(line("HAVAİ FİŞEĞİN", 330, "#ffffff", 120), line("İÇİNE NE KONUR?", 450, ACC, 115));
      } else {
        cam = E.camAt(f, [{ f: B, pos: [WX + 1.5, 1.8, 0.4], look: [WX + 1.5, 1.75, -3.45], fov: 50 }, { f: sh.f1, pos: [WX + 1.5, 1.8, -0.1], look: [WX + 1.5, 1.75, -3.45], fov: 50 }]);
        focusPt = [WX + 1.5, 1.85, -3.45];
        overlay = all(line("İÇİNE", 330, "#ffffff", 120), line("METAL TUZLARI", 450, ACC, 125, X.span(f, sw(4) - 3, sw(4) + 6)));
      }
      break;
    }
    case "burn": {
      const C = sw(3) - 3; // "kendi" → renkler açılır
      flames(f, [1, 1, 1, 1], X.back(X.span(f, sh.f0, sh.f0 + 10)));
      if (f < C) R.flames.forEach((fl) => fl.om.color.set("#ff9a3a"));
      else R.flames.forEach((fl, i) => fl.om.color.lerpColors(new E.THREE.Color("#ff9a3a"), new E.THREE.Color(fl.col), X.span(f, C + i * 4, C + i * 4 + 6)));
      cam = E.camAt(f, [{ f: sh.f0, pos: [WX, 1.3, 1.0], look: [WX, 1.15, -1.3], fov: 50 }, { f: sh.f1, pos: [WX, 1.27, 0.55], look: [WX, 1.15, -1.3], fov: 50 }]);
      focusPt = [WX, 1.1, -1.3];
      overlay = all(tint("#000010", 0.12), line("YANDIĞINDA", 330, "#ffffff", 120), line("HER METAL KENDİ RENGİ", 450, ACC, 100, X.span(f, C, C + 6)));
      break;
    }
    case "colors": {
      light = NIGHT(X);
      const keys = [[sw(0), COL.red, "KIRMIZI", "STRONSİYUM", -2.2], [sw(3), COL.green, "YEŞİL", "BARYUM", 2.4], [sw(6), COL.yellow, "SARI", "SODYUM", -1.6], [sw(9), COL.blue, "MAVİ", "BAKIR", 1.8]];
      let cur = keys[0];
      keys.forEach((kk, i) => { const t0 = kk[0] - 18; if (f >= kk[0] - 6) cur = kk; fwDraw(R.fw[i], f - t0, [kk[4], 10.2 + (i % 2) * 0.8, FZ], kk[1], 4.2); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.6, 6], look: [0, 8.2, -25], fov: 55 }, { f: sh.f1, pos: [0, 2.8, 3.5], look: [0, 8.4, -25], fov: 55 }]);
      focusPt = [0, 1, 0];
      const a = X.span(f, cur[0] - 6, cur[0]);
      overlay = all(tint(cur[1], 0.1 * a), line(cur[2], 330, cur[1], 140, a), line("= " + cur[3], 470, "#ffffff", 120, a));
      break;
    }
    case "hard": {
      A.push({ id: "usta", pos: [WX + 0.15, 0, -2.5], st: st(3133, { face: "frown", arms: "think", sweat: true }) });
      flames(f, [0, 0, 0, 1], 0.75 + 0.1 * Math.sin(f * 0.5));
      cam = E.camAt(f, [{ f: sh.f0, pos: [WX + 0.1, 1.55, 1.2], look: [WX + 0.1, 1.25, -2.4], fov: 50 }, { f: sh.f1, pos: [WX + 0.1, 1.55, 0.7], look: [WX + 0.1, 1.25, -2.4], fov: 50 }]);
      focusPt = [WX, 1.6, -2.4];
      overlay = all(line("EN ZOR RENK", 330, "#ffffff", 120), stampTxt("MAVİ", 480, COL.blue, 140, X.span(f, sw(3) - 2, sw(3) + 6), -0.08));
      break;
    }
    case "heat": {
      const H0 = sw(2) - 3, H1 = sw(5); // "çok sıcakta" → "kaybediyor"
      const heat = X.smooth(X.span(f, H0, H1 + 6));
      flames(f, [0, 0, 0, 1], 1 + 0.5 * heat);
      R.flames[3].om.color.lerpColors(new E.THREE.Color(COL.blue), new E.THREE.Color("#fff6ea"), heat);
      R.fill.scale.set(1, 0.08 + 0.55 * heat, 1);
      cam = E.camAt(f, [{ f: sh.f0, pos: [WX + 0.58, 1.3, 0.3], look: [WX + 0.58, 1.18, -1.35], fov: 50 }, { f: sh.f1, pos: [WX + 0.58, 1.28, 0.0], look: [WX + 0.58, 1.18, -1.35], fov: 50 }]);
      focusPt = [WX + 0.5, 1.2, -1.3];
      overlay = all(tint("#ff6a2a", 0.12 * heat), line("ÇOK SICAKTA", 330, "#ff8a4a", 125), line("MAVİ SOLUP KAYBOLUR", 450, "#b8c8ff", 100, X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "master": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2)), U = sw(7) - 3; // "onu yapan usta"
      if (f >= LOOP) {
        light = NIGHT(X); const t = f - END; autoShow(t);
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o }); family(A, 0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, 0];
        overlay = all(tint("#ffffff", 0.7 * (1 - back)), hookOv(back));
      } else if (f < U) {
        light = NIGHT(X);
        fwDraw(R.fw[0], f - (sw(3) - 20), [0.2, 10.4, FZ], COL.blue, 5.2, 1.3);
        fwDraw(R.fw[1], f - (sw(3) - 2), [-3.2, 8.6, FZ], COL.blue, 3.0);
        family(A, f, st, { kid: { face: "laugh", arms: "point" }, mom: { face: "smileOpen", arms: "cheer" } });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, 0.95, 5.0], look: [0, 5.2, -20], fov: 55 }, { f: U, pos: [0, 0.95, 4.4], look: [0, 5.2, -20], fov: 55 }]);
        focusPt = [0, 1, 0];
        overlay = all(tint(COL.blue, 0.08), line("MAVİ FİŞEK", 330, "#7aa0ff", 130, X.span(f, sw(3) - 3, sw(3) + 6)), line("GÖRÜRSEN…", 460, "#ffffff", 115, X.span(f, sw(6) - 3, sw(6) + 6)));
      } else {
        A.push({ id: "usta", pos: [WX + 0.15, 0, -2.5], st: st(3133, { face: "laugh", arms: "cheer", phase: f / 14 }) });
        flames(f, [0, 0, 0, 1]);
        FX.push({ kind: "sparkle", t: (f % 30) / 30, pos: [WX - 0.6, 2.2, -2.3], size: 0.6 });
        cam = E.camAt(f, [{ f: U, pos: [WX + 0.1, 1.55, 1.0], look: [WX + 0.1, 1.25, -2.4], fov: 50 }, { f: LOOP, pos: [WX + 0.1, 1.55, 0.6], look: [WX + 0.1, 1.25, -2.4], fov: 50 }]);
        focusPt = [WX, 1.6, -2.4];
        overlay = all(line("USTA İŞİ!", 340, ACC, 150));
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
