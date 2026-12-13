# Ay'daki Bayrak Rüzgâr Yokken Neden Dalgalanıyor? — Cum 8 Oca 20:30
Başlık (meta.json file_title): "Aydaki Bayrak"
YouTube başlığı: "Ay'daki Bayrak Rüzgâr Yokken Neden Dalgalanıyor? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0108c-bayrak` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Ay'da rüzgâr yok, ama bayrak dalgalanıyor gibi görünüyor. | KANCA (kare 0): 'AY'DAKI BAYRAK RÜZGÂR YOKKEN NEDEN DALGALANIYOR?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Neden? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Çünkü NASA bayrağın üst kenarına yatay bir çubuk koydu, sarkmasın diye. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Astronotlar direği yere sokarken çevirdi ve kumaş sallandı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hava olmadığı için bu sallanma Dünya'dakinden bile uzun sürdü. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Fotoğraflardaki kırışıklıklar da katlanmış kumaşın izleri. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen buna inanır mıydın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Apollo bayraklarında üstte yatay çubuk vardı; hareket yerleştirme sırasında oluştu. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — Ay yüzeyi, gökte Dünya; dalgalanan bayrak ve yanında astronot; "AY'DA RÜZGÂR YOK — BAYRAK NEDEN DALGALANIYOR?"
- why — kamera bayrağa yaklaşır, büyük "NEDEN?" + soru işareti
- rod — önce sarkan bayrak, sonra üst kenara yatay çubuk kayar ve kumaş açılır; "YATAY ÇUBUK", "SARKMASIN DİYE"
- plant — astronot direği çevirerek yere sokar, kumaş sallanır; "ÇEVİRDİ → SALLANDI"
- vacuum — bayrak uzun süre sallanmaya devam eder, sayaç; "HAVA YOK → DAHA UZUN SALLANIR"
- wrinkles — duran bayrağın yakın planı, kırışıklıklar; fotoğraf çerçevesi, "KATLANMA İZLERİ"
- you — düşünen astronot "SEN BUNA İNANIR MIYDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
