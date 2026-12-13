# Çernobil belgeseli — BÖLÜM 2/10: Pripyat (YATAY 16:9) — ÖNCELİKLİ
Bu bir Short DEĞİL. 10 bölümlük ~7 dk'lık belgeselin 2. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi onayladı, YARIN YAYINLANACAK: Ocak Short'larından ÖNCE bitir.

TEMEL: `cizgi/uzun-2023-*/story.js` (yatay kurulum meta w:1920 h:1080) temel al; 1999 ve 2023 belgeselleriyle AYNI dizi dili (çizim, siluet karakter, harita stili, altyazı). Renk: soğuk gece mavileri + radyasyon için ölçülü yeşilimsi parıltı; ilkbahar (Nisan–Mayıs). Sovyet 1986 dönemi detayları (araçlar, apartmanlar, kontrol paneli).
Ses: ÖNCE `scripts/ses_uret.py cizgi/000-cernobil-02-pripyat` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: tam cümle (uzunsa 2 satır), alt ortada. okunus.json eşleşmeleri altyazıda rakam görünmeli; QA'da yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 2023 belgeseliyle aynı alçak drone/piyano; patlama anında müzik yok.
TON: Saygılı belgesel. Kan, yanık, yaralı, ceset, gerçek fotoğraf, gerçek kişinin yüzü YOK (gerçek kişiler sadece siluet). Kimseyi aşağılamaz; Türkiye bölümü tarafsız, sadece olgular.
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Gündüz Pripyat çizimi: Sovyet tipi apartman blokları, ağaçlı caddeler, çocuk parkı (siluet çocuklar, yüz yok), yüzme havuzu. Uzakta santralin bacaları. 'Dönme dolap' cümlesinde sarı dönme dolap yakın çekim, yavaşça sessizleşen ses. Haritada Ukrayna, Çernobil noktası.
Bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/000-cernobil-02-pripyat.mp4 (yatay). 95 MB'ı geçerse CRF'yi yükselterek küçült. Görsel güvenlik kuralları geçerli.

## Çekim planı (story.js)
- Gündüz santral geniş plan "SOVYETLER BİRLİĞİ'NİN GURURU" → dört reaktör bloğu 1-2-3-4 etiketleri → Ukrayna haritası, Çernobil noktası, elektrik hatları →
- Pripyat: Sovyet apartmanları, ağaçlı cadde, uzakta santral bacası → "PRİPYAT" başlığı → caddede siluet aileler/çocuklar "≈50.000 KİŞİ" →
- okul, yüzme havuzu, lunapark (sarı dönme dolap) → "1 MAYIS" afişi → dönme dolap yakın plan, renk solar, ses sessizleşir. CTA yok, döngü sonu yok.
