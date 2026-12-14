# Zehirli Mantar Yesen Ne Zaman Anlarsın? — Çar 13 Oca 09:30
Başlık (meta.json file_title): "Zehirli Mantar"
YouTube başlığı: "Zehirli Mantar Yesen Ne Zaman Anlarsın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0113a-mantar` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Zehirli mantar yersen ne zaman anlarsın? | KANCA (kare 0): 'ZEHIRLI MANTAR YESEN NE ZAMAN ANLARSIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| En tehlikelisi köygöçüren mantarı ve sinsi. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Belirtiler yedikten altı ile on iki saat sonra başlar: kusma, ishal. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sonra kendini iyi hissedersin. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Ama bu sahte bir iyileşmedir; zehir bu sırada karaciğerine saldırır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Doğadan topladığın mantarı yeme. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Şüphe varsa beklemeden yüz on dördü ara. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Köygöçüren (Amanita phalloides) belirtileri 6–12 saat sonra, ardından sahte iyileşme ve karaciğer hasarı. Kaynak: Sağlık Bakanlığı UZEM (114)

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — ormanda sepetli toplayıcı, elinde soluk yeşil şapkalı mantar, etrafta mantarlar; "ZEHİRLİ MANTAR YESEN NE ZAMAN ANLARSIN?"
- sneaky — mantar yakın plan, kurukafa işareti, "KÖYGÖÇÜREN"; sessiz arada masum görünen mantar sırası "SİNSİ"
- symptoms — dev saat hızla döner "6–12 SAAT SONRA", sonra hasta görünen toplayıcı: "KUSMA · İSHAL"
- fine — toplayıcı gülümser "KENDİNİ İYİ HİSSEDERSİN"
- liver — "SAHTE İYİLEŞME" damgası, karaciğer simgesi kırmızılaşır "ZEHİR KARACİĞERE SALDIRIR"
- dont — elindeki mantara kırmızı çarpı "DOĞADAN TOPLADIĞIN MANTARI YEME"
- call — telefonla arar, "ŞÜPHE VARSA HEMEN 114"
- you — düşünen toplayıcı "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
