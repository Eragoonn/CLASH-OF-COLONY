# Ekonomi Sistemi (Economy) — CLASH OF COLONY

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** economy-designer
> **Bağımlı dokümanlar:** `design/gdd/progression.md`, `design/gdd/difficulty-curve.md`,
> `design/narrative/hikaye-taslagi-v0.1.md`, `production/design-brief-shared.md`,
> oynanış/fırlatma GDD'si (paralel yazılıyor), Kervansaray etkinlik tasarımı (live-ops)
> **Kaynak değerler:** `prototypes/kademe-kaptani-concept/index.html` (demo v0.2)

İşaretler: **[KESİN]** kullanıcı kararı, değişmez · **[DEMO]** demo değeri aynen korunur ·
**[ÖNERİ]** yeni ya da değiştirilmiş değer, onay bekliyor · **[VARSAYIM]** onay bekleyen varsayım.

---

## 1. Genel Bakış (Overview)

Ekonomi tek bir döngüye dayanır: **kolonideki maden kuyusu zamanla maden üretir → oyuncu
madeni roketle Dünya'ya taşır, sağlam ulaşırsa coin alır → coin ile yakıt, malzeme, roket,
itici ve yükseltme alır → Dünya'dan gelen malzeme ve kolonistle koloni büyür → kuyu daha
hızlı üretir.** Oyuna giren tek sürekli coin kaynağı maden satışıdır (1 maden = 10 coin,
sabit) [KESİN]; bu yüzden coin arzı kuyunun üretim hızına bağlıdır ve sonsuz şişemez.
Kayıp riski (patlayan satın alınmış roket ve itici stoktan düşer) kademe halkasındaki
beceriyi gerçek bir ekonomik karara çevirir. Sabit temel roket ve itici ise kimsenin oyun dışı
kalmamasını sağlar.

## 2. Oyuncu Fantezisi (Player Fantasy)

"Kıt roketlerle iki dünya arasında ticaret yapan, iyi kaptanlığın para kazandırdığı bir
nakliyeci-komutanım." Oyuncu her seferden önce küçük bir bahis yapar: güvenli Serçe mi,
yoksa çok kargo taşıyan ama patlarsa pahalıya patlayan Atmaca/Kartal mı? Kusursuz bir
ayırma ve yumuşak bir itici inişi, sonuç ekranında gerçek coin olarak görünür. Kayıp acıtır
ama yıkmaz; PUSULA şakasını yapar, temel roket hangarda bekler.

## 3. Ayrıntılı Kurallar (Detailed Rules)

### 3.1 Para birimleri ve kaynaklar

| Kaynak | Tür | Nereden gelir | Nereye gider | Tavan |
|---|---|---|---|---|
| **Coin** | Yumuşak para | Maden satışı, itici hurdası, rütbe hediyesi, Kervansaray | Yakıt, malzeme, roket, itici, yükseltme | Yok (bkz. sağlık ölçütleri) |
| **Lunait / Marsiyum** | Maden (tarafa göre ad) | Maden kuyusu (zamanla) | Yalnızca Dünya'ya ihracat (10 coin/birim) | Kuyu kapasitesi + depo |
| **Malzeme** | Anlık alım | Liman'da sefer anında alınır (5 coin/birim) | Koloni seviyesi | Stoklanmaz |
| **Kolonist** | Türetilmiş | Her 5 malzemeyle 1 gönüllü (ücretsiz) | Koloni nüfusu (gösterge) | Yok |
| **Kaptan XP** | İlerleme | Her sefer | Rütbe (bkz. progression.md) | Rütbe 30 |

- 1 Lunait = 1 Marsiyum = **10 coin**, sabit, piyasa yok [KESİN]. Ay ve Mars tüm sayılarda eşit [KESİN].
- Maden kolonide satılamaz; yalnızca sağlam ulaşan ihracat seferi coin'e çevirir [KESİN].
- Malzeme 5 coin/birim [DEMO]. Kolonist = ⌊malzeme/5⌋, kargo yeri kaplamaz [DEMO].

### 3.2 Sefer türleri [KESİN]

| | Koloni → Dünya (Maden Gönder) | Dünya → Koloni (Malzeme Getir) |
|---|---|---|
| Ön ödeme | Yakıt | Yakıt + malzeme bedeli |
| Yük | min(kapasite, depodaki maden) | Kapasite kadar malzeme (coin yetmezse kısmi, en az 1) [ÖNERİ] |
| Sağlam ulaşırsa | Yük × 10 coin | Malzeme koloniye, kolonist gelir |
| Ulaşamazsa | Yük ve yakıt kaybolur; satın alınmış roket stoktan düşer | Yük ve yakıt kaybolur; satın alınmış roket stoktan düşer |
| İtici | Her iki yönde piste inmeli; inemezse patlar (temel hariç stoktan düşer) | aynı |

"Ulaşamadı" = roket patladı (halka kırmızıya vardı) ya da yörünge eşiği tutmadı (demo:
toplam itiş < 0,6 × kademe sayısı). Roket ilk ayırmadan önce patlarsa itici de kaybolur [DEMO].

### 3.3 Roketler

| Sınıf | Model | Açılış | Fiyat | Kademe | Kargo | Yakıt/sefer | Uyumlu itici |
|---|---|---|---|---|---|---|---|
| Hafif | **Serçe** (temel) | Başlangıç | — (satılmaz) [ÖNERİ] | 4 | 15 [DEMO] | 30 [DEMO] | Temel itici |
| Orta | **Atmaca** | Rütbe 5 | 600 [DEMO] | 5 | **30** (demo 25) [ÖNERİ] | **45** (demo 50) [ÖNERİ] | Orta itici |
| Ağır | **Kartal** | Rütbe 12 | 1.200 [DEMO] | 6 | **50** (demo 40) [ÖNERİ] | **65** (demo 80) [ÖNERİ] | Ağır itici |

- Sınıf adları ve açılış rütbeleri ortak iskelettir; ayrıntı `progression.md`.
- **Temel Serçe** her oyuncuda 1 adet, patlasa da envanterden düşmez [KESİN]. Demo'daki 250
  coin'lik ikinci Serçe kaldırılır: temel zaten kaybolmadığı için ikincisinin işlevi yok.
- Aynı modelden birden çok roket alınabilir (yedek). Roket satışı v0.1'de yok (açık soru).
- **Neden kargo/yakıt değişti:** Demo'da yakıt/kargo oranı üç sınıfta da 2,0 idi; büyük roket
  aynı verimle daha çok risk taşıyordu, yani hiç alınmaya değmiyordu. Öneri: 2,0 / 1,5 / 1,3.
- **Yeni sınıf alıştırması [ÖNERİ]:** Her sınıfın ilk satın alınan roketi ilk seferinde patlarsa
  bir kereye mahsus stoktan düşmez ("Konsey çaylak güvencesi"). Satın alma korkusunu kırar,
  maliyeti oyuncu başına en çok 1.800 coin.

### 3.4 İticiler [KESİN: 5 kullanım, yenile/sat]

| İtici | Sınıf | Fiyat | Ömür | Yenile | Sat (hurda) |
|---|---|---|---|---|---|
| **Temel itici** | Hafif | — | Sınırsız, kaybolmaz | — | — |
| **Orta itici** | Orta | 200 [DEMO] | 5 başarılı iniş | **80** (demo 120) [ÖNERİ] | 50 [DEMO] |
| **Ağır itici** | Ağır | **350** [ÖNERİ] | 5 başarılı iniş | **140** [ÖNERİ] | **90** [ÖNERİ] |

- Bir kullanım = itici piste sağlam indi (kusursuz ya da sert). İtici düşerse stoktan silinir.
- Ömür dolunca (5/5) itici uçamaz; oyuncu **yeniler** (5 kullanım daha) ya da **satar**.
  Satış yalnızca 5/5 dolu iticide açıktır [DEMO].
- İtici sınıfı roket sınıfına uymalı [ÖNERİ]: Atmaca için Orta, Kartal için Ağır itici gerekir.
  İlk Atmaca/Kartal alımında 1 uyumlu itici hediye gelir [ÖNERİ].
- **Neden yenileme 80:** Yenileme, yeni almaktan (200 − 50 hurda = 150) belirgin ucuz olmalı;
  hikayedeki "kurtarılan itici değerlidir" fikrini ekonomide ödüllendirir. Arbitraj yok:
  sat (50) < yenile (80) < al (200).

### 3.5 Yükseltmeler (özet — tablo `progression.md`)

Motor, yakıt tankı, ısı kalkanı, iniş bacakları, kargo bölmesi; her biri 10 seviye [ÖNERİ].
Yükseltmeler **hesap bazlıdır** (demo gibi): roket patlasa da yükseltme kaybolmaz. Maliyet
`U(n) = 200 × 1,6^(n−1)` (10'a yuvarlanır); 5 yükseltmenin tamamı ≈ 181.600 coin.

### 3.6 Kaynaklar (Faucets)

| Kaynak | Miktar | Sıklık | Koşul |
|---|---|---|---|
| Maden ihracatı (ana kaynak) | Yük × 10 coin | Her başarılı ihracat | Kuyu üretimiyle sınırlı |
| Maden kuyusu (madenin kaynağı) | R(L) birim/saat, 15→90 | Sürekli, çevrimdışı dahil | Kapasite 8 saatlik üretim (bkz. 4.6) |
| Başlangıç paketi | 300 coin + 40 maden [DEMO] | Bir kez | — |
| Rütbe hediyesi [ÖNERİ] | 25 × yeni rütbe coin | Rütbe atlayınca | Toplam ≈ 11.600 coin (1→30) |
| İtici hurdası | 50 / 90 coin | Ömrü dolan itici satılınca | Yalnızca 5/5 |
| Kervansaray yağması | Live-ops belirler | Haftalık, isteğe bağlı | Rütbe 8, Açık Sinyal; tavan 3.10 |

### 3.7 Harcamalar (Sinks)

| Harcama | Maliyet | Sıklık | Amaç |
|---|---|---|---|
| Yakıt | 30 / 45 / 65 | Her sefer | Sürekli sefer vergisi; kaybolunca geri gelmez |
| Malzeme | 5 × yük | Her ithalat | Koloni büyümesi (ana uzun vadeli sink) |
| Roket alımı / yerine koyma | 600 / 1.200 | Patladıkça | Risk sink'i, beceriyle küçülür |
| İtici alımı / yenileme | 200 / 350; 80 / 140 | ~4 seferde bir | Risk + aşınma sink'i |
| Yükseltmeler | 200 → 13.740 / seviye | Rütbe tavanına bağlı | Güç ilerlemesi; geç oyun sink'i |
| Yağma kaybı | Tavanlı | Haftalık, yalnızca Açık Sinyal | Oyuncular arası aktarım, net sink değil |

### 3.8 Çıkmaz önleyiciler ve etik korkuluklar

1. **Temel roket + temel itici** her zaman uçar; hiçbir kayıp oyuncuyu sefer yapamaz hale getirmez [KESİN].
2. **Yakıt avansı [ÖNERİ]:** Coin < yakıt ve temel Serçe ile ihracat yapılıyorsa yakıt ödemeden
   düşülür; sefer başarısızsa avans silinir (borç yok). Koşul: yük × 10 ≥ yakıt.
3. **Kuyu hep üretir:** Coin 0 ve maden 0 olsa da en geç ~1 saatte bir Serçe yükü birikir.
4. **Kayıp serisi koruması [ÖNERİ]:** Satın alınmış roketle üst üste 2 başarısız seferden sonra,
   sonraki satın alınmış roket seferinde halka dilimleri %20 genişler ve bu ekranda söylenir.
   Gizli değil, rastgele değil.
5. **Risk şeffaflığı:** Satın alınmış roket/itici seçiliyken FIRLAT öncesi "Riskteki değer:
   roket X + itici Y + yük Z" satırı gösterilir. Temel ile uçarken "Risk yok" yazar.
6. **Kalkan, eşya ve güçlendirici satılır [KESİN, Eragon, 22 Ara 2026]:** Oyun para kazanmayı hedefler. Önceki
   "kayıp koruması satılmaz" önerisi geçersizdir. Korkuluklar [ÖNERİ]: rastgele sandık yok, ürünün içeriği ve ₺ karşılığı
   yazar, kalkanın bekleme süresi var, yağmalanana bedava kalkan verilir, yağmaya katılmayana akın gelmez, patlama anında
   teklif çıkmaz. Ürün ve fiyat listesi: `prototypes/clash-of-colony/src/economy.js` (fiyatlar örnektir).
7. **Yağma tavanı:** Haftalık yağma kaybı ≤ depodaki madenin %10'u ve ≤ 2 saatlik üretim
   (2 × R(L)); Sessiz Sinyal'de kayıp 0. Saldıranın kazancı savunanın kaybını geçmez.

## 4. Formüller (Formulas)

**Değişkenler:** K = kargo kapasitesi, S = depodaki maden, F = yakıt ücreti, p_r = roketin
sağlam ulaşma olasılığı, p_l = iticinin sağlam inme olasılığı, P = roket fiyatı,
P_y / P_r = itici al / yenile fiyatı, Sv_k = kargo bölmesi seviyesi, L = koloni seviyesi.

**4.1 Kapasite:** `K = ⌊K_baz × (1 + 0,10 × Sv_k)⌋` — Serçe Sv0 = 15, Sv5 = 22, Sv10 = 30.

**4.2 İhracat ödemesi:** `Ödeme = başarılı ? min(K, S) × 10 : 0` · `Net = Ödeme − F`

**4.3 İthalat:** `Maliyet = F + 5 × Y` · başarılıysa `malzeme += Y`, `kolonist += ⌊Y/5⌋`
(Y = K, coin yetmezse `Y = ⌊(coin − F)/5⌋`, en az 1)

**4.4 İticinin sefer başına beklenen maliyeti** (yenileyen oyuncu):
`q = p_l^5` · `sefer/döngü = (1 − q)/(1 − p_l)` · `C_itici = [(1 − q)·P_y + q·P_r] / sefer_döngü`

| p_l | q | Sefer/döngü | Orta itici (200/80) | Ağır itici (350/140) |
|---|---|---|---|---|
| 0,80 | 0,328 | 3,36 | 47,8 | 83,6 |
| 0,88 | 0,528 | 3,94 | 34,7 | 60,8 |
| 0,95 | 0,774 | 4,52 | 23,7 | 41,4 |

**4.5 Beklenen ihracat değeri (tasarım aracı):**
`EV = p_r × K × 10 − F − (1 − p_r) × P − C_itici` (temel Serçe için P = 0, C_itici = 0)

| Senaryo | Roket | K | p_r | p_l | EV/sefer | EV/maden | Serçe'ye oran |
|---|---|---|---|---|---|---|---|
| Ortalama, yükseltmesiz | Serçe | 15 | 0,95 | — | 112,5 | 7,5 | 1,0 |
| | Atmaca | 30 | 0,92 | 0,88 | 148,3 | 4,9 | 1,3 |
| | Kartal | 50 | 0,90 | 0,88 | 204,2 | 4,1 | 1,8 |
| Ortalama, kargo Sv5 (≈ rütbe 12) | Serçe | 22 | 0,95 | — | 179,0 | 8,1 | 1,0 |
| | Atmaca | 45 | 0,92 | 0,88 | 286,3 | 6,4 | 1,6 |
| | Kartal | 75 | 0,90 | 0,88 | 429,2 | 5,7 | 2,4 |
| Usta, kargo Sv5 | Serçe | 22 | 0,97 | — | 183,4 | 8,3 | 1,0 |
| | Kartal | 75 | 0,97 | 0,95 | 585,1 | 7,8 | 3,2 |

Yorum: Büyük roket **maden başına** biraz daha az verir (risk primi), **sefer başına** çok
daha fazla verir. Kuyu üretimi koloniyle büyüdükçe Serçe ile her şeyi taşımak günde 30+
sefer ister; oyuncu doğal olarak büyük rokete geçer. Usta oyuncu maden başına da eşitlenir:
beceri ödüllendirilir.

**4.6 Maden kuyusu:** `R(L) = 15 × 1,22^(L−1)` birim/saat (tabloda yuvarlanmış),
`Kapasite C(L) = 8 × R(L)`. Değerler `progression.md` koloni tablosunda. Demo'daki saniyelik
hız (0,6/sn) yalnızca demo içindir; gerçek oyunda saatliktir.

**4.7 Rütbe hediyesi:** `Hediye(r) = 25 × r` coin, r = yeni rütbe (2..30).

## 5. Uç Durumlar (Edge Cases)

| Durum | Davranış |
|---|---|
| Coin < yakıt, maden var | Temel Serçe ile yakıt avansı (3.8/2); satın alınmış roketle uçulamaz, uyarı |
| Coin 0, maden 0 | Kuyu üretir; PUSULA "kuyu dolunca seni dürterim" der. Satın alma yok, ceza yok |
| Seçili roket patladı | Seçim otomatik temel Serçe + temel itici [DEMO] |
| Atmaca var ama Orta itici yok | Atmaca seçilemez; Hangar "Orta itici al (200)" önerir |
| İtici 5/5 doldu | Uçamaz; seçim temel iticiye düşer; Hangar'da yenile/sat [DEMO] |
| Roket ilk ayırmadan önce patladı | Roket ve itici ikisi de kaybolur [DEMO]; risk satırı bunu gösterir |
| Yörünge tutmadı (patlama yok) | "Ulaşamadı" sayılır: yük, yakıt, satın alınmış roket kaybolur [KESİN] |
| Kısmi yükle ihracat | Serbest (en az 1 birim); yakıt aynı kalır, verimsiz olduğu gösterilir |
| Kuyu kapasitede | Üretim durur, kayıp yok; bildirim (açık soru: bildirim sıklığı) |
| Yükseltme sonrası yeni roket | Hesap bazlı yükseltmeler otomatik uygulanır |
| Çevrimdışı uzun süre | Kuyu C(L)'de durur; dönüşte ekstra ceza yok |
| Ay ↔ Mars | Tüm sayılar aynı; yalnızca adlar ve görseller farklı [KESİN] |
| Satın alma yanlış dokunuş | 500+ coin'lik alımlarda onay penceresi; geri alma yok |

## 6. Bağımlılıklar (Dependencies)

| Sistem | Yön | Ne alır / verir |
|---|---|---|
| Fırlatma / kademe halkası (oynanış GDD) | Girdi | p_r, p_l (başarı/iniş sonucu), skor → XP |
| `progression.md` | Çift yönlü | Rütbe açılışları, koloni M(L) ve R(L), yükseltme maliyet/etki |
| `difficulty-curve.md` | Girdi | Hedef başarı oranları, kayıp serisi koruması |
| Kervansaray etkinliği (live-ops) | Çıktı | Yağma tavanları, ödül değerleri ekonomi onayından geçer |
| HUD / Hangar UX | Çıktı | Coin, maden, risk satırı, itici ömrü (5 pip) |
| Hikaye | Girdi | Kıtlık gerekçesi, PUSULA metinleri |

## 7. Ayar Düğmeleri (Tuning Knobs)

| Düğme | Değer | Güvenli aralık | Etki |
|---|---|---|---|
| Maden fiyatı | 10 | **sabit [KESİN]** | — |
| Malzeme fiyatı | 5 | 4–7 | Koloni hızı |
| Yakıt S/A/K | 30 / 45 / 65 | ±20% | Sefer başına vergi; büyük roket cazibesi |
| Kargo S/A/K | 15 / 30 / 50 | A 25–35, K 40–60 | Büyük roket verimi |
| Roket fiyatı A/K | 600 / 1.200 | A 450–750, K 900–1.600 | Risk ağırlığı |
| İtici al/yenile/sat (Orta) | 200 / 80 / 50 | yenile 60–120 | İniş becerisinin ödülü |
| Kuyu R(1), büyüme | 15/sa, ×1,22 | 12–20, ×1,18–1,26 | Tüm coin arzı |
| Kuyu kapasitesi | 8 saat | 6–12 | Dönüş sıklığı baskısı |
| Başlangıç paketi | 300 + 40 | 200–500 | İlk oturum akışı |
| Rütbe hediyesi | 25 × r | 0–50 × r | Küçük kaynak |
| Kayıp serisi koruması | 2 kayıp → +%20 | 2–3, %10–30 | Hayal kırıklığı tavanı |
| Yağma tavanı | %10, 2 sa üretim | %5–15 | Rekabetin acısı |

## 8. Kabul Kriterleri (Acceptance Criteria)

1. Temel Serçe + temel itici, hiçbir sonuç dizisinde envanterden düşmez (birim test).
2. Coin = 0 ve maden = 0 başlangıcından, oyuncu satın alma yapmadan ≤ 75 dk içinde bir ihracat
   seferi yapabilir (simülasyon testi).
3. Sat < yenile < al − sat kuralı tüm itici sınıflarında sağlanır (veri doğrulama testi).
4. Ortalama profil simülasyonunda (bkz. ek) koloni seviye 2 ilk 20 sefer içinde, Atmaca alımı
   ilk 30 sefer içinde mümkün olur.
5. Kartal EV/sefer, kargo Sv5'te Serçe'nin ≥ 2 katı; Atmaca ≥ 1,4 katı (formül testi).
6. Faucet/sink oranı 1→10 koloni yolunda 0,85–0,95 bandında kalır (ekonomi simülasyonu).
7. Kervansaray'da bir oyuncunun haftalık kaybı tavanı aşamaz; Sessiz Sinyal'de 0 (birim test).
8. Tüm değerler harici veri dosyasından okunur, kodda sabit yok (kodlama standardı).

---

## Ek A — Simülasyon: ilk 20 sefer (ortalama oyuncu)

Varsayımlar: başlangıç 300 coin + 40 maden; Serçe (15 kargo, yakıt 30); ilk sefer eğitim,
yakıt bedava [ÖNERİ]; kuyu 15/saat; oturum 1 (≈20 dk) → 4 saat ara → oturum 2 → 4 saat ara →
oturum 3. Oyuncu madeni gönderir, kalan coin'le malzeme getirir; rütbe 2'de Motor Sv1 (200)
alır. Başarı 18/20 (%90), 2 temel itici düşüşü (kayıpsız). Hesap elle yapıldı, satır satır tutar.

| # | Sefer | Sonuç | Coin değişimi | Coin | Maden | Malzeme | XP top. | Not |
|---|---|---|---|---|---|---|---|---|
| — | Başlangıç | | | 300 | 40 | 0 | 0 | |
| 1 | İhracat 15 | ✓ | +150 (yakıt 0) | 450 | 25 | 0 | 75 | Eğitim seferi |
| 2 | İhracat 15 | ✓ | −30 +150 +50 | 620 | 10 | 0 | 145 | Rütbe 2 (+50 hediye) |
| 3 | İhracat 10 | ✓ itici düştü | −30 +100 | 690 | 0 | 0 | 195 | Temel itici korundu |
| 4 | İthalat 15 | ✓ | −105 | 585 | 0 | 15 | 265 | İlk kolonistler (+3) |
| 5 | İthalat 15 | ✗ patladı | −105 | 480 | 0 | 15 | 300 | **İlk başarısızlık:** temel roket korundu |
| 6 | İthalat 15 | ✓ | −105 | 375 | 0 | 30 | 370 | |
| 7 | İthalat 15 | ✓ | −105 +75 | 345 | 0 | 45 | 445 | Rütbe 3 (+75) |
| 8 | İthalat 15 | ✓ | −105 | 240 | 5 | 60 | 515 | Oturumda kuyu +5 |
| — | Hangar | | −200 Motor Sv1 | 40 | 65 | 60 | | 4 saat: kuyu +60 |
| 9 | İhracat 15 | ✓ | −30 +150 | 160 | 50 | 60 | 585 | |
| 10 | İhracat 15 | ✓ | −30 +150 | 280 | 35 | 60 | 660 | |
| 11 | İhracat 15 | ✓ itici düştü | −30 +150 | 400 | 20 | 60 | 715 | |
| 12 | İhracat 15 | ✗ yörünge yok | −30 | 370 | 5 | 60 | 745 | 15 maden kayıp |
| 13 | İthalat 15 | ✓ | −105 | 265 | 5 | 75 | 815 | |
| 14 | İthalat 15 | ✓ | −105 | 160 | 5 | 90 | 890 | |
| 15 | İthalat 15 | ✓ | −105 +100 | 155 | 5 | 105 | 960 | Rütbe 4 (+100) |
| — | | | | 155 | 65 | 105 | | 4 saat: kuyu +60 |
| 16 | İhracat 15 | ✓ | −30 +150 | 275 | 50 | 105 | 1.035 | |
| 17 | İhracat 15 | ✓ | −30 +150 | 395 | 35 | 105 | 1.105 | |
| 18 | İhracat 15 | ✓ | −30 +150 | 515 | 20 | 105 | 1.180 | |
| 19 | İthalat 15 | ✓ | −105 | 410 | 20 | **120** | 1.255 | **Koloni Seviye 2** (36 kolonist) |
| 20 | İhracat 15 | ✓ | −30 +150 | 530 | 5 | 120 | 1.325 | |

Toplam: ihracat geliri 1.450 + hediye 225 − yakıt 570 − malzeme 675 − yükseltme 200 →
300 + 230 = **530 coin**. Ortalama 66 XP/sefer; rütbe 5 (1.700 XP, Atmaca 600 coin) ≈ 25. sefer,
coin o noktada ≈ 600–700 → ilk büyük alım kararı 1. gün sonunda. Coin en düşük 40'a iner ama
hiçbir an sefer yapamaz hale gelmez.

## Ek B — Makro bütçe: koloni 1 → 10 (yaklaşık, ortalama profil)

Varsayım: günde 16 saat etkin kuyu üretimi, ~20 sefer/gün, gelirin ~yarısı koloniye.

| Kalem | Tutar (coin) | Not |
|---|---|---|
| Üretilen maden ≈ 70.400 birim | **+704.000** | Faucet; koloni 10'a ≈ 78. gün |
| Rütbe hediyesi + itici hurdası | +15.000 | |
| İhracat yakıtı | −106.000 | ≈ 1,5 coin/maden |
| Koloni (42.800 malzeme + ithalat yakıtı + kayıplar) | −294.000 | En büyük sink |
| Yükseltmeler (rütbe ≈ 24, tavan Sv9) | −113.000 | |
| Roket + itici kayıpları | −154.000 | Beceriyle düşer |
| **Sink/faucet** | **≈ 0,93** | Hedef 0,85–0,95: hafif fazla, oyuncu kendini fakir hissetmez |

**Açık risk:** Koloni 10 ve yükseltme Sv10 sonrası sink kalmıyor; günde ≈ 9.000 coin net fazla
birikir (enflasyon). Geç oyun sink'i (kozmetik, sezon, Kervansaray) tanımlanmadan ekonomi
"dengeli" sayılmamalı.

## Ekonomi sağlık ölçütleri (analytics için)

| Ölçüt | Sağlıklı | Uyarı | Eylem |
|---|---|---|---|
| Ortalama coin stoku (rütbe 10) | 1–3 günlük gelir | > 7 günlük | Sink ekle / fiyat |
| Sefer başarı oranı (sınıf bazlı) | S %92+, A %88+, K %85+ | < %80 | Halka ayarı (difficulty) |
| Yalnız temel ile uçan oyuncu (rütbe 8+) | < %25 | > %40 | Büyük roket çok riskli |
| Kuyu kapasitede bekleme süresi | < %30 | > %50 | Kapasite/bildirim |
| Satın alınmış roket ömrü (sefer) | 8–20 | < 5 | Risk çok yüksek |
| Yenile / sat oranı | > 2:1 | < 1:1 | Yenileme pahalı |

## Açık sorular

1. ~~Para kazanma modeli~~ Karar verildi (22 Ara 2026): kalkan, eşya ve güçlendirici satışı (§3.8 madde 6). Açık kalan:
   gerçek fiyatlar ve hangi mağazalarda satılacağı.
2. **Geç oyun sink'i:** koloni 10 sonrası coin nereye gidecek? (kozmetik, sezonluk koloni
   genişletme, Kervansaray giriş bedeli…)
3. Roket satılabilsin mi (ör. %40 değer)? v0.1: hayır.
4. Kolonist ayrı bir kargo seçimi mi olsun, yoksa demo gibi malzemeye bağlı mı kalsın?
5. Atmaca/Kartal kargo ve yakıt değişikliği (30/45, 50/65) ve itici yenileme 80 onaylanıyor mu?
6. Yakıt avansı ve "çaylak güvencesi" kabul mü?
7. Kervansaray ödül değerleri: live-ops yapıyı kurunca ekonomi tavanı içinde değer önereceğim.
