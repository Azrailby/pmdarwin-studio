# Ağzını Kapatıp Hapşırırsan Ne Olur? — Çar 6 Oca 13:30
Başlık (meta.json file_title): "Hapsirigi Tutmak"
YouTube başlığı: "Ağzını Kapatıp Hapşırırsan Ne Olur? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0106b-hapsirtut` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Hapşırığını ağzını ve burnunu kapatarak tutarsan ne olur? | KANCA (kare 0): 'AĞZINI KAPATIP HAPŞIRIRSAN NE OLUR?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| İskoçya'da bir adam bunu yaptı ve nefes borusunda bir yırtık oluştu. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hapşırıkta hava çok yüksek basınçla çıkar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yolu kapatırsan o basınç içeride bir yere gitmek zorunda kalır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Nadir ama kulak zarı da zarar görebilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Doğrusu: dirseğinin içine hapşır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen hapşırığını tutar mısın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Hapşırığı tutan bir adamda nefes borusu yırtığı vakası. Kaynak: BMJ Case Reports, 2024 (Dundee, İskoçya)

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — burnunu ve ağzını kapatıp hapşırığı tutan adam, yüzü kızarır, basınç çubuğu dolar; "HAPŞIRIĞINI TUTARSAN NE OLUR?"
- scot — İskoç sokağında yürüyen adam "İSKOÇYA · BMJ 2024"; sonra nefes borusu şeması, çatlak çizgisi "YIRTIK"
- air — şema: hava parçacıkları borudan hızla fırlar, "YÜKSEK BASINÇ"
- trap — borunun ağzı kapanır, parçacıklar içeride çarpışır, boru şişer, "BASINÇ İÇERİDE KALIR"
- ear — kulağın yanında patlama simgesi, "NADİR" notu, "KULAK ZARI DA ZARAR GÖREBİLİR"
- elbow — adam dirseğinin içine hapşırır, onay işareti
- you — "SEN HAPŞIRIĞINI TUTAR MISIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
