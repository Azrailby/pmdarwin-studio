# Havuç Yersen Karanlıkta Görür müsün? — Cmt 9 Oca 13:30
Başlık (meta.json file_title): "Havuc ve Gece Gorusu"
YouTube başlığı: "Havuç Yersen Karanlıkta Görür müsün? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0109b-havuc` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Havuç yersen karanlıkta görür müsün? | KANCA (kare 0): 'HAVUÇ YERSEN KARANLIKTA GÖRÜR MÜSÜN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Bu efsanenin arkasında bir savaş sırrı var. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| İkinci Dünya Savaşı'nda İngiliz pilotlar geceleri Alman uçaklarını düşürüyordu. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Asıl sır yeni bir radardı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| İngilizler bunu gizlemek için pilotların çok havuç yediğini yaydı. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Havuç gözüne iyi gelir ama gece görüşü vermez. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen bu efsaneye inanmış mıydın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Havuç-gece görüşü efsanesi İngiliz radar teknolojisini gizlemek için yayıldı. Kaynak: Smithsonian Magazine

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — gece hava alanı, pilot havuç ısırıyor, gözlerinin yanında parıltı; "HAVUÇ YERSEN KARANLIKTA GÖRÜR MÜSÜN?"; sessiz arada havuç yakın planı
- secret — masada "ÇOK GİZLİ" dosya, "SAVAŞ SIRRI" damgası
- war — gece gökyüzünde iki uçak; düşman uçağına çarpı ve duman izi; "2. DÜNYA SAVAŞI · GECE"
- radar — dönen radar anteni + yeşil radar ekranı taraması; "ASIL SIR: RADAR"
- propaganda — gazete "PİLOTLAR ÇOK HAVUÇ YİYOR!" + havuçlu pilot göz kırpar; "SIRRI GİZLEMEK İÇİN"
- truth — gündüz, havuç: "GÖZE İYİ GELİR ✓" / "GECE GÖRÜŞÜ VERMEZ ✗"
- you — düşünen pilot "SEN BU EFSANEYE İNANMIŞ MIYDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
