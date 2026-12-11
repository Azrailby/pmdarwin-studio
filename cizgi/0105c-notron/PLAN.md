# Nötron Yıldızından Bir Çay Kaşığı Alsan Ne Kadar Ağır? — Sal 5 Oca 20:30
Başlık (meta.json file_title): "Notron Yildizi Cay Kasigi"
YouTube başlığı: "Nötron Yıldızından Bir Çay Kaşığı Alsan Ne Kadar Ağır? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0105c-notron` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Nötron yıldızından bir çay kaşığı alsan, Dünya'da yaklaşık bir milyar ton gelirdi. | KANCA (kare 0): 'NÖTRON YILDIZINDAN BIR ÇAY KAŞIĞI ALSAN NE KADAR AĞIR?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Bu, bütün insanların toplam ağırlığından fazla. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bir nötron yıldızı Güneş'ten ağır ama sadece bir şehir büyüklüğünde. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Maddesi o kadar sıkışmış ki atomların arasındaki boşluk bile kalmamış. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| O kaşığı yere bıraksan, zemini yarıp batmaya devam ederdi. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen o kaşığı nereye koyardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Nötron yıldızı maddesinin bir çay kaşığı ~1 milyar ton. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — laboratuvarda parlayan kaşığı tutan bilim insanı, kaşık ağırlıkla masayı çökertiyor; "NÖTRON YILDIZINDAN 1 KAŞIK NE KADAR AĞIR?", "1 MİLYAR TON"
- people — dev terazi: bir yanda kaşık, öbür yanda insan kalabalığı; terazi kaşık tarafına çöker, "BÜTÜN İNSANLARDAN AĞIR"
- city — uzay: dev Güneş ve ışın saçan küçük nötron yıldızı "GÜNEŞ'TEN AĞIR"; sonra şehir üstünde yıldız boyutu halkası "ŞEHİR BÜYÜKLÜĞÜNDE"
- atoms — boşluklu atomlar sıkışıp birbirine yapışır, "BOŞLUK BİLE KALMAMIŞ"
- sink — kaşık yere bırakılır, zemin çatlar, kaşık delikten batar
- you — "SEN O KAŞIĞI NEREYE KOYARDIN?"; sessiz arada parlayan delik "HÂLÂ BATIYOR…"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
