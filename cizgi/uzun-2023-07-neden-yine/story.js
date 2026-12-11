// 6 Şubat 2023 belgeseli — BÖLÜM 7/9: 1999'dan sonra neden yine? (YATAY 1920x1080). PMDARWIN (Barış anlatıcı).
// 1999'un 'neden' bölümündeki şema dili (mavi pafta): 1999 → 2023 zaman çizgisi; sigorta, 2001 tarihli kanun kitabı, yönetmelik.
// Depremin kendisi: iki deprem · geniş alan · kayan zemin. AFAD raporu kartı; doğru donatı / eksik donatı kesiti; sıvılaşma (kum arasından su yükselir, bina eğilir).
// "Kanun, ancak uygulandığı kadar korur." Son: aynı sokakta iki bina — biri ayakta, yanındaki katlanır (insan yok). Kimseyi hedef göstermez.
// CTA yok, döngü sonu yok; başta/sonda 0,4 sn geçiş.
export const meta = { fps: 30, w: 1920, h: 1080, tail: 1.5, captions: false };

const PLAN = [[0, "y1999"], [9, "laws"], [16, "why"], [23, "cause"], [37, "report"], [42, "rebar"], [50, "liq"], [55, "quote"], [72, "street"]];
let R = {};
const BG = "#131a2e", GRID = "rgba(120,150,220,.10)", WALL = "#cfc6b4", WALL2 = "#b9b09e", WIN = "#2a3350", SLAB = "#8a8478";

export async function build(E) {
  await loadPhrases(E);
  R.board = canvasTex(E, 1920, 1080, (g, w, h) => { g.fillStyle = BG; g.fillRect(0, 0, w, h); });
  E.plane(8, 4.5, E.flat("#ffffff", { map: R.board, fog: false }), [0, 2.5, 0], { noShadow: true });
}

export function frame(f, E) {
  if (!SHOTS) buildShots(E);
  const sh = shotAt(f);
  const cam = E.camAt(f, [{ f: sh.f0, pos: [0, 2.5, 6.0], look: [0, 2.5, 0], fov: 40 }, { f: sh.f1, pos: [0.05, 2.5, 5.6], look: [0.05, 2.5, 0], fov: 40 }], { creep: 0.004 });
  redraw(R.board, f, (g, w, h) => board(g, w, h, f, E, sh));
  const src = f >= SHOT_F.report ? sm(span(f, SHOT_F.report + 10, SHOT_F.report + 25)) : 0;
  return finish(f, E, { cam, light: "day", actors: [], focusPt: [0, 2.5, 0], overlay: all(vign(0.35), note("Kaynak: AFAD arazi raporu", src, "tl")) });
}

function board(g, w, h, f, E, sh) {
  grid(g, w, h);
  const n = sh.name, t = f / 30, ap = (wi, d = 10) => sm(span(f, WF(E, wi) - 3, WF(E, wi) + d)), sa = (d0, d1) => sm(span(f, sh.f0 + d0, sh.f0 + d1));
  if (n === "y1999") {
    // zaman çizgisi 1999 → 2023
    const p = sa(4, 40);
    g.strokeStyle = "#e8ecf6"; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.moveTo(300, 560); g.lineTo(300 + 1320 * p, 560); g.stroke();
    txt(g, "1999", 300, 460, 110, "#e8b0a4", sa(0, 10)); txt(g, "2023", 1620, 460, 110, "#ff8a6a", sm(span(f, sh.f0 + 34, sh.f0 + 46)));
    [[2000, 0.04], [2001, 0.08], [2007, 0.33], [2018, 0.79]].forEach(([y, u], i) => { const a = sm((p - u) * 8); if (a <= 0) return; g.globalAlpha = a; g.fillStyle = ACC; g.beginPath(); g.arc(300 + 1320 * u, 560, 16, 0, 7); g.fill(); g.globalAlpha = 1; });
    txt(g, "ÇOK ŞEY DEĞİŞTİ", 960, 760, 84, ACC, ap(6));
    return;
  }
  if (n === "laws") {
    // üç kart: sigorta · 2001 kanun kitabı · yönetmelik
    card(g, 400, 520, "DEPREM", "SİGORTASI", "#2f6fb0", ap(9), 0);
    book(g, 960, 520, ap(11), t);
    card(g, 1520, 520, "YENİ", "YÖNETMELİKLER", "#3f8a4a", ap(14), 1);
    return;
  }
  if (n === "why") {
    const sx = 14 * Math.sin(f * 0.9) * sa(0, 20);
    groundRock(g, 120, 1800, 820, 160);
    bldg(g, 620, 820, 5, { w: 300, sx }); bldg(g, 1300, 820, 5, { w: 300, sx: -sx });
    txt(g, "?", 960, 380 + 10 * Math.sin(t * 2), 260, ACC, sa(6, 18));
    txt(g, "NEDEN YİNE?", 960, 150, 80, "#ffffff", sa(2, 14));
    return;
  }
  if (n === "cause") {
    txt(g, "DEPREMİN KENDİSİ", 960, 140, 70, "#ffffff", sa(0, 12));
    // 1) iki deprem: iki dalga
    const a1 = ap(28), a2 = ap(31), a3 = ap(35);
    g.save(); g.globalAlpha = a1; quakeWave(g, 160, 640, 470, 40, f, RED); quakeWave(g, 160, 640, 560, 30, f + 13, "#ffb02a"); g.restore();
    tag(g, "İKİ BÜYÜK DEPREM", 400, 700, 40, "#0b0c16", ACC, a1);
    // 2) geniş alan: harita lekesi
    g.save(); g.globalAlpha = a2; g.fillStyle = "rgba(255,120,80,.25)"; g.beginPath(); g.ellipse(960, 510, 220 * (0.6 + 0.4 * a2), 120 * (0.6 + 0.4 * a2), -0.25, 0, 7); g.fill(); g.strokeStyle = "#ff8a6a"; g.setLineDash([16, 10]); g.lineWidth = 5; g.stroke(); g.setLineDash([]);
    const r = rnd(3); for (let i = 0; i < 40; i++) { g.fillStyle = "#ffd27a"; g.fillRect(780 + r() * 360, 430 + r() * 160, 5, 5); } g.restore();
    tag(g, "ÇOK GENİŞ ALAN", 960, 700, 40, "#0b0c16", "#ffb08a", a2);
    // 3) kayan zemin: iki blok kayar
    g.save(); g.globalAlpha = a3; const d = 40 * sm(span(f, WF(E, 35), WF(E, 36) + 10));
    g.fillStyle = "#8a7458"; g.fillRect(1300, 440, 160, 160); g.fillStyle = "#9a8462"; g.fillRect(1460, 440 + d, 160, 160); g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(1300, 440, 160, 160); g.strokeRect(1460, 440 + d, 160, 160);
    arrowL(g, 1540, 400, 1540, 470 + d, "#ffffff", 7); g.restore();
    tag(g, "KAYAN ZEMİN", 1460, 700, 40, "#0b0c16", "#e8ecf6", a3);
    return;
  }
  if (n === "report") {
    // AFAD raporu kartı
    const a = sa(0, 12);
    g.save(); g.globalAlpha = a; g.translate(960, 420); g.rotate(-0.03); g.scale(0.8, 0.8);
    g.fillStyle = "#f4efe2"; g.beginPath(); g.roundRect(-360, -360, 720, 720, 18); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
    g.fillStyle = "#c0392b"; g.fillRect(-360, -360, 720, 90); g.fillStyle = "#ffffff"; g.font = FONT(900, 50); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ARAZİ RAPORU", 0, -315);
    g.fillStyle = "#b8b0a0"; for (let i = 0; i < 8; i++) g.fillRect(-300, -220 + i * 52, 600 - (i % 3) * 90, 18);
    g.restore();
    tag(g, "YÖNETMELİĞE UYULMAYAN BİNALAR", 960, 745, 46, "#ffffff", RED, ap(42));
    tag(g, "→ CİDDİ HASAR", 960, 818, 46, "#0b0c16", ACC, ap(47));
    return;
  }
  if (n === "rebar") {
    // kolon kesitleri: doğru donatı vs eksik donatı
    txt(g, "KOLON KESİTİ", 960, 130, 60, "#ffffff", sa(0, 10));
    column(g, 560, 460, true, sa(2, 16));
    column(g, 1360, 460, false, sa(10, 24));
    tag(g, "DOĞRU DONATI", 560, 790, 44, "#0b0c16", GRN, sa(6, 18)); tag(g, "EKSİK DONATI", 1360, 790, 44, "#ffffff", RED, sa(14, 26));
    return;
  }
  if (n === "liq") {
    // sıvılaşma: kum tanelerinin arasından su yükselir, bina eğilir
    const liq = sm(span(f, WF(E, 51) - 4, WF(E, 54) + 10));
    groundSand(g, 160, 1760, 700, 300, f, liq);
    g.save(); g.globalAlpha = 0.5 * liq; g.fillStyle = "#5aa0d8"; for (let i = 0; i < 14; i++) { const x = 300 + i * 100, y = 700 - 10 * liq + 6 * Math.sin(f / 5 + i); g.beginPath(); g.ellipse(x, y, 40, 10, 0, 0, 7); g.fill(); } g.restore();
    bldg(g, 960, 700 + 30 * liq, 5, { w: 320, tilt: 0.16 * liq });
    txt(g, "ZEMİN SIVILAŞMASI", 960, 140, 70, "#8fd0ff", ap(51));
    for (let i = 0; i < 5; i++) { const y = 980 - ((f * 3 + i * 60) % 260); g.save(); g.globalAlpha = 0.6 * liq; arrowL(g, 260 + i * 330, y, 260 + i * 330, y - 50, "#8fd0ff", 5); g.restore(); }
    return;
  }
  if (n === "quote") {
    txt(g, "1999 belgeselinin son cümlesi:", 960, 300, 44, "#a8b0c8", sa(0, 14), "center", 700);
    const a = ap(67, 14);
    g.save(); g.globalAlpha = a; g.fillStyle = "rgba(255,207,90,.08)"; g.beginPath(); g.roundRect(260, 400, 1400, 300, 30); g.fill(); g.strokeStyle = ACC; g.lineWidth = 5; g.stroke(); g.restore();
    txt(g, "“KANUN, ANCAK UYGULANDIĞI", 960, 500, 80, "#ffffff", a); txt(g, "KADAR KORUR.”", 960, 610, 80, ACC, ap(69, 14));
    return;
  }
  if (n === "street") {
    // aynı sokak: soldaki ayakta kalır, sağdaki katlanır (insan yok)
    const k0 = WF(E, 78) - 6, c = sm(span(f, k0, k0 + 50)), sx = 18 * Math.sin(f * 0.9) * (1 - sm(span(f, k0 + 40, k0 + 70)));
    groundRock(g, 120, 1800, 820, 160);
    g.fillStyle = "#3a4052"; g.fillRect(120, 800, 1680, 20);
    bldg(g, 620, 820, 5, { w: 320, sx });
    bldg(g, 1300, 820, 5, { w: 320, sx: -sx, collapse: c, dust: sm(span(f, k0 + 10, k0 + 70)) });
    tag(g, "AYAKTA", 620, 230, 44, "#0b0c16", GRN, ap(76));
    tag(g, "YIKILDI", 1300, 230, 44, "#ffffff", RED, ap(79));
    txt(g, "FARK: UYGULAMA", 960, 130, 64, ACC, ap(82));
    return;
  }
}
function card(g, x, y, l1, l2, col, a, seed) {
  if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.translate(x, y + 30 * (1 - a)); g.rotate((seed ? 0.03 : -0.03));
  g.fillStyle = "#f4efe2"; g.beginPath(); g.roundRect(-210, -260, 420, 520, 18); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.stroke();
  g.fillStyle = col; g.fillRect(-210, -260, 420, 70);
  g.fillStyle = "#b8b0a0"; for (let i = 0; i < 6; i++) g.fillRect(-160, 40 + i * 34, 320 - (i % 2) * 80, 14);
  g.fillStyle = INKC; g.font = FONT(900, 48); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(l1, 0, -110); g.font = FONT(900, l2.length > 10 ? 40 : 48); g.fillText(l2, 0, -50);
  g.restore();
}
// 2001 tarihli kanun kitabı
function book(g, x, y, a, t) {
  if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.translate(x, y + 30 * (1 - a));
  g.fillStyle = "#7a2a2a"; g.beginPath(); g.roundRect(-230, -280, 460, 560, 16); g.fill(); g.strokeStyle = INKC; g.lineWidth = 7; g.stroke();
  g.fillStyle = "#e8d8a0"; g.fillRect(-230, -280, 40, 560); g.strokeRect(-230, -280, 40, 560);
  g.strokeStyle = "#e8c45a"; g.lineWidth = 4; g.strokeRect(-170, -230, 370, 460);
  g.fillStyle = "#f4e2a8"; g.font = FONT(900, 46); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("YAPI", 15, -120); g.fillText("DENETİMİ", 15, -60); g.fillText("KANUNU", 15, 0);
  g.font = FONT(900, 80); g.fillText("2001", 15, 130); g.restore();
}
// kolon kesiti: ok=true → çok boyuna demir + sık etriye
function column(g, x, y, ok, a) {
  if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.translate(x, y);
  g.fillStyle = "#a8a49a"; g.fillRect(-230, -230, 460, 460); g.strokeStyle = INKC; g.lineWidth = 7; g.strokeRect(-230, -230, 460, 460);
  const r = rnd(ok ? 3 : 9); for (let i = 0; i < 70; i++) { g.fillStyle = "rgba(90,80,70,.35)"; g.beginPath(); g.arc(-220 + r() * 440, -220 + r() * 440, 3 + r() * 6, 0, 7); g.fill(); }
  // etriye
  g.strokeStyle = "#5a3a2a"; g.lineWidth = ok ? 9 : 5; g.strokeRect(-180, -180, 360, 360);
  if (ok) { g.beginPath(); g.moveTo(-180, -180); g.lineTo(-120, -120); g.stroke(); }
  // boyuna demirler
  const pts = ok ? [[-160, -160], [0, -160], [160, -160], [-160, 0], [160, 0], [-160, 160], [0, 160], [160, 160]] : [[-160, -160], [160, -160], [-160, 160], [160, 160]];
  pts.forEach(([px, py]) => { g.fillStyle = "#3a2a24"; g.beginPath(); g.arc(px, py, ok ? 22 : 13, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 3; g.stroke(); });
  if (!ok) { g.strokeStyle = "rgba(20,15,20,.8)"; g.lineWidth = 5; g.beginPath(); g.moveTo(-80, -230); g.lineTo(-30, -60); g.lineTo(-70, 60); g.lineTo(-20, 230); g.stroke(); }
  g.restore();
}

// ---------- pafta çizimi (1999 'neden' bölümüyle aynı) ----------
function grid(g, w, h) { g.fillStyle = BG; g.fillRect(0, 0, w, h); g.strokeStyle = GRID; g.lineWidth = 2; for (let x = 0; x < w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }
function txt(g, s, x, y, size, col = "#ffffff", a = 1, align = "center", wt = 900) { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(wt, size); g.textAlign = align; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = size * 0.16; g.strokeStyle = INKC; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
function tag(g, s, x, y, size, fg, bg, a = 1) { if (a <= 0.01) return; g.save(); g.globalAlpha = a; g.font = FONT(900, size); const tw = g.measureText(s).width; g.fillStyle = bg; g.beginPath(); g.roundRect(x - tw / 2 - size * 0.45, y - size * 0.72, tw + size * 0.9, size * 1.44, 14); g.fill(); g.strokeStyle = INKC; g.lineWidth = 5; g.stroke(); g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y + 3); g.restore(); }
function arrowL(g, x0, y0, x1, y1, col, wd = 8) { const a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = wd; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - Math.cos(a) * wd * 2, y1 - Math.sin(a) * wd * 2); g.stroke(); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - Math.cos(a - 0.45) * wd * 4, y1 - Math.sin(a - 0.45) * wd * 4); g.lineTo(x1 - Math.cos(a + 0.45) * wd * 4, y1 - Math.sin(a + 0.45) * wd * 4); g.closePath(); g.fill(); g.restore(); }
/** bina: x merkez, by taban, fl kat, o: {w, fh, tilt, collapse(0..1), soft, softFail(0..1), sx (sarsıntı kayması), dust} */
function bldg(g, x, by, fl, o = {}) {
  const w = o.w || 300, fh = o.fh || 90, c = o.collapse || 0, sx = o.sx || 0;
  g.save(); g.translate(x, by); g.rotate(o.tilt || 0);
  const tops = [];
  for (let i = 0; i < fl; i++) {
    let y0 = -i * fh, y1 = -(i + 1) * fh;
    if (c > 0) { const pi = sm(c * 1.25 - i * 0.05); const hh = fh * (1 - 0.8 * pi); y0 = i === 0 ? 0 : tops[i - 1]; y1 = y0 - hh; }
    if (o.softFail && i === 0) { y1 = -fh * (1 - 0.75 * sm(o.softFail)); }
    if (o.softFail && i > 0) { const d = fh * 0.75 * sm(o.softFail); y0 += d; y1 += d; }
    tops.push(y1);
    const off = sx * (i + 1) / fl + (c > 0 ? Math.sin(i * 2.1) * 10 * c : 0);
    g.save(); g.translate(off, 0);
    const hh = y0 - y1;
    if (o.soft && i === 0) {
      // yumuşak kat: duvarsız, geniş camlı dükkân; ince kolonlar
      g.fillStyle = "#3a5a7a"; g.fillRect(-w / 2 + 18, y1 + 10, w - 36, hh - 10);
      g.fillStyle = "rgba(200,230,255,.25)"; g.fillRect(-w / 2 + 30, y1 + 20, w * 0.3, hh - 30);
      const lean = (o.softFail || 0) * 0.5 + (o.lean || 0);
      g.fillStyle = WALL2; for (const cx of [-w / 2 + 8, -6, w / 2 - 24]) { g.save(); g.translate(cx + 8, y0); g.rotate(lean); g.fillRect(-8, -hh, 16, hh); g.strokeStyle = INKC; g.lineWidth = 4; g.strokeRect(-8, -hh, 16, hh); g.restore(); }
      if (o.shopSign !== false) { g.fillStyle = ACC; g.fillRect(-w / 2 + 40, y1 + 14, w - 80, 22); g.fillStyle = INKC; g.font = FONT(900, 18); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DÜKKÂN", 0, y1 + 26); }
    } else {
      g.fillStyle = i % 2 ? WALL : WALL2; g.fillRect(-w / 2, y1, w, hh);
      if (c < 0.35) { g.fillStyle = WIN; const n = Math.round(w / 90); for (let k = 0; k < n; k++) g.fillRect(-w / 2 + (k + 0.5) * (w / n) - 18, y1 + hh * 0.25, 36, hh * 0.45); }
      g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(-w / 2, y1, w, hh);
    }
    g.fillStyle = SLAB; g.fillRect(-w / 2 - 8, y1 - 8, w + 16, 12); g.strokeStyle = INKC; g.lineWidth = 4; g.strokeRect(-w / 2 - 8, y1 - 8, w + 16, 12);
    g.restore();
  }
  g.restore();
  if (o.dust > 0.01) { const r = rnd(5); g.save(); for (let i = 0; i < 18; i++) { g.globalAlpha = 0.35 * o.dust * (1 - o.dust * 0.5); g.fillStyle = "#b8ae9c"; g.beginPath(); g.arc(x + (r() - 0.5) * w * 1.4 * (0.5 + o.dust), by - r() * 120 * o.dust, 26 + r() * 50 * o.dust, 0, 7); g.fill(); } g.restore(); }
}
function groundRock(g, x0, x1, y, h) { const r = rnd(2); g.fillStyle = "#6e6a74"; g.fillRect(x0, y, x1 - x0, h); g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const x = x0 + r() * (x1 - x0), yy = y + 20 + r() * (h - 40); g.beginPath(); g.moveTo(x, yy); g.lineTo(x + 30 + r() * 60, yy + (r() - 0.5) * 30); g.lineTo(x + 50 + r() * 60, yy + (r() - 0.5) * 40); g.stroke(); } g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(x0, y, x1 - x0, h); }
function groundSand(g, x0, x1, y, h, f, liq = 0) {
  const r = rnd(4); g.fillStyle = liq > 0 ? mixC("#c8a878", "#7a8a9a", liq * 0.6) : "#c8a878"; g.fillRect(x0, y, x1 - x0, h);
  for (let i = 0; i < 260; i++) { const x = x0 + r() * (x1 - x0), yy = y + r() * h, ph = r() * 7; const dx = liq * 8 * Math.sin(f / 6 + ph), dy = liq * 6 * Math.cos(f / 7 + ph); g.fillStyle = "#9a7a50"; g.beginPath(); g.arc(x + dx, yy + dy, 4 + r() * 3, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = "#5aa0d8"; g.beginPath(); g.arc(x + dx + 6, yy + dy + 4, 3, 0, 7); g.fill(); } }
  g.strokeStyle = INKC; g.lineWidth = 5; g.strokeRect(x0, y, x1 - x0, h);
}
function mixC(a, b, t) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = (s) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t); return `rgb(${c(16)},${c(8)},${c(0)})`; }
function quakeWave(g, x0, x1, y, amp, f, col = RED) { g.save(); g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); for (let x = x0; x <= x1; x += 6) { const yy = y + amp * Math.sin((x - x0) / 26 - f / 2.5); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.restore(); }

// ================= ortak (uzun-1999 ve uzun-2023 bölümleri, YATAY 1920x1080) =================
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

// ---------- 2023 ekleri: Doğu Anadolu Fayı, 11 il, kış yardımcıları ----------
// Doğu Anadolu Fayı (kuzeydoğu→güneybatı): Karlıova → Palu → Pütürge → Gölbaşı → Pazarcık → Türkoğlu → Kırıkhan → Antakya
const EAF = [[41.0, 39.3], [40.45, 39.0], [39.9, 38.72], [39.2, 38.45], [38.75, 38.25], [38.2, 38.02], [37.65, 37.82], [37.3, 37.55], [37.05, 37.38], [36.85, 37.3], [36.6, 37.0], [36.45, 36.62], [36.25, 36.3], [36.05, 36.0]];
// 6 Şubat 04:17 kırılması (~290 km yüzey kırığı, AFAD): Malatya (Doğanyol/Erkenek) → Pazarcık → Hatay
const R1 = [[38.75, 38.25], [38.2, 38.02], [37.65, 37.82], [37.3, 37.55], [37.05, 37.38], [36.85, 37.3], [36.6, 37.0], [36.45, 36.62], [36.25, 36.3], [36.05, 36.0]];
const R1_EPI = [37.04, 37.29]; // Pazarcık (AFAD)
// 13:24 kırılması (~130 km, Çardak–Sürgü kolu, doğu-batı): Göksun → Elbistan → Malatya batısı
const R2 = [[36.45, 38.03], [36.8, 38.05], [37.2, 38.03], [37.6, 38.08], [38.0, 38.15], [38.2, 38.25]];
const R2_EPI = [37.2, 38.03]; // Elbistan (AFAD)
// depremden etkilenen 11 il (senaryodaki sırayla)
const PROV = [["KAHRAMANMARAŞ", 36.94, 37.58], ["HATAY", 36.16, 36.2], ["ADIYAMAN", 38.28, 37.76], ["MALATYA", 38.31, 38.35], ["GAZİANTEP", 37.38, 37.07], ["OSMANİYE", 36.25, 37.07], ["ADANA", 35.32, 37.0], ["KİLİS", 37.12, 36.72], ["ŞANLIURFA", 38.79, 37.16], ["DİYARBAKIR", 40.23, 37.91], ["ELAZIĞ", 39.22, 38.67]];
// bölge kutusu (güneydoğu) — 16:9'a yakın
const SEBOX = [34.4, 35.55, 41.2, 39.35];
// bir çizgiyi p oranına kadar çiz (0..1)
function partialLine(g, P, pts, p, o = {}) {
  if (p <= 0.001) return;
  const xy = pts.map(([lo, la]) => P(lo, la)); const L = []; let tot = 0;
  for (let i = 1; i < xy.length; i++) { const d = Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1]); L.push(d); tot += d; }
  let left = tot * Math.min(1, p);
  g.save(); g.strokeStyle = o.col || "#ff5a3a"; g.lineWidth = o.lw || 10; g.lineCap = "round"; g.lineJoin = "round"; if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = o.blur || 24; }
  g.beginPath(); g.moveTo(...xy[0]);
  for (let i = 1; i < xy.length && left > 0; i++) { const d = L[i - 1]; if (d <= left) { g.lineTo(...xy[i]); left -= d; } else { const t = left / d; g.lineTo(xy[i - 1][0] + (xy[i][0] - xy[i - 1][0]) * t, xy[i - 1][1] + (xy[i][1] - xy[i - 1][1]) * t); left = 0; } }
  g.stroke(); g.restore();
}
// çizgiyi bir noktadan iki yöne doğru p oranında çiz (orta nokta indeksi mi)
function biLine(g, P, pts, mi, p, o = {}) {
  partialLine(g, P, pts.slice(0, mi + 1).reverse(), p, o);
  partialLine(g, P, pts.slice(mi), p, o);
}
// kar taneleri (2D katman)
const snow = (f, a = 1, n = 160, seed = 7, sp = 1) => (g, w, h) => {
  if (a <= 0.01) return; const k = h / 1080, r = rnd(seed); g.save(); g.globalAlpha = Math.min(1, a); g.fillStyle = "#eef4ff";
  for (let i = 0; i < n; i++) { const x0 = r() * w, y0 = r() * h, s = 0.5 + r(), v = (0.9 + r() * 1.2) * sp; const y = (y0 + f * v * 2.2 * k * s) % h, x = (x0 + Math.sin(f / 40 + i) * 18 * k + f * 0.6 * k) % w; g.globalAlpha = Math.min(1, a) * (0.35 + 0.5 * s * 0.6); g.beginPath(); g.arc(x, y, (1.6 + 2.2 * s) * k, 0, 7); g.fill(); }
  g.restore();
};
// buğulu cam kenarı (2D)
const frost = (a = 0.5) => (g, w, h) => { if (a <= 0.01) return; g.save(); const r = g.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.95); r.addColorStop(0, "rgba(220,235,255,0)"); r.addColorStop(1, `rgba(220,235,255,${a})`); g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore(); };
const COLD = (a = 0.4) => tint("#0a1a44", a);
// siyah zeminde başlık kartı
const titleCard = (txt, sub, p) => (g, w, h) => {
  if (p <= 0.01) return; const k = h / 1080, sc = 1 + 0.1 * Math.pow(1 - p, 2); g.save(); g.globalAlpha = Math.min(1, p * 1.2); g.translate(w / 2, h * 0.46); g.scale(sc, sc);
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.font = FONT(900, 170 * k); g.fillText(txt, 0, 0);
  if (sub) { g.fillStyle = "#8a93ad"; g.font = FONT(800, 44 * k); if (g.letterSpacing !== undefined) g.letterSpacing = 10 * k + "px"; g.fillText(sub, 0, 150 * k); }
  g.restore();
};
