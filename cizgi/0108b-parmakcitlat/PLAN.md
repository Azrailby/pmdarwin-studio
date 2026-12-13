# Parmaklarını Çıtlatırsan Romatizma Olur musun? — Cum 8 Oca 13:30
Başlık (meta.json file_title): "Parmak Citlatmak"
YouTube başlığı: "Parmaklarını Çıtlatırsan Romatizma Olur musun? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0108b-parmakcitlat` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Parmaklarını çıtlatırsan romatizma olur musun? | KANCA (kare 0): 'PARMAKLARINI ÇITLATIRSAN ROMATIZMA OLUR MUSUN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Bir doktor bunu altmış yıl boyunca kendi üzerinde denedi. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sadece sol elinin parmaklarını çıtlattı, sağ elini hiç. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Altmış yıl sonra iki elinde de eklem iltihabı yoktu. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bu deney ona Ig Nobel ödülü kazandırdı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| O ses, eklem sıvısında oluşan kabarcıktan geliyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen parmak çıtlatır mısın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Dr. Donald Unger 60 yıl tek elini çıtlattı, artrit görülmedi; 2009 Ig Nobel. Kaynak: Arthritis & Rheumatism 1998

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — masada dev el yakın plan, parmaklar bükülür, "ÇIT!" patlamaları; "PARMAKLARINI ÇITLATIRSAN ROMATİZMA OLUR MUSUN?"
- doctor — yaşlı doktor masasında, yıl sayacı 0→60 "60 YIL KENDİ ÜZERİNDE"
- left — iki el yan yana: sol el çıtlar (ÇIT), sağ el hiç kıpırdamaz; etiketler "SOL ✓ ÇIT" / "SAĞ ✗ HİÇ"
- result — iki elin üstünde yeşil tikler, "60 YIL SONRA", "İKİ ELDE DE İLTİHAP YOK"
- prize — doktor altın kupayı kaldırır, yıldızlar; "IG NOBEL ÖDÜLÜ" kartı (2009)
- sound — eklem yakın planı: iki kemik ucu, eklem sıvısında kabarcık büyür ve patlar; "KABARCIK"
- you — düşünen doktor "SEN PARMAK ÇITLATIR MISIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
