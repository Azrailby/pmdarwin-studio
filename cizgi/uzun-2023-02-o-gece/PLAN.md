# 6 Şubat 2023 belgeseli — BÖLÜM 2/9: O gece (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 2. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-02-o-gece` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Gece çizimi: Güneydoğu'da karla kaplı dağlar, uyuyan şehir ışıkları. Haritada 11 il adı okunurken tek tek yanar. Bir apartman cephesi, pencerende ışık. 1999 cümlesinde kısa, soluk bir TV kesiti (1999 belgeselindeki Marmara haritası). Son cümlede kamera zeminin altına iner: kesit, kaya katmanları, gerilen bloklar.
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-02-o-gece.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| Kahramanmaraş, Hatay, … Elazığ. | Güneydoğu haritası (gece), her il adı okunurken o ilin ışıkları yanar; '6 ŞUBAT 2023 · GECE' |
| Sen bu şehirlerden birindesin. | Karlı dağlar önünde uyuyan şehir, havadan, kar yağışı |
| Belki yeni bir sitede, | Yüksek, açık renk site kuleleri, 'YENİ SİTE' |
| belki 30 yıllık bir apartmanda. | Eski 5 katlı apartman, kamera ışığı yanan pencerene yaklaşır, '30 YILLIK' |
| 1999'u hatırlıyorsun, haberlerde izlemiştin. | Karanlık oturma odası, TV'de soluk 1999 haberi (Marmara haritası, '17 AĞUSTOS 1999') |
| Ama o, başka bir faydı. Başka bir yerdeydi. | Türkiye haritası: Kuzey Anadolu Fayı soluk '1999 · GÖLCÜK' → kamera güneydoğuya, '2023' bölgesi; 'BAŞKA BİR FAY' / 'BAŞKA BİR YER' |
| Ayaklarının altında ise yüzlerce kilometrelik bir kırık, | Kamera yerin altına iner: karlı yüzey, kaya katmanları kesiti, derinlik cetveli |
| yüzyıllardır sessizce bekliyor. | İki kaya bloğu, zıt oklar, gerilim çubuğu dolar, fay çizgisi kızarır; 'YÜZLERCE KM' |
