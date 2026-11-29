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

## Sıra (yayın tarihine göre)
(amip, mermi, einstein tamam — dokunma.) 30 Kas–5 Ara haftası, 18 video, bu sırayla:
1. delibal (Pzt 30 Kas 09:30) 2. ari (Pzt 13:30) 3. okene (Pzt 20:30)
4. taslasmis (Sal 1 Ara 09:30) 5. oludeniz (Sal 13:30) 6. onoda (Sal 20:30)
7. yabanciel (Çar 2 Ara 09:30) 8. pamukkale (Çar 13:30) 9. vulovic (Çar 20:30)
10. demodex (Per 3 Ara 09:30) 11. karadeniz (Per 13:30) 12. liston (Per 20:30)
13. derinkuyu (Cum 4 Ara 09:30) 14. vangolu (Cum 13:30) 15. dyatlov (Cum 20:30)
16. olumbeyin (Cmt 5 Ara 09:30) 17. gobeklitepe (Cmt 13:30) 18. forssmann (Cmt 20:30)
Bu haftanın HER videosunda yeni kurallar geçerli: döngü sonu + güncel cta_katmani.js (büyük Beğen rozeti). Eski story.js'den CTA kopyalama.
Hassas olanlar (taslasmis, okene, vulovic, dyatlov, liston, olumbeyin, forssmann): beden/kan/kesik/iğne yok, saygılı ton; PLAN.md'deki sembolik çekimlere uy.

Her videoyu bitirip push ettikten sonra sıradakine geç; böylece bot sen çalışırken bitenleri render eder.
Hassas konular (radyum, nyos, filayagi, cambeyin): ceset/hastalık/yanık detayı yok, saygılı ton.
- Büyük overlay yazısı ekran genişliğini aşmasın: uzun başlıkta fontu küçült ya da `g.measureText` ile ölçüp sığdır (örn. "KARANLIKTA PARLAR" iki yandan kesildi).
- Hiçbir çekim boş/karanlık duvar olarak kalmasın; her karede kadrajda bir özne (karakter/nesne) olsun. Açılış (kare 0-90) özellikle dolu ve dikkat çekici olsun.
- Karanlık sahnede ya da parlama efektinde yüzler okunabilir kalsın; karakteri siyaha boyama.
- Yüzün önüne düz kutu/kare koyma (havlu gibi); hata gibi görünür. Nesneyi elde ya da yüzün yanında göster.
- Yakın planda kafanın üstü kesilmesin.
- Altyazı–ses kayması (amip, 28.11): ses_uret.py kelime zamanlarını hece sayısından TAHMİN ediyordu; cümle başları doğru ama cümle içi kelimeler 0,3–0,7 sn kayıyordu. Çözüm: scripts/zamanla.py (Whisper + ses enerjisi) gerçek zamanları çıkarır; ses_uret.py sonunda otomatik çağırır. timing.txt'deki "Whisper eşleşen x/y" %80'in altındaysa incele. Whisper duraklama sonrası kelimeyi sessizlikte ya da nefesin içinde başlatabiliyor; zamanla.py bunu nefes reddi + cümle arası dijital sessizlik çapasıyla düzeltir (sesi yeniden üretmeden yeniden hizalamak için: `zamanla.py cizgi/<ad>`).
- Zamanlama değişince sound.json'u da güncelle: kelimeyle tetiklenen efekt o kelimenin yeni başlangıcına; görseli `sh.f0 + N` ile çekim başına bağlı efekt (sıçrama, KLİK, tik-tak serisi) çekim başına göre kalsın, seri efektlerin aralığı bozulmasın.
- Render botu arka planda `git pull --rebase --autostash` yapar; yerelde push edilmemiş commit varken rebase kilitli teslim/claude.log yüzünden düşer ve commit'lenmemiş değişikliklerin `git stash`'te kalır. Ara adımlarda sık commit + push et; dosyaların aniden eski haline döndüyse `git stash list`e bak.
- ffmpeg PATH'te yok: Whisper için `%USERPROFILE%\pmdarwin_tts\ffbin` (imageio_ffmpeg kopyası) PATH'e eklenir.
- Render/kare araçları `py -3.12` ile çalışır (varsayılan python'da Playwright yok); repoda node yok.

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
