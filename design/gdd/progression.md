# İlerleme Sistemi — "Level Seviyeleri" (Progression) — CLASH OF COLONY

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** economy-designer
> **Bağımlı dokümanlar:** `design/gdd/economy.md`, `design/gdd/difficulty-curve.md`,
> `production/design-brief-shared.md` (ortak sayısal iskelet), oynanış GDD'si, hikaye taslağı,
> art bible ve UX (rozet, bina ve ikon adları buradan alınır)

İşaretler: **[İSKELET]** ortak iskelet, değişmez · **[KESİN]** kullanıcı kararı ·
**[DEMO]** demo değeri · **[ÖNERİ]** onay bekliyor.

Üç ilerleme ekseni var ve birbirinden bağımsız ilerler:

| Eksen | Aralık | Ne ile yükselir | Ne açar |
|---|---|---|---|
| **Kaptan rütbesi** | 1–30 [İSKELET] | Sefer XP'si (beceri + başarı) | Roket sınıfları, yükseltmeler, yağma, kozmetik |
| **Koloni seviyesi** | 1–10 [İSKELET] | Dünya→Koloni seferleriyle gelen malzeme + kolonist | Binalar, maden üretimi ve kapasitesi |
| **Hangar yükseltmeleri** | 5 tür × 10 seviye [ÖNERİ] | Coin | Halka toleransı, kargo, itici dayanıklılığı |

---

## 1. Genel Bakış (Overview)

Rütbe oyuncunun **ustalığını**, koloni seviyesi **ekonomik emeğini**, yükseltmeler **coin
yatırımını** ölçer. Rütbe neyin *açık* olduğunu (roket sınıfı, yükseltme tavanı), koloni ne
kadar *üretildiğini*, yükseltme ise *ne kadar kolay* uçulduğunu belirler. Hedef tempo:
Atmaca 1. gün sonu, ilk Kervansaray 1. hafta, Kartal 2. hafta, koloni 10 ≈ 2,5 ay,
rütbe 30 ≈ 3,5–4 ay (ortalama profil: günde 3 oturum, ~18–20 sefer).

## 2. Oyuncu Fantezisi (Player Fantasy)

"Çaylak bir pilottan Liman Efsanesi'ne yükseliyorum; tek kubbelik üssüm şehre dönüşüyor."
Her rütbe yeni bir şey verir (asla boş rütbe yok). Koloni ekranı büyümeyi görünür kılar:
her seviyede yeni bir bina ve kubbe çıkar.

## 3. Ayrıntılı Kurallar (Detailed Rules)

### 3.1 Kaptan XP kaynağı [DEMO formülü korunur]

`XP = ⌊skor / 20⌋ + (ulaştı ? 25 : 5) + (itici indi ? 15 : 0)`
Skor her ayırmada: kusursuz 250, iyi 120, geç/erken 30, × (1 + 0,1 × seri).

| Roket | Ortalama skor | Ortalama XP/sefer | Kusursuz sefer XP |
|---|---|---|---|
| Serçe (4 kademe) | ~680 | ~66–70 | ~103 |
| Atmaca (5) | ~900 | ~79 | ~140 |
| Kartal (6) | ~1.150 | ~90 | ~180 |

Kural: yüksüz/boş sefer yoktur (ihracatta en az 1 maden, ithalatta en az 1 malzeme), böylece
XP için bedava sefer çiftçiliği olmaz.

### 3.2 Rütbe tablosu (1–30)

Rütbe adları [ÖNERİ]: 10 unvan × 3 yıldız (I–III). Rütbe atlarken hediye: 25 × rütbe coin.
Yükseltme tavanı: `Tavan(r) = min(10, 1 + ⌊r/3⌋)`. Gün tahmini: ortalama profil.

| Rütbe | Unvan | Gereken XP (r→r+1) | Kümülatif XP | ≈ Gün | Açılanlar |
|---|---|---|---|---|---|
| 1 | Çaylak I | 100 | 0 | 0 | Temel Serçe + temel itici, iki yönlü sefer, maden kuyusu |
| 2 | Çaylak II | 280 | 100 | 0,1 | Hangar; **Motor** yükseltmesi |
| 3 | Çaylak III | 520 | 380 | 0,3 | **Kargo bölmesi**; tavan Sv2 |
| 4 | Pilot Adayı I | 800 | 900 | 0,7 | **İniş bacakları** |
| 5 | Pilot Adayı II | 1.120 | 1.700 | 1,4 | **Atmaca** [İSKELET] + Orta itici (ilk alımda 1 hediye) |
| 6 | Pilot Adayı III | 1.470 | 2.820 | 2,1 | **Yakıt tankı**; tavan Sv3 |
| 7 | Pilot I | 1.850 | 4.290 | 3,2 | **Isı kalkanı** (5 yükseltme tamam) |
| 8 | Pilot II | 2.260 | 6.140 | 4,5 | **Kervansaray yağması** [İSKELET]: Açık/Sessiz Sinyal |
| 9 | Pilot III | 2.700 | 8.400 | 6,1 | Tavan Sv4; ilk rozet çerçevesi |
| 10 | Usta Pilot I | 3.160 | 11.100 | 8,0 | Roket boyası (kozmetik) |
| 11 | Usta Pilot II | 3.650 | 14.260 | 10,2 | İtici iz rengi (kozmetik) |
| 12 | Usta Pilot III | 4.160 | 17.910 | 12,8 | **Kartal** [İSKELET] + Ağır itici (ilk alımda 1 hediye); tavan Sv5 |
| 13 | Kaptan I | 4.690 | 22.070 | 15,3 | Kaptan rozeti |
| 14 | Kaptan II | 5.240 | 26.760 | 18,2 | Roket boyası 2 |
| 15 | Kaptan III | 5.810 | 32.000 | 21,5 | Tavan Sv6 |
| 16 | Kıdemli Kaptan I | 6.400 | 37.810 | 25,1 | Liman pisti süsü (kozmetik) |
| 17 | Kıdemli Kaptan II | 7.010 | 44.210 | 29,0 | İz rengi 2 |
| 18 | Kıdemli Kaptan III | 7.640 | 51.220 | 33,3 | Tavan Sv7 |
| 19 | Filo Kaptanı I | 8.280 | 58.860 | 38,0 | Filo rozeti |
| 20 | Filo Kaptanı II | 8.940 | 67.140 | 43,2 | Roket boyası 3 |
| 21 | Filo Kaptanı III | 9.620 | 76.080 | 48,7 | Tavan Sv8 |
| 22 | Komodor I | 10.320 | 85.700 | 54,0 | Kubbe ışıkları (koloni kozmetiği) |
| 23 | Komodor II | 11.030 | 96.020 | 59,8 | İz rengi 3 |
| 24 | Komodor III | 11.760 | 107.050 | 65,9 | Tavan Sv9 |
| 25 | Amiral I | 12.500 | 118.810 | 72,4 | Amiral rozeti |
| 26 | Amiral II | 13.260 | 131.310 | 79,4 | Roket boyası 4 |
| 27 | Amiral III | 14.030 | 144.570 | 86,7 | Tavan **Sv10** |
| 28 | Liman Efsanesi I | 14.820 | 158.600 | 94,5 | Efsane çerçevesi |
| 29 | Liman Efsanesi II | 15.620 | 173.420 | 102,8 | Altın iz |
| 30 | Liman Efsanesi III | — (tavan) | 189.040 | ≈ 111 | Efsane boyası + unvan |

Not: Demo'daki 5 rütbe eşiği (150/400/900/1.800) bu tabloyla değiştirilir.

### 3.3 Koloni seviyesi (1–10)

Kural: Koloni seviyesi **yalnızca Dünya→Koloni seferleriyle teslim edilen malzemeyle** yükselir
[İSKELET]; kolonist malzemeyle birlikte gelir (her 5 malzeme = 1 kolonist) [DEMO]. Kolonist
sayısı ayrı bir kapı değil, malzemenin göstergesidir. Ay ve Mars'ta bina adları farklı,
**sayılar birebir aynı** [KESİN].

`M(L) = 120 × 1,9^(L−1)` (L→L+1 için gereken malzeme, yuvarlanmış) ·
`Kolonist(L) = 12 + Σmalzeme / 5` · `R(L) = 15 × 1,22^(L−1)` maden/saat · `C(L) = 8 × R(L)`

| Sv | L→L+1 malzeme | Kümülatif malzeme (bu seviyeye) | Kolonist | Maden üretimi (/saat) | Kuyu kapasitesi | ≈ Gün |
|---|---|---|---|---|---|---|
| 1 | 120 [İSKELET] | 0 | 12 [İSKELET] | 15 | 120 | 0 |
| 2 | 230 | 120 | 36 | 18 | 144 | 0,4 |
| 3 | 430 | 350 | 82 | 22 | 176 | 1,7 |
| 4 | 820 | 780 | 168 | 27 | 216 | 3,7 |
| 5 | 1.550 | 1.600 | 332 | 33 | 264 | 6,8 |
| 6 | 2.950 | 3.150 | 642 | 41 | 328 | 11,6 |
| 7 | 5.600 | 6.100 | 1.232 | 49 | 392 | 19,0 |
| 8 | 10.700 | 11.700 | 2.352 | 60 | 480 | 30,8 |
| 9 | 20.400 | 22.400 | 4.492 | 74 | 592 | 49,2 |
| 10 | — (tavan) | 42.800 | 8.572 | 90 | 720 | ≈ 78 |

### 3.4 Koloni binaları (her seviyede bir ana bina) [ÖNERİ]

Etkiler iki tarafta aynıdır; yalnızca ad ve görsel değişir.

| Sv | Ay — Selen Birliği | Mars — Kızıl Öncüler | Etki (iki taraf aynı) |
|---|---|---|---|
| 1 | Yaşam Kubbesi | Kanyon Barınağı | Başlangıç üssü, maden kuyusu Sv1 |
| 2 | Buz Sondajı | Nem Kulesi | Su: maden üretimi 18/sa |
| 3 | Güneş Tarlası | Toz Türbini | Enerji: 22/sa |
| 4 | Krater Serası | Kızıl Sera | Yiyecek: 27/sa; PUSULA günlük ipucu |
| 5 | Lunait Rafinerisi | Marsiyum Dökümhanesi | 33/sa; koloni ekranında ikinci kuyu görseli |
| 6 | Gölge Ambarı | Kaya Ambarı | 41/sa; yağmaya karşı korunan depo (bkz. not) |
| 7 | Kalkan Kubbesi | Fırtına Siperi | 49/sa; Kervansaray savunma görseli |
| 8 | Kutup Rampası | Kanyon Rampası | 60/sa; koloniden kalkış sahnesi büyür |
| 9 | Selen Akademisi | Öncü Okulu | 74/sa; yeni kolonist animasyonları |
| 10 | Ay Kulesi | Kızıl Kubbe Şehri | 90/sa; şehir silueti, prestij rozeti |

Not: Korunan depo ve savunma etkilerinin sayıları Kervansaray tasarımıyla birlikte
belirlenecek; ekonomi tavanı `economy.md` 3.8/7.

### 3.5 Roket ve itici sınıfları (özet — fiyatlar `economy.md`)

| Sınıf | Roket | Açılış | Kademe | Kargo (Sv0) | İtici | Halka zorluğu |
|---|---|---|---|---|---|---|
| Hafif | Serçe (temel) | Rütbe 1 | 4 | 15 | Temel itici (sınırsız) | Düşük |
| Orta | Atmaca | Rütbe 5 | 5 | 30 | Orta itici (5 kullanım) | Orta |
| Ağır | Kartal | Rütbe 12 | 6 | 50 | Ağır itici (5 kullanım) | Yüksek (son kademe dar) |

### 3.6 Hangar yükseltmeleri [ÖNERİ]

- 5 tür × 10 seviye. **Hesap bazlı:** tüm roket ve iticilere uygulanır, roket patlasa da kaybolmaz.
- Açılış rütbesi: Motor 2, Kargo 3, İniş bacakları 4, Yakıt tankı 6, Isı kalkanı 7.
- Seviye tavanı rütbeye bağlı: `Tavan(r) = min(10, 1 + ⌊r/3⌋)`.
- Halka değerleri "halka oranı" cinsindendir (demo: halka 0–1 arası dolar; dilim genişliği bu orandır).

| Yükseltme | Taraf | Seviye başı etki | Sv10 toplam | Demo karşılığı |
|---|---|---|---|---|
| **Motor** | Roket | Fırlatma halkası: iyi dilim +0,010, kusursuz +0,005 | +0,10 / +0,05 | `motor` (3 sv, +0,015/+0,008) |
| **Kargo bölmesi** | Roket | Kargo +%10 | +%100 | `cargoLv` (3 sv, +%20) |
| **Isı kalkanı** | Roket | Halka sona (kırmızı) varınca patlamadan önce ek süre +0,02 halka; bu süre içinde dokunuş "geç" sayılır | +0,20 | Yok (yeni) |
| **Yakıt tankı** | İtici | İniş halkası iyi dilimi **erken** kenara doğru +0,012 | +0,12 | Yok (yeni) |
| **İniş bacakları** | İtici | İniş halkası iyi dilimi **geç** kenara doğru +0,010; Sv5 ve Sv10'da iniş kusursuz dilimi +0,01 | +0,10 (+0,02) | Yok (yeni) |

### 3.7 Yükseltme maliyet eğrisi

`U(n) = 200 × 1,6^(n−1)` coin (n = alınacak seviye, 10'a yuvarlanır). Her yükseltme türü aynı eğri.

| Seviye | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Maliyet | 200 | 320 | 510 | 820 | 1.310 | 2.100 | 3.360 | 5.370 | 8.590 | 13.740 |
| Kümülatif (1 tür) | 200 | 520 | 1.030 | 1.850 | 3.160 | 5.260 | 8.620 | 13.990 | 22.580 | 36.320 |
| Rütbe tavanı açar | 1 | 3 | 6 | 9 | 12 | 15 | 18 | 21 | 24 | 27 |

5 türün tamamı Sv10: **181.600 coin**. Demo'nun 300/600/900'ü yerine bu eğri: ilk seviyeler
daha ucuz (ilk alım 1. oturumda), geç seviyeler geç oyunun ana coin sink'i.

## 4. Formüller (Formulas)

| Ad | Formül | Değişkenler | Aralık | Örnek |
|---|---|---|---|---|
| Rütbe XP | `XP_gerek(r) = 100 × r^1,5` (10'a yuvarla) | r = mevcut rütbe 1..29 | 100 – 15.620 | r=5 → 1.118 → 1.120 |
| Sefer XP | `⌊skor/20⌋ + 25·ulaştı + 5·(1−ulaştı) + 15·indi` | skor ≥ 0 | 5 – ~180 | Serçe ort. ≈ 69 |
| Yükseltme tavanı | `min(10, 1 + ⌊r/3⌋)` | r = rütbe | 1 – 10 | r=12 → 5 |
| Koloni malzemesi | `M(L) = 120 × 1,9^(L−1)` | L = 1..9 | 120 – 20.400 | L=4 → 823 → 820 |
| Kolonist | `12 + Σmalzeme/5` | Σ teslim edilen malzeme | 12 – 8.572 | 1.600 → 332 |
| Maden üretimi | `R(L) = 15 × 1,22^(L−1)` /saat | L = 1..10 | 15 – 90 | L=6 → 40,5 → 41 |
| Kuyu kapasitesi | `C(L) = 8 × R(L)` | | 120 – 720 | L=6 → 328 |
| Yükseltme maliyeti | `U(n) = 200 × 1,6^(n−1)` | n = 1..10 | 200 – 13.740 | n=5 → 1.311 → 1.310 |
| Kargo | `⌊K_baz × (1 + 0,1 × Sv)⌋` | Sv = 0..10 | 15 – 100 | Kartal Sv5 → 75 |

**Tempo etkisi (time-to-cap):** Rütbe 30 ≈ 189.000 XP; ortalama 1.260 → 1.800 XP/gün ile ≈ 111 gün.
Üs 1,5 → 1,6 yapılırsa rütbe 30 ≈ 145 gün, rütbe 12 ≈ 15. gün olur (Kartal geç kalır); bu
yüzden 1,5 önerilir. Koloni büyümesi 1,9 → 1,8 yapılırsa koloni 10 ≈ 55. gün (rütbe 30'dan çok
önce biter, geç oyun boş kalır).

## 5. Uç Durumlar (Edge Cases)

| Durum | Davranış |
|---|---|
| Tek seferde birden çok rütbe atlama | Tüm hediyeler ve açılışlar sırayla verilir, tek özet ekranı |
| Rütbe 30'da XP | Birikmeye devam eder (sezon/sıralama için), rütbe artmaz |
| Koloni seviye eşiğini aşan teslimat | Fazla malzeme bir sonraki seviyeye devreder |
| Koloni 10'da ithalat | İthalat seferi kapanmaz (açık soru: neye yarasın?) — v0.1: malzeme "Kervansaray deposuna" sayılmaz, uyarı gösterilir |
| Rütbe yetiyor, coin yok | Açılış görünür, kilitli değil; Hangar maliyeti gösterir |
| Koloni ilerisi, rütbe geride (ya da tersi) | Eksenler bağımsız; hiçbiri ötekini kilitlemez |
| Yükseltme tavanı düşerse (veri değişikliği) | Satın alınmış seviyeler korunur; geri ödeme yok |
| Başarısız sefer | 5 XP (+15 itici indiyse); emek boşa gitmez ama başarı ödüllenir |
| Ay ↔ Mars | Bina adı/görseli farklı, tüm sayılar aynı |

## 6. Bağımlılıklar (Dependencies)

| Sistem | Yön | İlişki |
|---|---|---|
| `economy.md` | Çift yönlü | Fiyatlar, R(L), malzeme bedeli, yükseltme maliyeti burada tablo, orada sink |
| Fırlatma / halka (oynanış GDD) | Girdi + çıktı | Skor → XP; yükseltmeler halka dilimlerini değiştirir |
| `difficulty-curve.md` | Çıktı | Rütbe ↔ roket sınıfı ↔ halka zorluğu eşleşmesi |
| Kervansaray (live-ops) | Çıktı | Rütbe 8 kapısı; koloni Sv6–7 bina etkileri |
| Art bible / UX | Çıktı | 10 unvan rozeti, 20 bina (10 Ay + 10 Mars), kozmetik listesi |
| Hikaye | Girdi | "İlk Üs → Büyüme → Kervansaray Uyanıyor" akışı koloni 1–3 ve rütbe 8 ile hizalı |

## 7. Ayar Düğmeleri (Tuning Knobs)

| Düğme | Değer | Güvenli aralık | Etki |
|---|---|---|---|
| Rütbe XP tabanı / üssü | 100 / 1,5 | 80–130 / 1,4–1,6 | Rütbe temposu, Kartal günü |
| Sefer XP bileşenleri | skor/20, +25, +5, +15 | ±30% | Beceri vs. katılım ağırlığı |
| Koloni M(1) / büyüme | 120 / 1,9 | 100–150 / 1,7–2,0 | Koloni 10 günü |
| Kolonist oranı | 1 / 5 malzeme | 1/3 – 1/10 | Yalnızca gösterge |
| Kuyu R(1) / büyüme | 15 / 1,22 | 12–20 / 1,18–1,26 | Coin arzı |
| Yükseltme U(1) / büyüme | 200 / 1,6 | 150–300 / 1,5–1,7 | Geç oyun sink'i |
| Yükseltme tavan adımı | 3 rütbe | 2–4 | Güç kapısı |
| Motor etkisi / sv | +0,010 / +0,005 | +0,006–0,015 | Halka kolaylığı (Sv10 halkayı ikiye katlamamalı) |
| Kargo etkisi / sv | +%10 | %6–15 | Büyük roket verimi |

## 8. Kabul Kriterleri (Acceptance Criteria)

1. Rütbe tablosundaki kümülatif XP değerleri formülden üretilir ve tabloyla birebir eşleşir (birim test).
2. Her rütbe (2–30) en az bir açılış veya ödül verir (veri doğrulama).
3. Atmaca rütbe 5'ten önce, Kartal rütbe 12'den önce, Kervansaray rütbe 8'den önce erişilemez (birim test).
4. Koloni seviyesi yalnızca başarılı ithalatla artar; başarısız ithalat malzeme eklemez (birim test).
5. Ay ve Mars için tüm koloni sayıları eşittir (veri doğrulama: iki tablo farkı = 0).
6. Yükseltme seviyesi rütbe tavanını aşamaz; roket patlaması yükseltmeleri düşürmez (birim test).
7. Ortalama profil simülasyonunda rütbe 5 ≤ 30. sefer, rütbe 8 ≤ 7. gün, rütbe 12 ≤ 16. gün.
8. Motor Sv10'da fırlatma halkası iyi dilimi, Sv0'ın 1,9 katını geçmez (son kademe dahil).

## Açık sorular

1. Rütbe adları (Çaylak → Liman Efsanesi) uygun mu, yoksa tarafa özel unvanlar mı (Ay/Mars)?
2. Koloni 10 sonrası ithalat neye yarasın? (sezonluk "koloni genişletme", kozmetik bina…)
3. Kolonist ayrı bir kaynak mı olsun (ör. konut kapasitesi kapısı), yoksa gösterge olarak mı kalsın?
4. Yükseltmeler hesap bazlı (öneri) mı, roket bazlı mı? Roket bazlı daha çok sink ama patlama
   yükseltme kaybettirir: kayıp acısı iki katına çıkar.
5. Koloni binalarının yağma koruması/savunma sayıları Kervansaray tasarımı bekliyor.
