# CLASH OF COLONY demo v0.4

Eragon'un **Kademe Kaptanı v3** demosunun (`prototypes/kademe-kaptani-v3/`) üzerine kuruldu. Orijinalin 3B görünümü,
halkası, itici penceresi ve üç iniş yanışı aynen duruyor. Eklenenler:

- **Hangar** (her seferden önce, 🚀 düğmesi): rota seçimi, kargo yükleme, yükseltmeler, FIRLAT.
- **Rotalar:** Kervansaray İstasyonu (9 km/s), Ay · Lunait kolonisi (12 km/s), Mars · Marsiyum madeni (15 km/s).
  Kalkış sonunda bu hıza ulaşılırsa kargo teslim edilir. Ay, ilk İstasyon teslimatıyla; Mars, ilk Ay teslimatıyla açılır.
- **Kargo:** kolonist + malzeme. Her birim ödeme getirir, roketi biraz ağırlaştırır (itiş %2 azalır).
  Roket patlar ya da hız yetmezse kargo kaybolur.
- **Koloniler:** teslim edilen kolonistler koloniyi büyütür (Kamp, Köy, Kasaba, Şehir, Metropol); her seviye ödemeyi %10 artırır.
- **Yükseltmeler** (5 seviye): Motor (+%8 itiş), Zamanlama bilgisayarı (+%12 yeşil/sarı dilim),
  İtici yakıtı (+%15), Isı kalkanı (-%13 ısınma), Kargo bölmesi (+2 yer).
- Sefer ücreti: 100 / 300 / 600 coin. Coin yetmezse İstasyon seferi ücretsiz.

Tüm ayar sayıları `index.html` içinde `const DEST`, `UPG`, `UCOST`, `MASS_K`, `COL_LV` satırlarında.
Kayıt tarayıcıda `coc-kademe-v4` anahtarında tutulur.

Tek dosya: three.js r128 (MIT) dosyanın içine gömülü, internetsiz de açılır.
Ekran görüntüleri: `production/qa/evidence/clash-of-colony-v0.4-*.png`.
