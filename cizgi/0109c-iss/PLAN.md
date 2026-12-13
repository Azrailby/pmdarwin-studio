# Uzay İstasyonunu Gökyüzünde Görebilir misin? — Cmt 9 Oca 20:30
Başlık (meta.json file_title): "Uzay Istasyonunu Gormek"
YouTube başlığı: "Uzay İstasyonunu Gökyüzünde Görebilir misin? #shorts"
Dizi: "Yaparsan Ne Olur?" (Ocak 2027). Süre EN FAZLA 30 sn (konuşma temposu normal; 30 sn'yi geçerse çekim/bekleme sürelerini kısalt, metni DEĞİŞTİRME).
Ses: ÖNCE `scripts/ses_uret.py cizgi/0109c-iss` ile Barış anlatıcı sesini üret (CLAUDE_CODE_GOREV.md "Ses"). Son cümleler ('... ?' sorusu + 'Yorumlara yaz, takip et.') soru soran, samimi tonda.
Tema / mekân ve çekimler: SEN TASARLA (CLAUDE_CODE_GOREV.md → "Çekim tasarımı" kuralları). Her cümle için ayrı, somut, hareketli bir çekim.

| Söz (cümle) | Çekim |
|---|---|
| Uzay istasyonunu çıplak gözle görebilirsin. | KANCA (kare 0): 'UZAY İSTASYONUNU GÖKYÜZÜNDE GÖREBILIR MISIN?' soru kartı büyük ve okunaklı + TEHLİKE/merak anını gösteren hareketli ana görüntü (karakter tehlikenin tam ortasında). Logo yok, yavaş giriş yok. |
| Gökyüzünde yanıp sönmeyen, hızla kayan parlak bir yıldız gibi geçer. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Saatte yaklaşık yirmi sekiz bin kilometre hızla gider ve Dünya'nın çevresini doksan dakikada bir dolaşır. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| İçinde şu anda insanlar var. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| NASA'nın uygulamasından ne zaman geçeceğini öğrenebilirsin. | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Sen hiç gördün mü? | SEN TASARLA (somut, hareketli; 2–3 sn'de yeni görüntü; ekranda kısa anahtar yazı) |
| Yorumlara yaz, takip et. | CTA: karakter izleyiciye döner, 'YORUMLARA YAZ' baloncuğu + Takip et rozeti vurgusu; son 0,7 sn kanca kadrajına döngü geçişi |

KANCA (Ocak kuralı): Kare 0'da soru ve tehlike/merak AYNI ANDA görünür. İlk 1 saniye izleyicinin kaydırıp kaydırmayacağını belirliyor.
Doğrulanmış bilgi (değiştirme): ISS ~28.000 km/sa hızla ~90 dk'da bir tur atar; çıplak gözle görülür. Kaynak: NASA Spot the Station

Zorunlu kurallar: güncel `scripts/cta_katmani.js` (Beğen + Takip et rozetleri; BEGEN_KELIME = son sorunun son kelimesi) · DÖNGÜ SONU · okunus.json varsa altyazıda rakam görünür · Görsel güvenlik kuralı (silah, kan, yara, iğne, ceset, logo, marka, gerçek kişi fotoğrafı yok; gerçek kişiler temsilî karakter). Teslim 95 MB'ı geçmesin.

## Çekim planı (story.js)
- hook — gece tepede genç gökyüzünü gösteriyor, yıldızların arasından parlak nokta kayıyor; "UZAY İSTASYONUNU GÖKYÜZÜNDE GÖREBİLİR MİSİN?"
- star — gökyüzü yakın plan: yıldızlar titrer, istasyon sabit ışıkla kayar; "YANIP SÖNMEZ" / "HIZLA KAYAR"
- speed — uzay: Dünya'nın üstünde istasyon modeli süzülür; "28.000 KM/SA" sayaç, sonra Dünya çevresinde yörünge halkası "90 DAKİKADA 1 TUR"
- people — istasyonun içi: süzülen astronot el sallar, pencerede Dünya; sessiz arada istasyon yakın plan "ŞU AN İÇİNDE İNSANLAR VAR"
- app — tepede genç telefona bakar, ekranda geçiş saati kartı; "NE ZAMAN GEÇECEĞİNİ ÖĞREN"
- you — düşünen genç, gökyüzü; "SEN HİÇ GÖRDÜN MÜ?"
- cta — "YORUMLARA YAZ!"; son 0,7 sn kanca kadrajına döner
