// 17 Ağustos 1999 belgeseli — BÖLÜM 4/10: Sabah (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// Şafak, toz; uzaktan silüetler (YÜZ YOK, enkaz ayrıntısı yok). Rafineri uzaktan: ufukta turuncu ışık ve duman.
// Suyun altında kalmış iskele. El fenerli komşu silüetleri. Rakamlar siyah zeminde tek tek; kaynak notu.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.6, captions: false };

const PLAN = [[0, "dawn"], [5, "refinery"], [9, "days"], [12, "coast"], [15, "pier"], [22, "comms"], [24, "neighbors"], [29, "neighbors2"], [34, "nums"], [55, "tbmm"], [72, "houses"], [81, "tents"]];
const XT = 0, XR = 120, XC = -120, XP = 180, XN = -180; // set konumları
let R = {};

function skyTex(g, w, h, o) {
  const gr = g.createLinearGradient(0, 0, 0, h); o.stops.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
}
export async function build(E) {
  await loadPhrases(E);
  const { S, T, THREE } = E;
  const M = (c, o) => E.mat(c, o);
  E.ground(T.dirt("#6a6258"), 600, 0.25, [0, -0.03, 0]);
  const r = rnd(4);
  // gökyüzü perdesi (şafak) — her setin arkasında büyük düz levha
  R.sky = canvasTex(E, 64, 512, (g, w, h) => skyTex(g, w, h, { stops: [[0, "#3a4a7a"], [0.55, "#c89a8a"], [0.8, "#f0c08a"], [1, "#f6d8a8"]] }));
  for (const x of [XT, XR, XC, XP, XN]) E.plane(260, 120, E.flat("#ffffff", { map: R.sky, fog: false }), [x, 40, -140], { noink: true, noShadow: true });

  // ===== şafakta kasaba silüeti (XT) =====
  const sil = ["#4a4658", "#544e62", "#5e566a", "#463f52"];
  for (let i = 0; i < 17; i++) {
    const w = 5 + r() * 6, h = 6 + r() * 14, z = -30 - r() * 40, x = XT - 46 + i * 5.6 + r() * 2;
    const b = E.box(w, h, 6, E.flat(sil[i % 4]), [x, 0, z]);
    if (i % 5 === 2) { b.rotation.z = (r() - 0.5) * 0.18; b.position.y -= 1.5; }
  }
  for (let i = 0; i < 9; i++) S.tree(XT - 38 + i * 9 + r() * 3, -20 - r() * 6, { s: 1.1, col: "#3a4a3a" });
  // toz bulutu (ışıksız, saydam düzlemler)
  R.dust = [];
  for (let i = 0; i < 14; i++) { const m = E.plane(40 + r() * 30, 14 + r() * 8, E.flat("#d8c0a0", { transparent: true, opacity: 0.18 + r() * 0.12, fog: false }), [XT - 60 + r() * 120, 4 + r() * 10, -26 - r() * 30], { noink: true, noShadow: true }); m.userData.x0 = m.position.x; m.userData.sp = 0.02 + r() * 0.04; R.dust.push(m); }
  for (const m of R.dust) m.position.x = Math.max(XT - 40, Math.min(XT + 40, m.position.x));

  // ===== rafineri uzaktan (XR) =====
  for (let i = 0; i < 9; i++) E.cyl(3 + r() * 2, 3 + r() * 2, 4 + r() * 3, E.flat("#3e3a46"), [XR - 30 + i * 7, 0, -70 - r() * 8], { seg: 18 });
  for (let i = 0; i < 4; i++) E.cyl(0.6, 0.8, 18 + r() * 8, E.flat("#36323e"), [XR - 18 + i * 10, 0, -78], { seg: 8 });
  R.glow = []; R.smoke = [];
  for (let i = 0; i < 3; i++) R.glow.push(E.sphere(6 + i * 2, E.flat("#ff8a3a", { transparent: true, opacity: 0.22, fog: false }), [XR - 6 + i * 8, 2, -72], { seg: 16 }));
  for (let i = 0; i < 70; i++) { const m = E.sphere(2.2 + r() * 2.5, E.flat(["#5a5058", "#4a4246", "#6a5e62"][i % 3], { fog: false, transparent: true, opacity: 0.7 }), [0, 0, 0], { seg: 10 }); m.userData.noink = true; m.userData = { ...m.userData, ph: r(), dx: (r() - 0.5) * 8, base: XR - 6 + (i % 3) * 8 }; R.smoke.push(m); }
  for (let i = 0; i < 18; i++) S.tree(XR - 40 + i * 4.6, -40 - r() * 8, { type: "cypress", s: 1.4, col: "#2a3428" });
  E.plane(110, 60, E.flat("#2a3a5a"), [XR, 0.05, -45], { rot: [-Math.PI / 2, 0, 0], noShadow: true }); // körfez suyu

  // ===== kıyı: suyun altında kalmış iskele (XC) =====
  R.water = E.plane(110, 120, E.flat("#5a7a9a", { transparent: true, opacity: 0.88 }), [XC, 0.6, -50], { rot: [-Math.PI / 2, 0, 0], noShadow: true });
  E.box(60, 0.5, 14, M("#8a8478", { map: T.stone("#8a8478") }), [XC, 0, 14]); // eski kıyı (kuru)
  const pier = E.group(null, [XC, 0, 7]); pier.rotation.x = 0.05;
  for (let i = 0; i < 12; i++) { E.box(4, 0.2, 1.1, M("#8a6a46", { map: T.wood("#8a6a46") }), [0, 0.8, -i * 1.2], { parent: pier }); }
  for (let i = 0; i < 6; i++) { E.cyl(0.15, 0.15, 2.4, M("#5a4430"), [-1.8, -0.8, -i * 2.4], { parent: pier, seg: 8 }); E.cyl(0.15, 0.15, 2.4, M("#5a4430"), [1.8, -0.8, -i * 2.4], { parent: pier, seg: 8 }); }
  for (const [x, z] of [[-6, -2], [6, -6], [-3, -14], [8, -18]]) S.lamp(XC + x, z, { on: false });
  S.bench(XC - 8, 2, 0); S.bench(XC + 9, -4, 0.2);
  R.ripples = [];
  for (let i = 0; i < 20; i++) R.ripples.push(E.plane(1.5 + r() * 3, 0.12, E.flat("#e8f0ff", { transparent: true, opacity: 0.5 }), [XC - 25 + r() * 50, 0.62, -2 - r() * 30], { rot: [-Math.PI / 2, 0, 0], noink: true, noShadow: true }));

  // ===== haberleşme: telefon direkleri (XP) =====
  R.poles = [];
  for (let i = 0; i < 5; i++) { const g = E.group(null, [XP - 16 + i * 8, 0, -8]); E.cyl(0.18, 0.24, 9, M("#5a4430"), [0, 0, 0], { parent: g, seg: 8 }); E.box(2.6, 0.18, 0.18, M("#5a4430"), [0, 8.2, 0], { parent: g }); if (i === 2) g.rotation.z = 0.32; R.poles.push(g); }
  R.wires = [];
  for (let i = 0; i < 4; i++) for (const dx of [-1.1, 1.1]) {
    const a = R.poles[i], b = R.poles[i + 1];
    const broken = i === 1 || i === 2;
    const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12; const x0 = a.position.x + dx, x1 = b.position.x + dx; pts.push(new THREE.Vector3(x0 + (x1 - x0) * t, 8.4 - Math.sin(t * Math.PI) * 0.6 - (broken ? (t > 0.5 ? 0 : 0) : 0), -8)); }
    const tube = (P) => E.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 24, 0.04, 5, false), E.flat("#1d1a24")));
    if (broken) { const x0 = pts[0].x, x1 = pts[12].x; tube([new THREE.Vector3(x0, 8.4, -8), new THREE.Vector3(x0 + 1.2, 6.5, -8), new THREE.Vector3(x0 + 1.6, 3.5, -8.2)]); tube([new THREE.Vector3(x1, 8.4, -8), new THREE.Vector3(x1 - 1.0, 6.2, -8), new THREE.Vector3(x1 - 1.3, 2.8, -7.8)]); }
    else tube(pts);
  }
  // ===== komşular: el fenerli silüetler (XN) =====
  // soyut gri yığın (ayrıntısız)
  const mound = E.sphere(6, M("#7a746c"), [XN, -2.2, -6], { seg: 10 }); mound.scale.set(1.4, 0.55, 0.8);
  E.box(8, 0.3, 0.3, M("#6a645c"), [XN - 2, 1.0, -4], { rot: [0, 0, 0.25] });
  E.box(6, 0.3, 0.3, M("#6a645c"), [XN + 3, 0.8, -5], { rot: [0, 0.5, -0.2] });
  for (let i = 0; i < 5; i++) E.actor("k" + i, { skin: "#d8b090", shirt: ["#6a7a8a", "#8a6a5a", "#5a6a5a", "#7a6a8a", "#6a5a4a"][i], pants: "#3a3f52", hair: "short", hairCol: "#2a1a10", seed: 30 + i });
  R.beams = [];
  for (let i = 0; i < 5; i++) { const g = E.group(null); const c = E.cone(0.45, 5, E.flat("#fff2b0", { transparent: true, opacity: 0.13, fog: false }), [0, 0, 0], { parent: g, seg: 16 }); c.position.set(0, -2.5, 0); c.userData.noink = true; c.castShadow = false; g.visible = false; R.beams.push(g); }

  // ===== çadır kent (XT, z=+120) =====
  for (let row = 0; row < 6; row++) for (let i = 0; i < 12; i++) {
    const x = XT - 33 + i * 6 + (row % 2) * 3, z = 110 - row * 7;
    const g = E.group(null, [x, 0, z]); const c = E.cone(2.2, 2.6, M(row % 3 === 1 ? "#5a7ab0" : "#e8e4d8"), [0, 0, 0], { parent: g, seg: 4 }); c.rotation.y = Math.PI / 4;
    if ((i + row) % 4 === 0) E.sphere(0.25, E.flat("#ffcf7a"), [0, 0.6, 1.0], { parent: g, seg: 6 });
  }
  for (const x of [-20, 0, 20]) S.lamp(XT + x, 112, { on: true });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f), A = [];
  let cam, light = "golden", overlay = null, focusPt = null;
  const t = f / E.fps;
  R.dust.forEach((m) => (m.position.x = m.userData.x0 + Math.sin(t * m.userData.sp * 3) * 6 + t * m.userData.sp * 10));
  // duman kolonları
  R.smoke.forEach((m, i) => { const p = (m.userData.ph + t * 0.05) % 1; m.position.set(m.userData.base + m.userData.dx * p + p * 18, 4 + p * 46, -74 - p * 6); m.scale.setScalar(0.6 + p * 1.8); });
  R.glow.forEach((m, i) => m.scale.setScalar(1 + 0.08 * Math.sin(t * 5 + i * 2)));
  R.ripples.forEach((m, i) => { m.position.x += Math.sin(t * 0.8 + i) * 0.01; m.material.opacity = 0.3 + 0.25 * Math.sin(t * 1.5 + i); });
  const haze = (a) => tint("#d8b890", a);

  switch (sh.name) {
    case "dawn": {
      cam = E.camAt(f, [{ f: 0, pos: [XT - 8, 6, 24], look: [XT, 8, -40], fov: 46 }, { f: sh.f1, pos: [XT + 6, 5, 20], look: [XT + 4, 8, -40], fov: 46 }], { creep: 0.06 });
      focusPt = [XT, 5, -30];
      overlay = all(haze(0.22), vign(0.5), line("17 AĞUSTOS 1999 · SABAH", 120, "#ffffff", 56, sm(span(f, 6, 24)) * (1 - span(f, sh.f1 - 15, sh.f1)), { spacing: 4 }));
      break;
    }
    case "refinery": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [XR - 20, 4, 30], look: [XR, 14, -70], fov: 38 }, { f: sh.f1, pos: [XR - 12, 4.5, 26], look: [XR + 4, 16, -70], fov: 38 }], { creep: 0.03 });
      focusPt = [XR, 5, -60];
      overlay = all(haze(0.12), tint("#ff7a3a", 0.06), vign(0.5), chip("İZMİT · RAFİNERİ", 300, 120, 40, "#ffffff", "rgba(8,10,20,.6)", sm(span(f, sh.f0 + 10, sh.f0 + 25))));
      break;
    }
    case "days": {
      // günler geçer: ışık döngüsü, duman sürer
      const p = span(f, sh.f0, sh.f1), cyc = (p * 3) % 1, night = 0.5 - 0.5 * Math.cos(cyc * Math.PI * 2);
      cam = E.camAt(f, [{ f: sh.f0, pos: [XR + 14, 3.5, 34], look: [XR + 2, 16, -70], fov: 42 }, { f: sh.f1, pos: [XR + 8, 3.8, 30], look: [XR, 17, -70], fov: 42 }], { creep: 0.02 });
      light = ["golden", "night", night];
      focusPt = [XR, 5, -60];
      const d = Math.min(3, 1 + Math.floor(p * 3));
      overlay = all(tint("#0a1440", night * 0.35), tint("#ff7a3a", 0.05), vign(0.5), chip(d + ". GÜN", 1680, 120, 54, "#0b0c16", ACC, sm(span(f, sh.f0 + 6, sh.f0 + 16))));
      break;
    }
    case "coast": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [XC - 18, 6, 30], look: [XC, 1, -10], fov: 46 }, { f: sh.f1, pos: [XC - 10, 5, 26], look: [XC + 2, 1, -10], fov: 46 }], { creep: 0.04 });
      light = "day";
      focusPt = [XC, 1, -5];
      overlay = all(haze(0.14), vign(0.45), chip("GÖLCÜK · DEĞİRMENDERE · KARAMÜRSEL", 960, 120, 40, "#ffffff", "rgba(8,10,20,.6)", sm(span(f, sh.f0 + 6, sh.f0 + 20))));
      break;
    }
    case "pier": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [XC + 5, 3.2, 17], look: [XC, 0.6, 0], fov: 44 }, { f: sh.f1, pos: [XC + 3, 2.6, 13], look: [XC - 0.5, 0.6, -2], fov: 44 }], { creep: 0.02 });
      light = "day";
      focusPt = [XC, 0.6, 2];
      overlay = all(haze(0.12), vign(0.45), waterline(f, sh.f0));
      break;
    }
    case "comms": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [XP - 4, 3, 14], look: [XP, 6, -8], fov: 48 }, { f: sh.f1, pos: [XP + 2, 3.2, 12], look: [XP + 1, 6.5, -8], fov: 48 }], { creep: 0.03 });
      focusPt = [XP, 5, -8];
      overlay = all(haze(0.2), vign(0.5), noSignal(sm(span(f, sh.f0 + 8, sh.f0 + 18))));
      break;
    }
    case "neighbors":
    case "neighbors2": {
      const two = sh.name === "neighbors2";
      const pose = [[-4.5, 2.2, 0.3], [-1.5, 3.0, -0.1], [1.4, 2.6, 0.2], [4.2, 2.0, -0.2], [6.8, 3.4, 0.1]];
      pose.forEach(([x, z, lean], i) => {
        const bend = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3);
        A.push(silhouette("k" + i, [XN + x, 0, z], { arms: i % 2 ? [[60 + 30 * bend, 40], [40, 60]] : "hold", lean: lean + 0.15 * bend, tilt: 6 * bend * (i % 2 ? 1 : -1), legs: "stand", face: "neutral" }, { tint: "#1e1a26", yaw: 0 }));
        const b = R.beams[i]; b.visible = true; b.position.set(XN + x + 0.35, 1.25, z - 0.1); b.rotation.set(Math.PI / 2 - 0.45 - 0.1 * Math.sin(t * 1.3 + i), 0.25 * Math.sin(t * 0.9 + i), 0);
      });
      cam = two
        ? E.camAt(f, [{ f: sh.f0, pos: [XN + 2, 1.6, 12], look: [XN + 1, 1.4, -2], fov: 42 }, { f: sh.f1, pos: [XN + 0.5, 1.5, 10], look: [XN + 0.5, 1.4, -2], fov: 42 }], { creep: 0.02 })
        : E.camAt(f, [{ f: sh.f0, pos: [XN - 6, 3.5, 20], look: [XN, 1.5, -2], fov: 46 }, { f: sh.f1, pos: [XN - 2, 3.2, 17], look: [XN + 1, 1.5, -2], fov: 46 }], { creep: 0.03 });
      light = ["golden", "night", 0.55];
      focusPt = [XN, 1, 0];
      overlay = all(tint("#0a1440", 0.18), haze(0.1), vign(0.55), two ? chip("KOMŞULAR", 960, 130, 64, "#0b0c16", ACC, sm(span(f, WF(E, 33) - 4, WF(E, 33) + 8))) : null);
      break;
    }
    case "nums":
    case "tbmm":
    case "houses": {
      // siyah zemin: rakamlar tek tek, sessizce
      cam = { pos: [0, 200, 10], look: [0, 200, 0], fov: 40 };
      const ap = (wi) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + 12));
      let ov;
      if (sh.name === "nums") ov = all(bigNum("17.480", "HAYATINI KAYBETTİ", 380, ap(37)), bigNum("43.953", "YARALANDI", 700, ap(46)), note("Kaynak: resmi veriler", ap(37), "bl"));
      else if (sh.name === "tbmm") ov = all(line("2010 · TBMM ARAŞTIRMASI", 330, "#8a93ad", 46, ap(55), { stroke: false, spacing: 6 }), (() => { const c = sm(span(f, WF(E, 63) - 3, WF(E, 63) + 24)), v = Math.round(17480 + c * (18373 - 17480)); return bigNum(String(v).replace(/(\d)(?=(\d{3})+$)/g, "$1."), c > 0.5 ? "GÜNCELLENMİŞ KAYIP SAYISI" : "1999 RESMİ SAYI", 560, ap(57)); })(), note("Kaynak: TBMM 2010", ap(55), "bl"));
      else ov = all(houseGrid(f, sh.f0, sh.f1), bigNum("285.000+", "KONUT HASAR GÖRDÜ", 690, ap(72), 120), note("Kaynak: resmi veriler / TBMM 2010", ap(72), "bl"));
      overlay = all(tint("#05060a", 1), dustMotes(f), ov);
      break;
    }
    case "tents": {
      cam = E.camAt(f, [{ f: sh.f0, pos: [XT - 10, 9, 136], look: [XT, 1, 96], fov: 46 }, { f: END, pos: [XT + 4, 7, 130], look: [XT + 2, 1, 96], fov: 46 }], { creep: 0.03 });
      light = ["golden", "night", 0.65];
      focusPt = [XT, 1, 100];
      overlay = all(tint("#0a1440", 0.2), vign(0.55), chip("YÜZ BİNLERCE KİŞİ EVSİZ", 960, 130, 56, "#ffffff", "rgba(8,10,20,.62)", sm(span(f, WF(E, 81) - 2, WF(E, 81) + 10))));
      break;
    }
  }
  return finish(f, E, { cam, light, actors: A, focusPt, overlay });
}

// ---------- overlay parçaları ----------
const bigNum = (num, label, y, a, size = 150) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = FONT(900, size * k); g.fillStyle = "#ffffff"; g.fillText(num, w / 2, (y - 20 * (1 - a)) * k);
  g.font = FONT(800, 40 * k); if (g.letterSpacing !== undefined) g.letterSpacing = 6 * k + "px"; g.fillStyle = "#8a93ad"; g.fillText(label, w / 2, (y + size * 0.62) * k); g.restore();
};
const dustMotes = (f) => (g, w, h) => { const r = rnd(3); g.save(); for (let i = 0; i < 40; i++) { const x = (r() * w + f * (0.3 + r() * 0.6)) % w, y = (r() * h - f * (0.1 + r() * 0.2) + h * 4) % h; g.globalAlpha = 0.08 + r() * 0.12; g.fillStyle = "#c8b8a0"; g.beginPath(); g.arc(x, y, 1.5 + r() * 2.5, 0, 7); g.fill(); } g.restore(); };
const waterline = (f, f0) => (g, w, h) => { const a = sm(span(f, f0 + 10, f0 + 24)); if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = a; g.setLineDash([20 * k, 14 * k]); g.strokeStyle = "#ffffff"; g.lineWidth = 5 * k; g.beginPath(); g.moveTo(140 * k, 760 * k); g.lineTo(1780 * k, 720 * k); g.stroke(); g.setLineDash([]); g.font = FONT(900, 40 * k); g.fillStyle = "#ffffff"; g.lineWidth = 9 * k; g.strokeStyle = INKC; g.textAlign = "left"; g.strokeText("ESKİ KIYI ÇİZGİSİ", 150 * k, 715 * k); g.fillText("ESKİ KIYI ÇİZGİSİ", 150 * k, 715 * k); g.restore(); };
const noSignal = (a) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, x = w - 300 * k, y = 120 * k; g.save(); g.globalAlpha = a;
  g.fillStyle = "rgba(8,10,20,.62)"; g.beginPath(); g.roundRect(x - 30 * k, y - 20 * k, 260 * k, 170 * k, 18 * k); g.fill();
  for (let i = 0; i < 4; i++) { g.fillStyle = "#6a7290"; g.fillRect(x + i * 46 * k, y + (110 - (i + 1) * 26) * k, 32 * k, (i + 1) * 26 * k); }
  g.strokeStyle = RED; g.lineWidth = 12 * k; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 6 * k, y + 120 * k); g.lineTo(x + 196 * k, y - 4 * k); g.stroke(); g.restore();
};
const houseGrid = (f, f0, f1) => (g, w, h) => {
  const k = h / 1080, cols = 24, rows = 6, sz = 46 * k, gap = 16 * k, x0 = w / 2 - (cols * (sz + gap) - gap) / 2, y0 = 150 * k, r = rnd(12);
  const p = sm(span(f, f0 + 6, f1 - 20));
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const n = j * cols + i, hit = r() < 0.62 && n / (cols * rows) < p * 1.05 + 0.02;
    const a = sm(span(f, f0 + n * 0.25, f0 + 8 + n * 0.25)); if (a <= 0.01) continue;
    const x = x0 + i * (sz + gap), y = y0 + j * (sz + gap);
    g.save(); g.globalAlpha = a; g.fillStyle = hit ? "#5a5e6e" : "#c8cede"; g.beginPath(); g.moveTo(x, y + sz * 0.45); g.lineTo(x + sz / 2, y); g.lineTo(x + sz, y + sz * 0.45); g.lineTo(x + sz * 0.86, y + sz * 0.45); g.lineTo(x + sz * 0.86, y + sz); g.lineTo(x + sz * 0.14, y + sz); g.lineTo(x + sz * 0.14, y + sz * 0.45); g.closePath(); g.fill(); g.restore();
  }
};

// ================= ortak (uzun-1999 bölümleri, YATAY 1920x1080) =================
// Çekim planı: PLAN = [[kelime indeksi, ad], ...] — çekim, o kelimenin başlangıcından 3 kare önce başlar.
// Altyazı: motorun kelime kelime altyazısı kapalı (meta.captions=false); tam cümle altyazı phrases.json'dan çizilir.
// Geçiş: bölüm başında ve sonunda 0,4 sn siyahtan/siyaha yumuşak geçiş (birleştirme için).
let SHOTS = null, END = 900, SW = [], SHOT_F = {}, SENT = [];
async function loadPhrases(E) {
  if (E.CAST && E.CAST.FACES) E.CAST.FACES.blank = { eye: "none", brow: null, mouth: "none" }; // silüet: yüz detayı yok
  let ph = [];
  try { const r = await fetch("../work/phrases.json?v=" + Date.now()); if (r.ok) ph = await r.json(); } catch (e) {}
  // virgül/iki nokta ile bölünmüş parçaları cümleye birleştir
  SENT = []; let cur = null;
  for (const p of ph) {
    if (!cur) cur = { text: p.text, s: p.s, e: p.e, w0: p.w0, w1: p.w1 };
    else { cur.text += " " + p.text; cur.e = p.e; cur.w1 = p.w1; }
    if (/[.?!…]["'”]?$/.test(p.text.trim())) { SENT.push(cur); cur = null; }
  }
  if (cur) SENT.push(cur);
}
function buildShots(E) {
  const fps = E.fps, w = E.words;
  SHOTS = PLAN.map(([wi, n, off = 0], i) => [i === 0 ? 0 : Math.max(1, Math.round(((w[Math.min(wi, w.length - 1)]?.s ?? i * 3) + off) * fps) - 3), n]); // off: sn kaydırma (sessiz araları bölmek için)
  SW = PLAN.map(([wi]) => wi);
  END = w.length ? Math.ceil((w[w.length - 1].e + meta.tail) * fps) : 900;
  SHOTS.forEach(([f0, n]) => { if (SHOT_F[n] === undefined) SHOT_F[n] = f0; });
}
const shotAt = (f) => { let i = 0; while (i < SHOTS.length - 1 && f >= SHOTS[i + 1][0]) i++; return { name: SHOTS[i][1], i, f0: SHOTS[i][0], f1: (SHOTS[i + 1] || [END])[0], t: f - SHOTS[i][0] }; };
const WF = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps) : 0);
const WE = (E, n) => (E.words.length ? Math.round(E.words[Math.min(n, E.words.length - 1)].e * E.fps) : 0);
function canvasTex(E, w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h); const t = new E.THREE.CanvasTexture(c); t.colorSpace = E.THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, g, draw, key: null }; return t; }
function redraw(tex, key, fn) { if (tex.userData.key === key) return; tex.userData.key = key; const { c, g } = tex.userData; g.clearRect(0, 0, c.width, c.height); fn(g, c.width, c.height); tex.needsUpdate = true; }
const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const sm = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const span = (f, a, b) => clamp01((f - a) / Math.max(1, b - a));

// ---------- 2D katman (k = h/1080) ----------
const INKC = "#0b0c16", ACC = "#ffcf5a", RED = "#e0533d", GRN = "#5fc46a";
const FONT = (wt, px) => `${wt} ${px}px CizgiFont, Nunito, sans-serif`;
const all = (...fs) => (g, w, h, s) => fs.forEach((fn) => fn && fn(g, w, h, s));
const tint = (col, a) => (g, w, h) => { if (a <= 0.003) return; g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(0, 0, w, h); g.restore(); };
const vign = (a = 0.5) => (g, w, h) => { g.save(); const r = g.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 1.0); r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); };
// ortalı yazı (y: 1080'e göre px)
const line = (txt, y, col, size, a = 1, o = {}) => (g, w, h) => {
  if (a <= 0.01 || !txt) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.textAlign = o.align || "center"; g.textBaseline = "middle";
  const x = o.x !== undefined ? o.x * k : w / 2, sc = o.sc || 1; g.translate(x, y * k); g.scale(sc, sc);
  g.font = FONT(o.wt || 900, size * k); if (o.spacing) g.letterSpacing = o.spacing * k + "px";
  if (o.stroke !== false) { g.lineJoin = "round"; g.lineWidth = (o.lw || 12) * k; g.strokeStyle = INKC; g.strokeText(txt, 0, 0); }
  g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
};
// köşe etiketi / kaynak notu
const note = (txt, a = 1, pos = "br") => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a) * 0.9; g.font = FONT(700, 28 * k); g.textBaseline = "middle";
  const tw = g.measureText(txt).width, pad = 18 * k, bw = tw + pad * 2, bh = 50 * k;
  const x = pos[1] === "r" ? w - 50 * k - bw : 50 * k, y = pos[0] === "b" ? h - 50 * k - bh - (pos === "br" || pos === "bl" ? 0 : 0) : 50 * k;
  g.fillStyle = "rgba(8,10,20,.62)"; g.beginPath(); g.roundRect(x, y, bw, bh, 12 * k); g.fill();
  g.fillStyle = "#e8ecf6"; g.textAlign = "left"; g.fillText(txt, x + pad, y + bh / 2 + 1 * k); g.restore();
};
// başlık kartı (bölüm içi ara başlık): kutulu büyük yazı
const chip = (txt, x, y, size, col, bg, a = 1, sc = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x * k, y * k); g.scale(sc, sc);
  g.font = FONT(900, size * k); const tw = g.measureText(txt).width, px = size * 0.45 * k, bh = size * 1.45 * k;
  g.fillStyle = bg; g.beginPath(); g.roundRect(-tw / 2 - px, -bh / 2, tw + px * 2, bh, 16 * k); g.fill();
  g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4 * k); g.restore();
};
// tam cümle altyazı (alt orta, gerekirse iki satır)
const CAP = { size: 46, y: 0.885, maxW: 0.74 };
function wrap2(g, txt, maxW) {
  if (g.measureText(txt).width <= maxW) return [txt];
  const ws = txt.split(" "); let best = null;
  for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(" "), b = ws.slice(i).join(" "); const m = Math.max(g.measureText(a).width, g.measureText(b).width); if (!best || m < best[0]) best = [m, [a, b]]; }
  return best[1];
}
const captionLayer = (E, f) => (g, w, h) => {
  const t = f / E.fps; let s = null;
  for (let i = 0; i < SENT.length; i++) { const x = SENT[i], nx = SENT[i + 1]; const end = nx ? Math.min(nx.s - 0.05, x.e + 0.9) : x.e + 1.0; if (t >= x.s - 0.08 && t < end) { s = x; s._end = end; break; } }
  if (!s) return;
  const k = h / 1080, a = Math.min(1, (t - s.s + 0.08) / 0.15, (s._end - t) / 0.15);
  g.save(); g.globalAlpha = clamp01(a); g.font = FONT(800, CAP.size * k); g.textAlign = "center"; g.textBaseline = "middle";
  const lines = wrap2(g, s.text, w * CAP.maxW), lh = CAP.size * 1.28 * k, y0 = h * CAP.y - (lines.length - 1) * lh;
  const mw = Math.max(...lines.map((l) => g.measureText(l).width));
  g.fillStyle = "rgba(6,8,16,.55)"; g.beginPath(); g.roundRect(w / 2 - mw / 2 - 28 * k, y0 - lh / 2 - 10 * k, mw + 56 * k, lh * lines.length + 20 * k, 14 * k); g.fill();
  lines.forEach((l, i) => { g.lineJoin = "round"; g.lineWidth = 7 * k; g.strokeStyle = INKC; g.strokeText(l, w / 2, y0 + i * lh); g.fillStyle = "#ffffff"; g.fillText(l, w / 2, y0 + i * lh); });
  g.restore();
};
// bölüm başı/sonu 0,4 sn geçiş
const edgeFade = (f, E) => { const n = Math.round(0.4 * E.fps); return Math.min(1, (f + 1) / (n + 1), (END - 1 - f + 1) / (n + 1)); };
function finish(f, E, out) {
  const ov = out.overlay, ef = edgeFade(f, E), cap = out.caption !== false;
  out.overlay = (g, w, h, s) => { if (ov) ov(g, w, h, s); if (cap) captionLayer(E, f)(g, w, h); if (ef < 1) tint("#000000", 1 - ef)(g, w, h); };
  out.caption = false;
  return out;
}
// sarsıntı yardımcıları
const nzf = (f, k, s) => Math.sin(f * k + s) * 0.6 + Math.sin(f * k * 2.3 + s * 1.7) * 0.4;
function shakeCam(cam, f, a, m = 1) {
  if (a <= 0) return cam;
  cam.pos = [cam.pos[0] + nzf(f, 1.9, 1) * 0.06 * a * m, cam.pos[1] + nzf(f, 2.4, 2) * 0.045 * a * m, cam.pos[2] + nzf(f, 1.6, 3) * 0.03 * a * m];
  cam.look = [cam.look[0] + nzf(f, 1.7, 4) * 0.05 * a * m, cam.look[1] + nzf(f, 2.1, 5) * 0.04 * a * m, cam.look[2]];
  cam.roll = (cam.roll || 0) + nzf(f, 1.3, 6) * 0.035 * a; return cam;
}
const silhouette = (id, pos, st, o = {}) => ({ id, pos, st: { ...st, face: "blank", blink: 0 }, tint: "#1a1d2c", blob: false, ...o });

// ---------- Türkiye haritası (kaba ana hat, boylam/enlem) ----------
const TR_OUT = [[26.04, 40.6], [26.35, 40.95], [26.6, 41.35], [26.32, 41.72], [26.6, 41.95], [27.55, 41.98], [28.0, 41.65], [28.6, 41.3], [29.1, 41.23], [29.9, 41.15], [30.6, 41.15], [31.3, 41.12], [32.0, 41.55], [32.9, 41.85], [33.6, 42.0], [34.5, 41.95], [35.2, 41.72], [35.9, 41.72], [36.4, 41.25], [37.0, 41.15], [37.8, 40.98], [38.6, 40.95], [39.5, 41.05], [40.3, 40.95], [41.0, 41.15], [41.5, 41.52], [42.5, 41.45], [43.4, 41.1], [43.7, 40.7], [43.6, 40.1], [44.3, 40.0], [44.8, 39.7], [44.4, 39.4], [44.2, 38.8], [44.4, 38.3], [44.3, 37.95], [44.8, 37.3], [44.2, 37.25], [43.5, 37.25], [42.8, 37.35], [42.3, 37.15], [41.3, 37.08], [40.2, 37.1], [39.2, 36.67], [38.3, 36.85], [37.4, 36.65], [36.7, 36.83], [36.6, 36.2], [36.2, 35.85], [35.9, 36.3], [36.2, 36.6], [35.8, 36.75], [35.0, 36.6], [34.6, 36.8], [33.8, 36.2], [32.8, 36.05], [32.0, 36.55], [31.0, 36.85], [30.6, 36.6], [30.4, 36.25], [29.7, 36.15], [29.1, 36.65], [28.5, 36.75], [27.8, 36.6], [27.4, 37.05], [27.25, 37.45], [27.0, 37.75], [26.8, 38.2], [26.35, 38.25], [26.6, 38.55], [26.85, 38.75], [26.7, 39.0], [26.9, 39.5], [26.1, 39.5], [26.25, 40.05], [26.7, 40.45], [26.2, 40.25]];
// Marmara Denizi (kaba)
const TR_MARMARA = [[26.65, 40.42], [26.95, 40.62], [27.25, 40.95], [27.7, 40.98], [28.2, 41.0], [28.65, 40.97], [28.98, 41.0], [29.1, 40.88], [29.35, 40.8], [29.6, 40.77], [29.9, 40.77], [29.95, 40.73], [29.75, 40.71], [29.55, 40.7], [29.35, 40.66], [29.2, 40.6], [29.05, 40.43], [28.85, 40.42], [28.75, 40.4], [28.4, 40.4], [28.05, 40.37], [27.8, 40.33], [27.5, 40.33], [27.25, 40.42], [26.85, 40.3], [26.6, 40.18], [26.4, 40.05], [26.55, 40.3]];
// Tuz Gölü + Van Gölü (yer tutucu, küçük)
const TR_LAKES = [[[33.2, 38.95], [33.55, 38.95], [33.6, 38.65], [33.3, 38.6]], [[42.3, 38.95], [42.9, 38.95], [43.4, 38.6], [43.0, 38.35], [42.5, 38.5]]];
// Kuzey Anadolu Fayı (doğu→batı), Karlıova → Saros
const NAF = [[41.0, 39.3], [40.2, 39.6], [39.5, 39.72], [38.6, 39.95], [37.8, 40.2], [37.0, 40.45], [36.0, 40.7], [35.2, 40.85], [34.3, 41.0], [33.4, 40.95], [32.6, 40.85], [31.8, 40.75], [31.2, 40.78], [30.6, 40.72], [30.0, 40.72], [29.6, 40.72], [29.1, 40.74], [28.6, 40.82], [28.0, 40.78], [27.4, 40.7], [26.9, 40.6], [26.6, 40.55]];
const mapProj = (box, w, h) => (lon, lat) => [((lon - box[0]) / (box[2] - box[0])) * w, ((box[3] - lat) / (box[3] - box[1])) * h];
function polyPath(g, P, pts, close = true) { g.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); if (close) g.closePath(); }
// harita tabanı: deniz + kara + Marmara (box: [lon0, lat0, lon1, lat1])
function drawTurkeyBase(g, w, h, box, o = {}) {
  const P = mapProj(box, w, h);
  g.fillStyle = o.sea || "#0d1630"; g.fillRect(0, 0, w, h);
  // ince enlem/boylam ağı
  g.strokeStyle = "rgba(120,140,190,.12)"; g.lineWidth = 2;
  for (let lo = Math.ceil(box[0]); lo <= box[2]; lo++) { const [x] = P(lo, 0); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let la = Math.ceil(box[1]); la <= box[3]; la++) { const [, y] = P(0, la); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  // komşu kara (soluk)
  g.fillStyle = o.other || "#1a2136"; g.beginPath(); g.moveTo(...P(20, 42.2)); g.lineTo(...P(26.6, 41.95)); g.lineTo(...P(26.32, 41.72)); g.lineTo(...P(26.6, 41.35)); g.lineTo(...P(26.04, 40.6)); g.lineTo(...P(20, 40.6)); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(...P(36.2, 35.85)); g.lineTo(...P(36.6, 36.2)); g.lineTo(...P(36.7, 36.83)); g.lineTo(...P(37.4, 36.65)); g.lineTo(...P(38.3, 36.85)); g.lineTo(...P(39.2, 36.67)); g.lineTo(...P(40.2, 37.1)); g.lineTo(...P(41.3, 37.08)); g.lineTo(...P(42.3, 37.15)); g.lineTo(...P(42.8, 37.35)); g.lineTo(...P(44.2, 37.25)); g.lineTo(...P(44.8, 37.3)); g.lineTo(...P(44.3, 37.95)); g.lineTo(...P(44.4, 38.3)); g.lineTo(...P(44.2, 38.8)); g.lineTo(...P(44.4, 39.4)); g.lineTo(...P(44.8, 39.7)); g.lineTo(...P(44.3, 40.0)); g.lineTo(...P(43.6, 40.1)); g.lineTo(...P(43.7, 40.7)); g.lineTo(...P(43.4, 41.1)); g.lineTo(...P(48, 41.3)); g.lineTo(...P(48, 34)); g.lineTo(...P(36, 34)); g.closePath(); g.fill();
  // Türkiye
  g.fillStyle = o.land || "#2a3350"; polyPath(g, P, TR_OUT); g.fill();
  g.strokeStyle = o.coast || "#5a6890"; g.lineWidth = o.coastW || 4; g.lineJoin = "round"; g.stroke();
  g.fillStyle = o.sea || "#0d1630"; polyPath(g, P, TR_MARMARA); g.fill(); g.strokeStyle = o.coast || "#5a6890"; g.lineWidth = (o.coastW || 4) * 0.8; g.stroke();
  // boğazlar
  g.strokeStyle = o.sea || "#0d1630"; g.lineWidth = Math.max(4, w / 400); g.beginPath(); g.moveTo(...P(29.0, 41.0)); g.lineTo(...P(29.08, 41.22)); g.stroke();
  g.beginPath(); g.moveTo(...P(26.65, 40.42)); g.lineTo(...P(26.2, 40.05)); g.stroke();
  for (const L of TR_LAKES) { g.fillStyle = "#1a2a50"; polyPath(g, P, L); g.fill(); }
  return P;
}
function mapDot(g, P, lon, lat, name, o = {}) {
  const [x, y] = P(lon, lat), r = o.r || 10, a = o.a ?? 1; if (a <= 0.01) return;
  g.save(); g.globalAlpha = a; g.fillStyle = o.col || "#ffd27a"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke();
  if (name) { g.font = FONT(900, o.size || 40); g.textAlign = o.align || "left"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 8; g.strokeStyle = INKC; const dx = (o.align === "right" ? -1 : 1) * (r + 12), dy = o.dy || -r - 14; g.strokeText(name, x + dx, y + dy); g.fillStyle = o.tcol || "#e8ecf6"; g.fillText(name, x + dx, y + dy); }
  g.restore();
}
