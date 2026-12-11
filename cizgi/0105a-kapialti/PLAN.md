# Deprem Anında Kapı Altına Saklanmak İşe Yarar mı? — Sal 5 Oca 09:30
Başlık (meta.json file_title): "Depremde Kapi Alti"
YouTube başlığı: "Deprem Anında Kapı Altına Saklanmak İşe Yarar mı? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0105a-kapialti` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Deprem olunca kapı altına koşmak hâlâ çok yaygın. | KANCA (kare 0): 'DEPREM ANINDA KAPI ALTINA SAKLANMAK İŞE YARAR MI?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Ama bu eski bir efsane. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Eskiden kerpiç evlerde kapı kasası en sağlam yer olabilirdi; bugünkü binalarda öyle değil. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Üstelik sallanan kapı seni yaralayabilir. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| AFAD'ın önerisi: Çök, kapan, tutun. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sağlam bir masanın yanına çök, başını koru, tutun. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen olsan nereye koşardın? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): Modern binalarda kapı kasası daha güvenli değil; doğrusu Çök-Kapan-Tutun. Kaynak: AFAD, ABD Kızılhaçı

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — sarsılan oturma odası, adam kapı kasasının altına sığınmış, lamba sallanır, kitaplar düşer; "DEPREM ANINDA KAPI ALTINA SAKLANMAK İŞE YARAR MI?"
- myth — kapı altındaki adam, "EFSANE" damgası; sessiz arada sarsıntı geniş planı "PEKİ NEDEN?" + kapı kasasına yakın plan "KAPI KASASI?"
- old — köyde kerpiç ev "ESKİDEN: KERPİÇ EV", sonra modern apartman "BUGÜN: ÖYLE DEĞİL" damgası
- door — sallanan kapı kanadı adama çarpar, "SALLANAN KAPI YARALAR"
- afad — adam sırayla çöker, başını kapatır, tutunur: "ÇÖK · KAPAN · TUTUN"
- table — sağlam masanın yanında çökmüş, başını korur, masa ayağına tutunur + 3 madde
- you — "SEN OLSAN NEREYE KOŞARDIN?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
