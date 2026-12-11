# Hapşırırken Gözünü Açık Tutsan Gözün Fırlar mı? — Pzt 4 Oca 13:30
Başlık (meta.json file_title): "Hapsirirken Goz Acik"
YouTube başlığı: "Hapşırırken Gözünü Açık Tutsan Gözün Fırlar mı? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0104b-hapsirgoz` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Hapşırırken gözünü açık tutarsan gözün fırlar mı? | KANCA (kare 0): 'HAPŞIRIRKEN GÖZÜNÜ AÇIK TUTSAN GÖZÜN FIRLAR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Hayır, bu bir efsane. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Göz kapakların hapşırırken refleksle kapanır, ama gözünü yerinde tutan şey göz kapağı değil; göz kasların ve göz çukurun. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hapşırıkta gözün arkasında onu dışarı itecek bir basınç oluşmaz. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sadece gözünü açık tutmak çok zor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen hiç denedin mi? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Hapşırırken göz kırpma bir reflekstir; açık tutmak gözü yerinden çıkarmaz. Kaynak: Library of Congress Everyday Mysteries

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — odada hapşıran adam, "HAPŞU!" patlaması; "HAPŞIRIRKEN GÖZÜNÜ AÇIK TUTSAN GÖZÜN FIRLAR MI?"
- myth — kollar kavuşmuş adam, "HAYIR! EFSANE" damgası; sessiz arada hapşırık tekrarı "PEKİ NEDEN FIRLAMAZ?" + dönen göz modeli "GÖZÜ YERİNDE NE TUTAR?"
- hold — hapşırıkta göz kapağı kapanır; göz modeli: kaslar + göz çukuru, "KAPAK DEĞİL" + maddeler
- press — gözün arkası, basınç oku belirmez, "GÖZÜN ARKASINDA BASINÇ YOK"
- hard — zorlanan adam yakın plan, "AÇIK TUTMAK ÇOK ZOR"
- you — "SEN HİÇ DENEDİN Mİ?"; sessiz arada deneme: "GÖZLER AÇIK… 3 2 1" → "HAPŞU!" → "KAPANDI!"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
