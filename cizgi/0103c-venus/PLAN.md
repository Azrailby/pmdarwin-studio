# Venüs'e İnsen Kaç Saniye Yaşarsın? — Paz 3 Oca 20:30
Başlık (meta.json file_title): "Venuse Inmek"
YouTube başlığı: "Venüs'e İnsen Kaç Saniye Yaşarsın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0103c-venus` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Venüs'e insen birkaç saniye bile dayanamazsın. | KANCA (kare 0): 'VENÜS'E İNSEN KAÇ SANIYE YAŞARSIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Yüzey sıcaklığı dört yüz altmış derece; kurşunu eritecek kadar sıcak. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hava basıncı Dünya'nın doksan katı; denizin bir kilometre altındaymışsın gibi ezilirsin. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Gökyüzünde sülfürik asit bulutları var. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Oraya inen en dayanıklı Sovyet robotu bile ancak iki saat çalışabildi. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen Venüs'e gider miydin? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Venüs yüzeyi ~460 °C, basınç ~90 bar; Venera 13 yüzeyde 127 dk çalıştı. Kaynak: NASA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — turuncu Venüs yüzeyinde terleyen astronot, "VENÜS'E İNSEN KAÇ SANİYE YAŞARSIN?"
- heat — kurşun blok erir, termometre 460 °C'ye fırlar
- press — dört yandan basınç okları, teneke kutu ezilir, "DENİZİN 1 KM ALTI GİBİ EZİLİRSİN"
- acid — sarı sülfürik asit bulutları altında astronot, "SÜLFÜRİK ASİT BULUTU"
- probe — Sovyet iniş robotu, sayaç 2 saate kadar sayar, ışığı söner
- you — "SEN VENÜS'E GİDER MİYDİN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
