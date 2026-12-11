# Jüpiter'e Düşsen Nereye Varırsın? — Pzt 4 Oca 20:30
Başlık (meta.json file_title): "Jupitere Dusmek"
YouTube başlığı: "Jüpiter'e Düşsen Nereye Varırsın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0104c-jupiter` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Jüpiter'e düşersen ayağını basacak bir yer bulamazsın. | KANCA (kare 0): 'JÜPITER'E DÜŞSEN NEREYE VARIRSIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Çünkü Jüpiter bir gaz devi; katı bir yüzeyi yok. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bulutların arasından düşmeye devam edersin. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Basınç ve sıcaklık giderek artar, sonunda uzay aracı bile ezilip erir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Galileo sondası Jüpiter'e daldıktan yaklaşık bir saat sonra sustu. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen bu yolculuğa çıkar mıydın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Jüpiter'in katı yüzeyi yok; Galileo sondası atmosferde ~58 dk veri gönderdi. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — turuncu Jüpiter bulutlarının arasından düşen astronot, "JÜPİTER'E DÜŞSEN NEREYE VARIRSIN?", "BASACAK YER YOK"
- gas — uzaydan dönen bantlı Jüpiter, "BİR GAZ DEVİ", "KATI YÜZEY YOK" damgası
- fall — bulutlar hızla yukarı akar, derinlik sayacı (-km)
- crush — sonda kızarıp ezilir, ekran kızıllaşır, basınç çubuğu
- galileo — paraşütlü Galileo sondası sinyal halkaları yayar, "≈ 1 SAAT", sonra "SİNYAL YOK"
- you — "SEN BU YOLCULUĞA ÇIKAR MIYDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
