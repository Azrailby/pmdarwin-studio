# Satürn'ü Dev Bir Küvete Koysan Yüzer mi? — Per 7 Oca 20:30
Başlık (meta.json file_title): "Saturn Kuvette Yuzer mi"
YouTube başlığı: "Satürn'ü Dev Bir Küvete Koysan Yüzer mi? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0107c-saturn` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Satürn'ü dev bir küvete koyabilseydin, suyun üstünde yüzerdi. | KANCA (kare 0): 'SATÜRN'Ü DEV BIR KÜVETE KOYSAN YÜZER MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Çünkü Satürn'ün ortalama yoğunluğu sudan daha düşük. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Satürn dev bir gezegen ama büyük kısmı hidrojen ve helyum gazı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Tabii böyle bir küvet olamaz. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ama bu, Satürn'ün Güneş Sistemi'nin en düşük yoğunluklu gezegeni olduğunu gösteriyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen buna inanır mıydın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Satürn'ün ortalama yoğunluğu ~0,69 g/cm³, suyunkinden düşük. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — uzayda dev küvet, Satürn suyun üstünde inip kalkıyor, yanında küçük ördek; "SATÜRN'Ü KÜVETE KOYSAN YÜZER Mİ?"
- density — Satürn yakın plan suda yüzer; "YOĞUNLUK": SU 1,0 · SATÜRN 0,69 çubukları
- gas — Satürn'ün yanında minik Dünya ("DEV"), sonra etrafında H / He kabarcıkları "HİDROJEN + HELYUM"
- tub — kamera geri çekilir, küvet uzayda; "OLAMAZ" damgası; sessiz arada Güneş'e doğru geniş plan
- lowest — gezegen dizisi, Satürn öne çıkar, "EN DÜŞÜK YOĞUNLUK"
- you — banyoda küvet başında adam, suda oyuncak Satürn; "SEN BUNA İNANIR MIYDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
