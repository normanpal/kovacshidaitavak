# BCM Kovácshida – Árak oldal (`/arak`, „Jegyek és árak”) – v0.1, 2026. 11. 13.

*Figma: „Web” oldal, `04 · Árak oldal (/arak)` szekció (`909:280`) – desktop `909:281`, mobil `915:280`.*

## Döntések (Norman, 2026. 11. 13.)
- A mostani oldal tartalmából marad: napijegyek, területi engedélyek, horgászidő + éjszakai szabályok, kiegészítő díjak, tagfelvétel, nyitvatartás-szezonok. A szállás csak az oldal végén, egy sorban (külön oldala lesz).
- Napijegyek csoportosítása: **„Halat vihetsz haza”** (pártoló jegyek) és **„Fogd meg, engedd vissza”** (sportjegyek).
- A „külsős” sor marad, ahogy van; később pontosítjuk.
- A napijegyek megjelenése: **kártyák** (B változat; Norman, 2026. 11. 13.: a tábla túl egyhangú lenne). Kártyánként: név, feltételek soronként, alul „Ár, bruttó” + ár; a kártyákat függőleges vonal választja el (rés nélkül, a főoldali listák mintájára). Pártoló jegyek 4 × 3 hasáb, sportjegyek 3 × 4 hasáb. Az engedélyek, a kiegészítő díjak és a nyitvatartás vonalas tábla marad.
- **Frissítés dátuma:** a Napijegyek címe alatt „Minden ár bruttó. Frissítve: [dátum].” – a dátum a CMS-ből jön (a `beallitasok` › `arakFrissitve` mező, vagy automatikusan az `arlista` legutóbb módosított bejegyzéséből). A kártyákon nincs külön „Ár, bruttó” címke.
- **Pártoló jegyek neve** mindig „… pártoló jegy” (Norman: nem szép, de fontos), a sportjegyeké „… sportjegy”.
- **Ugrólinkek** a fejléc alján (oldalon belüli horgonyok): Napijegyek · Területi engedélyek · Díjak · Horgászidő · Tagság · Nyitvatartás; mobilon tördelve. **Sorszám és lefelé mutató nyíl nélkül** (Norman, 2026. 11. 16. – minden oldal ugrólinkjeire érvényes).
- **Aktív menüpont** (minden aloldalra): a nav cellájában a felirat erdőzöld, a cella alján 3 px-es erdőzöld vonal. Az Árak oldalon a „Horgászat” aktív.
- A Horgászidő a kiegészítő díjak után, a tagság (halasítás) előtt.
- Több fotó (a szöveges oldal miatt), mind **teljes képszélességű, kifutó**: a fejléc alján, a Napijegyek és a Területi engedélyek között, és a Horgászidő elején.
- A fejlécben a bevezető alatt a **7 fizetési logó** (desktop 40 × 26, mobil 32 × 21 px; a SZÉP-kártyához nincs hivatalos digitális logó, az csak a feliratban szerepel – Norman, 2026. 11. 16.) + „Fizetés a halőrháznál: bankkártya, OTP SZÉP-kártya”.
- A H1-ben nem törő szóköz és kötőjel: `Napijegy 2&nbsp;500&nbsp;Ft&#8209;tól.` (mobilon „Ft-/tól” törés volt).
- Mobil: a napijegy-kártyák 2 hasábban (vonallal elválasztva), a táblák soronként: név + ár egy sorban, a részletek alatta kis szöveggel.

## Felépítés (desktop)
| # | Szakasz | Tartalom |
|---|---|---|
| – | Fejléc | Címke „Horgászat · Jegyek és árak”, H1 „Napijegy 2 500 Ft-tól.”, bevezető, 7 fizetési logó; jobbra „Mi kell a napijegyhez?” (állami horgászjegy, egyesületi tagság, személyazonosító okmány) + a külsős sor; kifutó fotó (a halőrház vagy a part) |
| 01 | Napijegyek | Kártyák két csoportban (pártoló / sport) |
| – | Fotó | Kifutó, teljes szélességű (a part és a víz, horgászok) |
| 02 | Éves területi engedélyek | I., II., Ifi és kedvezményes, Gyermek – összetevőkkel és végösszeggel |
| 03 | Csónak, kézikocsi, lakókocsi | 5 kiegészítő díj |
| 04 | Horgászidő | Kifutó fotó (éjszakai horgászat, szürkület); Nappal / Éjszaka szöveg; „Éjszaka, tavanként” tábla |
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
- ~~Árak érvényessége~~ – „Frissítve: [dátum]” a CMS-ből (Norman, 2026. 11. 13.).
