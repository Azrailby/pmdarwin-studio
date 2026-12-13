# Yangında Neden Eğilerek Kaçmalısın? — Cmt 9 Oca 09:30
Başlık (meta.json file_title): "Yanginda Egilerek Kacmak"
YouTube başlığı: "Yangında Neden Eğilerek Kaçmalısın? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0109a-yangin` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Yangında ölenlerin çoğu alevden değil, dumandan ölüyor. | KANCA (kare 0): 'YANGINDA NEDEN EĞILEREK KAÇMALISIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Sıcak duman yukarı çıkar ve tavandan aşağı doğru dolar. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yere yakın hava ise daha temiz ve serin kalır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Bu yüzden yangında eğilerek, gerekirse emekleyerek kaç. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Kapıyı açmadan önce elinin tersiyle dokun; sıcaksa açma. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan ne yapardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Yangın ölümlerinin çoğu duman zehirlenmesinden; alçakta kalarak kaçılır. Kaynak: ABD Ulusal Yangından Korunma Derneği (NFPA), AFAD

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — dumanla dolan oda, arkada alev; adam dumanın altında eğilmiş; "YANGINDA NEDEN EĞİLEREK KAÇMALISIN?", "ÇOĞU DUMANDAN"
- smoke — yan geniş plan: alevden yükselen oklar, duman tavanda birikip aşağı iner; "SICAK DUMAN YUKARI ÇIKAR"
- floor — yer seviyesinden alçak kamera: üstte koyu duman, altta temiz mavi hava şeridi ve oklar; "YERE YAKIN HAVA: TEMİZ, SERİN"
- crawl — adam dumanın altında emekleyerek kapıya ilerler; maddeler "EĞİL · GEREKİRSE EMEKLE · KAÇ"
- door — elinin tersiyle kapıya dokunur, kapı kızarır; "SICAKSA AÇMA" damgası
- you — temiz odada düşünen adam "SEN OLSAN NE YAPARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
