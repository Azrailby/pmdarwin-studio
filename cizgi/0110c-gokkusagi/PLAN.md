# Gökkuşağının Sonuna Gidebilir misin? — Paz 10 Oca 20:30
Başlık (meta.json file_title): "Gokkusaginin Sonu"
YouTube başlığı: "Gökkuşağının Sonuna Gidebilir misin? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0110c-gokkusagi` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Gökkuşağının sonuna gidip altın bulamazsın, çünkü gökkuşağının bir sonu yok. | KANCA (kare 0): 'GÖKKUŞAĞININ SONUNA GIDEBILIR MISIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Gökkuşağı, güneş ışığının yağmur damlalarında kırılmasıyla oluşur ve hep sana göre belli bir açıda görünür. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen yürüdükçe o açı da seninle birlikte kayar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yani gökkuşağı hep senden kaçar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yanındaki arkadaşın bile kendi gökkuşağını görür. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen hiç peşinden koştun mu? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Gökkuşağı gözlemciye göre ~42° açıda görünür; konumu gözlemciyle değişir. Kaynak: NOAA

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — yağmur sonrası yeşil tepeler, dev gökkuşağı, genç altın kazanına doğru koşar; "GÖKKUŞAĞININ SONUNA GİDEBİLİR MİSİN?"; "sonu yok"ta "SONU YOK" damgası
- how — şema: güneş ışını yağmur damlasına girer, renklere ayrılır, göze ~42° açıyla gelir; sonra genç + gökkuşağı, açı çizgisi "HEP SANA GÖRE"
- walk — genç sağa yürür, gökkuşağı da onunla birlikte kayar; "SEN YÜRÜDÜKÇE O DA KAYAR"
- flee — genç koşar, gökkuşağı uzakta kalır; sessiz arada yorulup oturur "HEP KAÇAR"
- friend — iki arkadaş yan yana, her birinin üstünde kendi gökkuşağı; "HERKESİN KENDİ GÖKKUŞAĞI"
- you — düşünen genç "SEN HİÇ PEŞİNDEN KOŞTUN MU?"; sessiz arada neşeyle koşar
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
