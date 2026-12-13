# Çernobil belgeseli — BÖLÜM 1/10: Soğuk açılış (YATAY 16:9) — ÖNCELİKLİ
Bu bir Short DEĞİL. 10 bölümlük ~7 dk'lık belgeselin 1. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi onayladı, YARIN YAYINLANACAK: Ocak Short'larından ÖNCE bitir.

TEMEL: `cizgi/uzun-2023-*/story.js` (yatay kurulum meta w:1920 h:1080) temel al; 1999 ve 2023 belgeselleriyle AYNI dizi dili (çizim, siluet karakter, harita stili, altyazı). Renk: soğuk gece mavileri + radyasyon için ölçülü yeşilimsi parıltı; ilkbahar (Nisan–Mayıs). Sovyet 1986 dönemi detayları (araçlar, apartmanlar, kontrol paneli).
Ses: ÖNCE `scripts/ses_uret.py cizgi/000-cernobil-01-acilis` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: tam cümle (uzunsa 2 satır), alt ortada. okunus.json eşleşmeleri altyazıda rakam görünmeli; QA'da yazıyla rakam kalmadığını KONTROL ET.
CTA: `scripts/cta_katmani.js` GÜNCEL ctaKatmani EKLENİR; BEGEN_KELIME = 'beğen' kelimesinin geçtiği cümlenin son kelimesinin indeksi. Rozetler yatay kadrada sağ altta büyük ve belirgin. DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 2023 belgeseliyle aynı alçak drone/piyano; patlama anında müzik yok.
TON: Saygılı belgesel. Kan, yanık, yaralı, ceset, gerçek fotoğraf, gerçek kişinin yüzü YOK (gerçek kişiler sadece siluet). Kimseyi aşağılamaz; Türkiye bölümü tarafsız, sadece olgular.
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Karanlık kontrol odası (siluet operatörler, yüz detayı yok), yanıp sönen göstergeler, ibre titrer. 'Birkaç dakika sonra' cümlesinde dış çekim: gece santral silueti, 4. reaktör binası. 'Karadeniz'deki çay bahçeleri' cümlesinde Doğu Karadeniz yamaçlarında çay bahçeleri (gece/sis). Başlık kartı: 'ÇERNOBİL' + küçük 'KARADENİZ'E KADAR' (2 sn). Beğen/takip cümlelerinde CTA rozetleri.
Bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/000-cernobil-01-acilis.mp4 (yatay). 95 MB'ı geçerse CRF'yi yükselterek küçült. Görsel güvenlik kuralları geçerli.

## Çekim planı (story.js)
- 1999/2023 belgeselleriyle aynı dil: siluet karakter, harita stili, tam cümle altyazı. Renk: soğuk gece mavisi + ölçülü yeşil parıltı.
- Karanlık kontrol odası → duvar saati 01:23 → siluet operatörler → titreyen ibre → test programı → gece santral, 4. reaktör →
- Avrupa haritasında bulut Karadeniz'e → sisli gece çay bahçeleri → başlık kartı ÇERNOBİL / KARADENİZ'E KADAR (2 sn) →
- harita: Çernobil ile Karadeniz arası kesikli çizgi → uzak gece santral + CTA (sağ alt). Döngü sonu yok; başta/sonda 0,4 sn geçiş.
