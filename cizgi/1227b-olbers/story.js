// Olbers paradoksu: gece neden karanlık? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NASA; Harrison, Darkness at Night (1987).
export const meta = { fps: 30 };
const BEGEN_KELIME = 23, CTA_Y = 0.068;

const NAMES = ["hook", "why", "everydir", "bright", "answer", "age", "light", "expand", "proof"];
const INKC = "#0e0c1c", ACC = "#ffd84a", CARDBG = "rgba(12,12,30,.88)", SUBC = "#e6e4ff";
const SY = 200;           // uzay
const FX0 = 40;           // orman örneği
const BBX = 40, LTX = 80, EXX = 120; // uzayda: büyük patlama, ışık yolu, genişleme
let R = {};

function galaxyTex(E, hue) {
  return canvasTex(E, 256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    const gr = c.createRadialGradient(128, 128, 4, 128, 128, 60); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(1, "rgba(255,240,200,0)"); c.fillStyle = gr; c.beginPath(); c.arc(128, 128, 60, 0, 7); c.fill();
    for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 120; i++) { const t = i / 120, a = arm * Math.PI + t * 5, r = 10 + t * 110; c.fillStyle = `hsla(${hue},80%,${75 - t * 20}%,${0.9 - t * 0.6})`; c.beginPath(); c.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 0.9, 6 - t * 3, 0, 7); c.fill(); }
  });
}
function starField(E, n, rad, cy, cz, mat, store) {
  for (let i = 0; i < n; i++) {
    const a = i * 2.399963, el = Math.acos(1 - 2 * ((i + 0.5) / n)), r = rad * (0.9 + 0.1 * ((i * 7) % 10) / 10);
    const y = cy + Math.cos(el) * r; if (store && y < cy - rad * 0.05) continue;
    const s = E.sphere((0.25 + (i % 4) * 0.12) * (store ? 2.4 : 1), mat[i % mat.length], [Math.sin(el) * Math.cos(a) * r, y, cz + Math.sin(el) * Math.sin(a) * r], { seg: 6 }); s.userData.noink = true; s.castShadow = false;
    if (store) store.push(s);
  }
}

export function build(E) {
  const { S, T, THREE } = E;
  const SM = [E.flat("#ffffff", { fog: false }), E.flat("#fff2b0", { fog: false }), E.flat("#c8d8ff", { fog: false })];
  // ---- tepe (gece) ----
  E.ground(T.grass("#2a4a3a"), 600, 0.25, [0, -0.03, 0]);
  S.hills({ z: -60, col: "#1a2a3a", n: 7 });
  R.sky = []; starField(E, 1400, 150, 0, 0, SM, R.sky);
  R.sky.forEach((s, i) => (s.userData.k = (i * 0.618) % 1));
  // teleskop
  const tel = E.group(null, [0.9, 0, -0.3]);
  for (let i = 0; i < 3; i++) { const l = E.cyl(0.02, 0.02, 1.2, E.mat("#3a3a44"), [0, 0.55, 0], { parent: tel, seg: 5, center: true }); l.rotation.set(0.35 * Math.cos(i * 2.1), 0, 0.35 * Math.sin(i * 2.1)); }
  E.cyl(0.08, 0.1, 0.9, E.mat("#e8e8f0"), [0, 1.25, 0], { parent: tel, rot: [0.9, 0, 0.3], center: true, seg: 14 });
  E.actor("kiz", { build: "kid", skin: "#f0c8a0", shirt: "#e05a7a", pants: "#3a3a5a", hair: "bun", hairCol: "#3a2010", seed: 2721 });
  // ---- orman örneği (gündüz, yukarıdan) ----
  E.ground(T.grass("#6aa04a"), 50, 0.3, [FX0, -0.01, 0]);
  R.trunks = []; let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, r = 1.6 + rnd() * 9; const x = FX0 + Math.cos(a) * r, z = Math.sin(a) * r; R.trunks.push([x, z]); E.cyl(0.28, 0.32, 1.6, E.mat("#7a5030"), [x, 0, z], { seg: 10 }); E.sphere(0.75, E.mat(i % 2 ? "#4a8a3a" : "#3a7a32"), [x, 2.0, z], { seg: 10 }); }
  R.fkid = E.sphere(0.25, E.mat("#e05a7a"), [FX0, 0.25, 0], { seg: 14 });
  // görüş çizgileri: her yönde ilk gövdeye kadar
  R.sight = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2 + 0.1, dx = Math.cos(a), dz = Math.sin(a); let best = 12;
    for (const [x, z] of R.trunks) { const px = x - FX0, t = px * dx + z * dz; if (t <= 0) continue; const d = Math.hypot(px - t * dx, z - t * dz); if (d < 0.32 && t < best) best = t - 0.25; }
    const m = E.box(1, 0.06, 0.06, E.flat("#ffe04a"), [0, -50, 0], { center: true, noShadow: true }); m.userData = { a, L: best, noink: true }; R.sight.push(m);
  }
  // ---- uzay ----
  starField(E, 260, 90, SY, 0, SM, null);
  R.planet = E.sphere(0.6, E.mat("#3a7ad0"), [0, SY, 0], { seg: 24 });
  R.rays = []; R.rstars = [];
  for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 + 0.2; const m = E.box(1, 0.05, 0.05, E.flat("#ffe04a", { fog: false }), [0, -50, 0], { center: true, noShadow: true }); m.userData = { a, L: 3.2 + (k % 4) * 0.7, noink: true }; R.rays.push(m); const st = E.sphere(0.22, E.flat("#fff6c0", { fog: false }), [0, -50, 0], { seg: 10 }); st.userData.noink = true; R.rstars.push(st); }
  // büyük patlama + galaksiler
  R.bang = E.sphere(1, E.flat("#fff6d0", { fog: false }), [BBX, SY, 0], { seg: 24 }); R.bang.userData.noink = true;
  R.gals = []; for (let i = 0; i < 18; i++) { const m = E.plane(1.3, 1.3, E.flat("#ffffff", { map: galaxyTex(E, [40, 200, 280, 20][i % 4]), transparent: true, fog: false, side: THREE.DoubleSide }), [0, -50, 0], { noink: true, noShadow: true }); m.material.depthWrite = false; m.userData.d = [Math.cos(i * 2.399) * (0.4 + (i % 5) * 0.25), Math.sin(i * 2.399) * (0.5 + (i % 4) * 0.35)]; R.gals.push(m); }
  // ışık yolu: Dünya altta, yıldızlar yukarıda (farklı uzaklık)
  R.earth = E.sphere(0.9, E.mat("#3a7ad0"), [LTX, SY - 5.2, 0], { seg: 28 });
  E.sphere(0.5, E.mat("#4aa04a"), [LTX + 0.3, SY - 4.9, 0.55], { seg: 12, scale: [1, 0.7, 0.4] });
  R.lstars = []; R.beams = []; R.heads = [];
  [[-0.9, 1.0], [0.8, 3.0], [-0.6, 5.4], [0.7, 8.0], [-0.2, 11.0]].forEach(([dx, d], i) => {
    const st = E.sphere(0.32, E.flat("#fff2a0", { fog: false }), [LTX + dx, SY - 5.2 + d + 1.2, -1], { seg: 12 }); st.userData.noink = true; R.lstars.push(st);
    const b = E.box(0.07, 1, 0.07, E.flat("#ffe04a", { fog: false }), [0, -50, 0], { center: true, noShadow: true }); b.userData.noink = true; R.beams.push(b);
    const h = E.sphere(0.16, E.flat("#ffffff", { fog: false }), [0, -50, 0], { seg: 10 }); h.userData.noink = true; R.heads.push(h);
  });
  // genişleme ızgarası
  R.egals = []; for (let i = -2; i <= 2; i++) for (let j = -3; j <= 3; j++) { const m = E.plane(0.9, 0.9, E.flat("#ffffff", { map: galaxyTex(E, [40, 200, 280][(i + j + 9) % 3]), transparent: true, fog: false, side: THREE.DoubleSide }), [0, -50, 0], { noink: true, noShadow: true }); m.material.depthWrite = false; m.userData.g = [i, j]; R.egals.push(m); }
}

const pm = (x) => ((x % 1) + 1) % 1;
function reset() { hide(...R.sight, ...R.rays, ...R.rstars, ...R.gals, ...R.beams, ...R.heads, ...R.egals); R.bang.visible = false; R.sky.forEach((s) => (s.visible = true)); }
const NIGHT = (X) => ({ ...X.LIGHTS.dramatic, sun: "#aab8ff", sunI: 0.9, az: 30, el: 40, sky: "#6a78b0", ground: "#1a2a2a", hemiI: 1.0, amb: 0.3, top: "#03051a", bot: "#141c40", fog: "#0c1028", fogNear: 60, fogFar: 260, card: "#dcdcff", sat: 1.1, warm: -0.02, con: 1.08, vig: 0.42 });
const SPACE = (X) => ({ ...X.LIGHTS.day, sun: "#fff2d0", sunI: 1.6, az: 20, el: 50, sky: "#8090c0", ground: "#101020", hemiI: 0.6, amb: 0.3, top: "#02030c", bot: "#080c20", fog: "#02030c", fogNear: 400, fogFar: 600, card: "#ffffff", sat: 1.15, warm: 0.0, con: 1.08, vig: 0.4 });
const BRIGHT = (X, t) => { const a = NIGHT(X), b = { ...a, top: "#fff0b0", bot: "#fff8e0", fog: "#fff4d0", hemiI: 1.6, amb: 0.6 }; const o = {}; for (const k in a) o[k] = typeof a[k] === "number" ? a[k] + (b[k] - a[k]) * t : a[k]; o.top = mixC(a.top, b.top, t); o.bot = mixC(a.bot, b.bot, t); o.fog = mixC(a.fog, b.fog, t); return o; };
function mixC(a, b, t) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); const c = (s) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, "0"); return "#" + c(16) + c(8) + c(0); }
function skyCount(k) { R.sky.forEach((s) => (s.visible = s.userData.k < k)); }

const HOOK_CAM = { pos: [0.5, 0.75, 3.6], look: [0, 2.6, -4], fov: 54 };
const hookOv = (a = 1) => all(hookQ("SAYISIZ YILDIZ VAR…", "GECE NEDEN KARANLIK?", a, "#ffffff", ACC));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = NIGHT(X), dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset(); skyCount(0.35);
  const kid = (o) => A.push({ id: "kiz", pos: [-0.2, 0, 0.6], st: st(2721, { face: "wow", arms: "point", headTilt: -6, look: 0.3, ...o }) });

  switch (sh.name) {
    case "hook": {
      kid({});
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.5, 0.75, 3.2], look: [0, 2.7, -4], fov: 54 }], { creep: 0 });
      focusPt = [0, 1, 0];
      overlay = all(hookOv(), card("MİLYARLARCA YILDIZ", "Ama gece yine karanlık", X.span(f, sw(1), sw(1) + 6)));
      break;
    }
    case "why": {
      kid({ face: "think", arms: "shrug", headTilt: 4 });
      FX.push({ kind: "question", pos: [0.3, 2.0, 0.6], size: 0.6 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 0.95, 3.4], look: [0, 1.05, 0], fov: 50 }, { f: sh.f1, pos: [0.2, 0.95, 3.0], look: [0, 1.05, 0], fov: 50 }]);
      focusPt = [0, 1, 0.6];
      overlay = all(line("O ZAMAN GECE", 330, "#ffffff", 115), line("NEDEN KARANLIK?", 450, ACC, 120, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "everydir": {
      const B = sw(6) - 2; // "denk gelmen" → orman örneği
      if (f < B) {
        light = SPACE(X);
        const p = X.span(f, sh.f0 + 4, B - 6);
        R.rays.forEach((m, k) => { const u = X.easeOut(X.span(p, k / 20, k / 20 + 0.45)); if (u <= 0) return; const L = m.userData.L * u, a = m.userData.a; put(m, Math.cos(a) * L / 2, SY + Math.sin(a) * L / 2, 0, 0, [L, 1, 1]); m.rotation.z = a; if (u >= 0.99) put(R.rstars[k], Math.cos(a) * m.userData.L, SY + Math.sin(a) * m.userData.L, 0, 0, 1 + 0.3 * Math.sin(f / 4 + k)); });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0, SY, 11], look: [0, SY, 0], fov: 50 }, { f: B, pos: [0, SY, 12.5], look: [0, SY, 0], fov: 50 }]);
        focusPt = [0, SY, 0];
        overlay = all(line("HER YÖNE BAKSAN", 330, "#ffffff", 115), line("BİR YILDIZA DENK GELİRDİN", 450, ACC, 90, X.span(f, sw(4) - 3, sw(4) + 6)));
      } else {
        light = "day";
        const p = X.span(f, B, B + 40);
        R.sight.forEach((m, k) => { const u = X.easeOut(X.span(p, k / 30, k / 30 + 0.5)); if (u <= 0) return; const L = Math.max(0.01, m.userData.L * u), a = m.userData.a; put(m, FX0 + Math.cos(a) * L / 2, 0.8, Math.sin(a) * L / 2, -a, [L, 1, 1]); });
        cam = E.camAt(f, [{ f: B, pos: [FX0 + 0.01, 16, 3], look: [FX0, 0, 0], fov: 50 }, { f: sh.f1, pos: [FX0 + 0.01, 14, 2.6], look: [FX0, 0, 0], fov: 50 }]);
        focusPt = [FX0, 0, 0];
        overlay = all(line("ORMAN ÖRNEĞİ", 330, "#ffffff", 120), line("HER BAKIŞ BİR AĞACA ÇARPAR", 450, "#ffe04a", 85, X.span(f, B + 20, B + 28)), card("SONSUZ ORMAN = SONSUZ EVREN", "Her bakış bir ağaca / yıldıza denk gelir"));
      }
      break;
    }
    case "bright": {
      const t = X.smooth(X.span(f, sh.f0, sw(3) + 6));
      skyCount(0.35 + 0.65 * t);
      light = BRIGHT(X, t * 0.85);
      const C = sw(3) + 20; // sessizlik: ikinci açı (göz kamaşıyor)
      if (f < C) {
        kid({ face: "shock", arms: "up", headTilt: -6 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.5, 0.75, 3.6], look: [0, 2.6, -4], fov: 54 }, { f: C, pos: [0.5, 0.8, 4.4], look: [0, 3.0, -4], fov: 54 }]);
      } else {
        kid({ face: "laugh", arms: "facepalm", headTilt: 0, sweat: true });
        cam = E.camAt(f, [{ f: C, pos: [0.2, 0.95, 3.0], look: [-0.1, 1.0, 0], fov: 50 }, { f: sh.f1, pos: [0.2, 0.95, 2.7], look: [-0.1, 1.0, 0], fov: 50 }]);
      }
      focusPt = [0, 1, 0.6];
      overlay = all(tint("#fff6d0", 0.55 * t), line("GÖKYÜZÜ GÜNDÜZ GİBİ", 330, "#ffffff", 100), line("PARLAMALIYDI!", 450, "#ff9a3a", 125, X.span(f, sw(3) - 3, sw(3) + 6)));
      break;
    }
    case "answer": {
      kid({ face: "happy", arms: "point", headTilt: 0 });
      FX.push({ kind: "idea", pos: [0.15, 2.05, 0.6], size: 0.55 * X.back(X.span(f, sh.f0, sh.f0 + 8)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.2, 0.95, 3.2], look: [0, 1.05, 0], fov: 50 }, { f: sh.f1, pos: [0.2, 0.95, 2.9], look: [0, 1.05, 0], fov: 50 }]);
      focusPt = [0, 1, 0.6];
      overlay = line("CEVAP ŞU:", 360, ACC, 150, X.back(X.span(f, sh.f0, sh.f0 + 8)));
      break;
    }
    case "age": {
      light = SPACE(X);
      const t = X.span(f, sh.f0, sh.f1), b = X.easeOut(X.span(f, sh.f0, sh.f0 + 20));
      R.bang.visible = true; R.bang.scale.setScalar(0.2 + 0.8 * b * (1 - 0.7 * t)); R.bang.position.set(BBX, SY, 0);
      const spread = 0.3 + 3.2 * X.easeOut(t);
      R.gals.forEach((g, i) => { const [dx, dy] = g.userData.d; put(g, BBX + dx * spread, SY + dy * spread, -0.5 - (i % 3) * 0.3, 0, 0.4 + 0.8 * Math.min(1, t * 3)); g.rotation.z = f * 0.01 + i; });
      flash = 0.7 * (1 - X.span(f, sh.f0, sh.f0 + 8));
      cam = E.camAt(f, [{ f: sh.f0, pos: [BBX, SY, 7], look: [BBX, SY, 0], fov: 50 }, { f: sh.f1, pos: [BBX, SY, 10.5], look: [BBX, SY, 0], fov: 50 }]);
      focusPt = [BBX, SY, 0];
      const bar = (g, w) => { const k = w / 1080, x0 = 140 * k, x1 = 940 * k, y = 1500 * k, p = X.smooth(X.span(f, sw(1), sh.f1 - 20)); g.save(); g.lineCap = "round"; g.lineWidth = 26 * k; g.strokeStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.strokeStyle = ACC; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (x1 - x0) * p, y); g.stroke();
        g.font = FONT(900, 40 * k); g.lineJoin = "round"; g.lineWidth = 9 * k; g.strokeStyle = INKC; g.fillStyle = "#fff"; g.textAlign = "left"; g.strokeText("BAŞLANGIÇ", x0 - 20 * k, y - 50 * k); g.fillText("BAŞLANGIÇ", x0 - 20 * k, y - 50 * k); g.textAlign = "right"; if (p > 0.95) { g.strokeText("BUGÜN", x1 + 20 * k, y - 50 * k); g.fillText("BUGÜN", x1 + 20 * k, y - 50 * k); } g.restore(); };
      overlay = all(line("EVREN SONSUZ", 330, "#ffffff", 120), line("YAŞTA DEĞİL", 450, ACC, 130, X.span(f, sw(2) - 3, sw(2) + 6)), bar, card("≈ 13,8 MİLYAR YIL", "Evrenin bir başlangıcı var", X.span(f, sw(3) + 10, sw(3) + 20)));
      break;
    }
    case "light": {
      light = SPACE(X);
      const reach = 1.2 + 4.8 * X.smooth(X.span(f, sh.f0, sh.f1)); // ışığın aldığı yol
      R.lstars.forEach((s, i) => { const sx = s.position.x, sy = s.position.y, d = sy - (SY - 5.2 + 0.9); const L = Math.min(d, reach + i * 0.2); put(R.beams[i], sx, sy - L / 2, -1, 0, [1, L, 1]); if (L < d) put(R.heads[i], sx, sy - L, -1, 0, 1 + 0.25 * Math.sin(f / 3 + i)); });
      cam = E.camAt(f, [{ f: sh.f0, pos: [LTX + 0.2, SY - 1.5, 13], look: [LTX, SY + 0.2, 0], fov: 50 }, { f: sh.f1, pos: [LTX + 0.2, SY - 1.5, 12], look: [LTX, SY + 0.2, 0], fov: 50 }]);
      focusPt = [LTX, SY, 0];
      overlay = all(line("EN UZAK YILDIZLARIN IŞIĞI", 330, "#ffffff", 90), line("HENÜZ ULAŞAMADI", 450, "#ff8a5a", 120, X.span(f, sw(5) - 3, sw(5) + 6)), note("YOLDA…", X.span(f, sw(5), sw(5) + 6), 820, 640));
      break;
    }
    case "expand": {
      light = SPACE(X);
      const a = 1 + 0.9 * X.smooth(X.span(f, sh.f0, sw(3)));
      R.egals.forEach((g) => { const [i, j] = g.userData.g; put(g, EXX + i * 0.9 * a, SY + j * 0.95 * a, 0, 0, 1.35); g.rotation.z = i + j + f * 0.005; });
      cam = E.camAt(f, [{ f: sh.f0, pos: [EXX, SY, 9], look: [EXX, SY, 0], fov: 50 }, { f: sh.f1, pos: [EXX, SY, 11], look: [EXX, SY, 0], fov: 50 }]);
      focusPt = [EXX, SY, 0];
      const w0 = X.smooth(X.span(f, sw(4), sh.f1 - 5));
      const wave = (g, w) => { const k = w / 1080; g.save(); const y = 1480 * k, amp = (60 - 40 * w0) * k, lam = (70 + 150 * w0) * k; g.lineWidth = 12 * k; g.strokeStyle = `rgb(${200 + 55 * w0},${220 - 170 * w0},${255 - 200 * w0})`; g.globalAlpha = 1 - 0.55 * w0; g.beginPath(); for (let x = 90 * k; x <= 990 * k; x += 4 * k) { const yy = y + Math.sin((x - f * 6 * k) / lam * 6.283) * amp; x === 90 * k ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.restore(); };
      overlay = all(line("EVREN GENİŞLİYOR", 330, "#ffffff", 115), line("IŞIK ZAYIFLIYOR", 450, "#ff7a5a", 120, X.span(f, sw(6) - 3, sw(6) + 6)), wave);
      break;
    }
    case "proof": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        kid({ face: "happy", arms: "present", headTilt: -4 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.2, 4.6], look: [0, 2.2, -4], fov: 54 }, { f: LOOP, pos: [0.4, 0.9, 4.0], look: [0, 2.5, -4], fov: 54 }]);
        focusPt = [0, 1, 0];
        overlay = all(line("GECENİN KARANLIĞI", 330, "#ffffff", 110), line("BAŞLANGICIN KANITI", 450, ACC, 110, X.span(f, sw(3) - 3, sw(3) + 6)));
      } else {
        kid({});
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 1, 0];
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
