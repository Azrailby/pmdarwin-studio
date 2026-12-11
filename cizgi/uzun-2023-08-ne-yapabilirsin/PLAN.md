# 6 Şubat 2023 belgeseli — BÖLÜM 8/9: Sen ne yapabilirsin? (YATAY 16:9)
Bu bir Short DEĞİL. 9 bölümlük ~6–7 dk'lık belgeselin 8. bölümü; bölümler sonra uç uca birleştirilecek. Kanal sahibi senaryoyu onayladı. 17 Ağustos 1999 belgeselinin DEVAMI: aynı dizi.

TEMEL: `cizgi/uzun-1999-*/story.js` (yatay kurulum meta w:1920 h:1080, 2D katman, oda/harita setleri) temel al; 1999 belgeseliyle AYNI çizim dili, renk paleti, siluet karakter (yüz detayı yok) ve harita stili. İzleyici iki videonun aynı diziden olduğunu hemen anlamalı. Mevsim KIŞ (kar, soğuk mavi tonlar) — 1999'un yaz gecesinden farkı bu.
Ses: ÖNCE `scripts/ses_uret.py cizgi/uzun-2023-08-ne-yapabilirsin` (Barış anlatıcı). Tempo SAKİN, cümle arası bekleme.
ALTYAZI: Kelime kelime DEĞİL; tam cümle (uzunsa 2 satıra bölünmüş) altyazı, alt ortada, okunaklı. okunus.json eşleşmeleri altyazıda rakam olarak görünmeli (ör. '53.537'); QA'da altyazıda yazıyla rakam kalmadığını KONTROL ET.
CTA YOK (cta_katmani.js eklenmez), DÖNGÜ SONU YOK. Bölüm başında ve sonunda 0,4 sn yumuşak geçiş.
Müzik: 1999 belgeseliyle aynı alçak, sade drone/piyano (aynı sound.json tarzı ve seviyesi). Sarsıntı anlarında müzik yok.
TON: Saygılı belgesel. Kan, yaralı, ceset, gerçek enkaz/insan yüzü, ağlayan çocuk YOK. Kimseyi hedef göstermez. Acı sembolik (sönen ışık, boş sahne).
Çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md 'Çekim tasarımı'): her cümleye ayrı, somut, hareketli çekim; 2–4 sn'de bir yeni görüntü.
Bu bölüm için yön: Öğretici, adım adım: karakter ÇÖK · KAPAN · TUTUN pozları (büyük etiketler). Deprem çantası açılır, eşyalar tek tek içine girer (su, yiyecek, DÜDÜK vurgulu, el feneri, pil, battaniye). Düdük ses dalgası uzağa yayılır, bağırma dalgası kısa kalır. Son: bina belgesi/zemin raporu kartı. Köşede 'Kaynak: AFAD'.
Rakamlar ve bilgiler doğrulandı, DEĞİŞTİRME (script.txt aynen okunur).
Teslim: teslim/uzun-2023-08-ne-yapabilirsin.mp4 (yatay). Dosya 95 MB'ı geçerse CRF'yi yükselterek küçült (GitHub 100 MB sınırı). Görsel güvenlik kuralları geçerli.

## Çekim planı (Claude Code)
| Söz | Çekim |
|---|---|
| Deprem anında AFAD'ın önerdiği hareket değişmedi: | Kış odası, ayakta silüet; 'DEPREM ANINDA'; köşede 'Kaynak: AFAD' |
| Çök, kapan, tutun. | Silüet masanın yanında çöker, başını kapatır, masa ayağına tutunur; ÇÖK · KAPAN · TUTUN etiketleri sırayla |
| Ama 6 Şubat bir şeyi daha öğretti: Deprem kışın da gelir. | Karlı pencere, kar yağışı; '6 ŞUBAT', 'DEPREM KIŞIN DA GELİR' |
| Deprem çantana … battaniye koy. | Deprem çantası açılır; su, yiyecek, DÜDÜK (vurgulu), el feneri, yedek pil, battaniye tek tek içine girer |
| Enkaz altında kalan biri için düdük, … az güç harcatır. | Düdük ses dalgası uzağa yayılır, bağırma dalgası kısa kalır; 'ÇOK DAHA UZAĞA', 'DAHA AZ GÜÇ' |
| Ve en önemlisi … öğren. | 'DEPREM GELMEDEN ÖNCE': 'OTURDUĞUN BİNA' kartı, zemini · yapım yılı · projeye uygun mu? işaretlenir; 'ÖĞREN' |
