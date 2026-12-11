# Güneş Bir Anda Sönse Kaç Dakika Fark Etmezsin? — Cum 1 Oca 20:30
Başlık (meta.json file_title): "Gunes Bir Anda Sonse"
YouTube başlığı: "Güneş Bir Anda Sönse Kaç Dakika Fark Etmezsin? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0101c-gunessonse` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Güneş şu anda sönse, sekiz dakika boyunca hiçbir şey fark etmezsin. | KANCA (kare 0): 'GÜNEŞ BIR ANDA SÖNSE KAÇ DAKIKA FARK ETMEZSIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Çünkü Güneş'in ışığı bize sekiz dakika yirmi saniyede ulaşıyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Gökyüzünde gördüğün Güneş, aslında sekiz dakika önceki Güneş. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Dünya da o süre boyunca eski yörüngesinde dönmeye devam eder; çünkü yerçekimindeki değişim de ışık hızıyla gelir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sonra, karanlık. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen o sekiz dakikada ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Güneş ışığı Dünya'ya yaklaşık 8 dk 20 sn'de ulaşır; yerçekimi değişimi de ışık hızında yayılır. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — parkta bankta oturan adam, arkada Güneş; "GÜNEŞ BİR ANDA SÖNSE / KAÇ DAKİKA FARK ETMEZSİN?" + 8:00 sayaç
- light — uzay: Güneş'ten Dünya'ya uzanan ışık huzmesi, sayaç 0:00→8:20
- past — adam gökyüzündeki Güneş'i gösterir, "8 DK ÖNCE" etiketi
- orbit — sönmüş Güneş, Dünya eski yörüngesinde döner; mor yerçekimi dalgaları yayılır
- dark — park kararır, "KARANLIK" damgası, adam korkar
- you — adam düşünür, "O 8 DAKİKADA NE YAPARDIN?" + geri sayım
- cta — el sallar, "YORUMLARA YAZ!" balonu; son 0,7 sn kanca kadrajına döner
