# Çernobil belgeseli — BÖLÜM 10/10: Bugün ve kapanış (YATAY 16:9) — ÖNCELİKLİ
Bu bir Short DEĞİL. 10 bölümlük ~7 dk'lık belgeselin 10. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi onayladı, YARIN YAYINLANACAK: Ocak Short'larından ÖNCE bitir.

TEMEL: `cizgi/uzun-2023-*/story.js` (yatay kurulum meta w:1920 h:1080) temel al; 1999 ve 2023 belgeselleriyle AYNI dizi dili (çizim, siluet karakter, harita stili, altyazı). Renk: soğuk gece mavileri + radyasyon için ölçülü yeşilimsi parıltı; ilkbahar (Nisan–Mayıs). Sovyet 1986 dönemi detayları (araçlar, apartmanlar, kontrol paneli).
Ses: ÖNCE `scripts/ses_uret.py cizgi/000-cernobil-09-bugun-kapanis` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: tam cümle (uzunsa 2 satır), alt ortada. okunus.json eşleşmeleri altyazıda rakam görünmeli; QA'da yazıyla rakam kalmadığını KONTROL ET.
CTA: `scripts/cta_katmani.js` GÜNCEL ctaKatmani EKLENİR; BEGEN_KELIME = 'beğen' kelimesinin geçtiği cümlenin son kelimesinin indeksi. Rozetler yatay kadrada sağ altta büyük ve belirgin. DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 2023 belgeseliyle aynı alçak drone/piyano; patlama anında müzik yok.
TON: Saygılı belgesel. Kan, yanık, yaralı, ceset, gerçek fotoğraf, gerçek kişinin yüzü YOK (gerçek kişiler sadece siluet). Kimseyi aşağılamaz; Türkiye bölümü tarafsız, sadece olgular.
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Yasak bölge tabelası ve bariyer, 30 km çember haritası. Pripyat bugün: otlarla kaplı caddeler, paslı dönme dolap, kurt sürüsü ve yaban atları sokakta. Yeni Güvenli Hapsetme yapısı (dev kemer) raylar üzerinde reaktörün üstüne kayar. 'Çay bardağı' cümlesinde masada tek ince belli çay bardağı, buharı yükselir. Son iki cümlede Beğen + Takip et rozetleri büyük ve belirgin; kararma.
Bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/000-cernobil-09-bugun-kapanis.mp4 (yatay). 95 MB'ı geçerse CRF'yi yükselterek küçült. Görsel güvenlik kuralları geçerli.

## Çekim planı (story.js)
| Çekim | Açıklama |
|---|---|
| zone | yasak bölge bariyeri, uyarı tabelası 'BUGÜN' |
| ring | şema harita, 30 km çember |
| pripyat | otlarla kaplı cadde 'ZAMAN DURDU · 1986' |
| nature | paslı dönme dolap 'DOĞA GERİ GELDİ' |
| animals | sokakta kurtlar, geyikler |
| horses | yaban atları |
| nsc | 2016, kemer raylar üzerinde başlar |
| slide | kemer reaktörün üstüne kayar 'DEV ÇELİK KALKAN' |
| lesson | alacakaranlıkta kemer 'ÇERNOBİL BİZE ŞUNU ÖĞRETTİ' |
| lessons | üç ders kartı (tasarım hatası, 01:23 gecesi, СЕКРЕТНО) |
| far | harita Çernobil → Rize kesik çizgi |
| glass | masada ince belli çay bardağı, buhar |
| q | sisli Karadeniz yamacı 'SEN OLSAN?' |
| cta | çay bardağı yakın plan, Beğen + Takip et, sonda kararma |
