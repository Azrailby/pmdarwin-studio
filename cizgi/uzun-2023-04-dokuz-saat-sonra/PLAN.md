# 6 Şubat 2023 belgeseli — BÖLÜM 4/9: Dokuz saat sonra (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 4. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-04-dokuz-saat-sonra` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Gün ışığı, karlı sokak, battaniyeye sarılı siluetler (yüz yok), uzakta çadırlar. Saat 13:24'e döner. Haritada kuzeyde ikinci kırmızı çizgi (Elbistan). İki saat yan yana: 04:17 ve 13:24. Son cümlede çatlak ama ayakta bir bina, ikinci sarsıntıda yavaşça katlanır (insan yok).
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-04-dokuz-saat-sonra.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| Sabah olmuş. | Gün ışığı, karlı sokak, çatlak binalar, uzakta çadırlar; '6 ŞUBAT · SABAH' |
| Sokaktasın. Üşüyorsun. | Battaniyeye sarılı silüetler (yüz yok), kar |
| Artçılar bitmiyor, ama … düşünüyorsun. | Hafif sarsıntı, silüetler çatlak binaya bakar; 'ARTÇILAR' |
| Saat 13.24. | Sokak saati yakın plan, ibreler 13:24'e gelir, '13:24' |
| Bu kez merkez üssü Elbistan. Büyüklüğü 7,6. | Harita: 04:17 Pazarcık kırığı soluk; kuzeyde ikinci kırmızı çizgi (Elbistan) iki yöne açılır; 'BÜYÜKLÜK 7,6' |
| Bu bir artçı değil. Başka bir fay kolunda, bağımsız ikinci bir büyük deprem. | 'ARTÇI DEĞİL' damgası, 'AYRI FAY KOLU' |
| Aynı gün, dokuz saat arayla, iki büyük deprem. | İki saat yan yana 04:17 · 13:24, '9 SAAT' köprüsü |
| Bilim insanları için bile çok nadir görülen bir olay. | Sismogram şeridi: iki büyük patlama (04:17, 13:24), 'ÇOK NADİR' |
| İkinci deprem yaklaşık 45 saniye sürdü. | Çatlak ama ayakta bina sarsılır, saniye sayacı, '≈ 45 SANİYE' (müzik yok) |
| İlk depremde hasar alıp … bu ikinci sarsıntıda yıkıldı. | Aynı bina 'sarsıntıda' yavaşça katlanır, toz kalkar (insan yok) |
