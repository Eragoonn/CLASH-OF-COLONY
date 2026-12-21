# Obje Tasarım Kataloğu — CLASH OF COLONY

> **Durum**: Taslak v0.1
> **Tarih**: 2026-12-21
> **Sahip ajan**: art-director
> **Bağımlı dokümanlar**: `design/art/art-bible.md` (renk tokenları ve kurallar),
> `design/narrative/hikaye-taslagi-v0.1.md`, `production/design-brief-shared.md`,
> `prototypes/kademe-kaptani-concept/index.html` (demo v0.2 çizimleri),
> `design/gdd/economy.md` ve `design/gdd/progression.md` (açılış seviyeleri ve fiyatlar)

Renkler yalnızca token adıyla verilir (hex değerleri art bible 4. bölümde). **[KESİN]** = kullanıcı
kararı, **[ÖNERİ]** = onay bekliyor. Bu katalog görünüşü tanımlar; açılış seviyesi, fiyat ve istatistik
economy/progression dokümanlarındadır, burada yeni sayı uydurulmaz.

Genel kural: **Ay ve Mars görünümü = aynı siluet, farklı kaplama.** Ay: temiz beyaz metal, `moon.band`
bandı, Lunait mavisi ışıklar. Mars: hafif kirli krem metal, `mars.band` bandı, toz lekesi ve perçin.

---

## 1. Roketler

Roket = kapsül + kademe modülleri + en altta itici (demodaki yapı). Sınıf farkı siluetle okunur.

| Roket | Sınıf | Kademe [ÖNERİ] | Şekil / siluet | Ayırt edici detay |
|---|---|---|---|---|
| **Serçe** | Hafif, temel | 4 | Kısa, tombul gövde, yuvarlak kapsül, küçük üçgen kanatçıklar | Kapsülde tek büyük yuvarlak pencere |
| **Atmaca** | Orta | 5 | İnce, uzun, sivri kapsül, geriye yatık kanatçıklar | Burunda ok ucu, gövdede çift ince bant |
| **Kartal** | Ağır | 6 | Geniş gövde, iki yan yakıt tüpü, kalın kanatlar | Kapsülde kanat şeklinde çift pencere, yan tüplerde şerit |
| **Temel roket** [KESİN: patlasa da düşmez] | Serçe gövdesi | Serçe ile aynı | Serçe silueti | Liman sarı-siyah ikaz şeridi + kapsülde "yıldız" amblemi + yama/çıkartmalar: "emektar" ama sevimli |

**Renk tokenları:** gövde `rocket.hull.light/.mid/.shade`, kanatçık ve nozul `rocket.dark`, bant
`moon.band` / `mars.band`, pencere ışığı `moon.accent` / `mars.cta`.

**Ay ve Mars görünüm farkı:**

| Unsur | Ay | Mars |
|---|---|---|
| Gövde | Parlak beyaz, temiz | Krem-beyaz, alt yarıda `fx.smoke.mars` toz lekesi |
| Bant | `moon.band` düz bant | `mars.band` bant + perçin sırası |
| Kapsül | Altıgen desenli ısı kalkanı | Çizik ve yamalı ısı kalkanı |
| Amblem | Selen Birliği: hilal + kristal | Kızıl Öncüler: kanyon üstünde yükselen ok |

**Durumlar / animasyonlar:**

| Durum | Görsel |
|---|---|
| Rampada bekleme | Hafif buhar, kulede `state.error` ikaz lambası yanıp söner |
| Ateşleme (0,9 sn) | Duman bulutu büyür, artan sarsıntı (demo) |
| Uçuş | Üç katlı alev (`fx.flame.*`), irtifayla en fazla 10° sağa yatış |
| Kademe ayırma | Kısa itiş sıçraması, modül dönerek küçülür, kıvılcım |
| Süzülme / varış | Alev söner, hedef gezegen büyür |
| Patlama | Bkz. 9. bölüm — komik "puf", kapsül paraşütle uzaklaşır (kimse ölmez) |
| Hangar | Yavaş dönen 3/4 görünüm, yükseltme parçaları vurgulanır |

**Yükseltme görünümü [ÖNERİ, hikaye taslağındaki liste]:** motor = altın nozul halkası; yakıt tankı =
uzayan bant; ısı kalkanı = koyu seramik alt kapsül; kargo bölmesi = kapsül altında şişkin bölme.

---

## 2. Kademe modülleri

| Öğe | Tarif | Şekil | Renk | Durumlar |
|---|---|---|---|---|
| Kademe modülü | Kapsül ile itici arasındaki silindir | Yuvarlak köşeli kısa silindir, üstte ince gölge çizgisi | Gövde gradyanı + taraf bandı | Bağlı → ayrılınca dönerek düşer ve küçülür; KUSURSUZ ayırmada kısa `ring.perfect` parıltı |
| Ayırma halkası | Modüller arası ince ek yeri | 2 dp koyu çizgi | `rocket.dark` | Ayırma anında kıvılcım çıkar |

---

## 3. İticiler

| Öğe | Tarif | Şekil | Renk |
|---|---|---|---|
| **Temel itici** [KESİN: düşmez] | Roketin en altındaki uzun modül | Modülden %12 geniş, 2,3 kat uzun; yanlarda üçgen kanatçık, altta nozul | Gövde gradyanı, `liman.hazard` ikaz şeridi + yıldız amblemi |
| **Yükseltilmiş itici** | Satın alınan, yükseltilebilir | Aynı siluet + görünür yükseltme parçaları | Taraf bandı |

Yükseltme parçaları [ÖNERİ]: **iniş bacakları** (açılır üç bacak, demoda var), **ısı kalkanı**
(alt %20 koyu seramik), **yakıt tankı** (gövde uzar), **motor** (altın nozul).

**Aşınma göstergesi (5 kullanım) [KESİN: 5 kullanımlık]:**

| Kullanım | Sprite üstünde | UI'da |
|---|---|---|
| 0 (yeni) | Temiz, parlak | ●●●●● 5 dolu nokta |
| 1–2 | Nozul çevresinde hafif is | 4–3 dolu |
| 3 | Is + bir yama, bant soluk | 2 dolu |
| 4 | Daha çok yama, eğik kanatçık | 1 dolu, `state.warning` |
| 5 (son kullanım bitti) | Kurum kaplı, küçük ikaz lambası yanıp söner | 0 dolu, "Yenile / Sat" rozeti, `state.warning` + anahtar ikonu |

Temel itici de aşınma gösterir ama kilit yerine **yıldız** rozeti taşır (stoktan düşmez).

**İniş animasyonları:** iniş yanışı (kısa alev), bacaklar açılır, toz halkası (`fx.smoke.*`), başarılı
inişte pist ışıkları `ring.perfect` yanar; başarısız inişte devrilme + "puf" (9. bölüm).

---

## 4. Fırlatma rampası ve iniş pisti

| Öğe | Tarif | Şekil | Renk | Durumlar |
|---|---|---|---|---|
| Fırlatma rampası (Liman) | Beton platform + kafes kule | Geniş alçak dikdörtgen, sarı şerit çizgileri, sol yanda kafes kule | `liman.concrete`, `liman.hazard`, kule `#5C6270` (`moon.secondary` tonu), ikaz lambası `state.error` | Boşta lamba yanıp söner; ateşlemede kule kolu geri çekilir |
| Koloni rampası (Ay) | Krater kenarında rampa | Altıgen platform | `moon.secondary`, `moon.accent` kenar ışıkları | Aynı |
| Koloni rampası (Mars) | Kanyon tabanında rampa | Kalın taş-metal platform, perçinli | `mars.panel`, `mars.cta` ışıklar | Aynı, toz savrulur |
| İniş pisti | İticinin indiği hedef | Üç iç içe halka hedef + merkez yıldız (Liman amblemi) | Zemin `liman.concrete`; ideal bölge çizgileri `ring.perfect` | Boş → hedef aktif (ışıklar içe doğru akar) → başarılı (yeşil yanar, küçük konfeti) → kaza (geçici kurum lekesi) |

---

## 5. Koloni binaları (seviye 1–10)

Koloni seviyesi 1–10 [KESİN iskelet]. Binaların açılış seviyeleri progression dokümanındadır. Görsel
olarak her bina **4 görsel kademe** taşır [ÖNERİ]:

| Görsel kademe | Koloni seviyesi | Görünüm |
|---|---|---|
| T1 | 1–3 | Prefabrik, küçük, yamalı |
| T2 | 4–6 | Genişlemiş, ek modüller, daha çok ışık |
| T3 | 7–9 | Tamamlanmış, süslü, hareketli parçalar |
| T4 | 10 | Simge yapı: kendine özgü siluet, taraf rengi ışıması |

| İşlev | Ay adı [ÖNERİ] | Ay görünümü | Mars adı [ÖNERİ] | Mars görünümü | Animasyon |
|---|---|---|---|---|---|
| Yaşam modülü | Krater Kubbesi | Cam kubbe, meridyen çizgileri, sarı pencere ışığı (demodaki `dome`) | Kanyon Evi | Kaya duvara oyulmuş kapı-pencere sırası, yuvarlak kapı | Pencerelerde kolonist gölgeleri |
| Sera | Işık Serası | Aynalı yansıtıcılı cam tünel, içi yeşil | Kızıl Bahçe | Yarı gömülü sera, pembe-mor büyüme lambası | Yaprak sallanması, ışık nabzı |
| Maden kuyusu | Lunait Ocağı | Kule vinci, altında mavi parlayan kristal yatak | Marsiyum Kuyusu | Pistonlu sondaj, kızıl külçe yığını | Vinç/piston döngüsü, kristal/külçe çıkar |
| Enerji | Güneş Tarlası | Krater kenarında eğik paneller (demodaki `solar`) | Fırtına Türbini | Üç kanatlı rüzgâr kulesi (demodaki kule) | Panel parıltısı / türbin dönüşü |
| Su | Buz Damıtıcı | Silindir tank + buhar bacası | Nem Kulesi | İnce kule + toplayıcı ağ yelpazesi | Buhar / damla |
| Depo | Kristal Ambarı | Altıgen silo, yan pencereden mavi ışık | Külçe Mahzeni | Kanyona gömülü kalın kapılı mahzen | Dolulukla ışık artar (yağma hedefi) |
| Savunma (şiddetsiz) | Ayna Kalkanı | Dönen ayna diski: dronları kamaştırır | Toz Perdesi | Toz püskürtücü: dronları şaşırtan bulut | Etkinlikte aktif; dron gözü spiral çizer |
| Rampa / hangar | Selen Rampası | Bkz. 4. bölüm | Kanyon Rampası | Bkz. 4. bölüm | — |
| Komuta (PUSULA) | Gözlem Kulesi | İnce kule, üstte pusula-göz | Öncü Karargâhı | Bayraklı basık bina, çatıda pusula-göz | PUSULA gözü yanıp söner (ipucu varken) |

**Ortak bina durumları:** inşa ediliyor (iskele + vinç), yükseltilebilir (yukarı ok rozeti,
`state.success`), kilitli (`state.disabled.*` + kilit), üretim hazır (üstte zıplayan Lunait/Marsiyum
ikonu), etkinlikte saldırı altında (depo üstünde dron; insanlar ve konutlar hedef değil [KESİN antlaşma]).

---

## 6. Maden ikonları ve coin

| Öğe | Tarif | Şekil | Renk tokenları | Animasyon |
|---|---|---|---|---|
| **Lunait kristali** | Soluk mavi parlayan kristal (öneri lore) | 3 sivri altıgen prizmadan küme | `ore.lunait`, parlama `moon.text`, gölge `moon.band` | Yavaş nabız ışıması, toplanınca ışık kıvılcımı |
| **Marsiyum külçesi** | Koyu kızıl metal (öneri lore) | Düz trapez külçe, üstte çapraz parlama çizgisi | `ore.marsiyum`, gölge `mars.panel`, parlama `mars.secondary` | Metalik parlama süpürmesi |
| **Coin** | Liman parası | Daire, kabartma kenar, ortada stilize roket + yıldız | `coin.gold`, `coin.light`, `coin.dark`, `coin.edge` | 6 karelik dönüş; kazanınca sayaca yay çizerek uçar |

Renk körlüğü: kristal (sivri) ve külçe (düz) siluetleri renkten bağımsız ayrılır.

---

## 7. Kervansaray istasyonu

| Unsur | Tarif |
|---|---|
| Hikaye | Kırık Gök öncesi, yapımcısı kayıp otomatik yük istasyonu; haftada bir geçer [KESİN] |
| Şekil | Dev, yavaş dönen halka + merkezde taç kapı kemeri (Anadolu kervansaray motifi) + halkaya asılı kargo konteynerleri |
| Malzeme | Eski fildişi paneller, pirinç-bakır süslemeler, geometrik yıldız desenli kaplama |
| Renkler | Panel `#D8D2C8` (demodaki açık bej), süs `coin.dark`, gizem ışığı `caravan.signal`; iki tarafın rengi yalnızca kendi kargo konteynerlerinde |
| Durumlar | Uzakta (küçük, sönük) → yaklaşıyor (geri sayım, ışık artar) → geçişte (kapı açık, iki tarafın depoları görünür) → Sinyal (sezon kancası: merkez ışık nabız atar, desen parlar) |

---

## 8. Yağma dronları (insansız, sevimli) [Önerilen varsayım, onay bekliyor: insansız dron yağması]

| Dron | Taraf | Şekil | Renk | Animasyon |
|---|---|---|---|---|
| **Gölge Kanat dronu** | Ay | Yuvarlak gövde, iki yan pervane, büyük tek göz lensi, mıknatıslı kanca | `moon.band` gövde, `moon.bg` gölge, göz `moon.accent` | Süzülme, kanca uzatır, kristal kapınca "yaşasın" zıplaması |
| **Kum Fırtınası dronu** | Mars | Kutu gövde, dört küçük pervane, toz maskeli yüz, vakum hortumu | `mars.cta` gövde, `mars.bg` gölge, göz `mars.secondary` | Sallanarak uçar, hortumla külçe emer, toz hapşırığı |

Savunma tepkisi: Ayna Kalkanı'nda gözü spiral çizip geri döner; Toz Perdesi'nde öksürür ve rotasını
kaybeder. Yakalanan dron "utanmış" ifadeyle geri çekilir. Hiçbir dron insanlara/konutlara yönelmez.

---

## 9. Efektler (komik, şiddetsiz)

| Efekt | Şekil | Renk | Not |
|---|---|---|---|
| Duman / toz | Yuvarlak "puf" bulutçukları, büyüyüp solar | `fx.smoke.moon` / `fx.smoke.mars` | Uzayda duman yok (demo) |
| Alev | Üç katlı damla (dış, orta, çekirdek) | `fx.flame.outer/.mid/.core` | Hafif titreşim |
| Kıvılcım | Kısa çizgi + küçük yıldızlar | `fx.flame.mid`, `ring.needle` | Kademe ayırmada |
| İz | Hıza bağlı uzayan ince parlak çizgi | `fx.trail` | Uzayda |
| Not parıltısı | Halka not renginde parlar + kısa ekran flaşı | `ring.*`, `ring.needle` | KUSURSUZ'da en güçlü |
| **Patlama** | Büyük yuvarlak is bulutu + yıldız kıvılcımlar + zıplayan cıvata/somun + kapsül paraşütle süzülür | `fx.smoke.*`, `fx.flame.mid`, `coin.dark` | Ateş topu yok, kırmızı-siyah yok; sonunda kurum yüzlü küçük bir "dumanlı halka" |
| Coin yağmuru | Coin'ler zıplayıp sayaca uçar | `coin.*` | Sefer sonu |
| Konfeti | Taraf renklerinde küçük kâğıtlar | `*.accent`, `coin.gold` | Başarılı iniş, seviye atlama |

---

## 10. Yapay zeka görsel üretimi için prompt önerileri (İngilizce)

Ortak ek (her prompta eklenir): *"flat vector game art, soft gradients, no outlines, rounded chunky
shapes, mobile game asset, transparent background, centered, family friendly"*.

| Obje | Prompt |
|---|---|
| Serçe (Ay) | Short chubby cartoon rocket with round capsule and big round window, white hull with blue band, small triangular fins, clean lunar style |
| Serçe (Mars) | Short chubby cartoon rocket, cream hull with rust-red band and rivets, dust stains on lower half, small triangular fins |
| Atmaca | Slim tall cartoon rocket with pointed arrow nose, swept-back fins, double thin stripes, sleek and agile |
| Kartal | Wide heavy cartoon rocket with two side fuel tubes, thick wings, twin wing-shaped windows, powerful and sturdy |
| Temel roket | Small veteran cartoon rocket with yellow-black hazard stripe, star emblem, cute patches and stickers, lovable and battered |
| İtici | Tall cartoon rocket booster with triangular side fins, landing legs extended, nozzle at bottom, hazard stripe |
| İtici aşınma seti | Five-step wear sheet of the same cartoon booster, from shiny new to soot-covered with patches and blinking warning light |
| Fırlatma rampası | Cartoon concrete launch pad with yellow hazard stripes and lattice tower with blinking red light, side view |
| İniş pisti | Top-angled cartoon landing target with three concentric rings and center star, green guide lights |
| Krater Kubbesi | Cartoon glass dome habitat on grey lunar regolith, meridian lines, warm yellow windows, Earth on horizon |
| Kanyon Evi | Cartoon homes carved into red canyon wall, round doors and windows, dusty, cozy warm lights |
| Lunait Ocağı | Cartoon mining crane over glowing pale-blue crystal bed on the Moon |
| Marsiyum Kuyusu | Cartoon piston drill rig with stack of deep red metal ingots, red Martian ground |
| Lunait | Cluster of three pale-blue glowing hexagonal crystals, game resource icon |
| Marsiyum | Deep red metal ingot, trapezoid shape, diagonal shine, game resource icon |
| Coin | Gold game coin with embossed stylized rocket and star, thick rim |
| Kervansaray | Huge ancient ring-shaped space station with ornate Anatolian caravanserai arch gate, ivory panels, brass ornaments, geometric star patterns, faint lilac glow |
| Gölge Kanat dronu | Cute round flying drone with two side propellers, big single eye lens, magnetic hook, navy blue |
| Kum Fırtınası dronu | Cute boxy flying drone with four small propellers, dust mask face, vacuum hose, orange |
| Patlama | Comic cartoon puff explosion, big round soot cloud, star sparks, bouncing bolts and nuts, small parachute capsule, no fire, non-violent |

Uyarı: üretilen görseller yalnızca konsept; final varlıklar art bible tokenlarıyla yeniden renklendirilir.
Promptlara hiçbir oyunun ya da sanatçının adı yazılmaz.

---

## Açık sorular

1. **Bina adları** (Krater Kubbesi, Kanyon Evi, Ayna Kalkanı, Toz Perdesi vb.) uygun mu? Narrative ile birlikte onaylanmalı.
2. **4 görsel kademe** (T1–T4) yeterli mi, yoksa her koloni seviyesinde bina görünümü değişsin mi? (10 seviye × 9 bina × 2 taraf = çok fazla çizim.)
3. Patlamada **kapsülün paraşütle kaçması** tonu güçlendiriyor; uygun mu?
4. **Temel roket ve temel itici** "emektar, yamalı, yıldız amblemli" görünsün mü, yoksa sıradan Serçe gibi mi?
5. **Savunma binası** yalnızca Kervansaray yağmasına mı bağlı? (Oyun tasarımı kararı; görsel buna göre etkinlik dışında pasif kalır.)
6. Kervansaray'ın **Anadolu kervansarayı motifi** küresel pazar için doğru mu, yoksa daha nötr bir uzay mimarisi mi?
7. Yapay zeka ile görsel üretimi konsept aşamasında kullanılacak mı? Kullanılacaksa hangi araçla ve lisans koşulları kim tarafından kontrol edilecek?
