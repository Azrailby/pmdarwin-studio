# Dilini Yutabilir misin? — Pzt 11 Oca 13:30
Başlık (meta.json file_title): "Dilini Yutabilir misin"
YouTube başlığı: "Dilini Yutabilir misin? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0111b-diliyutmak` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Nöbet geçiren birinin dilini yutmaması için ağzına bir şey sokmak gerekir mi? | KANCA (kare 0): 'DILINI YUTABILIR MISIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Hayır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| İnsan dilini yutamaz; dil, ağzın tabanına bir bağla sıkıca tutturulmuş. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ağzına parmak ya da kaşık sokmak ise dişleri kırabilir, seni ısırabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Doğrusu: Çevresindeki sert eşyaları uzaklaştır, başının altına yumuşak bir şey koy ve yardım çağır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Dil yutulamaz; nöbet geçirenin ağzına bir şey sokulmaz. Kaynak: Epilepsi Vakfı, Türk Epilepsi ile Savaş Derneği

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — salonda yerde yatan, titreyen kişi (titreme çizgileri); yanındaki arkadaş elinde kaşıkla eğilir; "DİLİNİ YUTABİLİR MİSİN?"
- no — aynı sahne, büyük "HAYIR!" damgası, kaşık durur
- tongue — ağız kesiti şeması: dil, altında vurgulu "DİL BAĞI"; "DİL YUTULAMAZ"
- spoon — kaşık/parmak üstünde kırmızı çarpı; "DİŞ KIRILABİLİR · ISIRABİLİR"
- right — arkadaş sandalyeyi uzaklaştırır, başın altına yastık koyar, telefonla arar; maddeler "SERT EŞYALARI UZAKLAŞTIR · BAŞIN ALTINA YUMUŞAK · YARDIM ÇAĞIR 112"
- you — düşünen arkadaş "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
