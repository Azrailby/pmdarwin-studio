# Akıntıya Kapılsan Kıyıya Yüzmek Neden Tehlikeli? — Per 7 Oca 09:30
Başlık (meta.json file_title): "Cekici Akinti"
YouTube başlığı: "Akıntıya Kapılsan Kıyıya Yüzmek Neden Tehlikeli? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0107a-akinti` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Denizde birden kıyıdan uzaklaşıyorsun ve kıyıya yüzdükçe yerinde sayıyorsun. | KANCA (kare 0): 'AKINTIYA KAPILSAN KIYIYA YÜZMEK NEDEN TEHLIKELI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Bu bir çekici akıntı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| En büyük hata kıyıya doğru yüzmek; akıntı senden güçlü, yorulursun. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sakin ol ve kıyıya paralel yüz. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Akıntı genellikle dar bir şerittir; birkaç metre sonra ondan çıkarsın, sonra kıyıya dön. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Çekici akıntıdan kıyıya paralel yüzerek çıkılır. Kaynak: NOAA, ABD Cankurtaran Derneği

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — kumsaldan bakış: denizde yüzücü açığa sürükleniyor, akıntı okları dışarı akıyor; "AKINTIYA KAPILSAN KIYIYA YÜZMEK NEDEN TEHLİKELİ?"
- rip — yüksek açı: koyu akıntı şeridi ve oklar, "ÇEKİCİ AKINTI" damgası; sessiz arada "KIYIDAN AÇIĞA AKAR" kartı
- mistake — yüzücü kıyıya doğru kulaç atar ama geri itilir, "EN BÜYÜK HATA", enerji çubuğu düşer, "YORULURSUN"
- parallel — yüzücü kıyıya paralel yüzer, yatay ok, "SAKİN OL · KIYIYA PARALEL YÜZ"
- strip — yüksek açı: yüzücü dar şeritten çıkar, sonra kıyıya döner + maddeler
- you — kumsalda düşünen yüzücü, "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
