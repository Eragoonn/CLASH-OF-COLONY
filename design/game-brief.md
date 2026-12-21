# Game Brief: CLASH OF COLONY — Fırlat, İndir, Taşı

> **Güncelleme (21 Ara 2026, demo v0.4):** Eragon 2D v0.3 demosunu beğenmedi; kendi 3B **Kademe Kaptanı v3** demosunun
> çok daha kaliteli olduğunu ve oyunun ruhunu daha iyi yansıttığını söyledi. Demo artık onun üzerine kuruluyor
> (`prototypes/kademe-kaptani-v3/` orijinal, `prototypes/clash-of-colony/` v0.4). Aşağıdaki 2D görünüm, basılı tutarak
> iniş ve 3 kademe tarifleri v0.3'e aitti; geçerli olan orijinalin 3B toon görünümü, 7 kademeli halka ve üç iniş yanışıdır.
> Hangar, rota (İstasyon/Ay/Mars), kargo, koloni ve yükseltme katmanı için `prototypes/clash-of-colony/README.md`.

> **Güncelleme (21 Ara 2026, demo v0.5):** Eragon fikrin baştan analiz edilip kurulmasını istedi. Oyun artık tek kapalı
> döngü: ikmal getir, koloniyi kur, maden sat, güçlen. Ay ya da Mars başta seçilir, iki tarafın uçuşu aynıdır; v0.4'ün
> İstasyon/Ay/Mars hız eşikleri kalktı. Kurallar ve sayılar: `prototypes/clash-of-colony/README.md`.

## In your words
"ikinci oyun fikrim ise sana en başından anlattığım oyun fikri. kolonileşme roket yükseltme vs. ilk iş olarak spave frontier gibi roketini en yükseğe yükselttip geri indirmek. roket güçlendirme levelleri olsun oyuncu roketi güçlendirebilsin. roketin amacı farklı gezegenlere insan ve malzeme taşımak. bunun kaliteli bir demosunu yaptır."

Earlier in this project (21 Dec 2026): roketle Ay'a veya Mars'a insan + malzeme gönder, koloni kur ve yükselt; ayrılan itici sağlam şekilde yere geri inmeli, inemezse patlar; esprili ton; Ay mavi-gri, Mars kızıl tozlu arayüz; dikey mobil ekran.

**Pitch:** Roketini kademe kademe en yükseğe fırlat, ayrılan iticiyi kendi ellerinle piste geri indir, kazandığın coinle roketini güçlendir ve her seferde daha uzak gezegenlere insan ve malzeme taşı.

**Genre:** arcade timing + upgrade loop (rocket launcher) *(inferred (strong))*

**Controls:** Tek dokunuş / Space: kademe ayır. İtici inişi: basılı tut = motor (Space ya da ekrana basılı tut), ← → ya da ekranın sol/sağ yarısı = yön. Hangar ve menüler: dokunma / tıklama. P: duraklat, M: ses.

**Question:** Fırlat → iticiyi indir → güçlendir döngüsü, her seferde biraz daha uzağa ulaşma isteğiyle 10–15 dakika oynatır mı?

**Hooks:** Fırlatma sadece yarısı: asıl gerilim, ayrılan iticiyi rüzgâra karşı yakıt bitmeden pistin üstüne dimdik oturtmak. Her başarılı iniş bir sonraki seferin parasını kurtarır.

**Intent:** payoff builds *(provisional)*

## Look and references
- Look: temiz, parlak, yuvarlak hatlı 2D vektör; dikey 9:16. Liman (fırlatma şehri) gece mor-lacivert gökyüzü, uzay katmanlarına çıktıkça bulutsu ve yıldız. Ay seferleri mavi-gri (#0B1A33, #1E3A6E, #C9CED6, #5FD4FF), Mars seferleri kızıl tozlu (#2A0F0A, #8E2F1C, #D9632B, #FF3B2F) tonlarda varış sahnesi. Halka renkleri yeşil kusursuz, sarı iyi, kırmızı geç. Rakamlar kalın ve oyunsu (Russo One tarzı, yoksa kalın sans-serif). Signature detail: itici inerken pistten yükselen ince ikaz ışıkları ve bacakların açılması. Every figure drawn, no emoji, no plain circles.
- References: türün dikey roket fırlatma oyunları (büyük irtifa sayacı üstte, roket ortada, kademe ayırma zamanlaması) — yalnızca tür düzeni; adı, görseli, arayüzü kopyalanmaz. Gerçek dünyadaki yeniden kullanılabilir itici inişleri (dikey, bacaklar açık, son anda yanış).
- View: 2D · Camera: kalkışta roket yukarı çıkıp ekranın ortasına oturur, dünya aşağı akar. İniş fazında iticiyi ve pisti gösteren takip kamerası.

## First minute
Başlık ekranında FIRLAT'a basılır; PUSULA (koloni yapay zekası) tek satırla "Halka yeşile gelince dokun" der. Roket ateşlenir, duman ve sarsıntı, ağır bir kalkış. Roketin yanında halka dolar; ilk dokunuşta 1. kademe ayrılır ve dönerek düşer, irtifa sayacı hızlanır. 2. ve 3. kademe aynı şekilde. Son kademeden sonra roket süzülür, "Yörünge İstasyonu: teslimat" ve kolonist, malzeme, coin yazar, coin akar. Sonra kamera düşen iticiye geçer: "İticiyi indir! Basılı tut = motor". Oyuncu basılı tutarak yavaşlatır, piste oturur, bacaklar açılır, "SAĞLAM İNİŞ +40". Kancanın ilk ödülü burada.

## Challenge
İlk sefer (Yörünge İstasyonu) hatalara toleranslı. 2.–3. seferde Ay hedefi açılır ve ulaşmak için daha yüksek irtifa gerekir; temel roketle zorlanılır, güçlendirme gerekir. Halka her kademede hızlanır ve yeşil dilim daralır. Kaçırılan halka (hiç dokunmamak) roketi patlatır: yük ve yakıt ücreti gider, temel roket kaybolmaz. İtici inişinde rüzgâr yan iter, yakıt sınırlıdır; hızlı ya da yan yatarak iniş iticiyi patlatır ve tamir ücreti çıkar. Mars hedefi tüm güçlendirmelerin birkaç seviye alınmasını ve temiz bir halka serisini ister.

## Core loop
- Hangarda hedef seç (İstasyon / Ay / Mars), yük: insan + malzeme.
- Fırlat: kademe halkalarına zamanında dokun → irtifa ve hız.
- Hedef irtifaya ulaşırsan yük teslim, coin + koloni ilerlemesi; ulaşamazsan yük geri döner (yakıt gider).
- İticiyi piste indir: başarı = coin bonusu; patlarsa tamir ücreti.
- Coinle güçlendir (motor, kademe, yakıt tankı, iniş bacakları, kargo) ve daha uzağa tekrar fırlat.

## Goal & fail state
- Kazanma: Ay ve Mars kolonilerinin her birine yeterli kolonist + malzeme taşıyıp ilk üssü kurmak (Mars üssü kurulunca sonuç ekranı).
- Başarısızlık yumuşak: patlayan roket/itici para kaybettirir, oyun bitmez; coin yetmezse ücretsiz temel sefer her zaman yapılabilir.

## Features
- [ ] Kademe halkasıyla 3–6 kademeli fırlatma, KUSURSUZ / İYİ / GEÇ notları, irtifa sayacı ve en iyi irtifa
- [ ] İtici geri iniş fazı: basılı tut motor, sol/sağ yön, rüzgâr, sınırlı yakıt, iniş hızı ve açı göstergesi
- [ ] Hangar: 5 güçlendirme × 5 seviye (Motor, Kademe, Yakıt tankı, İniş bacakları, Kargo), coin maliyeti artan
- [ ] Üç hedef: Yörünge İstasyonu, Ay, Mars; her biri irtifa eşiği, kolonist ve malzeme ihtiyacı
- [ ] Koloni ilerleme çubukları (Ay üssü, Mars üssü) ve kurulunca kutlama
- [ ] Varış sahnesi: hedef gezegen büyür, yük teslim edilir, coin akar
- [ ] Esprili PUSULA mesajları ve komik başarısızlık metinleri
- [ ] Başlık, duraklatma, ses aç/kapa, sonuç ekranı, ilerleme tarayıcıda kaydedilir

## Your systems
- kademe halkası ile fırlatma · in the slice
- itici geri iniş · in the slice
- roket güçlendirme seviyeleri · in the slice
- gezegenlere insan ve malzeme taşıma · in the slice
- koloni kurma ve yükseltme · thin stand-in
- haftalık yağma (Kervansaray) · later
- rota seçimi (Ay ya da Mars tarafı) · later *(guessed)*

## Keep
-

## Avoid
- Referans oyunun adı, görselleri, ikonları, arayüzü ve isimleri
- Kimsenin öldüğü ya da şiddet içeren patlamalar (patlamalar komik, duman ve kıvılcım)

## Out of scope
- haftalık yağma ve çevrimiçi rakipler: needs a server
- tam koloni ekranı (bina yerleştirme, maden kuyusu): grow it
- Ay/Mars tarafı seçimi ve iki ayrı koloni hikayesi: add it as a feature
- birden fazla roket satın alma ve itici ömrü (5 kullanım): add it as a feature

## Build order
1. Slice: fırlat (halka) → hedefe ulaş/ulaşma → iticiyi indir → coin; tek hedefle uçtan uca.
2. Hangar ve 5 güçlendirme, maliyet eğrisi.
3. Ay ve Mars hedefleri, koloni ilerlemesi, kazanma ekranı.
4. Görsel cila: varış sahneleri, efektler, PUSULA mesajları, ses.

---
**Kill condition:** İtici inişi iki ayar turundan sonra hâlâ sinir bozucu ya da anlamsız geliyorsa.

**Who it's for / what they feel:** Mobilde kısa oturum seven, "bir sefer daha" diyen oyuncular; ustalık ve ilerleme hissi.

**Games you love / don't:** Türün dikey roket fırlatma oyunlarını seviyor (zamanlama + yükseltme); gerçek itici inişlerinden etkileniyor.
