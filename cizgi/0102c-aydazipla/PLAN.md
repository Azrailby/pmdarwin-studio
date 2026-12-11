# Ay'da Zıplasan Ne Kadar Yükseğe Çıkarsın? — Cmt 2 Oca 20:30
Başlık (meta.json file_title): "Ayda Ziplamak"
YouTube başlığı: "Ay'da Zıplasan Ne Kadar Yükseğe Çıkarsın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0102c-aydazipla` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Dünya'da elli santim zıplıyorsan, Ay'da yaklaşık üç metre zıplarsın. | KANCA (kare 0): 'AY'DA ZIPLASAN NE KADAR YÜKSEĞE ÇIKARSIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Çünkü Ay'ın yerçekimi Dünya'nınkinin altıda biri. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Aynı güçle altı kat yükseğe çıkarsın ve havada çok daha uzun kalırsın. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ama astronotlar ağır kıyafetleri yüzünden yüksek zıplamak yerine, tavşan gibi hoplayarak ilerlediler. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen Ay'da ilk ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Ay'ın yerçekimi Dünya'nın yaklaşık 1/6'sı. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — Ay yüzeyinde 3 m'lik ölçü direğinin yanında astronot havada, "AY'DA ZIPLASAN NE KADAR YÜKSEĞE ÇIKARSIN?"
- gravity — uzay: Dünya ve Ay, yerçekimi okları, "1/6"
- six — Dünya'da 50 cm zıplayan adam, sonra Ay'da 6 kat yükseğe + havada kalma süresi
- hop — ağır kıyafetli astronotlar tavşan gibi hoplayarak ilerler, "AĞIR KIYAFET"
- you — "SEN AY'DA İLK NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
