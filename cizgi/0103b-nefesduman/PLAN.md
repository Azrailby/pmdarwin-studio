# Kışın Nefesin Neden Duman Gibi Çıkar? — Paz 3 Oca 13:30
Başlık (meta.json file_title): "Kisin Nefes Duman Gibi"
YouTube başlığı: "Kışın Nefesin Neden Duman Gibi Çıkar? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0103b-nefesduman` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Kışın ağzından çıkan şey duman değil, minik bir bulut. | KANCA (kare 0): 'KIŞIN NEFESIN NEDEN DUMAN GIBI ÇIKAR?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Nefesin sıcak ve içinde su buharı var. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Soğuk havaya çıkınca bu buhar bir anda soğuyor ve küçücük su damlacıklarına dönüşüyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Gökyüzündeki bulutlar da tam olarak böyle oluşuyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yani her nefeste kendi bulutunu yapıyorsun. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen bunu biliyor muydun? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Nefesteki su buharı soğuk havada yoğuşarak görünür damlacıklara dönüşür. Kaynak: NOAA / Library of Congress Everyday Mysteries

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — karlı sokakta çocuk nefes verir, beyaz bulutçuk; "KIŞIN NEFESİN NEDEN DUMAN GİBİ ÇIKAR?", "DUMAN DEĞİL" damgası
- vapor — mikroskop dairesi: sıcak, hızlı su buharı molekülleri, "NEFESİN SICAK · İÇİNDE SU BUHARI"
- cool — moleküller yavaşlayıp damlacıklarda toplanır, "SOĞUK HAVADA BİR ANDA SOĞUR"
- sky — çocuk gökyüzünü gösterir, kamera yukarı bulutlara döner, "TAM BÖYLE OLUŞUR"
- own — çocuk nefes verir, mini bulut belirir, "HER NEFESTE KENDİ BULUTUN!"
- you — "SEN BUNU BİLİYOR MUYDUN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
