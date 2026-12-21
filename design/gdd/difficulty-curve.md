# Zorluk Eğrisi (Difficulty Curve) — CLASH OF COLONY

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** economy-designer
> (oynanış tarafı game-designer ile hizalanacak)
> **Bağımlı dokümanlar:** `design/gdd/economy.md`, `design/gdd/progression.md`,
> oynanış/fırlatma GDD'si (paralel yazılıyor), `design/narrative/hikaye-taslagi-v0.1.md`,
> UX/erişilebilirlik dokümanları
> **Kaynak değerler:** `prototypes/kademe-kaptani-concept/index.html` (demo v0.2: `zones()`, `dur`, iniş `D.z`)

İşaretler: **[KESİN]** · **[İSKELET]** · **[DEMO]** · **[ÖNERİ]**.

---

## Zorluk Felsefesi (Difficulty Philosophy)

**Erişilebilir giriş, isteğe bağlı derinlik.** Temel Serçe ve temel itici ile oyun herkes için
kayıpsız oynanabilir; zorluk ve kayıp riski oyuncunun *seçtiği* bir bahistir (Atmaca/Kartal,
Açık Sinyal). Oyuncu bir seferin kötü gitmesine kızabilir ama **en fazla 2 seferlik** bir
hayal kırıklığı serisi yaşar; sonra tasarım müdahale eder (kayıp serisi koruması). Başarısızlığın
kabul edilebilir bedeli: o seferin yakıtı ve yükü, satın alınmış roket ile uçuyorsa roketi.
Asla: ilerlemenin geri alınması, rütbe/koloni seviyesi kaybı, oyun dışı kalma.

## Zorluk Eksenleri (Difficulty Axes)

| Eksen | Açıklama | Sistemler | Oyuncu kontrolü |
|---|---|---|---|
| **Uygulama (zamanlama)** | Halka dilimine dokunma; kademe arttıkça dilim daralır, halka hızlanır | Fırlatma halkası, itici inişi | Evet: pratik, Motor/Yakıt tankı/Bacak yükseltmeleri, erişilebilirlik ayarları |
| **Kaynak baskısı** | Yakıt, malzeme, roket kaybı | Ekonomi | Evet: temel ile risksiz uçma seçeneği her zaman var |
| **Risk kararı** | Hangi roketle, ne kadar yükle uçacağım? | Hangar, ekonomi | Evet: tamamen oyuncu seçimi |
| **Bilgi** | Kayıp kuralları, itici ömrü, sinyaller | UI, PUSULA | Evet: her kural ilk kez görüldüğünde anlatılır |
| **Zaman baskısı** | Halka döngüsü 2,6 → 1,5 sn | Fırlatma | Kısmen: "Yavaş halka" ayarı |
| **Rekabet** | Kervansaray yağması | Live-ops | Evet: Sessiz Sinyal = sıfır risk |

## Zorluk Eğrisi Genel Görünüm (Difficulty Curve Overview)

| Evre | Süre (ort. profil) | Zorluk (1–10) | Baskın eksen | İlk kez gelen sistemler | Hedef his |
|---|---|---|---|---|---|
| Eğitim | 0–5 dk | 1 | Bilgi | Halka, itici inişi, rota seçimi | Güvende, merak |
| İlk oturum | 5–30 dk | 2–3 | Uygulama | İhracat, ithalat, seri, Hangar (Motor) | "Anladım, bir daha!" |
| 1. gün (Serçe) | rütbe 1–4 | 3 | Uygulama | Kargo, iniş bacakları, koloni Sv2 | Ustalaşma, kayıpsız deneme |
| Atmaca dönemi | rütbe 5–11 (gün 1–12) | 4–6 | Risk kararı | 5 kademe, gerçek roket/itici kaybı, itici ömrü | Heyecanlı bahis |
| Kervansaray | rütbe 8+ (hafta 1) | 5 (isteğe bağlı) | Rekabet | Açık/Sessiz Sinyal, yağma | Rekabet ya da huzur, oyuncu seçer |
| Kartal dönemi | rütbe 12–20 | 6–8 | Uygulama + risk | 6 kademe, son kademede 0,08 sn kusursuz dilim | Usta işi, gurur |
| Geç oyun | rütbe 21–30 | 7–9 (isteğe bağlı) | Ustalık | Kusursuz seri hedefleri, sıralama | Uzmanlık, kendi hedefleri |

### Halka zamanlaması: sınıf ve kademeye göre [DEMO]

Demo formülleri: `dur = max(1,5; 2,6 − 0,17·i)` sn · iyi dilim `max(0,10; 0,24 − 0,022·i)` ·
kusursuz dilim `max(0,04; 0,085 − 0,008·i)` (i = 0'dan başlayan kademe sırası; Motor Sv0).

| Kademe (i+1) | Halka süresi | İyi pencere | Kusursuz pencere | Hangi roketler |
|---|---|---|---|---|
| 1 | 2,60 sn | 0,62 sn | 0,22 sn | Serçe, Atmaca, Kartal |
| 2 | 2,43 sn | 0,53 sn | 0,19 sn | hepsi |
| 3 | 2,26 sn | 0,44 sn | 0,16 sn | hepsi |
| 4 | 2,09 sn | 0,36 sn | 0,13 sn | hepsi (Serçe'nin sonu) |
| 5 | 1,92 sn | 0,29 sn | 0,10 sn | Atmaca, Kartal |
| 6 | 1,75 sn | 0,23 sn | 0,08 sn | yalnız Kartal |
| İtici inişi | 4,40 sn | 1,14 sn | 0,44 sn | hepsi |

Yorum: Zorluk **yeni kademe ekleyerek** artar, var olan kademeleri zorlaştırarak değil; Serçe
ustası Atmaca'da yalnızca 1 yeni kademe öğrenir. Kartal'ın 6. kademesindeki 0,08 sn kusursuz
pencere bilinçli olarak "usta" hedefidir; ulaşmak için **iyi** (0,23 sn) yeterlidir.

Hedef başarı oranları (ortalama oyuncu, açılış rütbesinde): Serçe %92–95, Atmaca %90–92,
Kartal %88–90; itici inişi %80 → %88. Ekonomi bu oranlara göre ayarlandı (`economy.md` 4.5).

## Onboarding Rampası (Onboarding Ramp) — ilk 30 dakika

### Oyuncu neyi ne zaman biliyor

| Zaman | Bildiği | Henüz bilmediği |
|---|---|---|
| 0 dk | "Roket kaldıran bir Kaptanım" (başlık, Defne'nin tek cümlesi) | Her şey |
| 5 dk | Halkada yeşilde dokun; itici piste inmeli; Ay mı Mars mı seçtim | Coin, kayıp, koloni |
| 15 dk | Maden → coin → malzeme → koloni döngüsü; seri bonusu | Satın alınmış roket riski |
| 30 dk | İlk yükseltmeyi aldı; temel roketin neden korunduğunu gördü | Atmaca, itici ömrü, Kervansaray |
| 60 dk+ | Döngünün tamamı; büyük roket hedefi (rütbe 5) | Yağma, Kartal |

### Mekanik giriş sırası [ÖNERİ]

| Mekanik | Ne zaman | Nasıl | Risk |
|---|---|---|---|
| Kademe halkası | 0:30 | Eğitim uçuşu (Liman, yüksüz): halka 3,4 sn, dilimler ×1,5, patlama kapalı; Defne "yeşilde dokun" | Yok |
| Seri (kombo) | 1:30 | Aynı uçuşta 2. iyi ayırmada "Seri x2" yazısı | Yok |
| İtici inişi | 2:00 | Eğitim inişi: pist geniş, patlama kapalı | Yok |
| Rota seçimi | 3:00 | Kalıcı seçim ekranı (hikaye: eğitimden sonra) | Kalıcı ama eşit |
| Maden kuyusu (TOPLA) | 3:30 | PUSULA "ellerim yok" esprisiyle | Yok |
| İhracat seferi | 4:00–8:00 | İlk gerçek sefer, yakıt bedava; gerçek halka | Düşük: temel roket |
| Sonuç ekranı / coin | 8:00 | Satır satır kazanç | — |
| İthalat (malzeme) | ~12:00 | Coin ilk kez harcanır; koloni çubuğu dolar | Düşük |
| İlk başarısızlık | ~10–20 dk (istatistiksel) | Bkz. aşağı | Düşük: yük + yakıt |
| Hangar + Motor Sv1 | rütbe 2 (~5–15 dk) | İlk alım 200 coin, halkanın genişlediği gösterilir | Yok |
| Kargo bölmesi | rütbe 3 (~25 dk) | Hangar rozeti | Yok |
| İniş bacakları | rütbe 4 (2. oturum) | — | Yok |
| Satın alınmış roket riski | rütbe 5 (~25. sefer) | Atmaca alımında risk satırı + çaylak güvencesi | Orta |

Yoğunluk: ilk 30 dk'da 8 kavram ≈ 1 kavram / 4 dk (ilk 5 dk eğitim hızlı, sonra seyrekleşir).

### İlk Başarısızlık (The First Failure)

- **Neden:** Halkayı kaçırmak (kırmızıya varması) ya da çok geç/erken ayırmalarla yörünge
  eşiğinin (itiş < 0,6 × kademe) tutmaması. Zorlanmaz; ortalama oyuncu ilk 5–8 seferde yaşar.
- **Bedel:** Yalnızca o seferin yükü ve yakıtı (Serçe'de en fazla 150 coin değer). Temel roket ve
  itici sonuç ekranında yeşil **KORUNDU** satırıyla görünür.
- **Öğrettiği:** Sonuç ekranı ayırma geçmişini gösterir (✓ KUSURSUZ, ✓ İYİ, ✗ GEÇ) ve PUSULA
  tek cümlede nedeni söyler. İlk başarısızlıkta bir kez: "Satın aldığın bir roket olsaydı stoktan
  düşerdi. Temel roketin hep seninle." Bu, kayıp kuralını riskin olmadığı anda öğretir.
- **Tekrar:** Tek dokunuşla Hub'a dönüş, FIRLAT bir dokunuş uzakta (< 5 sn).

### İlk Yetkinlik Anı (When the Player First Feels Competent)

İlk **"KUSURSUZ SEFER"**: tüm kademeler iyi/kusursuz + itici yumuşak iniş. Özel banner, Defne'nin
alaycı övgüsü ("Kaydettim, kimse inanmayacak.") ve sonuç ekranında rozet. Ortalama 4–8. seferde
gelir; 10. sefere kadar gelmezse eğitim ipucu (halka rengi + titreşim) bir kez yeniden gösterilir.

## Zirveler ve Vadiler (Difficulty Spikes and Valleys)

| Ad | Yer | Tür | Amaç | Toparlanma |
|---|---|---|---|---|
| İlk patlama | ilk 5–8 sefer | Küçük zirve | Kuralı risksiz öğretmek | KORUNDU satırı, espri, anında tekrar |
| Koloni Sv2 | ~19. sefer | Vadi | İlk büyük ödül, yeni bina | Kutlama, kuyu hızlanır |
| İlk Atmaca seferi | rütbe 5 | Zirve | 1 yeni kademe + gerçek kayıp riski | Çaylak güvencesi (ilk patlamada roket düşmez), risk satırı |
| İlk Kervansaray | rütbe 8, hafta 1 | Zirve (isteğe bağlı) | Rekabet | Sessiz Sinyal her zaman var; kayıp tavanlı |
| Koloni Sv5 | ~7. gün | Vadi | İkinci kuyu görseli, gelir sıçraması | — |
| İlk Kartal seferi | rütbe 12 | Büyük zirve | 6. kademe, 0,08 sn usta penceresi | Çaylak güvencesi, Ağır itici hediyesi, Motor Sv5 tavanı aynı anda açılır |
| Rütbe 27 Sv10 | ~87. gün | Vadi | Tam güçlü hangar | Ustalık hedeflerine geçiş |

## Ayar Kolları (Balancing Levers)

| Kol | Evre | Etki | Şimdiki | Güvenli aralık | Not |
|---|---|---|---|---|---|
| Halka taban süresi | Hepsi | Uzun = kolay | 2,6 sn [DEMO] | 2,2–3,4 | 3,4 yalnızca eğitimde |
| Kademe başı hızlanma | Hepsi | Büyük = sert eğri | 0,17 sn [DEMO] | 0,10–0,22 | |
| Halka en kısa süre | Kartal | | 1,5 sn [DEMO] | 1,3–1,8 | |
| İyi dilim taban / daralma | Hepsi | | 0,24 / −0,022 [DEMO] | 0,20–0,30 / −0,015–0,03 | Taban 0,10 altına inmez |
| Kusursuz dilim taban / daralma | Hepsi | Usta hedefi | 0,085 / −0,008 [DEMO] | 0,06–0,10 | Taban 0,04 |
| Yörünge eşiği | Hepsi | Düşük = affedici | 0,6 × kademe [DEMO] | 0,5–0,7 | |
| İtme değerleri (kusursuz/iyi/geç/erken) | Hepsi | | 1 / 0,8 / 0,45 / 0,3 [DEMO] | — | Geç+kusursuz karışımı geçebilmeli |
| İniş halkası süre / iyi dilim | Hepsi | | 4,4 sn / 0,64–0,90 [DEMO] | 3,6–5,0 | |
| Eğitim çarpanı | İlk 2 uçuş | | dilim ×1,5, patlama kapalı [ÖNERİ] | ×1,3–2,0 | |
| Kayıp serisi koruması | Atmaca+ | Hayal kırıklığı tavanı | 2 kayıp → dilim +%20 [ÖNERİ] | 2–3; %10–30 | Ekranda söylenir |
| Yükseltme etkileri | Hepsi | | `progression.md` 3.6 | | Motor Sv10 ≤ 1,9× iyi dilim |

## Oyuncu Beceri Varsayımları (Player Skill Assumptions)

| Beceri | Tanıtım | Ustalık beklentisi | Öğreten | İlk sert sınav |
|---|---|---|---|---|
| Halka zamanlaması | Eğitim, 0:30 | Rütbe 4 (Serçe %95) | Eğitim uçuşu, renk + yazı geri bildirimi | 5. kademe (Atmaca) |
| İtici iniş yanışı | Eğitim, 2:00 | Rütbe 6 (%88) | Eğitim inişi | Satın alınmış itici (rütbe 5) |
| Seri koruma | 1:30 | Rütbe 8 | Seri sayacı, XP farkı | Kusursuz sefer hedefleri |
| Risk değerlendirme | Rütbe 5 | Rütbe 10 | Risk satırı, sonuç ekranı | Kartal (rütbe 12) |
| Kaynak planlama (ihracat/ithalat dengesi) | ~12 dk | 2. gün | Koloni çubuğu, PUSULA ipuçları | Koloni Sv4–5 maliyetleri |

## Erişilebilirlik (Accessibility Considerations)

### Ayarlanabilenler [ÖNERİ]

| Ayar | Yöntem | Etki | Bedel |
|---|---|---|---|
| **Yavaş halka** | Ayarlar: %100 / %125 / %150 süre | Zaman baskısını azaltır, beceri korunur | Usta tempo hissi azalır |
| **Geniş dilim** | Ayarlar: +%0 / +%25 / +%50 | Motor engelli oyuncular aynı sonuca ulaşır | — |
| **Renk körü modu** | Ayarlar | Dilimlerde desen (düz/çizgili/noktalı) + ✓/!/✗ ikonları; halka renkleri iki tarafta aynı kalır [KESİN] | Yok |
| **Dokunsal ipucu** | Ayarlar | Gösterge yeşile girince titreşim | Pil |
| **Sesli ipucu** | Ayarlar | Yeşil dilimde ton | — |
| **Sarsıntı ve flaş azaltma** | Ayarlar | Patlama/ayırma sarsıntısı %0–100 | Görsel etki azalır |
| **Metin boyutu** | Ayarlar | Baloo 2 metinleri %100–140 | Yerleşim |
| **Tek elle oynama** | Varsayılan | Ekranın her yeri dokunma alanı [DEMO] | — |

**Ekonomi kuralı [ÖNERİ]:** Erişilebilirlik ayarları coin, XP ya da ödülü **düşürmez**. Yalnızca
sıralamada (varsa) ayar simgesi görünür (açık soru).

### Ayarlanamayanlar

| Sabit | Neden | Gerekçe |
|---|---|---|
| Satın alınmış roket/itici kaybı | Kullanıcı kararı [KESİN] | Halka kararlarına ağırlık veren tek şey bu; temel roket ayarı zaten "kayıpsız mod" |
| Ay = Mars fırlatma zorluğu | [KESİN] | Taraf seçimi zorluk seçimi olmamalı |
| Maden fiyatı | [KESİN] | Zorluk piyasa ile değil beceri ile gelir |
| Kervansaray'a zorunlu katılım | Yok: Sessiz Sinyal | Rekabet her zaman isteğe bağlı |

## Sistemler Arası Etkileşimler (Cross-System Difficulty Interactions)

| A | B | Birleşik etki | İstenen mi? |
|---|---|---|---|
| Roket kaybı | Coin azlığı | Ölüm sarmalı riski | **Kısmen** — temel roket, yakıt avansı, kayıp serisi koruması sarmalı keser |
| Yeni kademe (Atmaca) | İlk gerçek kayıp riski | İki yeni stres aynı anda | **Hayır** — çaylak güvencesi riski ilk sefer için kaldırır |
| Kartal 6. kademe | Ağır itici iniş | Uzun, yüksek riskli sefer | **Evet** — usta içeriği; Serçe/Atmaca alternatif |
| Kervansaray haftası | Düşük coin | Kayıp üstüne kayıp | **Hayır** — yağma tavanı + Sessiz Sinyal |
| Erişilebilirlik ayarı | Ekonomi | Ödül kesintisi dışlanma hissi verir | **Hayır** — ödül kesilmez |

## Doğrulama Listesi (Validation Checklist)

- [ ] Tür deneyimi olmayan oyuncu eğitimi yardımsız bitirir (5 oyuncunun 5'i)
- [ ] İlk 5 dk'da "ne yapacağım?" diyen yok
- [ ] İlk başarısızlıktan sonra oyuncu nedenini sesli söyler ("geç bastım")
- [ ] İlk kusursuz sefer ortalama ≤ 8. sefer
- [ ] İlk Atmaca alımından sonra oyuncular "patlarsa ne olur?" sorusunun cevabını biliyor
- [ ] Rütbe 8 oyuncularının en az %30'u en az bir kez Açık Sinyal dener; Sessiz seçenler cezalandırılmış hissetmez
- [ ] Erişilebilirlik ayarlarıyla oynayanlar "yetkin" hissettiğini söyler

## Açık sorular

| Soru | Sahip | Durum |
|---|---|---|
| Rota seçimi eğitim uçuşundan önce mi (demo) sonra mı (hikaye)? | game-designer + narrative | Öneri: sonra |
| Eğitimde ilk seferin yakıtı bedava olsun mu? | economy-designer | Öneri: evet (yalnız 1 sefer) |
| Kayıp serisi koruması (+%20 dilim) ve çaylak güvencesi kabul mü? | kullanıcı | Bekliyor |
| Erişilebilirlik ayarı sıralamada işaretlensin mi? | kullanıcı / live-ops | Bekliyor |
| Halka temposu: demo 2 sn civarı; referans kayıttaki 3–4 sn'ye yaklaşılsın mı? | game-designer | Bekliyor (playtest) |
