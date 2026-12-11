# Ay'a Yürüyerek Gitsen Kaç Yıl Sürer? — Çar 6 Oca 20:30
Başlık (meta.json file_title): "Aya Yurumek"
YouTube başlığı: "Ay'a Yürüyerek Gitsen Kaç Yıl Sürer? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0106c-ayayurumek` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Ay'a yürüyerek gitmek isteseydin, yaklaşık dokuz yıl sürerdi. | KANCA (kare 0): 'AY'A YÜRÜYEREK GITSEN KAÇ YIL SÜRER?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Ay bize ortalama üç yüz seksen dört bin kilometre uzakta. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Saatte beş kilometre hızla, hiç uyumadan, hiç durmadan yürüsen bile dokuz yıl. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Apollo astronotları bu yolu üç günde aldı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen Ay'a yürüyerek gider miydin? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Ay'a ortalama uzaklık ~384.400 km; 5 km/sa ile ~8,8 yıl. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — gece, ufukta dev Ay; sırt çantalı adam Ay'a doğru uzanan yolda yürüyor; "AY'A YÜRÜYEREK KAÇ YILDA VARIRSIN?", "≈ 9 YIL"
- dist — uzay: Dünya ile Ay arasında kesikli çizgi uzar, "384.000 KM"
- walk — yürüyen adamın yanında yıl sayacı 0→9, maddeler "5 KM/SA · UYKU YOK · MOLA YOK"
- apollo — roket Dünya'dan Ay'a uçar "3 GÜN"; sessiz arada iniş + "3 GÜN ↔ 9 YIL" karşılaştırması
- you — "SEN AY'A YÜRÜYEREK GİDER MİYDİN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
