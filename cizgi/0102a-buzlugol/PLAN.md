# Buzlu Göle Düşsen Nasıl Çıkarsın? — Cmt 2 Oca 09:30
Başlık (meta.json file_title): "Buzlu Gole Dusmek"
YouTube başlığı: "Buzlu Göle Düşsen Nasıl Çıkarsın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0102a-buzlugol` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Buzlu göle düşersen ilk bir dakika en tehlikelisi. | KANCA (kare 0): 'BUZLU GÖLE DÜŞSEN NASIL ÇIKARSIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Soğuk şok seni hızlı hızlı nefes aldırır; panik yapma, nefesini kontrol et. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sonraki on dakikada kasların hâlâ çalışır, bu senin kaçış süren. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Geldiğin yöne dön, kollarını buzun üstüne koy, ayaklarınla tekmeleyerek kendini buza çek. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sonra ayağa kalkma, yuvarlanarak uzaklaş. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): 1-10-1 kuralı: 1 dk soğuk şok, ~10 dk etkili hareket, ~1 saat bilinç. Kaynak: Prof. Gordon Giesbrecht, Minnesota DNR

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — buz deliğinde çırpınan adam, "BUZLU GÖLE DÜŞSEN / NASIL ÇIKARSIN?" + 1:00 sayaç
- shock — yakın plan: hızlı nefes buharı "SOĞUK ŞOK!", sonra sakinleşir "PANİK YAPMA · NEFESİNİ KONTROL ET"
- ten — çapraz açı, kollar çalışıyor: "SONRAKİ 10 DAKİKA KASLARIN ÇALIŞIR", "KAÇIŞ SÜREN" damgası
- out — üstten: geldiği yöne ok; yandan: kollar buzda, tekmeleyip çıkıyor + 3 madde
- roll — "AYAĞA KALKMA" damgası, sonra buzda yuvarlanarak uzaklaşır
- you — kıyıda düşünen adam, "SEN OLSAN NE YAPARDIN?"
- cta — el sallar, "YORUMLARA YAZ!"; son 0,7 sn delik kadrajına döner
