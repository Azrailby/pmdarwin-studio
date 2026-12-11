# Hapşırırken Kalbin Durur mu? — Sal 5 Oca 13:30
Başlık (meta.json file_title): "Hapsirirken Kalp Durur mu"
YouTube başlığı: "Hapşırırken Kalbin Durur mu? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0105b-hapsirkalp` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Hapşırırken kalbin bir anlığına durur mu? | KANCA (kare 0): 'HAPŞIRIRKEN KALBIN DURUR MU?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Hayır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hapşırıkta göğsünün içindeki basınç birden değişir; kalbinin ritmi bir an yavaşlayıp hızlanabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bunu bir duraklama gibi hissedebilirsin. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ama kalbin durmaz, elektrik sistemi çalışmaya devam eder. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yani çok yaşa demek, kalbini geri getirmek için değil. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen bunu duymuş muydun? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Hapşırık kalp ritmini anlık değiştirebilir ama kalbi durdurmaz. Kaynak: Library of Congress Everyday Mysteries, Cleveland Clinic

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — salonda hapşıran adam, "HAPŞU!" patlaması, altta düzleşen EKG şeridi; "HAPŞIRIRKEN KALBİN DURUR MU?"
- no — rahatlayan adam, "HAYIR!" damgası
- chest — büyük kalp modeli, göğüs basıncı okları; EKG yavaşlayıp hızlanır
- pause — adam elini göğsüne koyar, "DURAKLAMA GİBİ HİSSEDERSİN"
- beat — kalp kıvılcımlarla atmaya devam eder, EKG düzenli, "KALBİN DURMAZ · ELEKTRİK SİSTEMİ ÇALIŞIR"
- bless — arkadaşı "ÇOK YAŞA!" der, "KALBİ GERİ GETİRMEK İÇİN DEĞİL" damgası
- you — "SEN BUNU DUYMUŞ MUYDUN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
