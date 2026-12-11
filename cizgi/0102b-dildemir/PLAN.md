# Soğukta Dilini Demire Değdirsen Yapışır mı? — Cmt 2 Oca 13:30
Başlık (meta.json file_title): "Sogukta Dil Demire"
YouTube başlığı: "Soğukta Dilini Demire Değdirsen Yapışır mı? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0102b-dildemir` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Eksi derecede dilini demire değdirirsen gerçekten yapışır. | KANCA (kare 0): 'SOĞUKTA DILINI DEMIRE DEĞDIRSEN YAPIŞIR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Çünkü dilin ıslak. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Metal ısıyı çok hızlı çeker, dilindeki nem bir anda donar ve buzdan bir yapıştırıcıya dönüşür. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sakın çekip koparmaya çalışma, dilin yaralanır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yapıştığı yere ılık su dök; buz erir, dilin kendiliğinden kurtulur. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ahşaba değdirseydin bu olmazdı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Metal ısıyı hızla iletir, dildeki nem donup yapıştırır; ılık su ile çözülür. Kaynak: Scientific American

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — karlı bahçede çocuğun dili demir direğe yapışmış, "SOĞUKTA DİLİNİ DEMİRE DEĞDİRSEN YAPIŞIR MI?"
- wet — yakın plan ıslak dil, "ÇÜNKÜ DİLİN ISLAK"
- freeze — dil mavileşip buz tutar, "NEM BİR ANDA DONAR · BUZ = YAPIŞTIRICI"
- dontpull — "SAKIN ÇEKME!" damgası, çocuk panikte
- water — anne ılık su döker, buz erir, dil kurtulur + maddeler
- wood — ahşap direk, yapışmaz, onay işareti
- you — "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
