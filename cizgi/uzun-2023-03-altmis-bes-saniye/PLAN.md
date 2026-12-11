# 6 Şubat 2023 belgeseli — BÖLÜM 3/9: Altmış beş saniye (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 3. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-03-altmis-bes-saniye` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: 1999'daki sarsıntı sahnesi diliyle: oda sarsılır, çizim sade, müzik yok, yalnız derin uğultu. Sonra harita: Pazarcık'tan iki yöne yayılan kırmızı kırılma çizgisi (kuzeydoğu→Malatya, güneybatı→Hatay), yanında akan saniye sayacı. Ekran yazısı (küçük): 'AFAD: 7,7 · USGS: 7,8 · Etkili süre: ~65 sn'.
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-03-altmis-bes-saniye.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| Saat 04.17. | Kış odası duvar saati yakın plan, akrep 04:17'ye gelir; '04:17' |
| Merkez üssü Pazarcık. | Komodindeki su bardağı titrer, yüzey dalgalanır; 'MERKEZ ÜSSÜ: PAZARCIK'; saniye sayacı başlar |
| Bu deprem tek bir sarsıntı gibi gelmiyor. | Yatakta doğrulan silüet, oda sallanmaya başlar |
| Fay önce küçük bir parçada kırılıyor, sonra … iki yöne birden … | Harita: Pazarcık'ta küçük kırık, sonra iki yöne koşan kırmızı çizgi; 'İKİ YÖNE BİRDEN'; köşede 'AFAD: 7,7 · USGS: 7,8 · Etkili süre: ~65 sn' |
| Kuzeydoğuya Malatya'ya doğru, | Kamera kuzeydoğu koluna, Malatya etiketi |
| güneybatıya Hatay'a doğru. | Kamera güneybatıya döner, kırık Hatay'a uzanır |
| Yani sen hangi şehirdeysen, | Dolap kapakları açılır, bardaklar düşer (müzik yok, uğultu) |
| deprem sana doğru ilerliyor. | Odanın ortasında ayakta sallanan silüet |
| Uzmanlara göre … Hatay'a yaklaşık 50 saniye sonra ulaştı. | Harita güneybatıya iner, Hatay halkası yanar; '≈ 50 SANİYE' |
| Sarsıntı orada bittiğinde, | Sallanan tavan lambası titreyip söner |
| deprem başlayalı neredeyse bir dakika olmuştu. | Karanlık oda, sayaç 65'e ulaşır; '≈ 1 DAKİKA' |
