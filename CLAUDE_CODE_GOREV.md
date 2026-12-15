# Claude Code için görev: PMDARWIN çizgi Short üretimi

Sen bu kanalın ikinci üretim istasyonusun. Bulut tarafındaki Claude konu, senaryo, ses ve zamanlamayı hazırlar; sen sahneyi (story.js) yazar, kareleri kontrol eder ve hazır işaretlersin. Render botu (render_bot.py) READY gördüğünde videoyu senin GPU'nda çıkarır ve teslim/ klasörüne koyar.

## İş bulma
1. `git pull`
2. `cizgi/*/PLAN.md` olup içinde `READY` OLMAYAN klasörler senin işin. Aşağıdaki "Sıra" listesine göre çalış.
   Bu dosya otomatik çalışır: render botu bekleyen iş görünce seni kendisi başlatır (claude -p). Kullanıcı yok, soru sorma.
3. Her klasörde hazır: `script.txt`, `PLAN.md`, motor + araçlar. Sesi önce `scripts/ses_uret.py` ile SEN üretirsin (aşağıdaki "Ses" bölümü). Senaryoyu DEĞİŞTİRME.


## Ses (28.11'den itibaren — ÖNEMLİ)
Seslendirme artık kanal sahibinin klon sesi "Barış anlatıcı" (Chatterbox Multilingual, exaggeration 0.6, cfg 0.4).
Bulut tarafı sadece `script.txt` (+ varsa `okunus.json`) ve `PLAN.md` gönderir; `work/voice.wav` YOKTUR. Her yeni projede İLK adım:
`%USERPROFILE%\pmdarwin_tts\Scripts\python scripts/ses_uret.py cizgi/<ad>`
→ work/voice.wav, words.json, phrases.json, timing.txt oluşur. PLAN.md'deki çekim tablosu cümle cümle verilir; kare aralıklarını timing.txt'deki P parçalarından sen eşleştir.
- Sesi dinleyemezsin: timing.txt'deki toplam süreyi kontrol et (30–45 sn arası olmalı; 53–58 kelimelik senaryolarda 27–30 sn de normaldir, sırf bu yüzden yeniden üretme); bir cümle anormal kısa/uzunsa ses_uret.py'yi o proje için tekrar çalıştır.
- `work/voice.wav` repoya EKLENMEZ (.gitignore). Render botu aynı bilgisayarda olduğu için gerek yok. words/phrases/timing commit edilebilir.
- Referans kayıt `Masaüstü\PMDARWIN\Ses\ref_baris.wav` asla repoya girmez.

## Her video için adımlar
1. `PLAN.md`'yi oku. Çekim tablosu kare aralıklarıyla verildi (phrases.json ile eşleşir).
2. Örnek olarak `cizgi/iblis/story.js`, `cizgi/zombi/story.js`, `cizgi/kopekbaligi/story.js` dosyalarına bak; aynı yapıyı kullan (SHOTS listesi, shotAt, card/big overlay, put/reset).
3. `story.js` yaz. Özgün karakter ve modeller (küre/silindir/koni ile). Kare 0 boş olmasın.
4. Kare kontrolü: `python tools/render.py . stills 30,90,...` (her çekimin ortasından 1 kare) → `python tools/sheet.py stills stills/sheet.jpg` → sayfaya BAK, düzelt, tekrar. En az 2 tur.
5. `sound.json` yaz (müzik stili + kelime anlarına sfx; örneklere bak) → `python tools/audio.py .`
6. `meta.json`: `{"file_title": "<PLAN.md'deki başlık>"}`
7. Kendin render etmek istersen: `python tools/render.py . frames` → `python tools/finish.py . "<başlık>"` → `out/qa_sheet.jpg`'ye bak. Ya da sadece READY bırak, bot yapar.
8. `READY` dosyası oluştur, `git add cizgi/<ad>` (frames/out/stills gitignore'da), commit, push.
9. Bu dosyanın sonundaki "Durum" bölümüne bir satır ekle: `- <ad>: hazır (saat)` ve onu da push et.

## Bilinen tuzaklar (önemli)
- `E.W(n)` ÇALIŞMIYOR (motorda W = genişlik ile çakışıyor). Kelime karesi için: `const WF = (E, n) => Math.round(E.words[Math.min(n, E.words.length - 1)].s * E.fps);`
- Kadraj dikey ve dar: 4 m mesafede yatayda yalnız ±0,8 m görünür. Yakın plan için kamerayı nesneden en az 1,3–1,6 m uzak tut; iki şeyi yan yana göstereceksen kamerayı çapraz koy.
- Bir sahnede kullanılan nesneyi sonraki sahnelerde gizle: her karede başta `reset()` ile görünürlüğü/konumu sıfırla (yoksa önceki sahneden asılı kalır).
- Büyük yarı saydam parıltı küreleri yüzleri kapatır; parıltı küçük olsun, etkiyi overlay ile ekranı hafif boyayarak ver.
- "night" ışığı çok karanlık; uzay/su altı için "day" + overlay renk tonu kullan.
- Aynı model iki kez yaratılıyorsa referansları `g.userData` içinde tut (R.xxx üzerine yazılmasın).
- Altyazı motor tarafından otomatik; overlay yazıları ekranın üstünde (y≈330) ve kartlar altta (y≈1390) dursun.
- Gerçek kişi birebir benzetilmez, marka/logo yok, kanlı/iğrenç detay yok.
- timing.txt ilk satırında "Whisper hizalama" yoksa (vulovic, 29.11) kelime zamanları tahminidir → sese dokunmadan `zamanla.py cizgi/<ad>` çalıştır.
- E.ground(…, 600) yalnız x/z ±300'ü kaplar; sahneyi x≥300'e koyarsan zemin kenarı ve gökyüzü boşluğu görünür (pamukkale) → sahne x'lerini ±200 içinde tut.
- S.room zemini y=0'da ana zeminle z-çakışır (çimen sızar) → `E.ground(tex, 600, 0.25, [0, -0.02, 0])` (forssmann).
- Kamera ile özne arasında kalan halka/duvar parçaları kadrajı kapatır → kamera tarafında boşluk bırak (gobeklitepe taş halkası).
- Karakter kartı `yaw: ±π/2` ile ince bir çizgiye döner; yürüyüşte yaw verme (gobeklitepe).
- Korkuluk/çubuk gibi ince nesneler yüzün önünden geçmesin; karakterin arkasına koy ya da kaldır (forssmann merdiveni).
- Harita/şema düzlemleri: dikey görüş ≈ 0,85·d (fov 46), yatay ≈ ±0,24·d; düzlem kadrajı doldursun, etiketler bu aralıkta kalsın (onoda, vangolu, dyatlov haritaları).
- Uzay/gökyüzü küresi zemin yüksekliğinde kalırsa çimen ve ufuk görünür → uzay sahnesini y≈200'e taşı (1206c-dunyadursa).
- E.cyl merkezden konumlanır: uzun halat/kablo için position.y = taban + uzunluk/2, yoksa kabinin içinden geçer (1209a-asansor).
- Karakter kartı `roll` ile merkez etrafında döner; sırtüstü yatırırken x/y'yi telafi et, yoksa kadrajdan/zeminden kaybolur (1208a-bataklik).
- Bazı Aralık seslerinde cümle arasında 3–6 sn sessizlik var (1208a, 1208c); o çekimi alt vuruşlara böl (yakın plan/ikinci açı) ki görüntü donmasın.
- Döngü dönüşünde `hookScene(f - (END - 1))` negatif kare verir; `(x % 1)` negatif olur → dizi indeksi patlar. Pozitif mod kullan: `((x % 1) + 1) % 1` (1211a).
- TTS bazen bir cümlenin arkasına 20–30 sn anlamsız ses ekliyor (1211c: ses 56 sn, P01→P02 arası 31 sn) → timing.txt'de parçalar arası >5 sn boşluk varsa ses_uret.py'yi o proje için yeniden çalıştır.
- Whisper hizalaması ffmpeg ister; PATH'te yoksa zamanla sessizce atlanır ("Whisper hizalama" satırı çıkmaz). Çözüm: `imageio_ffmpeg/binaries/ffmpeg-*.exe`'yi geçici bir klasöre `ffmpeg.exe` adıyla kopyala, PATH'in başına ekle, `zamanla.py`'yi tekrar çalıştır.
- Yatan karakter kartı yastık/battaniye kutusunun ARKASINDA kalırsa yüz kaybolur; kartı yastığın ön yüzünün önüne (z + ~0,45) koy, battaniye ön yüzü yine önünde kalsın (1214b).
- S.table/S.desk üstü y=0,95'te; küçük nesneleri y≥0,95'e koy, yoksa masanın içinde kaybolur (1222b-elma çekirdekleri).
- `put(o, …, s)` ölçeği setScalar ile ezer → `scale:[…]` ile şekillendirilmiş küre (çekirdek, beyin) küreye döner; şekilli parçayı bir grubun içine koy, put'u gruba uygula (1222b).
- Beyin modeli: tümsekli küreler "köfte/kalça" gibi görünür; iki yarım küreye kıvrım çizgili canvas dokusu ver, kamerayı üstten-önden koy (1223a).
- Karşılıklı iki taraf (siperler, takımlar) dar dikey kadraja sığmaz: yan yana x ±3 m içinde kur, geniş planı 11–13 m'den çek; çapraz kamera kartları kadraj dışına iter (1225a).
- Kar zemini: T.stone tuğla deseni verir, "golden" ışık karı turuncuya boyar → T.sand("#eef2f8") + "day" ışığı + hafif mavi tint (1225a).
- Mikrodalga/kutu içi çekim: karakteri kameradan ≥2,5 m uzak, x ofsetini ≤0,55 tut; yakın kamerada yan karakter kadrajdan taşar (1224a).
- Kayıtlı Python 3.12 (`%LOCALAPPDATA%\Programs\Python\Python312\python.exe`) render/sheet/audio için; 3.11'de playwright yok. Yardımcılar: `scripts/kare_sec.py`, `scripts/kontrol.sh`, `scripts/plan_cekim.py`, `scripts/teslim.sh`.
- Çocuk (build kid) kartının yüzü ~1,3 m'de kalır; kamera 1,5 m+ yüksekten bakınca yüz altyazı hizasına (%65) düşer → kamerayı ~1,15–1,2 m'ye indir ya da çocuğu tabure/sandalyeye çıkar (sandalye sırtı kameradan uzakta: rot 0) (1226b, 1228a).
- Sokak sahnesinde (S.row iki yanda, z ±9) kamerayı z ±4 dışına koyma: binaların içinde kalır, kare kahverengi duvar olur. Geniş plan için sokak ekseninde yüksekten (y 20+, z≈2) çek (1228c).
- Yüzü altyazının (%65) üstüne çıkarmak için bakış noktasını (look y) yüzün ALTINA indir; look'u yukarı kaldırmak yüzü aşağı iter (1228c).
- Yatakta uyuyan: kartı roll ile yatırma (yüz yan döner). Yatağı z ekseninde kur, kamerayı ayak ucuna koy, kartı dik bırakıp battaniye kutusunun arkasına göm; yetişkin kartında baş merkezi ≈ pos.y + 1,46 m (1229a).
- Uzay sahnesi (y≈200) kamera aşağı bakarsa uzaktaki ana zemin kadrajın altında gri şerit olur → zemini R.ground'da tut, uzay çekimlerinde visible=false (1231a).
- Döngü kapanışında karakteri idle/bob ile f'ye bağlı çizersen son kare kare 0'dan kayar → döngü bölümünde st/bob için f=0 kullan (1231a).
- `sw(k)` çekimin İLK kelimesine göre görelidir (SW[sh.i] + k); mutlak kelime indeksi verirsen alt vuruş sonraki çekime kayar ve hiç görünmez (1231b ada geniş planı).
- Masa arkasındaki karakterin önüne kavanoz/alet dizme: yüz arkada kalır → eşyaları masanın bir yanına topla, kamerayı karakter + eşya arasına ortala (1231c).
- Dikey kadrajda duvar haritası: kare tuval yerine dikey tuval (768×1024) kullan, etiketleri büyük yaz, kritik yazıları altyazı bandının (%65) dışına koy (1231b).
- `noink: true` düzlem (harita/manzara) normal+derinlik geçişinde gizlendiği için arkasındaki ufuk/zemin kenarının mürekkep çizgisi düzlemin üstüne sızar → opak düzlemlerde noink kullanma (uzun-1999 haritası).
- Yatay (16:9) proje: engine/index.html motoru `meta.w/meta.h` ile kurar (uzun-1999'da eklendi); overlay ölçeği k = h/1080, altyazı için `meta.capStyle: {size: 44, y: 0.87}`.
- Silüet için `FACES.blank` (eye/mouth "none") kaşları yine çizer; cast.js'de `if (F.brow)` koruması var, blank'i `brow: null` ile tanımla (uzun-1999-03).
- Sessiz aralar (cümleler arası 3–5 sn) tek çekimi uzatır: PLAN girdisine üçüncü değer olarak saniye kaydırması ver (`[10, "desk2", -3.7]`) ve araya ikinci açı koy (uzun-1999-01, 07).
- `ses_uret.py` 10 dk'yı aşabilir; 10 dk zaman aşımıyla öldürülürse ses/timing yazılmış ama Whisper hizalaması yapılmamış olur ("Whisper hizalama" satırı yok) → ffmpeg'i PATH'e ekleyip yalnız `zamanla.py`'yi çalıştır, sesi yeniden üretme (uzun-1999-08).
- Çok kartlı/kelime sayan 2D panolar kamera yaklaşınca kenardan kırpılır (z 5,55'te ~%10): içeriği tuvalin orta %80'inde tut (uzun-1999-05 proje paftası).
- `words.json` kelimeleri SÖYLENDİĞİ gibidir ("on bir" = 2 kelime); okunus.json rakamları yalnız phrases/altyazıda. PLAN/WF indekslerini words.json'dan say, script.txt'den değil (uzun-2023-01).
- voice.wav son kelimeden sonra birkaç sn anlamsız ses içerebilir (uzun-2023-06: son kelime 46,7 sn, ses 52,6 sn). Sese dokunmadan `meta.tail`'i kısalt (END = son kelime + tail); finish.py `-shortest` ile videoda keser.
- Cümleler arası uzun boşlukta enerji varsa (RMS > 0,05) TTS senaryoda olmayan bir tekrar eklemiş olabilir (uzun-2023-09: 16–20,5 sn "biri 1999'da" ×2; Whisper ile doğrulandı). Ses yeniden üretilemiyorsa sound.json `"voice_mute": [[a, b], …]` ile miksten sustur (uzun-2023-09 tools/audio.py'de var; başka projeye gerekirse o dosyadan kopyala).
- Seslendirmede cümleler arası ~10 sn boşluk + TTS artığı var ama ses yeniden üretilemiyorsa (0131a): uzun-2023-09 tools/audio.py'yi projeye kopyala, sound.json `voice_mute` ile artığı sustur, boşluğu müzikli montajla (hazırlık → yolculuk → geri sayım) doldur; Beğen rozetini o sessiz araya koy.

## Sıra (yayın tarihine göre)
30 Kas–5 Ara haftası tamam ve yayında (YAYINDA işaretli) — dokunma.
ARALIK AYI: 78 video, klasör adları `MMDD` + `a/b/c` (09:30/13:30/20:30) + `-konu` (ör. `1206a-ayi`).
Klasör ADINA GÖRE alfabetik sırayla yap: önce 1206a, 1206b, 1206c, sonra 1207a… en son 1231c.
Kullanım limitin dolarsa sorun değil: bot sıfırlanınca seni yeniden başlatır, kaldığın yerden (READY olmayan ilk klasör) devam et.
Bitmiş bir klasörü (READY var) asla yeniden yapma.

## Çekim tasarımı (Aralık klasörlerinde PLAN.md'deki "Çekim" sütunu boş)
- Senaryoyu ve doğrulanmış bilgiyi oku, konuya uygun bir tema/mekân seç (gerçekçi renkler, sinematik ışık, cizgi-short tarzı karakterler).
- Her cümle için ayrı, somut, hareketli bir çekim tasarla; 2–3 sn'de bir yeni görüntü. Soyut arka plan + yazı ile geçiştirme.
- KANCA: Kare 0'da büyük soru yazısı + hareket. 29 Kas–1 Ara verisi: ilk 1 sn'de izleyicinin %55+'ı kalırsa video akışa çıkıyor, %45 altıysa ölüyor. Bu yüzden ilk karede konunun en çarpıcı görüntüsü olsun.
- "Efsane mi?" konularında: önce efsaneyi kısa göster, sonra büyük "GERÇEK" / "EFSANE" damgası, sonra doğrusunu net göster.
- Güvenlik konularında doğru davranış ekranda kısa maddelerle görünsün (ör. "SAKİN KAL · KIMILDAMA · 112").
- Çekim planını PLAN.md'deki tabloya yaz (commit'e dahil et) ki sonradan kontrol edilebilsin.

## Döngü sonu (kanal sahibinin kuralı, 28.11 akşam) — HER videoda zorunlu
**Her video döngü sonuyla biter: son kare kare 0'a görsel olarak bağlanır. Beğen ve Takip et rozetleri aynı boyutta ve belirgin.**
- Son çekimin son ~0,7 sn'si, kare 0'daki açılışla AYNI kompozisyona (aynı kamera konumu, ışık, karakter/obje yerleşimi)
  yumuşakça varsın; son kare ile kare 0 arasında kamera/renk sıçraması olmasın. Örnek: amip "Tek kapısı burun." → kamera
  açılıştaki burun+amip yakın planına döner, amip burnun önünde yeniden belirir.
- Son karede fade/siyah YOK. sound.json'da müzik sting'i son 0,3 sn içinde bitsin; başa sarınca ses kesik durmasın.
- Kontrol: `render.py . stills 0,<son kare>` al, iki kareyi yan yana sheet yap; neredeyse aynı olmalılar.
- Overlay başlığı/kart son 0,7 sn'de ekrandaysa kare 0'da da aynısı olmalı; değilse son 0,7 sn'den önce kaldır.
- (amip, mermi, einstein bu kuraldan önce teslim edildi; onlara dokunma.)

## CTA katmanı (kanal sahibinin kuralı, 28.11) — HER videoda zorunlu
Her story.js'ye `scripts/cta_katmani.js`'deki GÜNCEL `ctaKatmani` eklenir (sessiz, video uzamaz). Eski bir story.js'den kopyalama;
amip/mermi/einstein'daki eski sürümdür (küçük Beğen rozeti).
- Beğen: videonun ~%40–55'inde bir cümle bittikten hemen sonra (BEGEN_KELIME = o cümlenin noktalı son kelimesinin indeksi;
  null verilirse kod kendisi seçer), 3,4 sn ekranda, girişte pop, kalp 2 kez belirgin atar. Takip et ile AYNI boyut.
- Takip et: son cümlede, sesin bitişinden 1,8 sn önce başlar.
story.js başında `const BEGEN_KELIME = <indeks>, CTA_Y = 0.068;`, frame() dönüşünde overlay sarılır
(`const ov = overlay; return {..., overlay: (g, w, h, s) => { if (ov) ov(g, w, h, s); ctaKatmani(f, E, g, w, h, BEGEN_KELIME, CTA_Y); } }`).
Rozet 1920'lik karede ≈78–190 px arasında kalır. Overlay başlıklarının üst kenarı en az 230 px'te olsun (120 punto başlık için
taban y ≥ 300); 170+ puntoluk başlık/yıl rozete yaklaşıyorsa başlığı aşağı kaydır. "TEK KAPISI" gibi büyük yazı rozetle
üst üste binmesin. Rozet yüzleri/ana nesneyi kapatmasın; damga gibi büyüyerek gelen bir overlay ile aynı anda çıkmasın.
Stills'e rozetli kareleri (Beğen başı, 1. ve 2. kalp atışı, Takip et + son başlık) mutlaka ekle ve tam çözünürlükte bak.
- Yayınlanmış videoyu teslim/'den silerken cizgi/<ad>/YAYINDA dosyası koy; yoksa render botu READY'yi görüp videoyu baştan çizer ve tekrar repoya yükler. Yeniden çizdirmek için YAYINDA'yı sil.

## Durum
- suayisi: hazır (21.11 23:50)
- vucut: hazır (21.11 23:55)
- sullivan: hazır (22.11 00:29)
- mantis: hazır (22.11 00:35)
- radyum: hazır (22.11 00:40)
- osborne: hazır (22.11 00:43)
- muz: hazır (22.11 00:46)
- dans: hazır (22.11 00:49)
- aglamak: hazır (22.11 00:52)
- cambeyin: hazır (22.11 00:55)
- nyos: hazır (22.11 00:58)
- balina: hazır (22.11 01:02)
- mumya: hazır (22.11 04:55)
- filayagi: hazır (22.11 05:01)
- amip: hazır (28.11 14:43)
- mermi: hazır (28.11 14:48)
- einstein: hazır (28.11 14:54)
- delibal: hazır (29.11 11:04)
- ari: hazır (29.11 11:11)
- okene: hazır (29.11 11:30)
- taslasmis: hazır (29.11 11:36)
- oludeniz: hazır (29.11 11:44)
- onoda: hazır (29.11 15:58)
- yabanciel: hazır (29.11 16:00)
- pamukkale: hazır (29.11 16:03)
- vulovic: hazır (29.11 16:06)
- demodex: hazır (29.11 16:08)
- karadeniz: hazır (29.11 16:09)
- liston: hazır (29.11 16:11)
- derinkuyu: hazır (29.11 16:13)
- vangolu: hazır (29.11 16:15)
- dyatlov: hazır (29.11 16:18)
- olumbeyin: hazır (29.11 16:19)
- gobeklitepe: hazır (29.11 16:25)
- forssmann: hazır (29.11 16:29)
- 1206a-ayi: hazır (02.12 00:36)
- 1206b-gidiklama: hazır (02.12 00:38)
- 1206c-dunyadursa: hazır (02.12 00:40)
- 1207a-yilan: hazır (02.12 00:41)
- 1207b-kendisesin: hazır (02.12 00:42)
- 1207c-titanik: hazır (02.12 00:44)
- 1208a-bataklik: hazır (02.12 00:48)
- 1208b-aci: hazır (02.12 00:51)
- 1208c-yazsiz: hazır (02.12 00:54)
- 1209a-asansor: hazır (02.12 00:57)
- 1209b-dalis: hazır (02.12 01:01)
- 1209c-kazmak: hazır (02.12 01:03)
- 1210a-kopekbaligi: hazır (02.12 01:06)
- 1210b-boyuzar: hazır (02.12 01:12)
- 1210c-okyanusdibi: hazır (02.12 01:27)
- 1211a-yildirimaraba: hazır (02.12 05:35)
- 1211b-lav: hazır (02.12 05:38)
- 1212a-ayyok: hazır (02.12 05:41)
- 1212b-esneme: hazır (02.12 05:43)
- 1212c-kahve: hazır (02.12 05:45)
- 1213a-bogulma: hazır (02.12 05:47)
- 1213b-parmak: hazır (02.12 05:49)
- 1213c-yilanbaligi: hazır (02.12 05:50)
- 1214a-soyunma: hazır (02.12 05:54)
- 1214b-sicrama: hazır (02.12 05:58)
- 1214c-uzayalev: hazır (02.12 06:01)
- 1211c-londrasis: hazır (02.12 06:06)
- 1215b-sogan: hazır (02.12 06:12)
- 1215c-kurbaga: hazır (02.12 06:15)
- 1216a-elektrik: hazır (02.12 06:19)
- 1216b-yuzde10: hazır (02.12 06:27)
- 1215a-kedi: hazır (02.12 10:40)
- 1216c-pompeii: hazır (02.12 10:44)
- 1217a-kuduz: hazır (02.12 10:48)
- 1217b-fosfen: hazır (02.12 10:51)
- 1217c-zipla: hazır (02.12 10:56)
- 1218a-bebeklik: hazır (02.12 10:59)
- 1218b-idrar: hazır (02.12 11:01)
- 1218c-kamci: hazır (02.12 11:05)
- 1219a-ucakkapi: hazır (02.12 11:08)
- 1219b-kalpatisi: hazır (02.12 11:11)
- 1219c-kisasavas: hazır (02.12 11:14)
- 1220a-yildirimtekrar: hazır (02.12 11:17)
- 1220b-denizsuyu: hazır (02.12 11:20)
- 1220c-uzaytuvalet: hazır (02.12 11:23)
- 1221a-gundonumu: hazır (02.12 11:26)
- 1221b-kutupgecesi: hazır (02.12 11:29)
- 1221c-kartanesi: hazır (02.12 11:31)
- 1222a-tirnak: hazır (02.12 11:34)
- 1222b-elma: hazır (06.12 07:40)
- 1222c-krakatoa: hazır (06.12 07:50)
- 1223a-kulakkurdu: hazır (06.12 07:57)
- 1223b-nefes: hazır (06.12 08:02)
- 1223c-tunguska: hazır (06.12 08:07)
- 1224a-mikrodalga: hazır (06.12 08:13)
- 1224b-bayilma: hazır (06.12 08:20)
- 1224c-tenere: hazır (06.12 08:26)
- 1225a-noel: hazır (06.12 08:31)
- 1225b-sivrisinek: hazır (06.12 08:35)
- 1225c-ucusan: hazır (06.12 08:40)
- 1226a-metuselah: hazır (06.12 08:43)
- 1226b-misir: hazır (06.12 12:39)
- 1226c-carrington: hazır (06.12 12:44)
- 1227a-uyusma: hazır (06.12 12:49)
- 1227b-olbers: hazır (06.12 12:52)
- 1227c-maraton: hazır (06.12 12:56)
- 1228a-koku: hazır (06.12 13:00)
- 1228b-karinca: hazır (06.12 13:04)
- 1228c-melas: hazır (06.12 13:10)
- 1229a-orumcek: hazır (06.12 13:15)
- 1229b-sinestezi: hazır (06.12 13:18)
- 1229c-ayizi: hazır (06.12 13:21)
- 1230a-kokteyl: hazır (06.12 13:24)
- 1230b-kemik: hazır (06.12 13:27)
- 1230c-everest: hazır (06.12 13:31)
- 1231a-uzayyilbasi: hazır (06.12 13:35)
- 1231b-ilkyilbasi: hazır (06.12 17:38)
- 1231c-havaifisek: hazır (06.12 17:45)
- uzun-1999-onizleme: hazır (09.12 15:44)
- uzun-1999-01-acilis: hazır (10.12 19:16)
- uzun-1999-02-o-gece: hazır (10.12 19:19)
- uzun-1999-03-kirk-bes-saniye: hazır (10.12 19:22)
- uzun-1999-04-sabah: hazır (10.12 19:24)
- uzun-1999-05-neden: hazır (10.12 19:27)
- uzun-1999-06-fay: hazır (10.12 19:28)
- uzun-1999-07-sonra: hazır (10.12 19:30)
- uzun-1999-09-ne-yapmali: hazır (10.12 19:33)
- uzun-1999-10-anma: hazır (10.12 19:34)
- uzun-1999-08-istanbul: hazır (10.12 20:07)
- uzun-2023-01-acilis: hazır (11.12 10:40)
- uzun-2023-02-o-gece: hazır (11.12 10:48)
- uzun-2023-03-altmis-bes-saniye: hazır (11.12 14:57)
- uzun-2023-04-dokuz-saat-sonra: hazır (11.12 15:00)
- uzun-2023-05-asrin-felaketi: hazır (11.12 15:02)
- uzun-2023-06-fay: hazır (11.12 15:04)
- uzun-2023-07-neden-yine: hazır (11.12 15:07)
- uzun-2023-08-ne-yapabilirsin: hazır (11.12 15:09)
- uzun-2023-09-anma-kapanis: hazır (11.12 15:13)
- 0101a-soba: hazır (11.12 16:03)
- 0101b-islaksac: hazır (11.12 16:10)
- 0101c-gunessonse: hazır (11.12 19:59)
- 0102a-buzlugol: hazır (11.12 20:01)
- 0102b-dildemir: hazır (11.12 20:03)
- 0102c-aydazipla: hazır (11.12 20:05)
- 0103a-karaba: hazır (11.12 20:11)
- 0103b-nefesduman: hazır (11.12 20:14)
- 0103c-venus: hazır (11.12 20:15)
- 0104a-karyemek: hazır (11.12 20:16)
- 0104b-hapsirgoz: hazır (11.12 20:17)
- 0104c-jupiter: hazır (11.12 20:19)
- 0105a-kapialti: hazır (11.12 20:23)
- 0105b-hapsirkalp: hazır (11.12 20:26)
- 0105c-notron: hazır (11.12 20:33)
- 0106a-cig: hazır (11.12 20:35)
- 0106b-hapsirtut: hazır (11.12 20:38)
- 0106c-ayayurumek: hazır (11.12 20:40)
- 0107a-akinti: hazır (13.12 21:30)
- 0107b-sakiz: hazır (13.12 21:47)
- 0107c-saturn: hazır (13.12 21:53)
- 0108a-arabasu: hazır (13.12 22:00)
- 0108b-parmakcitlat: hazır (13.12 22:04)
- 0108c-bayrak: hazır (13.12 22:16)
- 0109a-yangin: hazır (13.12 22:20)
- 0109b-havuc: hazır (13.12 22:26)
- 0109c-iss: hazır (14.12 02:30)
- 0110a-timsah: hazır (14.12 02:34)
- 0110b-sabahuzun: hazır (14.12 02:37)
- 0110c-gokkusagi: hazır (14.12 02:40)
- 000-cernobil-01-acilis: hazır (14.12 02:54)
- 000-cernobil-02-pripyat: hazır (14.12 02:57)
- 000-cernobil-03-test: hazır (14.12 02:59)
- 0111a-kene: hazır (14.12 03:02)
- 0111b-diliyutmak: hazır (14.12 03:05)
- 000-cernobil-04-patlama: hazır (14.12 03:10)
- 0111c-serap: hazır (14.12 03:13)
- 000-cernobil-05-ilk-saatler: hazır (14.12 03:17)
- 0112a-denizanasi: hazır (14.12 03:19)
- 0112b-tiras: hazır (14.12 03:22)
- 0112c-buzdagi: hazır (14.12 03:24)
- 0113a-mantar: hazır (14.12 03:27)
- 000-cernobil-06-tahliye: hazır (14.12 03:30)
- 0113b-yemekyuzme: hazır (14.12 03:32)
- 000-cernobil-06b-dalgiclar: hazır (14.12 07:31)
- 000-cernobil-07-karadeniz: hazır (14.12 07:39)
- 000-cernobil-08-bedel: hazır (14.12 07:42)
- 000-cernobil-09-bugun-kapanis: hazır (14.12 07:46)
- 0113c-insanlikkup: hazır (14.12 07:51)
- 0114a-daire: hazır (14.12 07:55)
- 0114b-beyazsac: hazır (14.12 07:58)
- 0114c-karaolum: hazır (14.12 08:00)
- 0115a-colyurumek: hazır (14.12 08:02)
- 0115b-karpuz: hazır (14.12 08:05)
- 0115c-londra: hazır (14.12 08:07)
- 0116a-denizcekilir: hazır (14.12 08:09)
- 0116b-demircivi: hazır (14.12 08:14)
- 0116c-hindenburg: hazır (14.12 08:17)
- 0117a-ucakkoltuk: hazır (14.12 08:19)
- 0117b-damarlar: hazır (14.12 08:21)
- 0117c-halifax: hazır (14.12 08:24)
- 0118a-kabinbasinc: hazır (14.12 08:26)
- 0118b-dna: hazır (14.12 08:28)
- 0118c-apollo13: hazır (14.12 12:39)
- 0119a-pirana: hazır (14.12 12:43)
- 0119b-mavigoz: hazır (14.12 12:46)
- 0119c-waterloo: hazır (14.12 12:48)
- 0120a-hipopotam: hazır (14.12 12:51)
- 0120b-gozkirpma: hazır (14.12 12:55)
- 0120c-tifomeryem: hazır (14.12 12:57)
- 0121a-akrep: hazır (14.12 13:01)
- 0121b-sise: hazır (14.12 13:03)
- 0121c-otzi: hazır (14.12 13:06)
- 0122a-ahtapot: hazır (14.12 13:09)
- 0122b-kulakbocek: hazır (14.12 13:11)
- 0122c-tutankamon: hazır (14.12 13:13)
- 0123a-fugu: hazır (14.12 13:15)
- 0123b-japonbaligi: hazır (14.12 13:17)
- 0123c-napolyon: hazır (14.12 13:19)
- 0124a-guneskor: hazır (14.12 13:21)
- 0124b-devekusu: hazır (14.12 13:23)
- 0124c-viking: hazır (14.12 13:26)
- 0125a-cokfazlasu: hazır (14.12 13:28)
- 0125b-kurbaga: hazır (14.12 13:30)
- 0125c-duzdunya: hazır (14.12 13:33)
- 0126a-suluk: hazır (14.12 13:35)
- 0126b-kutupayisi: hazır (14.12 13:37)
- 0126c-filzipla: hazır (14.12 17:36)
- 0127a-orka: hazır (14.12 17:44)
- 0127b-baykus: hazır (14.12 17:47)
- 0127c-kelebek: hazır (14.12 17:51)
- 0128a-boga: hazır (14.12 17:54)
- 0128b-arilar: hazır (14.12 17:58)
- 0128c-okyanuskurusa: hazır (14.12 18:01)
- 0129a-yildirim: hazır (14.12 22:38)
- 0129b-karinca: hazır (14.12 22:45)
- 0129c-maunakea: hazır (14.12 22:51)
- 0130a-hortum: hazır (14.12 22:56)
- 0130b-kaplumbaga: hazır (15.12 03:42)
- 0130c-dunyamerkez: hazır (15.12 03:54)
- 0131a-niagara: hazır (15.12 04:00)
- 0131b-kertenkele: hazır (15.12 04:06)
- 0131c-kendiliginden: hazır (15.12 04:10)

## Dosya düzeni (kanal sahibinin kuralı, 27.11)
Kullanıcının bilgisayarında repo dışı üretilen her dosya (ses kaydı, örnek, rapor, dışa aktarım) masaüstündeki
`%USERPROFILE%\OneDrive\Masaüstü\PMDARWIN\` klasörüne, konusuna göre alt klasöre konur. İndirilenler'e ya da başka yere dağınık dosya bırakma.

## Görsel güvenlik kuralı (Shorts akışında kısıtlanmamak için, 28.11)
Silah, kan, yara, iğne/şırınga, ceset, marka logosu ve gerçek kişi fotoğrafı ÇİZME. Mermi konusunda silah değil
sadece mermi izi/deney düzeneği; ameliyat ve kateter konularında kesik/kan değil sembolik çizim (çizgi, ok, şema).
Ölüm anlatılan hikâyelerde (Dyatlov, Vulović, Okene) bedenler gösterilmez.

## Dersler (her videodan sonra güncelle)
Bir videoda yeni bir hata bulup düzelttiğinde, aynı hatayı bir daha yapmamak için "Bilinen tuzaklar"
bölümüne tek satır ekle (hata → çözüm). Bu dosya senin hafızan; her yeni videoya başlamadan önce oku.
