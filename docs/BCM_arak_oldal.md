# BCM Kovácshida – Árak oldal (`/arak`, „Jegyek és árak”) – v0.1, 2026. 11. 13.

*Figma: „Web” oldal, `04 · Árak oldal (/arak)` szekció (`909:280`) – desktop `909:281`. Mobil: következő lépés.*

## Döntések (Norman, 2026. 11. 13.)
- A mostani oldal tartalmából marad: napijegyek, területi engedélyek, horgászidő + éjszakai szabályok, kiegészítő díjak, tagfelvétel, nyitvatartás-szezonok. A szállás csak az oldal végén, egy sorban (külön oldala lesz).
- Napijegyek csoportosítása: **„Halat vihetsz haza”** (pártoló jegyek) és **„Fogd meg, engedd vissza”** (sportjegyek).
- A „külsős” sor marad, ahogy van; később pontosítjuk.
- A napijegyek megjelenése: **kártyák** (B változat; Norman, 2026. 11. 13.: a tábla túl egyhangú lenne). Kártyánként: név, feltételek soronként, alul „Ár, bruttó” + ár; a kártyákat függőleges vonal választja el (rés nélkül, a főoldali listák mintájára). Pártoló jegyek 4 × 3 hasáb, sportjegyek 3 × 4 hasáb. Az engedélyek, a kiegészítő díjak és a nyitvatartás vonalas tábla marad.
- A Horgászidő a kiegészítő díjak után, a tagság (halasítás) előtt.
- Több fotó (a szöveges oldal miatt): fejléc (széles), Kiegészítő díjak (4:5, a cím alatt, bal hasábban), Horgászidő (széles, a szakasz elején).

## Felépítés (desktop)
| # | Szakasz | Tartalom |
|---|---|---|
| – | Fejléc | Címke „Horgászat · Jegyek és árak”, H1 „Napijegy 2 500 Ft-tól.”, bevezető; jobbra „Mi kell a napijegyhez?” (állami horgászjegy, egyesületi tagság, személyazonosító okmány) + a külsős sor; széles fotó (a halőrház vagy a part, napijegyváltás közben) |
| 01 | Napijegyek | Kártyák két csoportban (pártoló / sport), fizetés a halőrháznál + 8 kártyalogó-helykitöltő |
| 02 | Éves területi engedélyek | I., II., Ifi és kedvezményes, Gyermek – összetevőkkel és végösszeggel |
| 03 | Csónak, kézikocsi, lakókocsi | 5 kiegészítő díj; 4:5 fotó (csónakok a stégnél) |
| 04 | Horgászidő | Széles fotó (éjszakai horgászat, szürkület); Nappal / Éjszaka szöveg; „Éjszaka, tavanként” tábla |
| 05 | Tagság (erdőzöld) | „Legyél BCM-tag.”, új tagfelvételi díj (halasítás) 195 000 Ft, link: Alapszabály |
| 06 | Halőrház nyitvatartás | 4 szezon, az aktuális narancs jelzéssel és „Most” címkével (dátumból számolva) |
| 07 | Szállás (utalás) | „Több napra jönnél?” + egy mondat + „Szállás →” |

## Tartalommodell (Keystatic) – javaslat
Cél: a titkár minden árat és szabályt a CMS-ben ír át, a kódhoz nem kell nyúlni. Formátum: YAML / JSON a `src/content/` alatt (a CMS-döntés szabályai szerint).

- **`arlista` gyűjtemény** – egy bejegyzés = egy ár.
  - `nev` (szöveg), `kategoria` (választó: `napijegy-partolo`, `napijegy-sport`, `teruleti-engedely`, `kiegeszito`), `ar` (egész szám, Ft), `egyseg` (opcionális: „/ nap”), `idoszak` (opcionális: Éves / Egyszeri / Naponta), `feltetelek` (szöveglista: „2 nemes hal összesen”, …), `osszetevok` (lista: `{ nev, ar }` – engedélyeknél; a végösszeg ebből **számolódik**, nem kézzel írjuk), `megjegyzes` (opcionális), `sorrend` (szám).
  - A főoldali „Napijegy [ár] Ft-tól” és a fejléc „2 500 Ft-tól” értéke a `napijegy-*` árak minimumából számolódik.
- **`beallitasok` (singleton)** – már létezik: kiegészül `tagfelveteliDij`, `kulsosSor` (szöveg), `fizetesiModok` mezőkkel.
- **`szabalyok` singleton vagy az `oldalak` gyűjtemény `arak` bejegyzése** – a Horgászidő szövegei (nappal / éjszaka) és az „Éjszaka, tavanként” tábla (`to` hivatkozás a `tavak` gyűjteményre, `partrol`, `csonakbol`).
- **Nyitvatartás** – a meglévő `beallitasok` › szezonok; ugyanaz az adat, mint a főoldalon és a láblécben.

## Nyitott kérdések
- Mi a különbség az I. és a II. területi engedély között? (A Figmában narancs megjegyzés.)
- A „külsős” feltétel pontos megfogalmazása (Norman: később).
- Fotó a fejlécbe: a halőrház vagy a part, napijegyváltás közben (fotózási lista).
- Árak érvényessége (melyik évre) – a CMS-ben `ervenyes` mező kell-e.
