# Fırlatma Ekranı HUD Tasarımı (HUD Design)

| Alan | Değer |
|---|---|
| Durum | Taslak v0.1 |
| Tarih | 2026-12-21 |
| Sahip ajan | ux-designer |
| Bağımlı dokümanlar | `design/narrative/hikaye-taslagi-v0.1.md`, `design/art/art-bible.md` (renk hex'leri), `design/ux/ui-components.md`, `design/ux/screens.md`, `prototypes/kademe-kaptani-concept/index.html` (demo v0.2) |

> Renkler yalnızca token adıyla yazılır. Hex değerleri `design/art/art-bible.md`'de. Bu dokümanda
> yeni önerilen tokenlar `*` ile işaretli; hex'leri art-director belirler.

## 1. HUD Felsefesi (HUD Philosophy)

- **Tek bakış, tek parmak.** Fırlatma 10–20 sn sürer; oyuncunun gözü halkada, başparmağı ekranın
  herhangi bir yerinde. HUD'daki her şey ya halkanın yanında ya da ekranın üst kenarındadır.
- **Halka kutsaldır.** Halkanın etrafındaki 1 halka-yarıçapı alanda hiçbir HUD elemanı, toast ya da
  bulutsu parlaması olmaz.
- **Kayıp önceden görünür.** Roket ve itici gerçek kayıp olduğundan, risk sefer hazırlıkta söylenir;
  fırlatma sırasında yalnızca sonucu (sağlam / patladı) net gösteririz.
- **Renk tek başına bilgi taşımaz.** Her not (KUSURSUZ/İYİ/GEÇ/ERKEN) metin + şekil + ses + titreşimle gelir.

## 2. Bilgi Mimarisi (Information Architecture)

| Öncelik | Bilgi | Neden |
|---|---|---|
| 1 (kritik) | Halka: imleç, yeşil/sarı/kırmızı dilim | Tek girdi kararı buna bağlı |
| 2 | KUSURSUZ / İYİ / GEÇ / ERKEN yazısı | Az önceki dokunuşun sonucu |
| 3 | Büyük irtifa (iniş evresinde itici irtifası) | İlerleme hissi, skor |
| 4 | Kademe x/N, Seri xN | Ne kadar kaldı, ödül hissi |
| 5 | Rozet, coin, maden/yük | Bağlam; fırlatmada değişmez, sönük durur |
| 6 | Rota etiketi (ör. "Selen Üssü → Dünya") | Hangi seferde olduğunu hatırlatma |

## 3. Bölge Diyagramı (Layout Zones) — 9:16 dikey

```
 0%  ┌───────────────────────────────────┐  ← güvenli alan (çentik) payı
     │[A] ROZET          [B] 🪙 1.240  ⏸ │  A: rütbe rozeti + rota etiketi
 6%  │    Selen Üssü→Dünya    💎 15 yük  │  B: coin, yük, duraklat
     │                                   │
     │           [C]  1.842              │  C: büyük irtifa (Russo One)
 16% │              İRTİFA · M           │     altında: EN İYİ 2.310
     │[D] Kademe 2/4                     │  D: kademe, seri (sol kolon)
     │    Seri x3                        │
 34% │         [E] KUSURSUZ!             │  E: başlık bandı (VARIŞ!, İTİCİ İNİŞİ)
     │                                   │
     │            ▲            ╭───╮     │
 50% │           [R]   ......  │[F]│     │  R: roket (x %42)
     │            █            ╰───╯     │  F: kademe halkası (x %77, y %50)
     │            █        [G] İYİ       │  G: not yazısı (halkanın altı)
     │            ▓                      │
 78% │  ═══════════════════════════════  │  pist / zemin
 84% │      [H] DOKUN, FIRLAT            │  H: ipucu satırı (yalnızca bekleme
     │      Yeşil dilimde dokun          │     ve ilk seferlerde)
100% └───────────────────────────────────┘
       Dokunma alanı: B'deki ⏸ hariç TÜM ekran
```

| Bölge | İçerik | Konum (W/H oranı) | Not |
|---|---|---|---|
| A | Rozet (küçük), rota etiketi | sol üst | Fırlatmada %70 opak, XP çubuğu gizli |
| B | Coin, yük, duraklat | sağ üst | ⏸ tek dokunulabilir eleman, ≥48dp |
| C | Büyük irtifa + EN İYİ | üst orta, %8–16 | En büyük metin |
| D | Kademe, Seri | sol, %22–30 | Etiket kartı |
| E | Başlık bandı | orta, %34 | 1,6 sn görünür, sonra solar |
| F | Halka | x %77, y %50, r = W×0,10 | Sol el modunda x %23'e aynalanır |
| G | Not yazısı | halkanın 30dp altı | 1,1 sn yukarı süzülür |
| H | İpucu | alt, %84 | Rütbe 3'ten sonra yalnızca ilk dokunuşta |

## 4. HUD Elemanları (HUD Element Specifications)

| Eleman | Görünüm | Boyut | Renk tokenı | Güncelleme |
|---|---|---|---|---|
| Büyük irtifa | Russo One, siyah gölgeli | 50sp (min 40sp) | `{side}.text`, gölge `hud.shadow*` | Her kare; binlik ayraçlı |
| İrtifa etiketi | "İRTİFA · M" / "İTİCİ İRTİFASI · M" | 12sp, 2px aralık | `{side}.secondary` | Evre değişince |
| EN İYİ | "EN İYİ 2.310" | 12sp | `{side}.secondary` | Rekor kırılınca `coin` rengine döner + "YENİ!" |
| Rütbe rozeti | Amblem + rütbe adı | 40dp amblem | `{side}.panel`, çerçeve `{side}.accent` | Fırlatmada sabit |
| Coin sayacı | Coin ikonu + sayı | 16sp, hap 36dp | ikon `coin`, sayı `{side}.text` | Yalnızca sefer sonunda değişir |
| Yük/maden sayacı | Maden ikonu + yük adedi | 14sp | ikon `{side}.accent` | Patlamada 0'a düşer, üstü çizilir |
| Kademe | "Kademe 2/4" | 13sp | `{side}.panel` kart | Her ayırmada |
| Seri | "Seri x3" | 13sp | x≥3'te `ring.perfect` kenar | KUSURSUZ/İYİ'de +1, GEÇ/ERKEN'de 0 |
| Halka | Halka izi + 3 dilim + parlak imleç | r = W×0,10, kalınlık r×0,3 | iz `ring.track*`, dilimler `ring.perfect`/`ring.good`/`ring.late`, imleç `ring.cursor*` | Her kare |
| Not yazısı | KUSURSUZ / İYİ / GEÇ / ERKEN + şekil | 20sp (KUSURSUZ 24sp) | `ring.perfect` / `ring.good` / `ring.late` | Dokunuşta |
| Başlık bandı | VARIŞ!, YÖRÜNGEDE!, İTİCİ İNİŞİ, ROKET PATLADI | 34sp + 15sp alt satır | `{side}.text`; patlamada `ring.late` | Evre geçişinde |
| İtici iniş göstergesi | Aynı halka + pist işareti + irtifa | halka aynı yerde | aynı | İniş evresinde |
| Duraklat | ⏸ ikon butonu | 48×48dp | `{side}.panel` | — |

**Not şekilleri (renk körü güvencesi):**

| Not | Metin | Şekil | Ses | Titreşim |
|---|---|---|---|---|
| KUSURSUZ | KUSURSUZ! | Yıldız ★ + halka tam parlar | Parlak çift nota | Kısa çift (2×20ms) |
| İYİ | İYİ | Tik ✓ | Tek nota | Kısa tek (20ms) |
| GEÇ | GEÇ | Aşağı ok ▼ | Boğuk tık | Uzun tek (60ms) |
| ERKEN | ERKEN | Yukarı ok ▲ | Boğuk tık | Uzun tek (60ms) |

> Demoda GEÇ/ERKEN turuncu (`#ff8a3d`), halkadaki geç dilimi kırmızı. **Karar önerisi:** ikisi de
> `ring.late` olsun; ERKEN ile GEÇ'i ok yönü ve metin ayırır.

**Halka dilimleri desenli:** yeşil dilim düz, sarı dilim ince çizgili, kırmızı dilim noktalı doku
(renk körü modu kapalıyken de açık; görsel karmaşa yaratırsa art-director ile tartışılır).

## 5. Durumlar (HUD States by Gameplay Context)

| Evre (demo `phase`) | Görünen | Gizli | Girdi |
|---|---|---|---|
| Hazır (`ready`) | Tümü + ipucu "DOKUN, FIRLAT" | Halka | Dokun → ateşleme |
| Ateşleme (`ignite`, 0,9 sn) | İrtifa 0, kademe 1/N | İpucu, halka | Yok sayılır |
| Kademe (`burn`) | Halka dolar (1,5–2,6 sn) | İpucu (rütbe ≥3) | Dokun → not |
| Kademe arası (`gap`, 0,5 sn) | Halka boş, son not yazısı | — | Yok sayılır (cezasız, çift dokunma koruması) |
| Süzülme (`coast`) | İrtifa, YÖRÜNGEDE! bandı | Halka | Yok |
| Varış (`arrive`) | VARIŞ! bandı, büyüyen hedef gezegen | Kademe/Seri | Yok |
| Yörüngeye ulaşamadı (`fall`) | "YÖRÜNGEYE ULAŞAMADI" + alt satır | Halka | Yok |
| Roket patladı (`post`) | "ROKET PATLADI" + "İtici hâlâ havada, onu kurtar!" | Halka, yük sayacı üstü çizili | Yok |
| İtici inişi (`land`) | "İTİCİ İNİŞİ" bandı, halka (iniş dilimi), İTİCİ İRTİFASI, pist | Kademe/Seri | Tek dokunuş → iniş yanışı |
| İniş sonucu | "KUSURSUZ İNİŞ" / "SERT AMA SAĞLAM" / "İTİCİ PATLADI" + neden | Halka | Yok → sefer sonuna geçiş |
| Duraklatıldı | Karartma + DEVAM / SEFERDEN ÇEK | Halka donar | Bkz. Kenar durumları |

**Renk geçişi:** Liman'dan (Dünya) kalkışta HUD `neutral.*`* tokenlarını kullanır; irtifa uzay
eşiğini geçince 0,8 sn'de `{side}.*` tokenlarına geçer. Koloniden kalkışta baştan `{side}.*`.

## 6. Geri Bildirim (Feedback & Notification Systems)

| Olay | Görsel | Ses | Titreşim |
|---|---|---|---|
| Ateşleme | Duman, artan sarsıntı | Gürleyen motor | Artan uğultu (destekleyen cihazda) |
| Kademe ayırma | Modül döner düşer, kıvılcım, halka not renginde 0,25 sn parlar, not yazısı | Nota (bkz. tablo) | Nota göre |
| Seri x3, x5 | Seri kartı nabız atar | Yükselen perde | — |
| Yörüngede | Bant + bulutsu katman | Kısa fanfar | — |
| Roket patladı | Patlama, ekran sarsıntısı (ayarlanabilir), beyaz flaş (ayarlanabilir) | Patlama | Uzun (150ms) |
| İtici sağlam indi | Bacaklar açılır, toz | Tok "tık" + alkış | Kısa çift |
| İtici patladı | Patlama + neden metni ("Çok geç ateşledin") | Patlama | Uzun |
| Rekor | EN İYİ `coin` rengine döner | Ding | — |

Fırlatma sırasında **toast ve PUSULA balonu gösterilmez**; PUSULA yorumu sefer sonuna kalır.

## 7. Kenar Durumları

| Durum | Davranış |
|---|---|
| Uygulama arka plana gider / telefon çalar | Otomatik duraklat. DEVAM'a basınca geri sayım yerine halka 1 sn soluk bekler, sonra devam eder. Duraklatmadan dönen ilk dokunuş not sayılmaz. |
| SEFERDEN ÇEK (duraklat menüsü) | Onay diyaloğu: "Seferden çekilirsen yakıt ücreti geri gelmez, roket ve yük korunur." **Önerilen varsayım, onay bekliyor** (ekonomi kararı). |
| Çoklu parmak | Yalnızca ilk temas sayılır. |
| Kademe arası dokunuş | Yok sayılır, ses yok. |
| İniş evresinde hiç dokunmamak | Halka dolunca "İTİCİ PATLADI · Hiç ateşlemedin". |
| Bağlantı kopması | Fırlatma çevrimdışı oynanır; sonuç yerelde tutulur, bağlanınca eşitlenir. |

## 8. Erişilebilirlik (Accessibility)

| Konu | Gereksinim |
|---|---|
| Renk körlüğü | Notlar metin + şekil + ses + titreşim; halka dilimleri desenli; Ay/Mars ayrımı renk dışında amblemle de belli |
| Metin boyutu | En küçük HUD metni 12sp; "Metin boyutu" ayarı %100 / %120 / %140; büyük irtifa ölçeklenmez ama halkayla çakışmaz |
| Kontrast | HUD metinleri sahne üstünde gölge (`hud.shadow`*) ile en az 4.5:1; büyük irtifa en az 3:1 |
| Tek el kullanımı | Tüm ekran dokunma alanı; halka sağda (varsayılan), **Sol el modu** halkayı ve D kolonunu aynalar |
| Dokunma hedefi | Ekranda dokunulan tek buton ⏸: 48×48dp, kenardan ≥8dp |
| Hareket hassasiyeti | Ayarlar: ekran sarsıntısı (Açık / Az / Kapalı), patlama flaşı (Açık / Kapalı), bulutsu parlaması azalt |
| Zamanlama zorluğu | **Öneri:** "Rahat halka" erişilebilirlik ayarı (halka %25 yavaş, ödül aynı). Sıralamada ayrı işaretlenir mi? Açık soru |
| İşitme | Tüm ses geri bildirimlerinin görsel karşılığı var; titreşim ayrı aç/kapa |
| Klavye / denetleyici (web, masaüstü) | Boşluk / Enter = dokun (demoda var), Esc = duraklat |

## 9. Ayar Düğmeleri (Tuning Knobs)

| Düğme | Demo değeri | Aralık |
|---|---|---|
| Halka konumu | x %77, y %50 | x %70–80 |
| Halka yarıçapı | W×0,10 | W×0,09–0,13 |
| Not yazısı süresi | 1,1 sn | 0,8–1,5 |
| Başlık bandı süresi | 1,6 sn | 1,2–2,0 |
| Kademe arası kilit | 0,5 sn | 0,3–0,6 |
| İpucunu gösterme rütbesi | 3'e kadar | 1–5 |

## 10. Kabul Kriterleri (Acceptance Criteria)

- [ ] 360×640dp ile 430×932dp arasındaki her ekranda halka, irtifa ve not yazısı çakışmaz (ekran görüntüsü kanıtı).
- [ ] ⏸ dışındaki ekranın her noktasına dokunmak kademe ayırır; ⏸ ≥48×48dp.
- [ ] Gri tonlamalı ekran görüntüsünde her not (KUSURSUZ/İYİ/GEÇ/ERKEN) şekil ve metinle ayırt edilir.
- [ ] Halka renkleri Ay ve Mars'ta birebir aynı tokenları kullanır.
- [ ] Sol el modunda halka x %23'te, Kademe/Seri sağ kolonda görünür.
- [ ] Metin boyutu %140'ta hiçbir HUD metni kesilmez.
- [ ] Ekran sarsıntısı ve flaş "Kapalı" iken patlamada kamera oynamaz, flaş olmaz.
- [ ] Arka plana alınan fırlatma duraklar; dönüşteki ilk dokunuş not üretmez.
- [ ] Fırlatma sırasında toast veya PUSULA balonu görünmez.
- [ ] Liman kalkışında HUD nötr tokenlarla başlar ve uzay eşiğinde taraf rengine geçer.

## 11. Açık Sorular

1. Seri (combo) HUD'da kalsın mı, yoksa yalnızca sefer sonunda mı gösterilsin? (Ekranı sadeleştirir.)
2. "Rahat halka" erişilebilirlik ayarı eklensin mi; sıralamada ayrı mı sayılsın?
3. Fırlatma ortasında "Seferden çek" olsun mu, olursa yakıt kaybı dışında ceza var mı?
4. ERKEN ve GEÇ aynı renk (`ring.late`) mi olsun, demodaki turuncu korunsun mu?
5. Halka dilimlerine desen her zaman mı, yalnızca renk körü modunda mı uygulansın?
6. Fırlatma ekranında coin gösterilmeli mi? Değişmediği için gizlenip yerine yük sayacı büyütülebilir.
