# Çernobil belgeseli — BÖLÜM 5/10: İlk saatler (YATAY 16:9) — ÖNCELİKLİ
Bu bir Short DEĞİL. 10 bölümlük ~7 dk'lık belgeselin 5. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi onayladı, YARIN YAYINLANACAK: Ocak Short'larından ÖNCE bitir.

TEMEL: `cizgi/uzun-2023-*/story.js` (yatay kurulum meta w:1920 h:1080) temel al; 1999 ve 2023 belgeselleriyle AYNI dizi dili (çizim, siluet karakter, harita stili, altyazı). Renk: soğuk gece mavileri + radyasyon için ölçülü yeşilimsi parıltı; ilkbahar (Nisan–Mayıs). Sovyet 1986 dönemi detayları (araçlar, apartmanlar, kontrol paneli).
Ses: ÖNCE `scripts/ses_uret.py cizgi/000-cernobil-05-ilk-saatler` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: tam cümle (uzunsa 2 satır), alt ortada. okunus.json eşleşmeleri altyazıda rakam görünmeli; QA'da yazıyla rakam kalmadığını KONTROL ET.
CTA: `scripts/cta_katmani.js` GÜNCEL ctaKatmani EKLENİR; BEGEN_KELIME = 'beğen' kelimesinin geçtiği cümlenin son kelimesinin indeksi. Rozetler yatay kadrada sağ altta büyük ve belirgin. DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 2023 belgeseliyle aynı alçak drone/piyano; patlama anında müzik yok.
TON: Saygılı belgesel. Kan, yanık, yaralı, ceset, gerçek fotoğraf, gerçek kişinin yüzü YOK (gerçek kişiler sadece siluet). Kimseyi aşağılamaz; Türkiye bölümü tarafsız, sadece olgular.
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Gece: itfaiye kamyonları (siluet itfaiyeciler, yüz yok), çatıda turuncu yangın, hortumlar. Bir dozimetre ibresi sona dayanır ('ÖLÇÜLEMİYOR'). Kayıp cümlesinde siyah zemin, sakin rakamlar, çiçek/mum simgesi. Ceset, yanık, yara YOK. Pripyat sabahı: okul önünde siluet çocuklar, uzakta dumanlı santral. Son cümlede küçük Beğen rozeti vurgusu (CTA katmanı).
Bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/000-cernobil-05-ilk-saatler.mp4 (yatay). 95 MB'ı geçerse CRF'yi yükselterek küçült. Görsel güvenlik kuralları geçerli.

## Çekim planı (story.js)
- Gece: itfaiye kamyonları santrale gelir, siluet itfaiyeciler (yüz yok) → çatıda turuncu yangın, hortumlar → sıradan kıyafetli siluet yakın plan →
- dozimetre ibresi sona dayanır "ÖLÇÜLEMİYOR" → siyah zemin, mum: "2", sonra "+28" → sıra sıra siluet kasklar "İTFAİYECİLER · SANTRAL ÇALIŞANLARI" →
- Pripyat sabahı, uzakta dumanlı santral → okul önünde siluet çocuklar → sakin sokak + Beğen/Takip rozetleri (sağ alt). Ceset/yanık/yara yok.
