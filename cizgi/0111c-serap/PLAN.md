# Çöldeki Serap Gerçek mi? — Pzt 11 Oca 20:30
Başlık (meta.json file_title): "Coldeki Serap"
YouTube başlığı: "Çöldeki Serap Gerçek mi? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0111c-serap` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Çölde gördüğün su birikintisi bir hayal değil, gerçek bir görüntü. | KANCA (kare 0): 'ÇÖLDEKI SERAP GERÇEK MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Sadece orada su yok. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yere yakın hava çok ısınınca, ışık bu sıcak katmandan geçerken bükülür. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Gökyüzünün mavisi yerde yansıyormuş gibi görünür ve beynin bunu su sanır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Serabın fotoğrafını bile çekebilirsin. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sıcak asfaltta gördüğün parlak su da aynı şey. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen hiç serap gördün mü? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Serap, sıcak hava katmanında ışığın kırılmasıyla oluşan gerçek bir optik olaydır. Kaynak: NOAA, Met Office

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — kavurucu çöl, susamış gezgin ufukta parlayan "gölü" gösterir; "ÇÖLDEKİ SERAP GERÇEK Mİ?"; "gerçek bir görüntü"de "GERÇEK GÖRÜNTÜ" etiketi
- nowater — gezgin koşup gelir, önünde yalnız kum; "SU YOK" damgası
- bend — şema: yere yakın kırmızı sıcak katman, gökten gelen ışık bükülüp göze gelir; "SICAK KATMAN · IŞIK BÜKÜLÜR"
- sky — alçak kamera, ufukta gökyüzünün mavisi yerde parlar; balon "BEYİN: SU!"
- photo — gezgin telefonla serabın fotoğrafını çeker, flaş; sessiz arada ekranda fotoğraf "KAMERA DA GÖRÜR"
- road — sıcak asfalt yol, ilerde parlak su lekesi; "SICAK ASFALT: AYNI ŞEY"
- you — düşünen gezgin "SEN HİÇ SERAP GÖRDÜN MÜ?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
