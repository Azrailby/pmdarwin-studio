# Kar Yemek Susuzluğunu Giderir mi? — Pzt 4 Oca 09:30
Başlık (meta.json file_title): "Kar Yemek"
YouTube başlığı: "Kar Yemek Susuzluğunu Giderir mi? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0104a-karyemek` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Dağda suyun bitti, etraf kar dolu. | KANCA (kare 0): 'KAR YEMEK SUSUZLUĞUNU GIDERIR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Kar yemek mantıklı mı? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hayır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Karı yediğinde vücudun onu eritmek için ısı harcar; zaten üşüyorsan vücut ısın daha da düşer. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Üstelik bir avuç kar çok az su verir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Doğrusu önce eritmek: Bir kapta ya da ateşte erit, sonra iç. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Kar yemek vücut ısısını düşürür; eritip içmek önerilir. Kaynak: ABD Ulusal Park Servisi, hayatta kalma kılavuzları

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — karlı dağda boş şişeli yürüyüşçü, elinde kar topu; "KAR YEMEK SUSUZLUĞUNU GİDERİR Mİ?"
- ask — kar topunu ağzına götürür, "KAR YEMEK MANTIKLI MI?"
- no — "HAYIR!" damgası
- heat — titreyen adam, vücut ısısı çubuğu düşer, "ERİTMEK İÇİN VÜCUDUN ISI HARCAR"
- little — masada kar yığını eriyip küçük bir bardak suya dönüşür, "ÇOK AZ SU VERİR"
- melt — ateşte kapta kar erir, adam bardakla içer + maddeler
- you — "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
