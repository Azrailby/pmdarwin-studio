# 6 Şubat 2023 belgeseli — BÖLÜM 1/9: Soğuk açılış (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 1. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-01-acilis` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA: Bu bölümde `scripts/cta_katmani.js` GÜNCEL ctaKatmani EKLENİR; BEGEN_KELIME = 'beğen' kelimesinin geçtiği cümlenin son kelimesinin indeksi (CLAUDE_CODE_GOREV.md 'CTA katmanı'), rozetler yatay kadrada sağ altta büyük ve belirgin. DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Karanlık oda, rüzgâr sesi, kış: buğulu cam, sönmüş kalorifer, yorgana sarılı siluet. Duvar saati 04:16, ekran yazısı '6 ŞUBAT 2023 · KAHRAMANMARAŞ'. 'İki büyük deprem' cümlesinde saat 04:17'ye düşer, ses kesilir, siyah ekranda başlık kartı 'İKİ DEPREM, BİR GÜN' (2 sn). Son iki cümle (beğen/takip) başlık kartından sonra sakin bir harita/gece manzarası üstünde okunur.
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-01-acilis.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| Şubat. | Kış odası, duvar saati yakın plan, '6 ŞUBAT 2023 · KAHRAMANMARAŞ' + '04:16' |
| Gece soğuk, kalorifer çoktan sönmüş. | Buğulu pencere, dışarıda kar → kamera sönmüş kalorifere iner |
| Yorganı başına kadar çekmişsin. | Yatak, kalın yorgan başa kadar çekili (yüz yok) |
| Bugün pazartesi; | Takvim yakın plan '6 ŞUBAT 2023 PAZARTESİ' |
| birkaç saat sonra çalar saat çalacak. | Komodinde çalar saat, 'ÇALAR: 07:00' |
| Bir dakika sonra 11 ilde 14 milyon insanın hayatı değişecek. | Duvar saati (saniye ibresi) → güneydoğu haritası, 11 il ışığı tek tek yanar, '11 İL' + '14 MİLYON İNSAN' |
| Ve o gün, bir değil iki büyük deprem olacak. | Saat yakın plan; 'deprem'de yelkovan 04:17'ye düşer, müzik kesilir → siyah |
| Bu hikâyeyi sonuna kadar izle. | Siyah ekranda başlık kartı 'İKİ DEPREM, BİR GÜN' (≈2 sn). Not: seste cümle arası yalnız 0,4 sn boşluk var, bu yüzden bu cümle kartın üstünde okunur |
| Ve eğer … beğen ve kanalı takip et. | Karlı gece şehir manzarası, kar yağışı; sağ altta Takip et + Beğen rozetleri (aynı boyut) |
