# Arabayla Suya Düşsen Camı Ne Zaman Açmalısın? — Cum 8 Oca 09:30
Başlık (meta.json file_title): "Arabayla Suya Dusmek"
YouTube başlığı: "Arabayla Suya Düşsen Camı Ne Zaman Açmalısın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0108a-arabasu` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Arabayla suya düşersen ilk bir dakika her şey demek. | KANCA (kare 0): 'ARABAYLA SUYA DÜŞSEN CAMI NE ZAMAN AÇMALISIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Kapıyı açmaya uğraşma; suyun basıncı yüzünden açılmaz. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Hemen kemerini çöz, camı aç ya da kır, çocukları önce dışarı çıkar ve çık. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Araba batınca camlar da açılmayabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Uzmanların kuralı kısa: Kemer, cam, çocuklar, çık. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Batan araçtan kaçış: kemer, cam, çocuklar, çık; kapı basınç yüzünden açılmaz. Kaynak: Prof. Gordon Giesbrecht

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — gölde burnu suya gömülen araba, camda korkmuş sürücü, kabarcıklar; "ARABAYLA SUYA DÜŞSEN CAMI NE ZAMAN AÇMALISIN?", "İLK 1 DAKİKA" sayacı; sessiz arada yan pencereden yakın plan + sayaç
- door — sürücü kapıyı iter, dışarıdan mavi basınç okları kapıya bastırır; "AÇILMAZ" damgası, "SUYUN BASINCI"
- escape — kemer çözülür, önce çocuk sonra sürücü pencereden tavana çıkar; maddeler "KEMERİ ÇÖZ · CAMI AÇ/KIR · ÇOCUKLAR ÖNCE · ÇIK"
- sink — araba iyice batar, camlar su altında; "CAMLAR DA AÇILMAYABİLİR", sayaç kırmızı
- rule — kıyıda güvende baba ve çocuk; büyük kural: "KEMER · CAM · ÇOCUKLAR · ÇIK" tek tek
- you — kıyıda ıslak sürücü düşünüyor "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
