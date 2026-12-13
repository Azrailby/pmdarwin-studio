# Timsah Isırırsa Ağzını Açabilir misin? — Paz 10 Oca 09:30
Başlık (meta.json file_title): "Timsah Isirirsa"
YouTube başlığı: "Timsah Isırırsa Ağzını Açabilir misin? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0110a-timsah` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Timsahın ısırığı dünyanın en güçlü ısırıklarından. | KANCA (kare 0): 'TIMSAH ISIRIRSA AĞZINI AÇABILIR MISIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Ama ağzını açan kasları çok zayıf. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bu yüzden kapalı bir timsah ağzı elle tutulabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ama ısırdıktan sonra ağzını açmaya uğraşmak boşuna. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Uzmanlar saldırı anında gözüne ve burnuna vurmayı öneriyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| En iyisi hiç yaklaşmamak. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Timsahın ağız kapama kası çok güçlü, açma kası zayıf; saldırıda göz/burun hedeflenir. Kaynak: Florida Balık ve Yaban Hayatı Komisyonu, Erickson ve ark. 2012

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — nehir kıyısı, timsah ağzını kocaman açıp korucuya doğru atılır, korucu korkmuş; "TİMSAH ISIRIRSA AĞZINI AÇABİLİR MİSİN?"; "güçlü"de çene kütüğe ÇAT diye kapanır
- weak — timsah başı yakın plan, çene zorla birazcık açılıp kapanır; "AÇMA KASI ZAYIF"; sessiz arada iki ölçü çubuğu KAPAMA (dolu) / AÇMA (az)
- hold — korucu kapalı çeneyi iki eliyle bastırır; "KAPALI AĞIZ ELLE TUTULABİLİR" + "BUNU DENEME" notu
- noopen — timsah kütüğü ısırmış, korucu kütüğü çekiştirir, çene kımıldamaz; "BOŞUNA" damgası
- defend — timsah başı, göz ve burunda hedef işaretleri; "GÖZÜNE · BURNUNA VUR"
- far — korucu "TİMSAH VAR" tabelasından uzaklaşır; "EN İYİSİ: HİÇ YAKLAŞMA"
- you — düşünen korucu "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
