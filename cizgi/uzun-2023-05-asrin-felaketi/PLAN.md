# 6 Şubat 2023 belgeseli — BÖLÜM 5/9: Asrın felaketi (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 5. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-05-asrin-felaketi` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Şafak, toz bulutu, uzaktan siluetler; YÜZ YOK, enkaz ayrıntısı yok. Haritaya her yönden akan küçük ışıklar (gönüllüler, yabancı ekipler: uçak ve kamyon simgeleri). Karla kapanmış yol. Rakamlar siyah zeminde tek tek, sessizce belirir; altında küçük 'Kaynak: İçişleri Bakanlığı / AFAD'.
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-05-asrin-felaketi.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| Yardım her yerden geldi. | Şafak, hafif toz, uzak şehir silüeti, uzaktan silüetler (yüz yok); '6 ŞUBAT · ŞAFAK' |
| Türkiye'nin dört bir yanından gönüllüler, onlarca ülkeden arama kurtarma ekipleri. | Türkiye haritası: her yönden güneydoğuya akan ışıklar, sonra harita kenarlarından gelen uçak simgeleri; 'GÖNÜLLÜLER', 'ONLARCA ÜLKEDEN EKİP' |
| Ama kış, kapanan yollar ve yıkımın genişliği, ilk saatleri çok zorlaştırdı. | Karla kapanmış dağ yolu, kar seddi önünde kuyruk olmuş kamyonlar, yoğun kar; 'YOLLAR KAPALI' |
| Resmi rakamlara göre … buldu. | Siyah zemin, müzik yok: 53.537 · 107.213 · 38.901 · YÜZ BİNLERCE tek tek belirir; 'Kaynak: İçişleri Bakanlığı / AFAD' |
| En ağır kayıp Hatay'daydı. | Güneydoğu + sınır haritası, Hatay halkası; 'EN AĞIR KAYIP' |
| Sınırın öbür yanında, Suriye'de de binlerce insan hayatını kaybetti. | Kamera sınırın öbür yanına; Suriye tarafı vurgulanır; 'BİNLERCE KAYIP' |
