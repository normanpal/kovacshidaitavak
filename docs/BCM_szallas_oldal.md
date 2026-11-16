# BCM Kovácshida – Szállás oldal (`/szallas`) és foglaltsági naptár – v0.1, 2026. 11. 16.

*Figma: „Web” oldal, `08 · Szállás oldal (/szallas) + foglaltsági naptár` szekció (`955:280`) – desktop `955:281`, mobil `957:305`, a Keystatic-mező koncepciója `957:540`.*

## Döntések (Norman, 2026. 11. 16.)
- Saját Szállás oldal; a főoldali Szállás szakasz és az Árak oldal végi utalás ide mutat.
- Tartalom: **vendégház (részletesen)**, **sátrazás**, **lakókocsi és áram**.
- Foglalás továbbra is **telefonon**; külső foglalási oldal (Szallas.hu, Booking) nincs.
- A Google-táblázatos foglaltsági naptár helyett **saját naptár a weboldalon**, adat a CMS-ben; szerkesztés **kattintós naptárral a Keystatic-ben (D változat)**, ha nem túl nagy munka – ha az egyedi mező nem működik megbízhatóan, a tartalék a sima dátumpáros űrlap (A változat), ugyanazzal az adattal.

## Felépítés (desktop)
| Rész | Tartalom |
|---|---|
| Nav | „Szállás” aktív |
| Fejléc | Címke „Szállás”, H1 „Vízpart, amihez visszatérsz.” (3. tagline), bevezető; ugrólinkek sorszám és nyíl nélkül (Vendégház · Foglaltság · Sátrazás · Lakókocsi és áram); kifutó fotó |
| Három lehetőség | 3 × 4 hasáb, vonalas: sorszám, ikon (vendégház, sátor, lakókocsi), név, egy sor, ár + egység (az `arlista` Szállás kategóriájából) |
| 01 Vendégház | H2 + bevezető; galéria: 1 nagy (8 hasáb) + 2 kisebb (4 hasáb) + „Mind a 12 fotó →” (lightbox); 4 jellemző ikonnal (vendégház, horgászhely, **új `ikon/agy`** az ágyneműhöz, áram a klímához); 3 hasábos szabályok (Bérleti díj, Érkezés és távozás, Fenntartott horgászhely); „Fontos” sor: állat nem vihető be |
| Foglaltság | H2 „Mikor szabad a vendégház?”, „Frissítve: [dátum]”; **3 hónap** egymás mellett, „← Előző / Következő →”; jelmagyarázat; „Foglalni telefonon tudsz” + Hívás gomb |
| Fotó | kifutó (sátor és lakókocsi a parton) |
| 02 Sátrazás / 03 Lakókocsi és áram | két hasáb: H2, bevezető, árak (vonalas sorok), feltételek |
| Foglalás | világos szakasz erős felső vonallal (az erdőzöld lábléc előtt nem lehet még egy erdőzöld): „Hívd a halőrházat, megnézzük együtt, mikor jöhetsz.” + telefon |
| Lábléc | a meglévő |

Mobil: ugyanez egymás alatt; a három lehetőség soros lista; a galéria lapozható; a naptár **1 hónap**, nyilakkal és húzással lapozható; a Hívás gomb teljes szélességű.

A Sátrazás és a Lakókocsi szövegei helykitöltők (`[ár]`, `[Helykitöltő: …]`); a vendégház szövegei a mostani oldalról valók, tömörítve – a végleges szöveg a közös átnézéskor (docs/BCM_tisztazando.md).

## Foglaltsági naptár – megjelenés
- Napcellák 7 oszlopban (H–V), cellák között 4 px rés, keret nélkül.
- **Szabad:** grafit 6 %. **Foglalt** (az előző és az aznapi éjszaka is foglalt): grafit, tört fehér szám.
- **Érkezés napja** (aznap éjszaka foglalt, előző nem): a cella jobb alsó, átlós fele grafit – délután (14.00-tól) foglalt. **Távozás napja** (előző éjszaka foglalt, aznap nem): bal felső, átlós fele grafit – délelőtt (11.00-ig) foglalt. Így látszik, hogy egy távozás napján új vendég érkezhet.
- **Ma:** kis narancs négyzet a cella sarkában. Elmúlt napok halványítva.
- Jelmagyarázat a naptár alatt. A naptár akadálymentes: `<table>` vagy rács `role="grid"`, minden napnak szöveges állapota („november 6., foglalt”); a szín nem egyedüli jelzés.
- JS nélkül a 3 hónap (mobilon is egymás alatt) statikusan látszik; JS-sel lapozható (előre legfeljebb 12 hónap).

## Adat
- Új singleton vagy gyűjtemény: `src/content/foglalasok/vendeghaz.yaml`
  ```yaml
  foglalasok:
    - { erkezes: 2026-11-05, tavozas: 2026-11-09 }   # éjszakák: 5–8.
    - { erkezes: 2026-11-20, tavozas: 2026-11-22 }
  ```
- **Személyes adat nincs benne** (név, telefon): a fájl és a naptár nyilvános.
- A „Frissítve” dátum a fájl utolsó módosításából (git) vagy egy `frissitve` mezőből – a Claude Code döntse el, melyik megbízhatóbb a Cloudflare-buildben.
- Elmúlt foglalások: maradhatnak a fájlban; a naptár csak a mai hónaptól mutat. Évente egyszer törölhetők.
- Ütközés (átfedő foglalás) mentéskor figyelmeztetés a CMS-ben; a build ne álljon le miatta.
- Ugyanez később a többi szállásra is kiterjeszthető (`foglalasok/<szallas>.yaml`), most csak a vendégház.

## Szerkesztés a Keystatic-ben (D változat)
Koncepció: Figma `957:540`.
- Egyedi mező a Keystatic-sémában: havi naptár; **első kattintás = érkezés, második = távozás**, a kettő közti éjszakák foglaltak lesznek. Meglévő foglalásra kattintva: törlés vagy módosítás. Alatta a foglalások listája („nov. 5. – nov. 9. · 4 éjszaka · Törlés”).
- A mező értéke ugyanaz a lista, mint fent (`erkezes`, `tavozas`), tehát a fájl formátuma nem függ a felülettől.
- Figyelmeztetés a mező alatt: „Nevet, telefonszámot ide ne írj – a naptár nyilvános.”
- **Kockázat:** a Keystatic egyedi mezőinek felülete nem hivatalosan dokumentált; egy Keystatic-frissítésnél karbantartást igényelhet. **Tartalék (A változat):** `fields.array(fields.object({ erkezes: fields.date(), tavozas: fields.date() }))` – egy sor cserével, adatvesztés nélkül.
- Ha a D változat több mint egy környi munka, előbb az A változat menjen élesbe, a D utána.

## Ikonok
- A szakaszcímek és az áttekintő kártyák fölött nincs sorszám (01–03), csak cím + ikon (Norman, 2026. 11. 16.).
- Új ikon a készletben: `ikon/agy` (Figma Graphics oldal, `959:487`), a meglévők rácsán (96 px, 6 px-es szögletes vonal). SVG-exportja a `src/assets/icons/` közé kerüljön.
- Az ikonok méretezése arányos (a vonalvastagság is skálázódik: 42 px-en kb. 2,6 px, 33 px-en kb. 2 px), ahogy a főoldalon.

## Megépítés (Claude Code)
1. Adat: `foglalasok` (Zod-séma: dátumok, `tavozas > erkezes`), Keystatic: előbb az A változat (űrlap), majd az egyedi naptármező (D).
2. Naptár-komponens (`Foglaltsag`): a cellaállapotok az éjszakákból számolva; a „Ma” és a halványítás a böngészőben a meglévő dátumscripttel (a statikus HTML a build napja szerint készül).
3. `src/pages/szallas.astro` a Figma szerint, a meglévő mintákból (fotósáv, vonalas sorok, ikonok, gombok). A főoldali Szállás szakasz „→” linkje és az Árak oldal utalása ide mutasson.
4. Ellenőrzés 375 és 1440 px-en, billentyűzettel, JS nélkül; egy foglalás felvétele és törlése helyben a Keystatic-ben.
