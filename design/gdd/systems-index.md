# Sistem Dizini (Systems Index): CLASH OF COLONY

> **Durum:** Taslak v0.1 · **Tarih:** 2026-12-21 · **Sahip ajan:** game-designer
> **Kaynak konsept:** `design/gdd/game-concept.md` · **Sütunlar:** `design/gdd/game-pillars.md`
> **Bağımlı dokümanlar:** bu dizindeki tüm GDD'ler

---

## Genel Bakış (Overview)

Oyunun mekanik kapsamı üç halkadan oluşur: **(1) sefer** — kademe halkası ve itici inişi
(çekirdek beceri), **(2) koloni ekonomisi** — maden, coin, roket/itici stoğu, koloni gelişimi,
**(3) haftalık etkinlik** — Kervansaray yağması. Her sistem bir döngüye bağlıdır (bkz.
`game-concept.md` Çekirdek Döngü). Motor seçilmediği için teknik altyapı sistemleri (kayıt,
sunucu) yalnızca sözleşme düzeyinde listelenir.

**Durum anahtarı:** *Bu pakette (Taslak v0.1)* = 21 Ara 2026 tasarım paketinde yazıldı/yazılıyor ·
*Yazılmadı* = GDD yok · *(çıkarım)* = konseptte açıkça yok, tasarımcı çıkarımı.

## Sistemler Listesi (Systems Enumeration)

| # | Sistem | Katman | Kategori | Öncelik | Durum | Doküman | Bağımlı olduğu |
|---|---|---|---|---|---|---|---|
| 1 | Ekonomi (coin, maden, fiyatlar, sink/faucet) | Foundation | Economy | MVP | Bu pakette (Taslak v0.1) | `design/gdd/economy.md` | — |
| 2 | Taraf ve rota seçimi | Foundation | Core | MVP | Yazılmadı | — | — |
| 3 | Kayıt / profil (çıkarım) | Foundation | Persistence | MVP | Yazılmadı | — | — |
| 4 | Fırlatma ve İtici İnişi | Core | Gameplay | MVP | Bu pakette (Taslak v0.1) | `design/gdd/launch-and-landing.md` | 1, 5 |
| 5 | Hangar / Envanter (roket, itici, ömür, temel araçlar) | Core | Economy | MVP | Yazılmadı | — | 1 |
| 6 | Sefer yönetimi (iki yönlü sefer, yük, yakıt) | Core | Gameplay | MVP | Yazılmadı (kuralları şimdilik #4 ve #1'de) | — | 1, 4, 5 |
| 7 | Maden kuyusu / üretim | Core | Economy | MVP | Yazılmadı | — | 1, 9 |
| 8 | İlerleme (Kaptan rütbesi 1–30, açılışlar, yükseltmeler) | Feature | Progression | MVP | Bu pakette (Taslak v0.1) | `design/gdd/progression.md` | 1, 4 |
| 9 | Koloni gelişimi (seviye 1–10, kolonist, yapılar) | Feature | Progression | MVP | Yazılmadı | — | 1, 6, 8 |
| 10 | Zorluk eğrisi | Feature | Gameplay | MVP | Bu pakette (Taslak v0.1) | `design/gdd/difficulty-curve.md` | 4, 8 |
| 11 | Roket/itici yükseltmeleri (motor, yakıt tankı, ısı kalkanı, iniş bacakları, kargo) | Feature | Progression | Vertical Slice | Yazılmadı (bağlantılar #4 §7'de öneri) | — | 4, 5, 8 |
| 12 | Kervansaray Yağması | Feature | Gameplay | Alpha | Bu pakette (Taslak v0.1) | `design/gdd/caravanserai-raid.md` | 1, 4, 8, 9, 13 |
| 13 | Çevrimiçi altyapı / eşleşme / hile tespiti (çıkarım) | Feature | Meta | Alpha | Yazılmadı | — | 3 |
| 14 | Sıralama / en iyi skor | Feature | Meta | Alpha | Yazılmadı | — | 4, 13 |
| 15 | Görevler / günlük hedefler (çıkarım) | Feature | Progression | Alpha | Yazılmadı | — | 6, 8 |
| 16 | Hikaye ve anlatı akışı | Presentation | Narrative | Vertical Slice | Bu pakette (Taslak v0.1) | `design/narrative/*` | 2, 9, 12 |
| 17 | PUSULA diyalog / bildirim metinleri | Presentation | Narrative | MVP | Bu pakette (Taslak v0.1) | `design/narrative/*` | 4, 12 |
| 18 | Sanat yönü (paletler, halka renkleri, obje stili) | Presentation | UI | MVP | Bu pakette (Taslak v0.1) | `design/art/art-bible.md` | 2 |
| 19 | HUD (fırlatma ekranı) | Presentation | UI | MVP | Bu pakette (Taslak v0.1) | `design/ux/hud.md` | 4, 18 |
| 20 | Ekranlar (koloni, Hangar, Kervansaray, sonuç, menüler) | Presentation | UI | MVP | Bu pakette (Taslak v0.1) | `design/ux/screens.md` | 5, 9, 12, 18 |
| 21 | Ses ve müzik | Presentation | Audio | Vertical Slice | Yazılmadı | — | 4, 18 |
| 22 | Onboarding / öğretici | Polish | Meta | MVP | Yazılmadı | — | 4, 19 |
| 23 | Bildirimler (kuyu, Kervansaray) | Polish | Meta | Alpha | Yazılmadı | — | 7, 12 |
| 24 | Erişilebilirlik (geniş halka, renk körlüğü) | Polish | Meta | Vertical Slice | Yazılmadı (`design/accessibility-requirements.md`) | — | 4, 18 |
| 25 | Analitik / telemetri | Polish | Meta | Alpha | Yazılmadı | — | tümü |
| 26 | Para kazanma (açık soru) | Polish | Economy | Full Vision | Yazılmadı — karar yok | — | 1, 5 |
| 27 | Sezon ve Mimar gizemi | Polish | Narrative | Full Vision | Yazılmadı | — | 12, 16 |

## Bağımlılık Haritası (Dependency Map)

### Foundation (bağımlılığı yok)
Ekonomi (1) · Taraf seçimi (2) · Kayıt (3)

### Core (Foundation'a bağlı)
Fırlatma ve İniş (4) · Hangar (5) · Sefer yönetimi (6) · Maden kuyusu (7)

### Feature (Core'a bağlı)
İlerleme (8) · Koloni (9) · Zorluk (10) · Yükseltmeler (11) · Kervansaray (12) · Çevrimiçi (13) ·
Sıralama (14) · Görevler (15)

### Presentation (Feature'a bağlı)
Anlatı (16, 17) · Sanat (18) · HUD (19) · Ekranlar (20) · Ses (21)

### Polish (hepsine bağlı)
Onboarding (22) · Bildirimler (23) · Erişilebilirlik (24) · Analitik (25) · Para kazanma (26) ·
Sezon (27)

## Önerilen Tasarım Sırası (Recommended Design Order)

| Sıra | Sistem | Neden şimdi |
|---|---|---|
| 1 | Ekonomi (1) | Her sayı buradan türer — bu pakette |
| 2 | Fırlatma ve İniş (4) | Çekirdek beceri; demo var — bu pakette |
| 3 | **Hangar / Envanter (5)** | Temel araç, ömür, seçim kuralları #4 ve #1 arasında dağınık; tek yere toplanmalı |
| 4 | **Sefer yönetimi (6)** | İki yönlü sefer kuralları |
| 5 | İlerleme (8) + Zorluk (10) | Bu pakette |
| 6 | **Koloni gelişimi (9)** + **Maden kuyusu (7)** | Uzun vade döngünün en zayıf halkası |
| 7 | Yükseltmeler (11) | Öneri bağlantıları hazır |
| 8 | Kervansaray (12) + Çevrimiçi (13) | Bu pakette (12); 13 teknik tasarımla birlikte |
| 9 | Onboarding (22), Ses (21), Erişilebilirlik (24) | Vertical slice öncesi |

## Döngüsel Bağımlılıklar (Circular Dependencies)

| Döngü | Çözüm |
|---|---|
| Ekonomi ↔ İlerleme (fiyatlar rütbeye, rütbe sefer kazancına bağlı) | Ekonomi taban fiyatları sabitler; İlerleme yalnızca açılış eşiklerini okur |
| Koloni ↔ Kervansaray (KORUMA koloni seviyesine bağlı, ganimet koloniyi büyütür) | Ganimet tavanlı (`caravanserai-raid.md` §4.3) |

## Yüksek Riskli Sistemler (High-Risk Systems)

| Sistem | Risk | Azaltma |
|---|---|---|
| Fırlatma ve İniş (4) | Tekdüzelik, cihaz gecikmesi | Oyun testi; zaman damgasıyla notlama |
| Koloni (9) | Sığ kalırsa uzun vade çöker | Öncelikli GDD |
| Kervansaray (12) | Kızgınlık, hile, sunucu maliyeti | Koruma/emanet, Sessiz varsayılan, MVP dışı |
| Para kazanma (26) | Sütun 1 ve 3'ü çiğneme riski | Anti-sütun: satın alınan beceri yok |

## İlerleme Takibi (Progress Tracker)

| Toplam sistem | Bu pakette | Yazılmadı | Onaylı |
|---|---|---|---|
| 27 | 10 (1, 4, 8, 10, 12, 16, 17, 18, 19, 20) | 17 | 0 |

## Sonraki Adımlar (Next Steps)

1. Bu paketteki GDD'ler için `/design-review`, sonra `/review-all-gdds`.
2. Hangar (5), Sefer (6), Koloni (9), Maden kuyusu (7) için `/design-system`.
3. Motor seçimi (`/setup-engine`) sonrası Çevrimiçi (13) teknik tasarımı.

## Açık Sorular

1. Koloni ekranında yapı yerleştirme olacak mı, yoksa seviye otomatik mi görünür? (Koloni GDD
   kapsamını belirler.)
2. Sıralama (14) MVP'ye girsin mi? Demoda "en iyi skor" var.
3. Görevler (15) gerekli mi, yoksa kuyu + Kervansaray ritmi yeterli mi?
