# Çernobil belgeseli — BÖLÜM 3/10: Gece testi (YATAY 16:9) — ÖNCELİKLİ
Bu bir Short DEĞİL. 10 bölümlük ~7 dk'lık belgeselin 3. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi onayladı, YARIN YAYINLANACAK: Ocak Short'larından ÖNCE bitir.

TEMEL: `cizgi/uzun-2023-*/story.js` (yatay kurulum meta w:1920 h:1080) temel al; 1999 ve 2023 belgeselleriyle AYNI dizi dili (çizim, siluet karakter, harita stili, altyazı). Renk: soğuk gece mavileri + radyasyon için ölçülü yeşilimsi parıltı; ilkbahar (Nisan–Mayıs). Sovyet 1986 dönemi detayları (araçlar, apartmanlar, kontrol paneli).
Ses: ÖNCE `scripts/ses_uret.py cizgi/000-cernobil-03-test` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: tam cümle (uzunsa 2 satır), alt ortada. okunus.json eşleşmeleri altyazıda rakam görünmeli; QA'da yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 2023 belgeseliyle aynı alçak drone/piyano; patlama anında müzik yok.
TON: Saygılı belgesel. Kan, yanık, yaralı, ceset, gerçek fotoğraf, gerçek kişinin yüzü YOK (gerçek kişiler sadece siluet). Kimseyi aşağılamaz; Türkiye bölümü tarafsız, sadece olgular.
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Öğretici şema dili (2023 belgeselinin fay bölümü gibi): reaktör kesiti, yakıt, su, kontrol çubukları. Türbin → pompa → su akışı animasyonu. Güç göstergesi düşer. Kontrol çubukları tek tek yukarı çekilir (sayaç). 'Güvenlik sistemleri' cümlesinde uyarı lambaları birer birer söner. Son cümlede kontrol çubuğunun ucunda kırmızıyla işaretlenmiş grafit uç, soru işareti.
Bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/000-cernobil-03-test.mp4 (yatay). 95 MB'ı geçerse CRF'yi yükselterek küçült. Görsel güvenlik kuralları geçerli.

## Çekim planı (story.js)
- Kontrol odası "TEST · 4. ÜNİTE" → (sessiz ara) gece 4. reaktör binası → şema: elektrik kesilir, türbin yavaşlar, pompa suyu reaktöre basar, "? SANİYE" →
- saat hızla döner "SAATLERCE ERTELENDİ" → gece vardiyası siluetleri → güç göstergesi düşer → şema: reaktör kesiti, kontrol çubukları tek tek yukarı (sayaç) →
- uyarı lambaları birer birer söner → karanlık kontrol odası → şema: kontrol çubuğu, kırmızı işaretli grafit uç + soru işareti. CTA yok, döngü sonu yok.
- ---------- şema yardımcıları (2D, 1080 tabanlı) ----------
