# Tıraş Olunca Kıllar Daha Kalın mı Çıkar? — Sal 12 Oca 13:30
Başlık (meta.json file_title): "Tiras ve Kalin Kil"
YouTube başlığı: "Tıraş Olunca Kıllar Daha Kalın mı Çıkar? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0112b-tiras` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Tıraş olunca kıllar daha kalın ve koyu mu çıkar? | KANCA (kare 0): 'TIRAŞ OLUNCA KILLAR DAHA KALIN MI ÇIKAR?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Hayır, bu bir efsane. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Kılın kalınlığı ve rengi deri altındaki kökte belirlenir; jilet köke dokunmaz. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Doğal kılın ucu incedir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Jilet onu ortasından kesince küt bir uç kalır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bu küt uç uzarken daha kalın ve sert görünür. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen bu efsaneye inanmış mıydın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Tıraş kılın kalınlığını, rengini ya da çıkış hızını değiştirmez. Kaynak: Mayo Clinic

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — banyo aynası önünde jiletle tıraş olan adam, yüzünde köpük; "TIRAŞ OLUNCA KILLAR DAHA KALIN MI ÇIKAR?"
- myth — aynı adam, "HAYIR" + "EFSANE" damgası
- root — deri kesiti (makro): deri altındaki kök soğanı parlar "KALINLIK VE RENK KÖKTE"; jilet yüzeyde kayar, köke inmez "JİLET KÖKE DOKUNMAZ"
- tip — doğal kılın sivri ince ucu yakın plan "UÇ İNCE"
- cut — jilet kılı ortasından keser, küt uç kalır "KÜT UÇ"
- grow — küt uçlu kıllar uzar, daha kalın görünür; karşılaştırma "AYNI KALINLIK · SADECE GÖRÜNÜŞ"
- you — düşünen adam "SEN BU EFSANEYE İNANMIŞ MIYDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
