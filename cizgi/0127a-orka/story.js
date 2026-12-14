// Okyanusta Orka Gelse Sana Saldırır mı? — PMDARWIN (Barış anlatıcı sesi). Kaynak: NOAA, Whale and Dolphin Conservation.
// PLAN:
// hook — açık denizde yüzen kişi, arkasından orka yüzgeci yaklaşıyor; "OKYANUSTA ORKA GELSE / SANA SALDIRIR MI?"
// hunter — yandan: orka köpekbalığını kovalar, "avcılar"da sudan sıçrar; "KÖPEKBALIĞI AVCISI" damgası
// wild — orka yüzücünün yanından sakince geçer, merakla bakar; büyük "0" + kart "VAHŞİ ORKA → KAYITLI İNSAN ÖLÜMÜ YOK"
// captive — beton havuzda (akvaryum tankı) tutsak orka, dar alanda döner; "TUTSAK ORKALAR" + kart
// keep — yüksekten: yüzücü ile orka arasında mesafe oku; maddeler "YAKLAŞMA · DOKUNMA · SAKİN UZAKLAŞ"
// you — suda düşünen yüzücü, uzakta yüzgeç; "SEN OLSAN YANINDA YÜZER MİYDİN?"
// cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
export const meta = { fps: 30 };
const BEGEN_KELIME = 25, CTA_Y = 0.068;

const NAMES = ["hook", "hunter", "wild", "captive", "keep", "you", "cta"];
const INKC = "#0e1220", ACC = "#ffd24a", CARDBG = "rgba(12,16,32,.88)", SUBC = "#e8ecff";
const SZ = -6, PX = 60; // yüzücü z'si; havuz x'i
let R = {};

function orca(E, shark = false) {
  const g = E.group(null, [0, -50, 0]);
  const K = E.mat(shark ? "#7a8696" : "#16181f"), Wt = E.mat(shark ? "#d8dde4" : "#f4f6f8");
  E.sphere(1, K, [0, 0, 0], { parent: g, scale: [2.6, 0.85, 0.8], seg: 28 });
  E.sphere(1, Wt, [0.5, -0.28, 0], { parent: g, scale: [2.0, 0.6, 0.66], seg: 24 });
  if (!shark) for (const z of [0.62, -0.62]) E.sphere(0.28, Wt, [1.55, 0.22, z * 0.82], { parent: g, scale: [1.5, 0.55, 0.35], seg: 14 });
  for (const z of [0.5, -0.5]) { E.sphere(0.06, E.mat("#0a0a0a"), [2.15, 0.12, z * 0.62], { parent: g, seg: 8 }); }
  const fin = E.cone(0.45, shark ? 1.0 : 1.7, K, [0, 0, 0], { parent: g, seg: 16 }); fin.position.set(-0.2, 0.55, 0); fin.scale.set(1, 1, 0.22); fin.rotation.z = shark ? 0.45 : 0.18;
  for (const z of [0.75, -0.75]) { const p = E.sphere(0.5, K, [0.9, -0.45, z], { parent: g, scale: [1.0, 0.18, 0.6], seg: 12 }); p.rotation.y = z > 0 ? -0.5 : 0.5; }
  const tail = E.group(g, [-2.5, 0, 0]);
  for (const z of [0.55, -0.55]) { const fl = E.sphere(0.6, K, [-0.3, 0, z], { parent: tail, scale: [0.6, 0.12, 1.0], seg: 12 }); fl.rotation.y = z > 0 ? 0.6 : -0.6; }
  if (shark) { tail.rotation.x = Math.PI / 2; }
  g.userData = { tail }; return g;
}
// orka konumu: x, y(gövde merkezi), z, yön (yaw), ölçek, kuyruk fazı
function swimO(o, x, y, z, yaw, s, ph, pitch = 0) { put(o, x, y, z, yaw, s); o.rotation.z = pitch; o.userData.tail.rotation.z = 0.25 * Math.sin(ph); }

export function build(E) {
  const { S, T } = E;
  R.sea = S.water({ size: 400, y: 0.03, z: 0, col: "#2a7fc4" });
  S.clouds({ n: 6, y: 30, z: -140 });
  R.orca = orca(E); R.shark = orca(E, true);
  // havuz (tutsak): beton platform + cam duvarlar
  R.pool = E.group(null, [PX, 0, 0]);
  const dk = E.mat("#c8ccd2", { map: T.stone("#c8ccd2") });
  for (const [x, z, w, d] of [[0, 3.55, 30, 12.9], [0, -15.05, 30, 11.9], [-10.5, -6, 9, 6.2], [10.5, -6, 9, 6.2]]) E.box(w, 2.2, d, dk, [x, 0, z], { parent: R.pool, texel: 0.3 });
  E.plane(12, 6.2, E.mat("#ffffff", { map: (() => { const t = T.water("#3aa6d8").clone(); t.needsUpdate = true; t.repeat.set(2, 1); return t; })() }), [0, 1.95, -6], { rot: [-Math.PI / 2, 0, 0], parent: R.pool });
  for (const [x, z, w, d] of [[-6.1, -6, 0.3, 6.2], [6.1, -6, 0.3, 6.2]]) E.box(w, 0.5, d, E.mat("#e8ecf0"), [x, 2.2, z], { parent: R.pool });
  E.box(12.4, 0.9, 0.15, E.mat("#9fd8f0", { transparent: true, opacity: 0.4 }), [0, 2.2, -2.85], { parent: R.pool });
  E.box(14, 4, 0.4, E.mat("#9aa4b4"), [0, 2.2, -9.4], { parent: R.pool });
  R.poolOrca = orca(E);
  E.actor("yuzucu", { skin: "#e8b48a", shirt: "#e8b48a", pants: "#e85a2a", hair: "short", hairCol: "#3a2414", seed: 1271 });
}

function reset() { hide(R.orca, R.shark, R.poolOrca); }
const swimmer = (A, st, x, z, o = {}) => A.push({ id: "yuzucu", pos: [x, -1.05 + 0.04 * Math.sin(z * 3 + x), z], blob: false, st: st(1271, { arms: "up", ...o }) });

const HOOK_CAM = { pos: [0.3, 1.25, SZ + 4.2], look: [0.45, 0.35, SZ - 2], fov: 50 };
const hookOv = (a = 1) => all(line("OKYANUSTA ORKA GELSE", 300, "#ffffff", 80, a), line("SANA SALDIRIR MI?", 410, ACC, 112, a));

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const X = E.X, sh = shotAt(f), A = [], FX = [];
  const st = (seed, o = {}) => ({ blink: E.blink(f, seed), ...E.idle(f, seed), ...o });
  const sw = (k) => WF(E, SW[sh.i] + k);
  let cam, light = "day", dof = { focus: 4, amount: 0 }, flash = 0, overlay = null, focusPt = null;
  reset();
  // kanca: yüzgeç sağ arkadan yüzücüye doğru süzülür (t=0 → kare 0 ile aynı)
  const hookScene = (t, stz) => {
    const u = Math.max(0, t) / 110, ox = 1.35 - 0.45 * u, oz = SZ - 2.2 + 0.5 * u;
    swimO(R.orca, ox, -0.5, oz, Math.PI * 0.82, 0.75, t / 6);
    FX.push({ kind: "puff", t: pm(t / 15), pos: [ox - 0.2, 0.05, oz + 0.4], size: 0.5 });
    swimmer(A, stz, -0.2, SZ, { face: "scared", arms: pm(t / 22) < 0.5 ? "up" : "cheer", look: 0.8 });
    FX.push({ kind: "exclaim", pos: [0.25, 1.05, SZ], size: 0.3 });
  };

  switch (sh.name) {
    case "hook": {
      hookScene(f, st);
      cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: sh.f1, pos: [0.3, 1.1, SZ + 3.4], look: [0.45, 0.35, SZ - 2], fov: 50 }], { creep: 0 });
      focusPt = [0, 0.3, SZ];
      overlay = hookOv();
      break;
    }
    case "hunter": {
      const t = f - sh.f0, J = sw(5) - 4; // "avcılar"
      const sx = -1.0 + t * 0.05, ox = sx - 4.2 + t * 0.03;
      swimO(R.shark, sx, -0.3, -9, 0, 0.6, t / 4);
      const jp = X.span(f, J, J + 34), jy = Math.sin(jp * Math.PI);
      swimO(R.orca, ox + jp * 2.0, -0.55 + 1.7 * jy, -9, 0, 0.7, t / 5, 0.7 * Math.cos(jp * Math.PI) * (jp > 0 && jp < 1 ? 1 : 0));
      if (jp > 0.75 && jp < 1) FX.push({ kind: "puff", t: (jp - 0.75) * 4, pos: [ox + 2.0, 0.3, -8.6], size: 1.4 });
      FX.push({ kind: "puff", t: pm(f / 12), pos: [sx - 1.4, 0.05, -8.6], size: 0.6 });
      cam = { pos: [sx - 1.8, 1.6, 0.6], look: [sx - 1.8, 0.5, -9], fov: 50, roll: 0 };
      focusPt = [sx - 2, 0.3, -9];
      overlay = all(line("ORKALAR", 300, "#ffffff", 120, X.span(f, sh.f0, sh.f0 + 6)), stampTxt("KÖPEKBALIĞI AVCISI", 440, "#c0302a", 96, X.span(f, sw(1) - 2, sw(1) + 6), -0.06), f >= J ? card("OKYANUSUN EN GÜÇLÜ AVCISI", "Köpekbalıklarını bile avlar", X.span(f, J, J + 6)) : null);
      break;
    }
    case "wild": {
      const t = f - sh.f0, I = sw(5) - 3; // "insan"
      const ox = 2.6 - t * 0.022;
      swimO(R.orca, ox, -0.38, SZ - 1.8, Math.PI, 0.7, t / 7);
      FX.push({ kind: "puff", t: pm(f / 14), pos: [ox + 1.7, 0.05, SZ - 1.4], size: 0.5 });
      swimmer(A, st, -0.3, SZ, { face: f < I ? "nervous" : "wow", arms: "hang", look: 0.7 });
      cam = f < I ? E.camAt(f, [{ f: sh.f0, pos: [0.4, 1.6, SZ + 5.2], look: [0.6, 0.2, SZ - 1.5], fov: 50 }, { f: I, pos: [0.4, 1.5, SZ + 4.6], look: [0.6, 0.2, SZ - 1.5], fov: 50 }])
        : E.camAt(f, [{ f: I, pos: [-1.4, 1.2, SZ + 2.4], look: [0.6, 0.2, SZ - 1.8], fov: 50 }, { f: sh.f1, pos: [-1.3, 1.1, SZ + 2.1], look: [0.6, 0.2, SZ - 1.8], fov: 50 }]);
      focusPt = [0, 0.3, SZ - 1];
      overlay = all(line("VAHŞİ DOĞADA", 300, "#ffffff", 110), f >= I ? bigNum("0", 470, "#6af08a", 190, X.back(X.span(f, sw(9) - 4, sw(9) + 8))) : null, card("KAYITLI İNSAN ÖLÜMÜ YOK", "Vahşi orka → insan: 0 vaka", X.span(f, sw(9) - 3, sw(9) + 6)));
      break;
    }
    case "captive": {
      const t = f - sh.f0, a = t / 40;
      R.sea.visible = true;
      swimO(R.poolOrca, PX + 2.6 * Math.cos(a), 1.85, -6 + 1.2 * Math.sin(a), -a - Math.PI / 2, 0.62, t / 6);
      FX.push({ kind: "puff", t: pm(f / 13), pos: [PX + 2.6 * Math.cos(a), 2.05, -6 + 1.2 * Math.sin(a)], size: 0.6 });
      cam = E.camAt(f, [{ f: sh.f0, pos: [PX + 0.4, 8.5, 1.5], look: [PX, 1.6, -6.5], fov: 50 }, { f: sh.f1, pos: [PX + 0.2, 7.5, 0.2], look: [PX, 1.6, -6.5], fov: 50 }]);
      focusPt = [PX, 2, -6];
      overlay = all(line("BİLİNEN ÖLÜMLER", 300, "#ffffff", 100), line("TUTSAK ORKALARLA", 420, ACC, 100, X.span(f, sw(3) - 3, sw(3) + 5)), card("HEPSİ DAR HAVUZLARDA", "Tutsak tutulan orkalarla oldu", X.span(f, sw(4) - 3, sw(4) + 6)));
      break;
    }
    case "keep": {
      const t = f - sh.f0, ox = 2.4 - 0.01 * t;
      swimO(R.orca, ox, -0.45, SZ - 6, Math.PI * 0.9, 0.75, t / 7);
      FX.push({ kind: "puff", t: pm(f / 13), pos: [ox + 1.6, 0.05, SZ - 5.6], size: 0.5 });
      swimmer(A, st, -0.3, SZ - 0.8, { face: "determined", arms: pm(f / 18) < 0.5 ? "up" : "hang" });
      cam = E.camAt(f, [{ f: sh.f0, pos: [-0.1, 3.6, SZ + 5.6], look: [0.7, -0.2, SZ - 3], fov: 50 }, { f: sh.f1, pos: [0, 3.3, SZ + 5.0], look: [0.7, -0.2, SZ - 3], fov: 50 }]);
      focusPt = [0, 0, SZ - 2.5];
      const M = sw(5) - 3; // "mesafeni"
      overlay = all(line("YİNE DE VAHŞİ", 300, "#ffffff", 110), line("MESAFENİ KORU", 420, ACC, 112, X.span(f, M, M + 6)), bullets(["YAKLAŞMA", "DOKUNMA", "SAKİN UZAKLAŞ"], 1350, [X.span(f, sh.f0 + 4, sh.f0 + 11), X.span(f, sh.f0 + 16, sh.f0 + 23), X.span(f, M, M + 7)]));
      break;
    }
    case "you": {
      swimO(R.orca, 1.6, -0.5, SZ - 5, Math.PI * 0.9, 0.75, f / 7);
      swimmer(A, st, 0.2, SZ + 2.4, { face: "think", arms: "chin" });
      FX.push({ kind: "question", pos: [0.75, 1.05, SZ + 2.4], size: 0.28 * X.back(X.span(f, sh.f0, sh.f0 + 10)) });
      cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.0, SZ + 6.0], look: [0.4, 0.1, SZ - 2], fov: 50 }, { f: sh.f1, pos: [0.3, 1.0, SZ + 5.6], look: [0.4, 0.1, SZ - 2], fov: 50 }]);
      focusPt = [0.1, 0.5, SZ + 3];
      overlay = all(line("SEN OLSAN", 300, "#ffffff", 120), line("YANINDA YÜZER MİYDİN?", 420, ACC, 96, X.span(f, sw(2) - 3, sw(2) + 5)));
      break;
    }
    case "cta": {
      const LOOP = END - 21, back = X.smooth(X.span(f, LOOP, END - 2));
      if (f < LOOP) {
        swimO(R.orca, 1.6, -0.5, SZ - 5, Math.PI * 0.9, 0.75, f / 7);
        swimmer(A, st, 0.2, SZ + 2.4, { face: "smileOpen", arms: "wave", phase: f / 12 });
        cam = E.camAt(f, [{ f: sh.f0, pos: [0.3, 1.0, SZ + 5.6], look: [0.4, 0.1, SZ - 2], fov: 50 }, { f: LOOP, pos: [0.3, 1.0, SZ + 5.4], look: [0.4, 0.1, SZ - 2], fov: 50 }]);
        focusPt = [0.1, 0.5, SZ + 3];
        overlay = all(bubble("YORUMLARA YAZ!", X.back(X.span(f, sh.f0, sh.f0 + 10)), 540, 470));
      } else {
        const st0 = (seed, o = {}) => ({ blink: 0, ...E.idle(0, seed), ...o });
        hookScene(0, st0);
        cam = E.camAt(f, [{ f: 0, ...HOOK_CAM }, { f: 1, ...HOOK_CAM }], { creep: 0 });
        focusPt = [0, 0.3, SZ];
        overlay = all(tint("#ffffff", 0.6 * (1 - back)), hookOv(back));
      }
      break;
    }
  }
  return fin({ cam, light, dof, actors: A, fx: FX, flash, focusPt }, overlay, f, E, BEGEN_KELIME, CTA_Y);
}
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
