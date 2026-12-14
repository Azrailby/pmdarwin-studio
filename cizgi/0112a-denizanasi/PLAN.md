# Denizanası Soksa Üstüne İşemek İşe Yarar mı? — Sal 12 Oca 09:30
Başlık (meta.json file_title): "Denizanasi Sokarsa"
YouTube başlığı: "Denizanası Soksa Üstüne İşemek İşe Yarar mı? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0112a-denizanasi` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Denizanası sokarsa üstüne işemek işe yarar mı? | KANCA (kare 0): 'DENIZANASI SOKSA ÜSTÜNE İŞEMEK İŞE YARAR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Hayır; bu, dizilerin yaydığı bir efsane. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| İdrar bazı türlerde iğnecikleri tetikleyip acıyı artırabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Doğrusu: Sudan çık, yarayı tatlı suyla değil deniz suyuyla yıka, kalan dokunaçları bir kartla sıyır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Nefes darlığı olursa hemen yardım çağır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): İdrar denizanası sokmasında önerilmez; deniz suyuyla yıkanır. Kaynak: Scientific American, Avustralya Resüsitasyon Konseyi

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — sığ denizde yüzücünün yanında süzülen pembe denizanası, "AH!" patlaması; "DENİZANASI SOKSA ÜSTÜNE İŞEMEK İŞE YARAR MI?"
- myth — kumsalda TV çerçevesi "DİZİ SAHNESİ", "HAYIR" + "EFSANE" damgası
- urine — şema: iğnecik hücreleri ateşlenir, kırmızı oklar "ACIYI ARTIRABİLİR"
- right — "DOĞRUSU": sudan çık, kovayla deniz suyu dök, kartla dokunaçları sıyır; maddeler
- help — telefonla arayan yüzücü "NEFES DARLIĞI → HEMEN 112"
- you — düşünen yüzücü "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
