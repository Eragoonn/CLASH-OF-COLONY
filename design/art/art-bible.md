# Art Bible: CLASH OF COLONY

> **Durum**: Taslak v0.1
> **Tarih**: 2026-12-21
> **Sahip ajan**: art-director
> **Art Director onayı (AD-ART-BIBLE)**: Henüz incelenmedi
> **Bağımlı dokümanlar**: `design/narrative/hikaye-taslagi-v0.1.md` (paletler kesin),
> `production/design-brief-shared.md`, `prototypes/kademe-kaptani-concept/index.html` (demo v0.2),
> `design/art/object-catalog.md` (obje tasarımları), `design/ux/` (ekran/HUD düzeni, ux-designer)

İşaretler: **[KESİN]** = kullanıcı kararı, değiştirilmez. **[ÖNERİ]** = onay bekliyor.
Motor seçilmedi; bu doküman motordan bağımsızdır.

---

## 1. Görsel Kimlik (Visual Identity Statement)

**Tek kural:** *"Her kare bir oyuncak afişi gibi okunur: tek bakışta ne olduğu, kimin tarafında
olduğu ve ne kadar iyi gittiği anlaşılır."*

| # | İlke | Tasarım testi | Hizmet ettiği hedef |
|---|---|---|---|
| 1 | **Okunurluk taraf renginden önce gelir** | Halka, skor, coin ile taraf estetiği çatışırsa okunurluk kazanır. Halka renkleri iki tarafta aynı kalır. | Çekirdek döngü: zamanlama halkası |
| 2 | **Ay soğuk ve düzenli, Mars sıcak ve aşınmış** | Bir obje iki tarafta da varsa, aynı siluet + farklı malzeme/renk. İşlev değişmez, kaplama değişir. | Taraf kimliği (Selen Birliği / Kızıl Öncüler) |
| 3 | **Patlayan şey hep oyuncaktır** | Bir efekt korkutucu ya da şiddetli okunuyorsa daha yuvarlak, daha "puf" yap. Ateş yerine is bulutu, enkaz yerine zıplayan cıvata. | Ton: sıcak, esprili, aile dostu [KESİN] |
| 4 | **Liman nötrdür** | Taraf belli değilse (giriş, eğitim, kalkış anı) Liman paleti kullanılır. | Hikaye: Liman tarafsız merkez |

---

## 2. Atmosfer (Mood & Atmosphere)

| Oyun durumu | Duygu hedefi | Işık karakteri | Tanımlayıcılar | Enerji |
|---|---|---|---|---|
| Başlık / rota seçimi | Merak, davet | Mor-lacivert gece, iki gezegen kendi renginde parlar | Büyülü, ferah, kararsız-güzel | Düşük-orta |
| Liman kalkışı | Heyecan, hazırlık | Gündüz mavisi gökyüzü, nötr ve parlak | Güneşli, kalabalık, sarı-siyah ikaz | Orta |
| Uçuş / uzay | Akış, hız | İrtifayla kararan gökyüzü, taraf renginde bulutsu | Derin, parıltılı, ileri akan | Yüksek |
| Kademe anı (KUSURSUZ) | Zafer anı, "tık" hissi | Halka not renginde parlar, kısa beyaz flaş | Keskin, ödüllendirici | Tepe |
| İtici inişi | Gerilim, odak | Zemin yakın, iniş ışıkları yanıp söner | Dikkatli, sessiz, hedefli | Orta-yüksek |
| Sefer başarılı | Gurur, bolluk | Sıcak altın coin ışıltısı | Cömert, parlak, konfeti | Yüksek → sakin |
| Sefer başarısız | Hafif hayal kırıklığı + gülümseme | Renk soluklaşmaz, is bulutu ve komik "puf" | Sakar, sevimli, "tekrar dene" | Orta |
| Koloni (Ay) | Düzen, güven | Soğuk mavi, krater kenarında güneş, ufukta Mavi Dünya | Temiz, parlak, mühendislik | Düşük |
| Koloni (Mars) | Sıcak dayanıklılık | Turuncu gün batımı tonu, savrulan toz | Tozlu, emek, aile sıcaklığı | Düşük |
| Kervansaray etkinliği | Gizem + şakacı rekabet | Soluk lila istasyon ışığı, iki taraf rengi karşı karşıya | Gizemli, hareketli, "kapışma" | Yüksek |

---

## 3. Şekil Dili (Shape Language)

| Unsur | Kural |
|---|---|
| Genel | Yuvarlatılmış köşeler, kalın tombul formlar, ince sivri uç yok. Küçük ekranda siluet önce okunur. |
| Ay şekilleri | Kubbe, daire, altıgen (Lunait kristali). Simetrik, temiz kenarlı, ince kenar çizgisi. |
| Mars şekilleri | Kalın dikdörtgen, trapez (Marsiyum külçesi), basamaklı mesa. Hafif asimetri, perçin, çentik. |
| Liman şekilleri | Kafes kule, şeritli rampa, endüstriyel kutular. Sarı-siyah ikaz deseni. |
| Kervansaray | Büyük halka + taç kapı kemeri. Eski, süslü, tek gizemli göz/ışık. |
| Roketler | Tüp + kapsül + kanatçık. Sınıf farkı siluetle: Serçe kısa/tombul, Atmaca ince/uzun, Kartal geniş/yan tanklı. |
| UI | Yuvarlatılmış dikdörtgen paneller, "tombul" 3B butonlar (alt gölge). Rozetler tarafa göre şekil alır (Ay altıgen, Mars kalkan). |
| Kahraman / destek | Roket ve halka **kahraman**: en yüksek kontrast, en çok detay. Arka plan katmanları düşük kontrast, az detay. |

---

## 4. Renk Sistemi (Color System)

Token adlandırma: `alan.rol` (ör. `moon.bg`). Kod ve UX dokümanları **yalnızca token adı** kullanır;
hex değeri yalnızca burada yaşar.

### 4.1 Ay paleti [KESİN] — uzay mavisi + ay grisi

| Token | Ad | Hex | Kullanım |
|---|---|---|---|
| `moon.bg` | Gece mavisi | `#0B1A33` | Ekran arka planı |
| `moon.panel` | Uzay mavisi | `#1E3A6E` | Panel, kart |
| `moon.surface` | Ay grisi | `#C9CED6` | Açık yüzey, metal çerçeve, açık kart |
| `moon.secondary` | Regolit | `#8C929C` | İkincil metin/ikon, zemin, ayırıcı |
| `moon.accent` | Lunait mavisi | `#5FD4FF` | Vurgu, birincil buton, ışıma, Lunait |
| `moon.text` | Buz beyazı | `#F2F5FA` | Ana metin |
| `moon.cta.ink` [ÖNERİ, demodan] | Derin lacivert | `#04203A` | Lunait mavisi buton üstündeki yazı |
| `moon.band` [ÖNERİ, demodan] | Selen bandı | `#2F6FD6` | Roket gövde bandı, bayrak |

### 4.2 Mars paleti [KESİN] — kızıl toz

| Token | Ad | Hex | Kullanım |
|---|---|---|---|
| `mars.bg` | Derin pas | `#2A0F0A` | Ekran arka planı |
| `mars.panel` | Kızıl toz | `#8E2F1C` | Panel, kart |
| `mars.surface` | Mars turuncusu | `#D9632B` | Açık yüzey, çerçeve |
| `mars.secondary` | Kum | `#E8B98A` | İkincil metin/ikon, toz parçacığı |
| `mars.accent` | Marsiyum kırmızısı | `#FF3B2F` | Vurgu, ışıma, Marsiyum (yazıda dikkat, bkz. 4.6) |
| `mars.text` | Kum beyazı | `#FFF1E6` | Ana metin |
| `mars.cta` [ÖNERİ, demodan] | Kor turuncu | `#FF7A3D` | Birincil buton zemini |
| `mars.cta.ink` [ÖNERİ, demodan] | Kömür kızılı | `#2A0800` | Mars buton yazısı |
| `mars.band` [ÖNERİ, demodan] | Öncü bandı | `#C4401F` | Roket gövde bandı, bayrak |

### 4.3 Liman (nötr) paleti [ÖNERİ, demodan türetildi]

| Token | Ad | Hex | Kullanım |
|---|---|---|---|
| `liman.bg` | Gece moru | `#120D2A` | Başlık, rota seçimi, taraf öncesi menüler |
| `liman.panel` | Mor panel | `#1A1538` | Panel |
| `liman.secondary` | Lavanta gri | `#A9A3CC` | İkincil metin |
| `liman.accent` | Liman moru | `#8F7BFF` | Vurgu, PUSULA (nötr) |
| `liman.text` | Ay ışığı | `#F4F1FF` | Ana metin |
| `liman.cta` | İkaz sarısı | `#FFD23F` | Birincil buton (FIRLAT) |
| `liman.cta.ink` | Kahve | `#2A1800` | Sarı buton yazısı |
| `liman.sky.top` / `.mid` / `.low` | Gündüz göğü | `#0F3D8A` / `#3D8FE6` / `#A6D6FF` | Kalkış gökyüzü gradyanı |
| `liman.ground` | Çimen | `#4D7A46` | Liman zemini |
| `liman.concrete` | Beton | `#2B2F38` | Rampa, pist |
| `liman.hazard` | İkaz sarısı | `#FFD23F` | Rampa şeridi (siyah `#1A1A1A` ile) |

### 4.4 Ortak oyun renkleri (iki tarafta aynı)

| Token | Hex | Anlam / kullanım |
|---|---|---|
| `ring.perfect` [KESİN rol] | `#4EE07A` | Halka yeşil dilimi, KUSURSUZ yazısı |
| `ring.good` [KESİN rol] | `#FFD23F` | Halka sarı dilimi, İYİ yazısı |
| `ring.late` [KESİN rol] | `#FF4B4B` | Halka kırmızı dilimi, GEÇ yazısı |
| `ring.track` | `#1D1A33` | Halkanın boş izi |
| `ring.outline` | `#05050F` | Halka dış konturu (her zeminde ayırır) |
| `ring.needle` | `#FFFFFF` | Dönen ibre + parıltı |
| `state.success` | `#4EE07A` | Sağlam ulaştı, olumlu değer (+coin) |
| `state.warning` | `#FF8A3D` | Yakıt az, itici ömrü son kullanım, ERKEN |
| `state.error` | `#FF5B5B` | Kayıp, patladı, yetersiz coin |
| `state.disabled.bg` | `#3A3F4A` | Kilitli/devre dışı buton zemini |
| `state.disabled.ink` | `#8C929C` | Kilitli/devre dışı yazı (her zaman kilit ikonu ile) |
| `coin.gold` | `#FFD23F` | Coin ana rengi, coin sayacı |
| `coin.light` | `#FFF3A8` | Coin parlaması |
| `coin.dark` | `#D98F0B` | Coin gölgesi |
| `coin.edge` | `#A8690A` | Coin kenarı |
| `ore.lunait` | `#5FD4FF` | Lunait (= `moon.accent`) |
| `ore.marsiyum` | `#FF3B2F` | Marsiyum (= `mars.accent`) |
| `rocket.hull.light` / `.mid` / `.shade` | `#FFFFFF` / `#E3E7EE` / `#7C8594` | Roket metal gövde gradyanı |
| `rocket.dark` | `#3A3F4A` | Kanatçık, nozul, bacak |
| `fx.flame.core` / `.mid` / `.outer` | `#FFFFE6` / `#FFBE3C` / `#FF5A1E` | Motor alevi katmanları |
| `fx.smoke.moon` / `fx.smoke.mars` | `#C8CDD7` / `#BE785A` | Duman ve toz |
| `fx.trail` | `#FFE08C` | Uzayda parlak iz |
| `space.deep` | `#02030A` | Uzay karanlığı |
| `caravan.signal` [ÖNERİ] | `#C7A6FF` | Kervansaray gizem ışığı (iki tarafa da ait değil) |

### 4.5 Bölge sıcaklık kuralları

- **Fırlatma:** Liman'da `liman.*` ile başlar; uzaya çıkınca (atmosfer bitince) arka plan ve bulutsu taraf rengine geçer. [KESİN]
- **Koloni ve menüler:** tarafın paleti. [KESİN]
- **Ay** hep soğuk (mavi-gri), sıcak renk yalnızca alev, coin ve pencere ışığında (`#FFE08A`).
- **Mars** hep sıcak (pas-turuncu), soğuk renk yalnızca sera ışığı ve halka yeşilinde.
- Ortak oyun renkleri (4.4) taraf paleti üstüne çizilir, asla taraf rengiyle değiştirilmez.

### 4.6 Kontrast notları (WCAG oranı, yaklaşık)

| Çift | Oran | Karar |
|---|---|---|
| `moon.text` / `moon.bg` | ~15.7:1 | Her boyutta serbest |
| `moon.text` / `moon.panel` | ~10:1 | Serbest |
| `moon.accent` / `moon.bg` | ~10:1 | Serbest |
| `moon.bg` / `moon.surface` (açık kart üstünde koyu yazı) | ~11:1 | Serbest |
| `mars.text` / `mars.bg` | ~16:1 | Serbest |
| `mars.text` / `mars.panel` | ~7.4:1 | Serbest |
| `mars.accent` / `mars.bg` | ~5:1 | Yalnızca büyük/kalın yazı (≥18 pt) |
| `mars.accent` / `mars.panel` | ~2.3:1 | **Yazı için YASAK**; yalnızca ikon + ışıma, koyu kontur ile |
| `state.disabled.ink` / `state.disabled.bg` | ~3:1 | Bilerek düşük; kilit ikonu zorunlu |

Kural: tüm HUD sayıları `ui.text.stroke` (koyu gölge: 0 3px 0 %55 siyah) ile çizilir; bu, bulutsu ve
alev üstünde okunurluğu garanti eder (demodaki `.stroke`).

### 4.7 Renk körlüğü için ikincil işaret (renk tek başına bilgi taşımaz)

| Anlam | Renk | İkincil işaret |
|---|---|---|
| Halka KUSURSUZ | `ring.perfect` | En kalın dilim + iki ucunda beyaz çentik; yazı "KUSURSUZ" + yıldız ikonu |
| Halka İYİ | `ring.good` | Normal kalınlık, düz; "İYİ" + onay ikonu |
| Halka GEÇ | `ring.late` | Çapraz tarama deseni; "GEÇ" + saat ikonu |
| Başarı / hata | yeşil / kırmızı | Onay / çarpı ikonu, "+" / "−" işareti |
| Lunait / Marsiyum | mavi / kırmızı | Kristal (sivri altıgen) / külçe (düz trapez) silueti |
| İtici ömrü | `state.warning` | 5 noktalı kullanım göstergesi (dolu/boş), sayı |
| Devre dışı | gri | Kilit ikonu + %50 doygunluk |

**Dikkat — Mars çakışması:** `mars.accent` (`#FF3B2F`) ile `ring.late` (`#FF4B4B`) neredeyse aynı.
Mars'ta halka, `ring.outline` konturu ve tarama deseniyle zeminden ayrılır; Mars uçuş bulutsusu
halkanın arkasında %40'tan opak olmaz. [ÖNERİ] Ayarlarda "Renk körü modu": `ring.perfect` → `#3D8BFF`,
`ring.late` → `#FF7A00` (desen ve ikonlar korunur).

---

## 5. Karakter Yönü (Character Design Direction)

Karakterler çoğunlukla **portre** (diyalog, PUSULA ipuçları, etkinlik ekranı) olarak görünür; oyun
kamerasında insan figürü yok, yalnızca küçük kolonist siluetleri (koloni ekranında pencere gölgeleri).

| Karakter | Arketip | Tek ayırt edici özellik (siluet) | Renk tokenları |
|---|---|---|---|
| Kaptan (oyuncu) | Kapsayıcı pilot | Yüzü yansıtan kask vizörü (cinsiyet/yaş belirsiz) | Taraf `*.accent` vizör yansıması |
| Defne Ural | Sakin, alaycı direktör | Tek taraflı kulaklık-mikrofon, kısa saç | `liman.accent`, `liman.cta` |
| Selin Ardıç | Hesapçı mühendis | Alına itilmiş koruyucu gözlük, cepli yelek | `moon.panel`, `moon.surface` |
| Tamar Kaya | Kararlı kurucu | Boyna sarılı toz atkısı, uzun ceket | `mars.panel`, `mars.secondary` |
| PUSULA | Kuru esprili YZ | Pusula-göz ikonu (demodaki `.pus`) | Taraf `*.accent` |
| Gölge Kanat (lider) | Karikatür rakip | Pelerin + büyük dron gözlüğü | `moon.band`, `moon.bg` |
| Kum Fırtınası (lider) | Karikatür rakip | Toz maskesi + dağınık saç | `mars.cta`, `mars.bg` |

- **Çizim:** büst, 3/4 açı, büyük göz, yumuşak gradyanlı düz vektör, kontursuz; arkada taraf rengi hale.
- **İfadeler:** her portre için en az 3: nötr, gülümseme, şaşkın (+ rakipler için "hah!" kendini beğenme).
- **Detay seviyesi:** portre 512 px'te tam detay; 96 px ikonda yalnızca siluet + ayırt edici özellik.

---

## 6. Çevre Dili (Environment Design Language)

Doku felsefesi: **stilize, yumuşak gradyanlı düz vektör** (demodaki çizimle uyumlu). PBR yok; küçük
mobil ekranda okunurluk ve küçük dosya boyutu için.

| Mekân | Mimari / şekil | Katmanlar (arkadan öne) | Hikaye anlatımı |
|---|---|---|---|
| **Liman** | Endüstriyel, kafes kule, sarı-siyah ikaz, toplama hangarları | `liman.sky.*` gradyan → uzak tepeler (`#4F86B8`) → deniz şeridi → çimen `liman.ground` → rampa `liman.concrete` | Kırık Gök sonrası onarılmış yamalar, ama umutlu: bayraklar, işçi araçları |
| **Ay krateri** | Kubbeler, altıgen paneller, krater kenarında güneş panelleri | `space.deep` → Mavi Dünya (ufukta) → uzak sırt `#2A3346` → orta sırt `#4A5263` → regolit zemin `#9AA1AB`→`#41454F` + krater halkaları | Düzenli sıralar, numaralı modüller, buz damıtıcı buharı |
| **Mars kanyonu** | Kaya duvarına oyulmuş evler, kalın kapılar, rüzgâr kuleleri | Gökyüzü `#1A0805`→`#C8643A` → iki küçük ay → uzak mesa `#6A2314` → orta mesa `mars.panel` → zemin `#C45A2C`→`#5A1D0E` + kayalar | Toz birikintisi, el yapımı tabelalar, çamaşır ipleri, savrulan toz parçacığı `mars.secondary` |
| **Uzay (uçuş)** | — | 1) yıldız katmanı 3 kat paralaks, 2) irtifayla beliren taraf bulutsusu (Ay mavi-camgöbeği / Mars kızıl-turuncu), 3) uzak gezegenler, 4) varışta büyüyen hedef gezegen | İrtifa ilerlemesi renk geçişiyle hissedilir |

**Obje yoğunluğu:** Koloni ekranında zemin hattının üst %35'i boş kalır (HUD ve gökyüzü için);
binalar alt %40'ta. Uçuşta roket çevresindeki %30 genişlik obje-siz tutulur (halka okunurluğu).

---

## 7. UI/HUD Görsel Yönü (UI/HUD Visual Direction)

Ekran yerleşimi ux-designer'ındır (`design/ux/`); burası görünüşü tanımlar. HUD tamamen ekran-uzayı
(diegetik değil), oyun içi yazılar (KUSURSUZ, +coin) dünya-uzayında uçar.

### 7.1 Paneller ve butonlar

| Öğe | Ay | Mars | Liman |
|---|---|---|---|
| Panel | `moon.panel` %88 opak, 1 px açık mavi kenar, hafif buzlu cam, köşede ince krater dokusu | `mars.panel` %90 opak, 2 px kenar, 4 köşe perçini, ince toz gren dokusu | `liman.panel`, 1 px lavanta kenar |
| Birincil buton | `moon.accent` zemin, `moon.cta.ink` yazı | `mars.cta` zemin, `mars.cta.ink` yazı | `liman.cta` zemin, `liman.cta.ink` yazı |
| İkincil buton | Şeffaf panel + `*.text` yazı + 1 px kenar | aynı | aynı |
| Rütbe rozeti | Altıgen (kristal) | Kalkan (beşgen) | Daire |

Buton hissi (demodaki): "tombul 3B" — alt gölge 4 px, basınca 2 px iner ve %98 ölçeklenir, 80 ms.

### 7.2 Tasarım tokenları

| Token | Değer |
|---|---|
| `radius.sm` / `.md` / `.lg` / `.pill` | 8 / 12 / 16 / 999 dp (ikon kutusu 8, buton 12–14, panel 16) |
| `elev.button` | 0 4 0 %35 siyah + iç üst ışık |
| `elev.panel` | 0 10 30 %35 siyah |
| `elev.modal` | Arka plan %55 siyah perde |
| `space.unit` | 4 dp ızgara (4, 8, 12, 16, 24, 32) |
| `focus.ring` | 3 dp beyaz dış çizgi, 2 dp boşluk (erişilebilirlik) |
| `ui.text.stroke` | 0 3 0 %55 siyah + 0 0 2 %80 siyah |

### 7.3 Yazı ölçeği [KESİN yazı tipleri]

| Rol | Yazı tipi | Ağırlık | Boyut (dp) |
|---|---|---|---|
| Ana skor / irtifa | Russo One | 400 | 56 |
| KUSURSUZ / İYİ / GEÇ | Russo One | 400 | 36 |
| Coin, maden sayaçları | Russo One | 400 | 20 |
| Başlık (ekran) | Baloo 2 | 800 | 28 |
| Alt başlık / buton | Baloo 2 | 800 | 18 |
| Gövde metni | Baloo 2 | 600 | 15 |
| Yardımcı / etiket | Baloo 2 | 600 | 12 (en küçük okunur boyut) |

Kural: Russo One yalnızca sayı ve kısa çağrılar; cümleler daima Baloo 2. Türkçe karakter (ğ, ş, İ, ı)
desteği ve yerelleştirmede %30 uzayan metin için butonlar sabit genişlik değil, iç boşluklu.

### 7.4 İkon stili

- 24 dp ızgara, 2 dp köşe yuvarlama, **dolgulu iki tonlu** (açık + gölge); yalnız çizgi ikon yok.
- Hepsi koyu konturlu gölge ile her zemin üstünde okunur.
- Taraf ikonları aynı siluet, farklı dolgu (`*.accent`). Ortak ikonlar (coin, ayarlar) sabit renk.

### 7.5 UI animasyon hissi

Hızlı ve zıplak: 120–200 ms, hafif taşmalı yumuşama. Sayılar yuvarlanarak sayar. Coin'ler kazanılan
noktadan sayaca yay çizerek uçar. Hata sallanması 3 kez, 6 dp.

### 7.6 Kararı verilen çatışma

Taraf estetiği (Mars'ın kızıl vurgusu) ile halka okunurluğu çakışıyor (bkz. 4.7). Karar: okunurluk
kazanır, halka renkleri sabit; Mars kendini zemin, panel ve bulutsu ile ifade eder.

---

## 8. Varlık Standartları (Asset Standards)

| Konu | Standart |
|---|---|
| Kaynak format | Vektör (SVG ya da kaynak çizim dosyası); katmanlar adlandırılmış |
| Dışa aktarım | PNG (saydam), @1x/@2x/@3x; arka plan katmanları WebP/PNG |
| Tasarım tuvali | 1080×1920 px (9:16), güvenli alan üst 120 px / alt 90 px (çentik ve gezinme) |
| Atlas | En fazla 2048×2048, kategori başına bir atlas (roket, bina, ikon, efekt) |
| Renk profili | sRGB; renk yalnızca 4. bölüm tokenlarından |
| Kare animasyonu | 12 kare/sn sprite ya da kemik/ara-kare; döngüler kusursuz bağlanır |

**Boyut kademeleri (@1x, dp):**

| Kategori | Boyut |
|---|---|
| UI ikonu | 24 / 48 |
| Ürün ikonu (Hangar, mağaza) | 96 |
| Roket modülü | genişlik 32, yükseklik modüle göre |
| Koloni binası | 128×128 (seviye-10 simge yapı 192×192) |
| Portre | 256 (diyalog), 96 (ikon) |
| Arka plan katmanı | 360×640 tekrar edebilir yatay şeritler |

**İsimlendirme:** `[kategori]_[ad]_[varyant]_[boyut].[uzantı]` — küçük harf, ASCII, Türkçe karakter
yok (ğ→g, ş→s, ı→i).

| Örnek | Açıklama |
|---|---|
| `rkt_serce_moon_base.png` | Serçe, Ay görünümü, temel |
| `bst_booster_wear3_md.png` | İtici, aşınma 3, orta boy |
| `bld_habitat_mars_t2_128.png` | Mars yaşam modülü, görsel kademe 2 |
| `ui_btn_primary_moon_pressed.png` | Ay birincil buton, basılı |
| `icon_ore_lunait_48.png` | Lunait ikonu |
| `vfx_smoke_puff_loop_small.png` | Duman döngüsü |
| `bg_moon_crater_mid.png` | Ay krater orta katman |

Ön ekler: `rkt` roket, `bst` itici, `stg` kademe, `bld` bina, `icon`, `ui`, `vfx`, `bg`, `char`
portre, `drn` dron, `prop` dekor.

Motor sınırları (poligon, doku belleği) motor seçilince (`/setup-engine`) eklenecek.

---

## 9. Referans Yönü (Reference Direction)

Referans **türler ve sanat akımları**; belirli bir oyunun görseli kopyalanmaz. [KESİN]

| Referans (tür/akım) | Alınacak | Kaçınılacak |
|---|---|---|
| Dikey mobil arcade roket oyunları (türün alışık düzeni) | Ekran düzeni: üstte büyük skor, rozet sol üst, coin sağ üst, roket yanında halka | Arka plan, ikon, rozet, roket tasarımı, renk düzeni; hepsi özgün |
| 1950–60'lar uzay çağı afiş sanatı / retrofütürizm | Düz renk blokları, gövde bantları, iyimser ton | Eski baskı dokusunu abartmak, soğuk savaş imgeleri |
| Anadolu kervansaray mimarisi | Kervansaray istasyonu için taç kapı kemeri, geometrik yıldız desenleri | Gerçek bir yapının birebir kopyası |
| Yumuşak gradyanlı düz vektör mobil illüstrasyon | Okunur siluet, kontursuz yumuşak gölge | Aşırı parlak "plastik" görünüm, çok fazla renk |
| Gezegen keşfi fotoğraflarının renkleri (regolit, kanyon) | Ay ve Mars zemin tonlarının doğallığı | Fotogerçekçilik |

---

## Açık sorular

1. **Liman nötr paleti** demodaki mor tonlardan türetildi (`liman.*`). Onaylıyor musun, yoksa Liman daha "Dünya mavisi" mi olsun?
2. **Mars kırmızısı ile halka kırmızısı** çok yakın (`#FF3B2F` / `#FF4B4B`). Kontur + desenle ayırmak yeterli mi, yoksa `ring.late`'i biraz turuncuya (`#FF6A3D`) mi kaydıralım?
3. **Coin altını ile halka sarısı** aynı renk (`#FFD23F`). Bilerek mi kalsın (tek "altın" dili), yoksa ayrılsın mı?
4. Demo GEÇ/ERKEN yazısını turuncu (`#FF8A3D`) gösteriyor; art bible halka kırmızısını öneriyor. Hangisi?
5. **Renk körü modu** ayarı olsun mu (4.7)?
6. Ek tonlar (`mars.cta`, `moon.band`, `mars.band`, `moon.cta.ink`) demodan alındı; kesinleştirelim mi?
7. Kaptan portresi kask vizörlü ve kimliksiz mi kalsın, yoksa oyuncu avatar seçebilsin mi? (Avatar seçimi oyun tasarımı kararıdır, game-designer ile birlikte.)
