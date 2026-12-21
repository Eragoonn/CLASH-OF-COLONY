# Kervansaray Yağması (Caravanserai Raid)

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** game-designer
> **Kategori:** Oynanış / Sosyal (Feature) · **Öncelik:** Alpha
> **Bağımlı dokümanlar:** `design/gdd/launch-and-landing.md`, `design/gdd/economy.md`,
> `design/gdd/progression.md`, `design/gdd/game-pillars.md`, `design/narrative/hikaye-taslagi-v0.1.md`,
> `design/ux/screens.md`

**Etiketler:** **[KESİN]** kullanıcı kararı · **[ÖNERİ]** onay bekliyor ·
**[VARSAYIM]** "Önerilen varsayım, onay bekliyor" (brif açık soruları).
Ödül ve kayıp oranlarının tamamı **[ÖNERİ]**dir; nihai sayıların sahibi `economy.md`.

---

## 1. Genel Bakış (Overview)

Haftada bir, eski yük istasyonu Kervansaray iki koloninin ikmal hatlarının kesişiminden geçer
ve birkaç saatliğine karşı tarafın depoları erişilebilir olur. Kaptan rütbesi 8'den itibaren
oyuncu geçişten önce **Açık Sinyal** (katıl: saldırabilir ve saldırıya uğrayabilir) ya da
**Sessiz Sinyal** (dokunulmaz ama ödül yok) seçer. Açık Sinyal'deki oyuncu, karşı taraftaki Açık
Sinyal'li oyuncuların depolarına **insansız dron** gönderir. Dron uçuşu çekirdek beceriyi
yeniden kullanır: 3 kademeli kısa bir halka + tek dokunuşluk **kenetlenme**. Yağma eşzamansızdır
(savunan çevrimiçi olmak zorunda değil), kimse zarar görmez, yalnızca maden el değiştirir.
Kayıplar sınırlıdır ve risk almadan ödül alınamaz.

## 2. Oyuncu Fantezisi (Player Fantasy)

"Haftanın en heyecanlı üç saati: Gölge Kanat'ın / Kum Fırtınası'nın dronlarını rakip depoya
kenetliyorum, ganimeti kapıp kaçıyorum ve PUSULA'nın rakibe bıraktığım nota güldüğünü duyuyorum."

| MDA estetiği | Karşılığı |
|---|---|
| **Challenge (birincil)** | Daha hızlı, daha dar halka; savunması güçlü depolar |
| **Fellowship / rekabet** | Taraf (Ay vs Mars) toplamı Konsey bonusunu belirler; "takımım için oynuyorum" |
| **Fantasy** | Antlaşma sınırları içinde şakacı korsanlık |
| **Expression** | Açık mı Sessiz mi; kimi hedefleyeceğim; ne kadar risk alacağım |

SDT: **Özerklik** — katılım tamamen isteğe bağlı [KESİN]. **Yeterlilik** — halka becerisi
burada da ödül belirler. **Bağlılık** — taraf kimliği, rakip filo karakterleri.
Bağlı sütunlar: **Rekabet Davetle Gelir**, **Her Dokunuş Bir Karar**, **Gülümseten Kayıp**.

## 3. Ayrıntılı Tasarım (Detailed Design)

### 3.1 Takvim [ÖNERİ]

| Aşama | Zaman (sunucu bölgesi saati) | Ne olur |
|---|---|---|
| Sinyal penceresi | Pazartesi 00:00 → Pazar 19:00 | Oyuncu Açık/Sessiz seçer, istediği kadar değiştirebilir |
| Kilit | Pazar 19:00 | Sinyal kilitlenir, Açık oyuncuların depo anlık görüntüsü alınır, emanet oluşur |
| Geçiş | Pazar 20:00 → 23:00 (3 saat) | Dron yağmaları yapılır |
| Kapanış | Pazar 23:00 | Emanet kalanları sahiplerine döner, taraf sonucu hesaplanır, rapor gönderilir |
| Konsey bonusu | Pazartesi 00:00 → Pazar 23:00 | Kazanan tarafın Açık katılımcılarına bonus |

Demo geri sayımı "Pazar 20:00"ı kullanıyor; bu korunur.

### 3.2 Katılım kuralları

1. Açılış: **Kaptan rütbesi 8** [brif iskeleti]. Altındaki oyuncular otomatik Sessiz.
2. Varsayılan sinyal: **Sessiz** [ÖNERİ] (demoda varsayılan Açık; barışçıl oyuncu kazara
   kaybetmesin diye değiştirilir).
3. İlk katılım haftası: **Çaylak Kalkanı** — oyuncu saldırabilir, ama kendisinden alınan
   maden 0'dır [ÖNERİ]. Rakibe NPC depo gösterilmez, oyuncu hedef havuzuna girmez.
4. Sessiz oyuncu: hedef olamaz, saldıramaz, Konsey bonusu almaz, hiçbir şey kaybetmez [KESİN].
5. Taraf yalnızca karşı tarafa saldırır (Ay → Mars, Mars → Ay). Aynı taraf yağmalanamaz.

### 3.3 Depo, koruma ve emanet [ÖNERİ]

- **Korunan depo (`KORUMA`)**: madenin bu kısmı hiçbir zaman yağmalanamaz.
- **Emanet (`E`)**: kilit anında `maden − KORUMA` kadar maden "Kervansaray emanetine" alınır.
  Geçiş boyunca emanetteki maden harcanamaz, rokete yüklenemez; yağmalar yalnızca emanetten
  alınır. Kapanışta kalan emanet sahibine döner.
- Emanet, "geçiş sırasında madeni harcayıp kaybı atlatma" açığını kapatır ve depo asla
  eksiye düşmez.
- Koloni→Dünya seferleri geçiş sırasında korunan depodaki madenle yapılmaya devam eder.

### 3.4 Dron yağması akışı

| Adım | Kural |
|---|---|
| 1. Hedef seçimi | Oyuncuya 3 hedef kartı gösterilir (§3.5). Kartta: rakip adı, koloni seviyesi, savunma seviyesi, emanet büyüklüğü (Az/Orta/Bol), olası ganimet aralığı. 1 kez ücretsiz yenileme [ÖNERİ] |
| 2. Fırlatma | Dron 3 kademeli halka uçar. Kurallar `launch-and-landing.md` §3.3 ile aynı; sabitler §4.2'de |
| 3. Eşik | `Σ KICK ≥ 0,6 × 3 = 1,8` değilse dron rotadan sapar, **eli boş döner** (dron kaybolmaz) |
| 4. Kenetlenme | Tek dokunuşluk halka (iniş halkasıyla aynı mantık, daha dar). KUSURSUZ / İYİ → yağma başarılı; ERKEN / GEÇ / yok → eli boş döner |
| 5. Ganimet | §4.3 formülü; hedefin emanetinden düşülür, saldırganın deposuna eklenir |
| 6. Not | PUSULA şakacı notu rakibe bırakılır (önceden yazılmış listeden seçilir; serbest metin yok) |

- **Hak:** geçiş başına **3 yağma** [ÖNERİ]. Başarısız yağma da hak tüketir.
- **Maliyet:** dron yakıtı **20 coin / yağma** [ÖNERİ] (küçük sink; `economy.md` onaylar).
- **Dron kaybı yok:** dronlar envanter nesnesi değildir; başarısızlık yalnızca yakıt ve hak
  harcatır. Ton ve "çift ceza" önlemi için [ÖNERİ].

### 3.5 Eşleşme [ÖNERİ]

1. Hedef havuzu: karşı taraftan, Açık Sinyal'li, Çaylak Kalkanı olmayan, emaneti > 0 oyuncular.
2. Bant: `|Kaptan rütbesi farkı| ≤ 3` ve `|koloni seviyesi farkı| ≤ 1`. Havuz 3'ten azsa bant
   adım adım genişler (±5 / ±2), yine yetmezse **NPC depo** (Ay oyuncusu için Kum Fırtınası
   deposu, Mars oyuncusu için Gölge Kanat deposu).
3. Hedef başına geçiş içinde en fazla **3 kez** yağmalanma (`MAX_HIT`).
4. Aynı saldırgan aynı hedefe geçiş başına **1 kez**; aynı çift 4 haftada en fazla 2 kez.
5. Öncelik: daha az yağmalanmış hedefler önce gösterilir (yük dağılımı).

### 3.6 Savunma

- Savunan çevrimiçi olmak zorunda değildir (eşzamansız).
- **Savunma** koloni yükseltmesi (koloni sistemi, Yazılmadı) saldırganın kenetlenme halkasındaki
  İYİ dilimini daraltır (§4.2) [ÖNERİ].
- **Savunma ödülü:** saldırgan başarısız olursa savunana Kervansaray'dan **+3 maden** (geçiş başına
  en fazla 15) [ÖNERİ]. Yeni maden üretir (faucet); `economy.md` sınırlar.

### 3.7 Taraf sonucu ve Konsey bonusu [ÖNERİ]

- Her taraf için `Skor = Σ başarılı yağma ganimeti (maden)` ÷ o tarafın Açık katılımcı sayısı
  (kalabalık taraf avantajını nötrler).
- Kazanan tarafın **o hafta Açık Sinyal veren** oyuncularına bir hafta boyunca **yakıt ücretinde
  %10 indirim**. Sessiz oyuncular almaz (bedava binme önlenir). Kaybeden tarafa küçük teselli
  yok; ganimet zaten bireysel ödüldür.
- Hikaye: Konsey, sonucu "bir sonraki haftanın fırlatma bonusu" olarak işler.

### 3.8 Rapor ve bildirimler

Kapanışta her Açık oyuncuya rapor: kazanılan ganimet, kaybedilen maden, savunma ödülü, taraf
sonucu, rakiplerin bıraktığı notlar. Bildirim tonu şakacı, suçlayıcı değil:
*"Gölge Kanat deponda {miktar} {maden_adı} buldu ve bir not bıraktı: Teşekkürler komşu!"*

## 4. Formüller (Formulas)

### 4.1 Koruma ve emanet [ÖNERİ]

> **Tutarlılık notu (21 Ara 2026):** `economy.md` §3.8/7 haftalık yağma kaybına üst tavan koyar:
> depodaki madenin en fazla %10'u ve en fazla 2 saatlik üretim. Bu dokümandaki emanet + `MAX_HIT`
> hesabı (en kötü durumda emanetin %27'si) bu tavanı aşabilir; iki doküman çelişirse **ekonomi tavanı
> geçerlidir**. Nihai değer kullanıcı onayıyla ikisinden birinde birleştirilecek.

```
KORUMA = KORUMA_TABAN + KORUMA_SV × koloni_sv        (40 + 20 × koloni_sv)
E0     = max(0, maden_kilit − KORUMA)
```
| Değişken | Anlam | Aralık |
|---|---|---|
| `koloni_sv` | Koloni seviyesi (brif iskeleti) | 1–10 |
| `maden_kilit` | Kilit anındaki maden | 0–∞ |

Örnek: koloni sv 3, 250 maden → KORUMA 100, E0 = 150.

### 4.2 Dron halkası ve kenetlenme [ÖNERİ]

Fırlatma halkası formülleri (`launch-and-landing.md` §4.1–4.2) aynen kullanılır, yalnızca
başlangıç kademesi kaydırılır: dron kademeleri `i = 2, 3, 4` (Serçe'nin 3.–5. kademe zorluğu).
`motor` yükseltmesi **uygulanmaz** (yağmada yükseltme avantajını sınırlar).

```
Kenetlenme: DUR_DOCK = 3,0 sn
a  = 0,66 + 0,01 × savunma_sv     b  = 0,88 − 0,01 × savunma_sv
pa = 0,74                         pb = 0,80
savunma_sv ∈ {0..5}  → İYİ dilimi 0,22 (660 ms) → 0,12 (360 ms); KUSURSUZ sabit 0,06 (180 ms)
LAND_JITTER (±0,04) kenetlenmede her zaman açık
```

### 4.3 Ganimet [ÖNERİ]

```
R      = clamp(Σ KICK / 3, 0, 1)                      (eşik: R ≥ 0,6)
D      = 1,0 (KUSURSUZ kenetlenme) | 0,7 (İYİ)
ganimet = floor(E_kalan × PAY × R × D)
ganimet = min(ganimet, TEMINAT_kalan, TAVAN_kalan)
```
| Değişken | Anlam | Değer |
|---|---|---|
| `E_kalan` | Hedefin o anki emaneti | — |
| `PAY` | Yağma başına alınan pay | 0,10 |
| `TEMINAT` | Saldırganın geçiş başına toplam ganimet sınırı = `max(30, E0_kendi)` | Risk almadan ödül yok |
| `TAVAN` | Geçiş başına mutlak sınır = `100 × koloni_sv_kendi` | Uç değer koruması |

Örnek: hedef E=150; saldırgan 3 KUSURSUZ (R=1) + KUSURSUZ kenetlenme → floor(150 × 0,1) = **15
maden (150 coin)**. İYİ-İYİ-GEÇ (R = 2,05/3 = 0,683) + İYİ kenetlenme → floor(150 × 0,1 × 0,683 ×
0,7) = **7 maden**.

### 4.4 Savunanın en kötü kaybı

`maks_kayıp = E0 × (1 − (1 − PAY)^MAX_HIT) = E0 × (1 − 0,9³) = %27,1 × E0`

Örnek: E0 = 150 → en fazla 40 maden kaybı; korunan 100 + kalan 110 maden asla tehlikeye girmez.
Toplam madene göre: 250 madenin en fazla %16'sı.

### 4.5 Açık Sinyal beklenen değeri (yaklaşık, kontrol için)

```
BD ≈ 3 × p_başarı × 0,1 × Ē_hedef × R̄ × D̄  −  HIT̄ × 0,1 × E0  −  3 × 20 coin/10  +  bonus
```
Ortalama oyuncu (p_başarı 0,7, R̄ 0,85, D̄ 0,85, hedef ve kendi emaneti eşit, ortalama 2 kez
yağmalanma): kazanç ≈ 0,152 E, kayıp ≈ 0,19 E, yakıt 6 maden → **ortalama oyuncu için hafif
negatif; Konsey bonusu ve savunma ödülü ile yaklaşık sıfır; usta oyuncu için pozitif.** Bu,
"Açık zorunlu değil, ama becerikliye değer" hedefini karşılar. Doğrulama `economy.md`'de.

## 5. Uç Durumlar (Edge Cases)

| # | Durum | Davranış |
|---|---|---|
| E-01 | Boş depoyla Açık Sinyal (risksiz ödül avı) | `TEMINAT = max(30, E0)`: emaneti 0 olan geçiş başına en fazla 30 maden alabilir; savunma ödülü almak için hedef havuzunda olması gerekir, emanet 0 ise havuza girmez → savunma ödülü de yok |
| E-02 | Geçiş başlamadan madeni satıp Sessiz'e geçmek | Serbest ve meşru; Sessiz zaten ödülsüz. Sinyal 19:00'da kilitlendiği için geçiş içinde değiştirilemez |
| E-03 | Geçiş sırasında maden harcayarak kaybı atlatmak | Emanet harcanamaz (§3.3) |
| E-04 | Çoklu hesapla kendine maden besleme (alt hesap) | Rütbe 8 şartı, rütbe/seviye bandı, aynı çift 4 haftada 2 kez, TEMINAT ve TAVAN; ayrıca aynı cihaz/ödeme kimliğinden hesaplar birbirini hedef alamaz [ÖNERİ] |
| E-05 | Taraf dengesizliği (ör. Ay 3 kat kalabalık) | Bant genişler, sonra NPC depo. Taraf skoru katılımcı başına hesaplanır |
| E-06 | NPC depo ganimeti | NPC emaneti `= saldırganın E0`'ı, ganimet aynı formül; yeni maden üretir, geçiş başına NPC'den en fazla 1 başarılı yağma [ÖNERİ] |
| E-07 | Hedef, yağma sürerken başka biri tarafından vuruldu | Ganimet, kenetlenme anındaki `E_kalan` ile hesaplanır; `MAX_HIT` sunucuda kilitle kontrol edilir; 4. vuruş "Depo boşaltılmış, Kervansaray kapıyı kapattı" ile hak iade edilir |
| E-08 | Yağma sırasında bağlantı koptu / uygulama kapandı | Dron eli boş döner, **hak ve yakıt iade edilir** (geçiş başına 1 kez) [ÖNERİ]; tekrarında iade yok |
| E-09 | Geçişin son saniyesinde başlayan yağma | 23:00'da başlamış uçuşlar 60 sn ek süreyle tamamlanır |
| E-10 | Çaylak Kalkanlı oyuncu | Saldırabilir, hedef olamaz, savunma ödülü almaz |
| E-11 | Saldırganın kendi madeni KORUMA altında | E0 = 0 → TEMINAT 30; yine de katılabilir |
| E-12 | Hile ile mükemmel zamanlama (otomatik dokunma) | Dokunuş zaman damgaları sunucuya gönderilir; insan dışı tutarlılık (ör. 30 ardışık dokunuşta sapma < 5 ms) işaretlenir, yağma sonuçları incelemeye alınır [ÖNERİ] |
| E-13 | Saat dilimi farkı | Geçiş bölge sunucusu saatine göredir; oyuncu farklı bölgedeki rakiplerle eşleşmez [ÖNERİ] |
| E-14 | "Geniş halka" erişilebilirlik yardımı | Yağmada kapalı ya da açıksa `R` en fazla 0,9 [ÖNERİ] |

**Dejenere strateji taraması (Sirlin):** "Hep Sessiz" güvenli ama ödülsüz — meşru tercih.
"Hep Açık + boş depo" TEMINAT ile kısıtlı. "Hedef seçiminde hep en zayıf" — rütbe/seviye bandı ve
"az vurulan önce" önceliği ile dengelenir. Tek baskın seçenek bulunmadı.

## 6. Bağımlılıklar (Dependencies)

| Sistem | Yön | Sözleşme |
|---|---|---|
| Fırlatma ve İniş (`launch-and-landing.md`) | ← | Halka bileşeni, `grade()`, `KICK`, eşik mantığı; bu doküman dron sabitlerini verir |
| Ekonomi (`economy.md`) | ↔ | Maden stoku, coin; dron yakıtı (sink), savunma ödülü ve NPC ganimeti (faucet), Konsey bonusu (yakıt indirimi) |
| İlerleme (`progression.md`) | ← / → | Rütbe 8 açılışı; yağma başına XP [ÖNERİ: başarılı 20, başarısız 5] |
| Koloni (Yazılmadı) | ← | Koloni seviyesi (KORUMA, bant), Savunma yükseltme seviyesi |
| Çevrimiçi altyapı / eşleşme (Yazılmadı) | ↔ | Anlık görüntü, emanet, kilitli `MAX_HIT`, takvim, rapor, hile tespiti |
| Bildirimler (Yazılmadı) | → | Kilit hatırlatması, geçiş başladı, rapor |
| Anlatı (`design/narrative/*`) | ← | Gölge Kanat / Kum Fırtınası, PUSULA not listesi |
| UX (`design/ux/screens.md`) | → | Sinyal düğmesi, hedef kartları, rapor ekranı |

## 7. Ayar Düğmeleri (Tuning Knobs)

| Düğme | Öneri | Güvenli aralık | Tür | Etkisi |
|---|---|---|---|---|
| `UNLOCK_RANK` | 8 [brif] | 5–12 | Gate | Kimin katılabildiği |
| `PASS_DURATION` | 3 saat | 2–6 | Gate | Erişim kolaylığı |
| `SIGNAL_LOCK_BEFORE` | 1 saat | 0,5–24 | Gate | Son dakika sinyal oyunları |
| `RAIDS_PER_PASS` | 3 | 2–5 | Gate | Haftalık oturum uzunluğu |
| `RAID_FUEL` | 20 coin | 0–50 | Curve | Sink |
| `KORUMA_TABAN / KORUMA_SV` | 40 / 20 | 20–100 / 10–40 | Curve | Barışçıl oyuncu güvenliği |
| `PAY` | 0,10 | 0,05–0,15 | Curve | Ganimet büyüklüğü |
| `MAX_HIT` | 3 | 2–5 | Gate | Savunanın en kötü kaybı |
| `TEMINAT_MIN` | 30 | 10–60 | Curve | Boş depolu katılımın değeri |
| `TAVAN_SV` | 100 | 50–200 | Curve | Mutlak ganimet sınırı |
| Dron kademe başlangıcı `i` | 2 | 1–3 | Curve | Dron halkası zorluğu |
| `DUR_DOCK` | 3,0 sn | 2,5–4,0 | Feel | Kenetlenme süresi |
| Kenetlenme `a/b/pa/pb` | 0,66/0,88/0,74/0,80 | — | Curve | Kenetlenme zorluğu |
| `SAVUNMA_DARALMA` | 0,01/sv (her iki uç) | 0,005–0,02 | Curve | Savunma yükseltmesinin değeri |
| `D` (K/İ kenetlenme) | 1,0 / 0,7 | — | Curve | Beceri primi |
| `DEFENSE_REWARD / CAP` | 3 / 15 maden | 0–5 / 0–25 | Curve | Faucet |
| `COUNCIL_BONUS` | %10 yakıt indirimi | %5–15 | Curve | Açık katılım teşviki |

## 8. Kabul Kriterleri (Acceptance Criteria)

**İşlevsel**

| # | Kriter |
|---|---|
| AC-01 | Rütbe < 8 oyuncu sinyal değiştiremez ve hedef havuzunda görünmez |
| AC-02 | Sessiz oyuncunun maden ve coin değeri geçiş öncesi ve sonrası aynıdır (kendi seferleri hariç) |
| AC-03 | 19:00 sonrası sinyal değişimi reddedilir |
| AC-04 | Emanet geçiş boyunca harcanamaz; kapanışta `E0 − Σ kayıp` sahibine döner |
| AC-05 | Hiçbir hedef bir geçişte 3'ten fazla başarılı yağmalanmaz (eşzamanlı 10 saldırı testinde de) |
| AC-06 | Ganimet §4.3 örnekleriyle birebir eşleşir (15 ve 7 maden) |
| AC-07 | Bir saldırganın geçiş toplam ganimeti `min(TEMINAT, TAVAN)`'ı aşmaz |
| AC-08 | Aynı taraftan hedef asla önerilmez; aynı saldırgana aynı hedef bir geçişte ikinci kez önerilmez |
| AC-09 | Dron başarısızlığında envanterden hiçbir roket/itici düşmez |
| AC-10 | Çaylak Kalkanı haftasında oyuncudan alınan maden 0'dır |
| AC-11 | Ay ve Mars saldırganları için dron halkası sabitleri ve ganimet formülü aynıdır |

**Deneyimsel (oyun testi / telemetri)**

| # | Kriter | Hedef |
|---|---|---|
| PX-01 | Uygun oyuncular arasında Açık Sinyal oranı | %35–65 (çok düşükse ödül, çok yüksekse zorunluluk hissi var) |
| PX-02 | Yağmalanan oyuncunun sonraki hafta oyuna dönme oranı | Yağmalanmayanla fark ≤ 5 puan |
| PX-03 | Açık oyuncuların ortalama net madeni | −%5 ile +%10 arasında (§4.5) |
| PX-04 | "Kayıp bildirimi beni kızdırdı" anket oranı | ≤ %20 |
| PX-05 | Bir yağma akışının süresi (hedef seçimi → rapor) | 30–60 sn |

## Açık Sorular

1. **Yağmanın sertliği:** İnsansız dron / kargo yağması, kimse zarar görmez — [VARSAYIM].
2. **Varsayılan sinyal:** Sessiz (öneri) mi, demodaki gibi Açık mı?
3. **Saat:** Herkes için tek saat mi (ör. UTC), bölge sunucusu saati mi? Pazar 20:00 kalsın mı?
4. **Konsey bonusu:** Yakıt indirimi mi, satış primi mi, kozmetik mi? (Ekonomi etkisi farklı.)
5. **İntikam / karşı yağma:** Yağmalayana aynı geçişte geri dönme hakkı istenir mi?
   (Kapsamı ve kızgınlığı artırır; öneri: v1'de yok.)
6. **Para kazanma:** Yağmada hiçbir satın alınabilir avantaj olmaması önerilir (anti-sütun).
   Onaylıyor musun?
