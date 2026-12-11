# Çığ Altında Kalsan Kaç Dakikan Var? — Çar 6 Oca 09:30
Başlık (meta.json file_title): "Cig Altinda Kalmak"
YouTube başlığı: "Çığ Altında Kalsan Kaç Dakikan Var? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0106a-cig` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Çığ altında kalırsan en kritik süre ilk on beş dakika. | KANCA (kare 0): 'ÇIĞ ALTINDA KALSAN KAÇ DAKIKAN VAR?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Bu sürede kurtarılanların büyük çoğunluğu hayatta kalıyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sonra şans hızla düşüyor; çünkü kar betona döner ve nefes alacak hava azalır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Çığ dururken elinle yüzünün önünde bir hava boşluğu aç. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bu yüzden karda hep ekiple git ve çığ vericisi taşı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Çığda ilk ~15 dk içinde çıkarılanların ~%90'ı hayatta kalıyor. Kaynak: Brugger ve ark., Nature 1994; Avalanche Canada

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — karlı yamaçta kayakçının arkasından dev çığ dalgası geliyor; "ÇIĞ ALTINDA KALSAN KAÇ DAKİKAN VAR?", "İLK 15 DAKİKA"
- survive — kurtarıcılar kürekle kazıp kayakçıyı çıkarıyor, "%90 HAYATTA"
- drop — sayaç ilerler, şans çubuğu düşer; kesit: kar griye döner "KAR BETONA DÖNER · HAVA AZALIR"
- air — kar kesitinde gömülü kayakçı elini yüzünün önüne koyar, hava boşluğu açılır
- team — üç kişilik ekip, ellerinde çığ vericisi, sinyal halkaları + maddeler
- you — "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
