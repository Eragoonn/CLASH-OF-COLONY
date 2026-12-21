# Fırlatma ve İtici İnişi (Launch and Landing)

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** game-designer
> **Kategori:** Oynanış (Core) · **Öncelik:** MVP
> **Bağımlı dokümanlar:** `design/gdd/game-concept.md`, `design/gdd/game-pillars.md`,
> `design/gdd/economy.md`, `design/gdd/progression.md`, `design/gdd/difficulty-curve.md`,
> `design/ux/hud.md`, `design/art/art-bible.md`
> **Kaynak:** `prototypes/kademe-kaptani-concept/index.html` (demo v0.2) — sayılar koddan okundu.

**Etiketler:** **[DEMO]** = demoda çalışan değer · **[ÖNERİ]** = onay bekleyen yeni değer/kural ·
**[KESİN]** = kullanıcının kesin kararı.

---

## 1. Genel Bakış (Overview)

Her sefer iki ardışık beceri anından oluşur. **Fırlatma:** roket N kademelidir (Serçe 4, Atmaca 5,
Kartal 6). Her kademede roketin yanındaki **kademe halkası** dolar; oyuncu dolan çubuk renkli
dilimdeyken ekrana dokunarak kademeyi ayırır. Not (KUSURSUZ / İYİ / GEÇ / ERKEN) itiş katkısı
üretir; toplam itiş eşiği geçerse roket yörüngeye girer ve kargo ulaşır, geçmezse ya da halka
dokunulmadan dolarsa roket patlar. **İtici inişi:** ilk ayrılan modül her zaman iticidir; fırlatma
bittikten sonra itici piste düşerken tek bir iniş halkası açılır, oyuncu tek dokunuşla iniş
yanışını ateşler. İyi zamanlama iticiyi kurtarır (1 kullanım düşer), kötü zamanlama iticiyi
patlatır ve stoktan düşürür. **Ay ve Mars'ta, iki sefer yönünde de kurallar ve sayılar birebir
aynıdır [KESİN];** yalnızca görsel sahne değişir.

## 2. Oyuncu Fantezisi (Player Fantasy)

"Liman'ın en soğukkanlı Kaptanı benim: koca roketi tek parmakla, kademe kademe göğe dikiyorum ve
iticimi piste kuş gibi kondurup bir sonraki sefere saklıyorum."

| MDA estetiği | Nasıl hissedilir |
|---|---|
| **Challenge (birincil)** | Daralan ve hızlanan halkada ritim tutturmak; Kartal'ın son kademesi gerçek bir sınav |
| **Sensation** | Ateşleme sarsıntısı, kademe ayrılırken hız sıçraması, kıvılcım, halkanın not renginde parlaması |
| **Fantasy** | Roket kıtlığı olan bir dünyada her iticiyi kurtaran usta pilot |
| **Submission (ikincil)** | Kısa, tekrar edilebilir, 15–25 sn'lik seanslar; "bir sefer daha" |

SDT: **Yeterlilik** — not yazısı 0,5 sn içinde neden başarılı/başarısız olunduğunu söyler.
**Özerklik** — hangi roket/itici ile, hangi yükle, hangi yöne uçulacağı oyuncunun seçimi.

Bağlı sütunlar: **Her Dokunuş Bir Karar**, **Kurtar ve Büyüt**, **Gülümseten Kayıp**
(`game-pillars.md`).

## 3. Ayrıntılı Tasarım (Detailed Design)

### 3.1 Sefer başlatma ön koşulları [DEMO]

| Kontrol | Başarısızsa |
|---|---|
| Seçili itici temel değil ve `kullanım ≥ 5` | Fırlatma engellenir: "İticinin ömrü doldu. Hangar'da yenile ya da sat." |
| Koloni→Dünya ve yüklenecek maden `< 1` | Engellenir: "Gönderecek maden yok." |
| `coin < yakıt + malzeme maliyeti` | Engellenir: "Yetersiz coin" |

Onaylanınca yakıt (ve Dünya→Koloni'de malzeme bedeli) **hemen** düşülür, maden yüklenir. Bu
ödemeler sonuç ne olursa olsun geri verilmez [KESİN].

### 3.2 Fırlatma durum makinesi [DEMO]

| Durum | Süre | Giriş | Çıkış |
|---|---|---|---|
| `ready` | sınırsız | Sefer onayı | Dokunuş → `ignite` |
| `ignite` | 0,9 sn | — | Otomatik → `burn` (kademe 1) |
| `burn` | `dur_i` | Halka 0'dan dolar | Dokunuş → not → `gap`/`coast`; çubuk 1'e ulaşırsa → **roket patlar** |
| `gap` | 0,5 sn | Kademe ayrıldı | Otomatik → sonraki `burn`. Bu sürede dokunuşlar yok sayılır |
| `coast` | 1,1 sn | Son kademe ayrıldı | İtiş eşiği kontrolü → `arrive` ya da `fall` |
| `arrive` | 2,6 sn | Eşik geçildi | Varış sahnesi → `post` → iniş |
| `fall` | ~1,8 sn | Eşik geçilmedi | Roket geri düşer, patlar → `post` → iniş |
| `post` | 0,6–1,8 sn | — | İtici ayrılmışsa → İniş; ayrılmamışsa → Sonuç |

### 3.3 Kademe halkası kuralları [DEMO]

1. Halka saat 12'den başlayıp saat yönünde dolar; ilerleme `bar ∈ [0,1]`.
2. Her kademede iki dilim rastgele yerleşir: **sarı (İYİ)** dilim `[a, b]`, içinde **yeşil
   (KUSURSUZ)** dilim `[pa, pb]`. `b`'den 1'e kadar **kırmızı (GEÇ)** bölge çizilir. `a`'dan
   önceki boş bölge **ERKEN**dir.
3. Dilimler her zaman halkanın ikinci yarısında başlar (`a ≥ 0,5`) ve `b ≤ 0,92`'dir; yani her
   kademede en az %8'lik bir kırmızı tampon vardır.
4. Kademe başına **tek dokunuş** sayılır. Dokunuş anındaki `bar` notu belirler (§4.3).
5. Dokunulmadan `bar = 1` olursa roket **anında patlar**. Bu 1. kademede olursa itici henüz
   ayrılmadığı için **itici de kaybolur**, iniş aşaması oynanmaz.
6. Halka renkleri iki tarafta aynıdır: yeşil KUSURSUZ, sarı İYİ, kırmızı GEÇ [KESİN].
7. İlk ayrılan modül (kademe 1) her zaman iticidir; sonrakiler sıradan kademedir.

### 3.4 İtici inişi kuralları [DEMO]

1. Fırlatma sonucu ne olursa olsun, itici ayrıldıysa iniş oynanır (roket patlasa bile:
   "İtici hâlâ havada, onu kurtar!").
2. İniş halkası 4,4 sn'de dolar; dilimler **sabit** konumdadır (rastgele değil).
3. Tek dokunuş hakkı vardır:

| Not | Sonuç |
|---|---|
| KUSURSUZ | Yumuşak iniş ("KUSURSUZ İNİŞ"); itici kurtarılır |
| İYİ | Sert ama sağlam iniş; itici kurtarılır (görsel olarak pistte hafif kayık durur) |
| ERKEN | Yanış 0,9 sn sürer, yakıt biter, itici serbest düşer → **patlar** |
| GEÇ | Yanış yetişmez → **patlar** |
| Dokunuş yok | Pistte → **patlar** ("Hiç ateşlemedin") |

4. İniş yeri: Koloni→Dünya seferinde itici kolonideki piste, Dünya→Koloni seferinde Liman'a iner.
   Kurallar ve sayılar aynıdır.

### 3.5 Sonuç kuralları

| Olay | Roket | Yük ve yakıt | İtici |
|---|---|---|---|
| Sefer başarılı | Stokta kalır | Koloni→Dünya: `yük × 10` coin [KESİN]; Dünya→Koloni: malzeme + kolonist koloniye | — |
| Roket patladı / yörüngeye ulaşamadı | Stoktan düşer; **temel roket düşmez** [KESİN] | Kaybolur [KESİN] | — |
| İtici kurtarıldı | — | — | `kullanım + 1`; 5'e ulaşınca Hangar'da yenile/sat [KESİN] |
| İtici patladı | — | — | Stoktan düşer; **temel itici düşmez** [KESİN] |

- Temel itici demoda **ömür sınırsızdır** (kullanım sayılmaz) [DEMO]. Brief'teki "her itici 5
  kullanımlık" kuralının istisnası olarak korunur — **Önerilen varsayım, onay bekliyor.**
- Seçili roket/itici kaybolunca seçim otomatik olarak son rokete / temel iticiye döner [DEMO].
- Dünya→Koloni'de koloniye katkı: `gelişim = yük × 3`, `kolonist = max(1, round(yük / 5))`
  [DEMO; sahibi `progression.md`].

### 3.6 Ay = Mars garantisi [KESİN]

Kodda taraf (`side`) yalnızca sahne çizimini, renkleri ve metinleri seçer; halka, iniş, itiş
eşiği, ödeme ve kayıp hesaplarına girmez. Üretimde bu bir **test edilebilir kural** olarak
korunur (§8, AC-09).

## 4. Formüller (Formulas)

### 4.1 Halka süresi [DEMO]

`dur_i = max(DUR_MIN, DUR_0 − DUR_STEP × i)` — `i` = 0'dan başlayan kademe sırası.
`DUR_0 = 2,6 sn`, `DUR_STEP = 0,17 sn`, `DUR_MIN = 1,5 sn`.

### 4.2 Dilim genişlikleri ve konumu [DEMO]

```
gw_i = max(GW_MIN, GW_0 − GW_STEP × i) + GW_MOTOR × motor
pw_i = max(PW_MIN, PW_0 − PW_STEP × i) + PW_MOTOR × motor
a    = 0,5 + U(0,1) × (0,92 − gw_i − 0,5)        b  = a + gw_i
pa   = a + U(0,1) × (gw_i − pw_i)                pb = pa + pw_i
```
`GW_0 = 0,24`, `GW_STEP = 0,022`, `GW_MIN = 0,10`, `GW_MOTOR = 0,015`;
`PW_0 = 0,085`, `PW_STEP = 0,008`, `PW_MIN = 0,04`, `PW_MOTOR = 0,008`; `motor ∈ {0..3}`.

**Zaman penceresi (motor 0):** `pencere = genişlik × dur_i`

| Kademe (i+1) | dur (sn) | İYİ dilimi (sarı dahil) | KUSURSUZ penceresi | Kim görür |
|---|---|---|---|---|
| 1 | 2,60 | 0,240 → 624 ms | 0,085 → 221 ms | Hepsi |
| 2 | 2,43 | 0,218 → 530 ms | 0,077 → 187 ms | Hepsi |
| 3 | 2,26 | 0,196 → 443 ms | 0,069 → 156 ms | Hepsi |
| 4 | 2,09 | 0,174 → 364 ms | 0,061 → 127 ms | Hepsi |
| 5 | 1,92 | 0,152 → 292 ms | 0,053 → 102 ms | Atmaca, Kartal |
| 6 | 1,75 | 0,130 → 228 ms | 0,045 → 79 ms | Kartal |

Motor 3 ile 6. kademe: İYİ 0,175 → 306 ms, KUSURSUZ 0,069 → 121 ms.
Not: 6 kademede alt sınırlara (`DUR_MIN`, `GW_MIN`, `PW_MIN`) hiç ulaşılmaz; sınırlar ancak
7+ kademeli bir roket eklenirse devreye girer.

### 4.3 Not ve itiş katkısı [DEMO]

| Not | Koşul | `KICK` | Seri (combo) | Taban puan |
|---|---|---|---|---|
| KUSURSUZ | `pa ≤ bar ≤ pb` | 1,00 | +1 | 250 |
| İYİ | `a ≤ bar ≤ b` (yeşil dışı) | 0,80 | +1 | 120 |
| GEÇ | `bar > b` | 0,45 | 0'a döner | 30 |
| ERKEN | `bar < a` | 0,30 | 0'a döner | 30 |
| Dokunuş yok | `bar = 1` | — | — | Roket patlar |

### 4.4 Yörünge eşiği [DEMO]

`Başarı ⇔ Σ KICK ≥ ESIK × N`, `ESIK = 0,6`.

İYİ (0,8) + GEÇ (0,45) karışımında gereken en az yeşil/sarı dokunuş `k ≥ 0,4286 × N`:

| Roket | N | Eşik | En az İYİ/KUSURSUZ (geri kalanı GEÇ) | Geri kalanı ERKEN ise |
|---|---|---|---|---|
| Serçe | 4 | 2,4 | 2 | 3 |
| Atmaca | 5 | 3,0 | 3 | 3 |
| Kartal | 6 | 3,6 | 3 | 4 |

Örnek: Serçe, notlar İYİ-GEÇ-İYİ-GEÇ → 0,8+0,45+0,8+0,45 = 2,5 ≥ 2,4 → başarılı.

### 4.5 Puan ve deneyim [DEMO; deneyim tablosunun sahibi `progression.md`]

```
puan_kademe = TABAN(not) × (1 + 0,1 × seri)      (seri, KUSURSUZ/İYİ'de artırıldıktan sonra)
XP = round(Σ puan / 20) + (başarılı ? 25 : 5) + (itici kurtarıldı ? 15 : 0)
```
Örnek: Serçe, 4 KUSURSUZ → 250 × (1,1+1,2+1,3+1,4) = 1250 puan → XP = 63 + 25 + 15 = **103**.
Demodaki rütbe tablosu (5 rütbe) geçicidir; 1–30 rütbe iskeleti `progression.md`'de.

### 4.6 İniş halkası [DEMO]

```
DUR_LAND = 4,4 sn
a  = 0,64 − 0,015 × motor     b  = 0,90 + 0,010 × motor
pa = 0,75 − 0,010 × motor     pb = 0,85 + 0,010 × motor
```
Motor 0: İYİ dilimi 0,26 → **1144 ms**, KUSURSUZ 0,10 → **440 ms**. İtici düşüş konumu
`y = üst + (pist − üst) × p^1,35` (zaman doğrusal, görüntü hızlanan düşüş).

**Gözlem:** iniş, fırlatmanın 1. kademesinden ~2 kat daha geniş ve dilim konumu sabit; birkaç
denemede ezberlenir. Bkz. §5 E-08 ve §7 öneri düğmeleri.

### 4.7 Sefer ekonomisi (yalnızca bağlantı; sayıların sahibi `economy.md`)

```
Koloni→Dünya net = yük × 10 − yakıt          (başarılı)   |  −yakıt − yükün değeri − roket (başarısız)
Dünya→Koloni net = −yakıt − yük × 5           (her durumda; karşılığında gelişim)
```
Örnek (Serçe, kargo 15, yakıt 30): başarı +120 coin; başarısızlık −30 coin, 15 maden (150 coin
değer) ve roket (temel değilse 250 coin) kaybı.

## 5. Uç Durumlar (Edge Cases)

| # | Durum | Davranış |
|---|---|---|
| E-01 | 1. kademede halka dokunulmadan doldu | Roket ve itici birlikte kaybolur, iniş yok. Temel olanlar stokta kalır [DEMO] |
| E-02 | Roket 2.+ kademede patladı | İtici zaten ayrıldı; iniş oynanır, itici kurtarılabilir [DEMO] |
| E-03 | Çift dokunuş / parmak titremesi | Ayırma sonrası 0,5 sn `gap` boyunca dokunuşlar yok sayılır [DEMO] |
| E-04 | `ignite` sırasında dokunuş | Yok sayılır [DEMO] |
| E-05 | Halka başlar başlamaz dokunma (spam) | ERKEN (0,3), seri sıfırlanır; tek başına eşiği asla geçmez (0,3 < 0,6) [DEMO] |
| E-06 | Hep GEÇ'e basmak ("güvenli" strateji) | 0,45 < 0,6 → her zaman başarısız. Dejenere strateji yok [DEMO] |
| E-07 | Uygulama arka plana atıldı (telefon çaldı) | **[ÖNERİ]** `burn` duraklar, dönüşte 3-2-1 geri sayımla devam eder. Demoda duraklatma yok; çubuk zamanla dolmaya devam eder (dt 50 ms ile sınırlı) |
| E-08 | İnişin ezberlenmesi | **[ÖNERİ]** İniş dilimleri `±0,04` rastgele kaydırılır (motor genişlemesi korunur) |
| E-09 | Temel itici ile tüm seferler | Hiç kayıp riski yok ama kullanım sınırı da yok. Bilinçli güvenlik ağı; yeni iticiler ileride kargo/yakıt bonusu ile ayrışmalı (`progression.md`) |
| E-10 | Tek roket temel, patladı | Roket stokta kalır, oyuncu hiçbir zaman oyun dışı kalmaz [KESİN] |
| E-11 | Ömrü dolmuş itici seçili | Fırlatma engellenir; seçim döngüsü ömrü dolanları atlar [DEMO] |
| E-12 | Koloni→Dünya, madenin kargodan az | Yük = `min(kargo, maden)` [DEMO] |
| E-13 | Yarım kalan sefer (uygulama kapandı) | **[ÖNERİ]** Ödemeler alındığı için sefer sunucuda "başarısız, roket korunur" olarak kapanır; itici korunur, kullanım düşmez. Kasıtlı kapatma hile değil, ödenen yakıt kaybolur |
| E-14 | Kare hızı düşük cihaz | **[ÖNERİ]** Not, dokunuş olayının zaman damgasıyla hesaplanır (kare anıyla değil); halka ilerlemesi gerçek zamana bağlıdır |
| E-15 | 7+ kademeli roket eklenirse | §4.2 alt sınırları devreye girer; KUSURSUZ penceresi en az `0,04 × 1,5 sn = 60 ms` |

## 6. Bağımlılıklar (Dependencies)

| Sistem | Yön | Sözleşme |
|---|---|---|
| Ekonomi (`economy.md`) | ← girdi / → çıktı | Yakıt, malzeme fiyatı, maden fiyatı (10), roket/itici fiyatlarını verir; bu sistem sonuçta coin ödemesi ve stok değişikliğini bildirir |
| Hangar / Envanter (Yazılmadı) | ↔ | Seçili roket (model, kademe, kargo, temel mi), seçili itici (kullanım, temel mi) verir; kayıp/kullanım güncellemesini alır |
| İlerleme (`progression.md`) | → | Sefer puanı, başarı, iniş sonucu → XP; motor/kargo yükseltme seviyeleri ← |
| Zorluk eğrisi (`difficulty-curve.md`) | ← | Kademe sayısı açılışları, halka sabitlerinin hedef bantları |
| Koloni (Yazılmadı) | → | Dünya→Koloni başarısında gelişim ve kolonist |
| Kervansaray Yağması (`caravanserai-raid.md`) | → | Aynı halka bileşenini dron uçuşu için yeniden kullanır |
| HUD (`design/ux/hud.md`) | → | Kademe x/N, seri, irtifa, not yazısı, halka konumu |
| Art bible (`design/art/art-bible.md`) | → | Halka renkleri, not renkleri, sahne paletleri |

## 7. Ayar Düğmeleri (Tuning Knobs)

Tümü dış veri dosyasında tutulur (motor seçilince yeri belirlenir).

| Düğme | Değer | Güvenli aralık | Tür | Gerekçe |
|---|---|---|---|---|
| `DUR_0` | 2,6 sn [DEMO] | 2,0–3,5 | Feel | Mobil tempo; kayıttaki 3–4 sn'ye yaklaştırılabilir |
| `DUR_STEP` | 0,17 [DEMO] | 0,10–0,25 | Curve | Kademe ilerledikçe hızlanma |
| `DUR_MIN` | 1,5 [DEMO] | 1,2–2,0 | Curve | Okunabilirlik tabanı |
| `GW_0 / GW_STEP / GW_MIN` | 0,24 / 0,022 / 0,10 [DEMO] | 0,18–0,30 / 0,01–0,03 / 0,08–0,14 | Curve | İYİ penceresi 600 → 230 ms |
| `PW_0 / PW_STEP / PW_MIN` | 0,085 / 0,008 / 0,04 [DEMO] | 0,06–0,12 / 0,004–0,012 / 0,03–0,06 | Curve | KUSURSUZ 220 → 80 ms (ustalık tavanı) |
| `GW_MOTOR / PW_MOTOR` | 0,015 / 0,008 [DEMO] | 0,01–0,03 / 0,004–0,015 | Curve | Yükseltme hissedilir ama beceriyi silmez |
| `ZONE_START_MIN / ZONE_END_MAX` | 0,5 / 0,92 [DEMO] | 0,4–0,6 / 0,88–0,95 | Feel | Kırmızı tampon |
| `KICK` (K/İ/G/E) | 1 / 0,8 / 0,45 / 0,3 [DEMO] | — | Curve | Eşik tablosu (§4.4) bunlara bağlı |
| `ESIK` | 0,6 [DEMO] | 0,5–0,7 | Gate | Başarı oranının ana düğmesi |
| `GAP` | 0,5 sn [DEMO] | 0,3–0,8 | Feel | Çift dokunuş koruması |
| `IGNITE` | 0,9 sn [DEMO] | 0,6–1,2 | Feel | Bekleyiş gerilimi |
| `DUR_LAND` | 4,4 sn [DEMO] | 3,0–5,0 | Feel | İniş süresi |
| İniş dilimleri `a/b/pa/pb` | 0,64/0,90/0,75/0,85 [DEMO] | — | Curve | Şu an fırlatmadan kolay |
| `LAND_JITTER` | 0 [DEMO] → 0,04 [ÖNERİ] | 0–0,06 | Feel | Ezberi kırar (E-08) |
| Puan tabanı (K/İ/G-E) | 250/120/30 [DEMO] | — | Curve | Sıralama ve XP |
| `COMBO_STEP` | 0,1 [DEMO] | 0,05–0,2 | Curve | Seri ödülü |
| `MOTOR_MAX` | 3 [DEMO] | 3–5 | Gate | Bkz. `progression.md` |

**Yükseltme bağlantıları [ÖNERİ]:** Motor = fırlatma + iniş dilimleri genişler (demoda var).
Yakıt tankı = ERKEN iniş yanışı 0,9 → 1,3 sn; `a − 0,03` içindeki ERKEN, İYİ sayılır.
İniş bacakları = `b + 0,03` içindeki GEÇ, "sert iniş" sayılır (itici kurtulur). Isı kalkanı =
`DUR_LAND` +0,4 sn/seviye. Kargo bölmesi = `kargo × (1 + 0,2 × seviye)` [DEMO].

**Erişilebilirlik [ÖNERİ]:** "Geniş halka" yardım seçeneği `GW` ve `PW` ×1,25; yağma ve
sıralamada kullanılmaz ya da işaretlenir.

## 8. Kabul Kriterleri (Acceptance Criteria)

**İşlevsel (otomatik test edilebilir)**

| # | Kriter |
|---|---|
| AC-01 | `motor=0` için i=0..5 kademe pencereleri §4.2 tablosuyla ±1 ms eşleşir |
| AC-02 | Her üretilen dilimde `0,5 ≤ a`, `b ≤ 0,92`, `a ≤ pa`, `pb ≤ b` (10 000 rastgele tohumla) |
| AC-03 | `grade()` sınır değerlerinde: `bar = pa` → KUSURSUZ, `bar = b` → İYİ, `bar = b + ε` → GEÇ, `bar = a − ε` → ERKEN |
| AC-04 | Serçe: İYİ-GEÇ-İYİ-GEÇ başarılı; İYİ-GEÇ-GEÇ-GEÇ başarısız; Kartal: 3 İYİ + 3 GEÇ başarılı |
| AC-05 | 1. kademede `bar = 1` → roket ve itici kaybı, iniş durumu hiç açılmaz |
| AC-06 | Temel roket/itici hiçbir sonuçta stoktan düşmez; temel olmayanlar düşer |
| AC-07 | Kurtarılan itici `kullanım + 1`; `kullanım = 5` iken fırlatma engellenir |
| AC-08 | Yakıt ve malzeme bedeli, roket patlasa da geri verilmez |
| AC-09 | Aynı tohum ve aynı dokunuş zamanlarıyla Ay ve Mars seferleri aynı not, puan, coin ve stok sonucunu verir |
| AC-10 | `gap` içinde gelen dokunuş kademe atlatmaz |
| AC-11 | Not, dokunuş zaman damgasından hesaplanır; 30 fps ve 60 fps'te aynı girdi aynı notu verir |

**Deneyimsel (oyun testiyle)**

| # | Kriter | Hedef |
|---|---|---|
| PX-01 | Yeni oyuncu ilk 3 Serçe seferinin en az 2'sinde yörüngeye çıkar | ≥ %70 oyuncu |
| PX-02 | Oyuncu notun nedenini (erken/geç) sorulduğunda doğru söyler | ≥ %80 |
| PX-03 | Kartal'ın 6. kademesi "zor ama adil" bulunur | Anket ort. ≥ 3,5/5 |
| PX-04 | Patlama sonrası "tekrar dene" oranı | ≥ %60 aynı oturumda yeniden fırlatır |
| PX-05 | İniş, 10 seferden sonra hâlâ dikkat istiyor mu | Kurtarma oranı %95'in altında (değilse E-08 uygula) |

## Açık Sorular

1. **ERKEN notu:** Demoda 4. not var (turuncu "ERKEN"). Halka renkleri kararında yalnızca 3 renk
   geçiyor. ERKEN ayrı not olarak kalsın mı, yoksa GEÇ ile birleşip "KAÇTI" mı olsun?
2. **Halka temposu:** Demo 2,6 sn → 1,75 sn. Daha sakin bir tempo (3–4 sn) istenir mi?
3. **İniş zorluğu:** İniş şu an kolay ve sabit konumlu. Rastgele kaydırma (E-08) eklensin mi?
4. **Temel itici ömrü:** Sınırsız (demo) mı kalsın, yoksa o da 5 kullanımda ücretsiz yenilensin mi?
5. **Yarıda kapatma (E-13):** Ödenen yakıt kaybolsun, roket korunsun önerisi uygun mu?
