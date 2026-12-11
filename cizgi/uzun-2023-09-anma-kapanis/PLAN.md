# 6 Şubat 2023 belgeseli — BÖLÜM 9/9: Anma ve kapanış (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 9. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-09-anma-kapanis` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA: Bu bölümde `scripts/cta_katmani.js` GÜNCEL ctaKatmani EKLENİR; BEGEN_KELIME = 'beğen' kelimesinin geçtiği cümlenin son kelimesinin indeksi (CLAUDE_CODE_GOREV.md 'CTA katmanı'), rozetler yatay kadrada sağ altta büyük ve belirgin. DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Siyah ekran, beyaz sade yazı, müzik çok alçak; anma cümlesinden sonra 2 sn sessizlik (tek mum ışığı simgesi olabilir). Sonra harita: Kuzey Anadolu ve Doğu Anadolu fayları birlikte yanar, '1999' ve '2023' etiketleri. 'İzlemediysen ekranda' cümlesinde sağ üstte 1999 videosunun kapağına benzeyen küçük kart (siyah zemin, 03:02 saat, '45 SANİYE'). Son iki cümlede Beğen ve Takip et rozetleri büyük ve belirgin; son kare kararma.
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-09-anma-kapanis.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| 6 Şubat 2023'te hayatını kaybeden herkesi saygıyla anıyoruz. | Siyah ekran, tek mum; '6 ŞUBAT 2023', 'Saygıyla anıyoruz.' |
| İki büyük fay, iki büyük felaket. Biri 1999'da, biri 2023'te. | Türkiye haritası: Kuzey Anadolu (1999) ve Doğu Anadolu (2023) fayları birlikte yanar; 'İKİ FAY · İKİ FELAKET' |
| (sessiz ara ~9 sn) | Siyah zemin, iki mum yanar: '17 AĞUSTOS 1999' · '6 ŞUBAT 2023'; 'UNUTMADIK' |
| Bu kanalda 17 Ağustos 1999'u da anlattım; izlemediysen ekranda. | Harita; sağ üstte 1999 videosu kartı (03:02 saat, '45 SANİYE', '▶ KANALDA İZLE') |
| Sen o gece neredeydin? Yorumlara yazabilirsin. | Karlı gece şehri, pencere ışıkları; 'SEN O GECE NEREDEYDİN?', 'YORUMLARA YAZ' |
| Bu video sana bir şey öğrettiyse … Bir sonraki hikâyeyi kaçırma. | Aynı şehir, kamera yükselir; Beğen + Takip et rozetleri (büyük, aynı boyut); son kare kararır |

Not: voice.wav'da 15,96–20,48 sn arası senaryoda olmayan TTS tekrarı ("biri 1999'da" ×2) ve 37,8 sn'de kısa artık var. Sese dokunulmadı; sound.json `voice_mute` ile miksten susturuldu (tools/audio.py'ye eklenen seçenek).
