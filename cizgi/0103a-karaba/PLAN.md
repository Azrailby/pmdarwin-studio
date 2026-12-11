# Karda Mahsur Kalan Arabada Motoru Çalıştırmak Seni Öldürebilir mi? — Paz 3 Oca 09:30
Başlık (meta.json file_title): "Karda Mahsur Araba"
YouTube başlığı: "Karda Mahsur Kalan Arabada Motoru Çalıştırmak Seni Öldürebilir mi? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0103a-karaba` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Karda mahsur kaldın, ısınmak için motoru çalıştırdın. | KANCA (kare 0): 'KARDA MAHSUR KALAN ARABADA MOTORU ÇALIŞTIRMAK SENI ÖLDÜREBILIR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Asıl tehlike burada başlıyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Egzoz borusu karla tıkanırsa, karbonmonoksit arabanın içine dolar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Kokusu yok; fark etmeden uyuyakalırsın. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Motoru çalıştıracaksan önce egzozun önündeki karı temizle, saatte sadece on dakika çalıştır ve camı biraz arala. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Karla tıkanan egzoz araç içine CO doldurur; saatte ~10 dk çalıştırıp camı aralamak önerilir. Kaynak: ABD Ulusal Hava Durumu Servisi, CDC

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — gece karda gömülü araba, egzozdan gaz, içeride tedirgin sürücü; 3 satır kanca sorusu
- danger — arabanın arkası: egzoz kar yığınının içinde, "ASIL TEHLİKE" damgası, "EGZOZ KARDA!"
- fill — CO molekülleri arabanın yanından kabine dolar, "EGZOZ TIKANIRSA · CO İÇERİ DOLAR"
- sleep — cam arkasında sürücü uyuklar, ekran kararır, "KOKUSU YOK · FARK ETMEDEN UYURSUN"
- advice — kürekle egzozu temizler, "10 DK / SAAT", cam aralanır + 3 madde
- you — "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
