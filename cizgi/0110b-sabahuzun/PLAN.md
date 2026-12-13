# Sabah Neden Akşamdan Daha Uzunsun? — Paz 10 Oca 13:30
Başlık (meta.json file_title): "Sabah Daha Uzunsun"
YouTube başlığı: "Sabah Neden Akşamdan Daha Uzunsun? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0110b-sabahuzun` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Sabah ölçtüğünde akşamdan yaklaşık bir santim daha uzunsun. | KANCA (kare 0): 'SABAH NEDEN AKŞAMDAN DAHA UZUNSUN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Gün boyunca ayakta durup yürüdükçe omurlarının arasındaki yumuşak diskler sıkışır ve içlerindeki sıvı azalır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Gece yatınca diskler yeniden su çeker ve eski hâline döner. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Astronotlar uzayda bu yüzden birkaç santim uzuyor. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen boyunu ne zaman ölçtün? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Omurlar arası diskler gün içinde sıkışır; sabah boy ~1 cm fazla. Kaynak: NASA, Scientific American

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — sabah odası, genç duvardaki boy cetvelinin önünde, kafasının üstündeki işaret yukarı kayar "+1 CM"; "SABAH NEDEN AKŞAMDAN DAHA UZUNSUN?"
- disks — gün boyu yürüyen genç ("GÜN BOYU AYAKTA") → omurga modeli: diskler sıkışır, su damlaları dışarı; "DİSKLER SIKIŞIR"
- night — gece yatakta uyuyan genç → omurga: diskler yeniden şişer, damlalar geri; "GECE SU ÇEKER"
- astro — uzayda süzülen astronot, yanında boy çubuğu uzar; "UZAYDA BİRKAÇ CM UZUN"
- you — cetvelin önünde düşünen genç "SEN BOYUNU NE ZAMAN ÖLÇTÜN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
