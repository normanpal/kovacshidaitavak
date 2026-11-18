# BCM Kovácshida – Tavak (`/tavak`) – v0.1, 2026. 11. 18.

*Figma: „Web” oldal, `10 · Tavak oldal (/tavak)` szekció (`984:306`). Desktop `984:307`, mobil `986:306`, megjegyzések `986:531`. Mindig csak az adott körhöz szükséges node-ot olvasd be.*

## Cél
A mostani, egyszerű „kép + szöveg” cikcakk helyett egy látványos, adatközpontú oldal: a három tó egy légifotón, egy összevető infografika („Melyik tó a tiéd?”), és tavanként egy nagy fotós szakasz. Minden szám a CMS-ből jön vagy abból számolt; hiányzó adatnál narancs `[helykitöltő]`.

## Szerkezet (desktop, felülről)
| Szakasz | Tartalom |
|---|---|
| Nav | Horgászat aktív |
| Fejléc | címke „Horgászat · Tavak”, H1 „Három tó, három karakter.”, bevezető; ugrólinkek (sorszám és nyíl nélkül): Egy pillantásra · Szödönyi-tó · Kertalja-tó · Új-tó |
| Légifotó | kifutó (teljes szélesség, ~760 px magas), rajta a három tó **jelölője** (grafit négyzet sorszámmal + tört fehér címke: név, terület). A jelölő ugrólink a tó szakaszára. Alatta címke + képaláírás. A jelölő helye tavanként % a CMS-ben (`terkepX`, `terkepY`). |
| Tények | 4 nagy szám, vonalas sorban: 3 tó · Σ terület (számolt) · legmélyebb pont (számolt a `maxMelyseg`-ből) · 4 km Harkánytól |
| Egy pillantásra (`#egy-pillantasra`) | H2 „Melyik tó a tiéd?”; soronként egy szempont, bal oldalt H5 + magyarázat, jobbra (4–10. hasáb) arányos sávok: **Terület** (ha), **Mélység** (átlag sötét, legmélyebb pont világos 20%), **Keletkezés** (idővonal 1970–2030, a tavak pontjai lépcsőzetes címkével, „Ma” jelölés), **Éjszakai horgászat** (partról / csónakból, 3 hasáb, ugyanabból a mezőből, mint az Árak oldal). Hiányzó adat: narancs helykitöltő, a sáv elmarad. |
| 01 Szödönyi-tó (`#szodonyi-to`) | világos; fotó balra kifutva (1–7. hasáb + a bal szél), alatta 3 bélyegkép + „Mind a N fotó” (lightbox); szöveg a 9–12. hasábon |
| 02 Kertalja-tó (`#kertalja-to`) | **erdőzöld**, tükrözve (szöveg 1–4., fotó jobbra kifutva) |
| 03 Új-tó (`#uj-to`) | világos, mint az 1. |
| Indulás előtt | vonal, címke, H2 „Jegy, szabályok, szállás.”, három link-cella: Jegyek és árak → · Horgászrend → · Szállás → (egy mondattal) |
| Lábléc | a meglévő |

Két erdőzöld szakasz nincs egymás mellett (Kertalja és a lábléc között két világos szakasz van).

### Egy tó szakasza
Sorszám (címke) → H2 név → rövid leírás (bevezető; a főoldallal közös `rovidLeiras`) → hosszú leírás (Markdown törzs) → 3 kiemelés szögletes felsorolásjellel → adatsorok vonalakkal (Terület · Mélység · Jelleg · Keletkezés · Víztérkód · Éjszaka) → „Legutóbbi telepítés” (számolt: a `telepitesek` közül a legutóbbi, amelyik erre a tóra szól; dátum · mennyiség) + „Telepítések →”.
Fotók: az első kép nagyban, a következő 3 bélyegképként; mind a `FotoLightbox`-ban (40. javítás). Ha nincs fotó: a fotóhely elmarad, a szöveg a teljes szélességben (6 hasáb) – szürke helykitöltő élesben nincs.

### Mobil
A három tó szakaszában a fotó fölötti rés mobilon egyforma (a Kertalja erdőzöld szakaszában is ugyanannyi, mint a két világosban; Norman, 11. 18.). Egymás alatt: fejléc, légifotó (375 × 300, csak sorszámos jelölők; a jelmagyarázat a képaláírásban), tények 2 × 2, Egy pillantásra (sávok teljes szélességben, a keletkezés listaként), tavanként: fotó-Slider (húzás, „1 / 12”, lightbox), szöveg, adatsorok, telepítés. Indulás előtt egymás alatt.

## Adat (Keystatic + Zod)
- `tavak` (meglévő): `nev`, `sorrend`, `rovidLeiras`, `terulet`, `keletkezes`, `melyseg` (szöveg), `ejszakaPartrol`, `ejszakaCsonakbol`, `fotok`, törzs.
- **Új mezők a `tavak`-ban** (mind opcionális): `jelleg` (szöveg, pl. „tőzegbánya-tó”), `viztercod` (szöveg), `atlagMelyseg` (szám, m – a sávhoz; a `melyseg` szöveg marad a kiíráshoz), `maxMelyseg` (szám, m), `kiemelesek` (lista, max. 3 rövid szöveg), `terkepX` / `terkepY` (0–100, a jelölő helye a légifotón), `fotok` elemenként `felirat` (ha egyszerűen bővíthető; különben marad a mostani).
- **Új singleton: `tavakOldal`**: H1, bevezető, légifotó + képaláírás (a jelölőkkel).
- **Számolt:** Σ terület, legmélyebb pont, a sávok aránya, legutóbbi telepítés tavanként, „Ma” az idővonalon.
- A tényekben a „4 km Harkánytól” a főoldali tényekből jön (ugyanaz a forrás).

## Szöveg
A hosszú leírások a mostani oldal szövegéből készültek, tömörítve és nyelvileg javítva (Figma `985:306`, `985:345`, `985:384`). A tartalmi kérdések a `docs/BCM_tisztazando.md`-ben (20–24.).

## Megépítés (Claude Code) – körök
1. **Adat:** új mezők + `tavakOldal` singleton (Keystatic + Zod), a három tó kitöltése a Figma szövegeivel; a hiányzók üresen (narancs helykitöltő az oldalon).
2. **Oldal felső fele:** fejléc, légifotó jelölőkkel, tények, Egy pillantásra (számolt sávok, idővonal).
3. **Tavak szakaszai + Indulás előtt:** fotó, lightbox, adatsorok, legutóbbi telepítés; mobilon Slider.
4. Ellenőrzés 375, 768 és 1440 px-en; billentyűzet (jelölők, ugrólinkek, lightbox); JS nélkül; térköz-ellenőrző hibátlan; a `/tavak` a sitemapben; a főoldali Tavaink „Mindhárom tó részletesen” és a megamenü linkje ide visz.
