# Sakız Yutsan 7 Yıl Midende Kalır mı? — Per 7 Oca 13:30
Başlık (meta.json file_title): "Sakiz Yutmak"
YouTube başlığı: "Sakız Yutsan 7 Yıl Midende Kalır mı? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0107b-sakiz` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Sakız yutarsan yedi yıl midende kalır mı? | KANCA (kare 0): 'SAKIZ YUTSAN 7 YIL MIDENDE KALIR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Hayır, bu bir efsane. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sakızın lastiği gerçekten sindirilemez. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ama sindirilemeyen her şey gibi, bağırsakların onu iterek ilerletir ve birkaç gün içinde vücudundan çıkar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Tek risk, çok sayıda sakızı sık sık yutmak; özellikle küçük çocuklarda tıkanıklık yapabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen kaç sakız yuttun? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Yutulan sakız sindirilmeden birkaç günde atılır. Kaynak: Mayo Clinic

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — oturma odası: şaşkın adam pembe sakız balonunu yutuyor, balon küçülüp boğazdan iner; "SAKIZ YUTSAN 7 YIL MİDENDE KALIR MI?"
- myth — "7 YIL" takvimi üstüne kırmızı "EFSANE" damgası, adam kollarını kavuşturup başını sallar
- gum — masada büyüteç altında pembe sakız topu, "LASTİĞİ SİNDİRİLEMEZ" kartı
- gut — kıvrımlı bağırsak tüpünde pembe top dalgalarla itilerek ilerler, "BAĞIRSAKLAR İTER", "BİRKAÇ GÜNDE ÇIKAR"
- risk — çocuk ve önünde sakız yığını, "!"; maddeler "ÇOK SAYIDA · SIK SIK · KÜÇÜK ÇOCUKLAR", "TIKANIKLIK"
- you — düşünen adam "SEN KAÇ SAKIZ YUTTUN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
