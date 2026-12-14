# Kene Yapışsa Yakmak ya da Yağ Sürmek İşe Yarar mı? — Pzt 11 Oca 09:30
Başlık (meta.json file_title): "Kene Yapisirsa"
YouTube başlığı: "Kene Yapışsa Yakmak ya da Yağ Sürmek İşe Yarar mı? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0111a-kene` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Kene yapıştığında yakmak ya da üstüne yağ sürmek işe yaramaz; hatta kenenin içindekileri sana boşaltmasına yol açabilir. | KANCA (kare 0): 'KENE YAPIŞSA YAKMAK YA DA YAĞ SÜRMEK İŞE YARAR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Doğrusu: İnce uçlu bir cımbızla keneyi deriye en yakın yerinden tut ve kıvırmadan, dik bir şekilde çek. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sonra bölgeyi temizle ve en yakın sağlık kuruluşuna git. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Kene yakılmaz, yağ sürülmez; cımbızla dik çekilir, sağlık kuruluşuna gidilir. Kaynak: T.C. Sağlık Bakanlığı, CDC

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — ormanda kol yakın planı, kolda kene; çakmak alevi yaklaşır "YAKMAK?" → çarpı, yağ şişesi damlatır "YAĞ?" → çarpı, "İŞE YARAMAZ" damgası; kene şişer, deriye kırmızı oklar "İÇİNDEKİLERİ BOŞALTABİLİR"
- how — "DOĞRUSU" + ince uçlu cımbız deriye en yakın yerden tutar, kene dik yukarı çekilir; "DERİYE YAKIN TUT · KIVIRMA · DİK ÇEK"
- after — pamukla bölge temizlenir → yürüyüşçü sağlık ocağına yürür; "TEMİZLE · SAĞLIK KURULUŞUNA GİT"
- you — ormanda düşünen yürüyüşçü "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
