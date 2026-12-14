# Yemekten Sonra Yüzersen Kramp Girer mi? — Çar 13 Oca 13:30
Başlık (meta.json file_title): "Yemekten Sonra Yuzmek"
YouTube başlığı: "Yemekten Sonra Yüzersen Kramp Girer mi? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0113b-yemekyuzme` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Yemekten sonra yarım saat beklemezsen denizde kramp girer mi? | KANCA (kare 0): 'YEMEKTEN SONRA YÜZERSEN KRAMP GIRER MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Bu kuralı herkes duydu ama bilimsel bir kanıtı yok. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yemekten sonra boğulma riskinin arttığını gösteren bir vaka bulunamadı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Çok ağır yediysen yorgun hissedebilirsin, o kadar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Asıl tehlikeli olanlar alkol, yorgunluk ve yalnız yüzmek. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen beklemeden denize girer miydin? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Yemekten sonra yüzmenin boğulmaya yol açtığına dair kanıt yok. Kaynak: Amerikan Kızılhaçı Bilim Kurulu

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — kumsalda karpuz yiyen genç, arkada deniz; büyük kum saati "30 DK?"; "YEMEKTEN SONRA YÜZERSEN KRAMP GİRER Mİ?"
- rule — teyze parmağını sallar, balon "30 DAKİKA BEKLE!"; sonra "BİLİMSEL KANIT YOK" damgası
- nocase — dosya taranır, büyüteç; "VAKA BULUNAMADI"
- tired — havluda uyuklayan genç (zzz) "YORGUN HİSSEDEBİLİRSİN · O KADAR"
- real — açıkta tek başına yüzen kişi; maddeler "ALKOL · YORGUNLUK · YALNIZ YÜZMEK"
- you — düşünen genç "SEN BEKLEMEDEN DENİZE GİRER MİYDİN?"; sessiz arada denize koşar, su sıçrar
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
