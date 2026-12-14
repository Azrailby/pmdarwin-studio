# Buzdağının Ne Kadarını Görürsün? — Sal 12 Oca 20:30
Başlık (meta.json file_title): "Buzdaginin Ne Kadari"
YouTube başlığı: "Buzdağının Ne Kadarını Görürsün? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0112c-buzdagi` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Bir buzdağının yaklaşık onda dokuzu suyun altındadır. | KANCA (kare 0): 'BUZDAĞININ NE KADARINI GÖRÜRSÜN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Çünkü buz, sudan biraz daha hafiftir; ancak çok az. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bu yüzden suyun üstünde sadece küçük bir tepesi görünür. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Titanik'i batıran da gördüğü kısım değil, suyun altında yana doğru uzanan devasa buzdu. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan kaptan olarak ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Buzdağının ~%90'ı su altındadır. Kaynak: NOAA, Ulusal Kar ve Buz Veri Merkezi

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — su yüzeyinde ikiye bölünmüş kadraj: üstte küçük buz tepesi, altta dev gövde; "BUZDAĞININ NE KADARINI GÖRÜRSÜN?" + "%90 SU ALTINDA"
- light — terazi: BUZ kefesi SU kefesinden biraz hafif; "BUZ SUDAN BİRAZ HAFİF · AMA ÇOK AZ"
- tip — su üstü kamera: küçük tekne ve yalnız minik tepe; "SADECE TEPESİ GÖRÜNÜR"
- titanic — bölünmüş kadraj: büyük yolcu gemisi ilerler, su altında yana uzanan buza sürtünür (patlama işareti); "GÖRMEDİĞİ KISIM"
- you — güvertede kaptan düşünür "SEN OLSAN KAPTAN OLARAK NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
