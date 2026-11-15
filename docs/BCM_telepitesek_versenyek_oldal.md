# BCM Kovácshida – Telepítések (`/telepitesek`) és Versenyek (`/versenyek`) oldal – v0.1, 2026. 11. 15.

*Figma: „Web” oldal, `06 · Telepítések és Versenyek oldal` szekció (`937:280`). Telepítések: desktop `937:281`, mobil `939:280`. Versenyek: desktop `938:280`, mobil `939:409`. Mindkét oldal a főoldalról kivett szakasz-komponensre épül (`TelepitesekFo`, `VersenynaptarFo`), azokat újrahasznosítja.*

## Közös
- Nav: a Telepítéseknél a „Horgászat”, a Versenyeknél a „Versenyek” aktív (a meglévő aktív-menüpont szabály).
- Fejléc: címke, H1 (tagline-szerű, on-brand), bevezető.
- Egy-egy **teljes szélességű, kifutó fotó** a szöveg megtörésére (desktop 1440 × 640, mobil 375 × 280; Norman, 2026. 11. 15.): Telepítéseknél az erdőzöld szakasz és az archívum között (telepítés a parton), Versenyeknél a naptár és a Nevezés között (verseny, hajnal). A meglévő `FotoSav` komponens (Árak oldal).
- Archívum évenként, legfrissebb elől; évfejléc H3 + számolt évösszesítő; sorok a főoldali versenynaptár-sor mintáján (nagy napszám + hónap-címke, vonalak, rés nélkül). Az utolsó 2 év a lapon, a régebbiek „Régebbi évek →” mögött (évenkénti oldal vagy kinyitható blokk – fejlesztéskor eldönthető, egyszerűbb: minden év a lapon, csak a 2 legutóbbi nyitva, `<details>`).
- Minden szám az adatból számolódik (összesítők, eltelt napok, visszaszámlálás), kézi állapotmező nincs.
- **A tartalom egyelőre nem változik:** a Figma sorai minták; a valódi adatok a mostani élő oldalakról jönnek át (lásd lent), változtatás nélkül.

## Telepítések
| Rész | Tartalom |
|---|---|
| Fejléc | „Horgászat · Telepítések”, H1 „Rendszeresen telepítünk.”, bevezető |
| Legutóbbi / Következő / Idén eddig | a főoldali `TelepitesekFo` (erdőzöld), az „Összes telepítés →” link nélkül |
| Korábbi telepítések | szűrő-gombok: Mind · Szödönyi-tó · Kertalja-tó · Új-tó (kliensoldali szűrés; JS nélkül minden látszik; mobilon vízszintesen görgethető sor). Évenként: „2026 · 9 telepítés · 5 640 kg”. Sor: dátum · tó · hal (pl. „600 kg ponty · 150 kg amur”, `Web/H5`) · részlet (átlagsúly, darab) · „Fotók →” ha van blogbejegyzés |

**Tartalommodell-változás:** a régi oldalon van darabszámos telepítés is (pl. 2022. május 23.: 3 000 db süllő, 2 000 Kertalja · 1 000 Szödönyi), és több tavas is. Ezért a `telepitesek.tetelek` elemén a `kg` **vagy** `db` kötelező (legalább az egyik), és egy telepítés több tóra is vonatkozhat (`to` → lista, vagy tételenként tó). Az évösszesítőben a kg-ok összege; a darabos tételek külön („+ 3 000 db süllő”).

**Átköltöztetés:** a mostani https://www.kovacshidaitavak.hu/telepitesek összes bejegyzése (2021. október 26. óta), változatlan adatokkal, a CMS-be (`telepitesek` gyűjtemény). A régi szöveges leírásból kinyert adat (dátum, tó, halfaj, kg/db, átlagsúly); ahol a szöveg több (pl. „később süllő is érkezik”), az a `megjegyzes` mezőbe.

## Versenyek
| Rész | Tartalom |
|---|---|
| Fejléc | „Versenyek”, H1 „Sporthorgászatra tervezve.” (2. tagline), bevezető |
| Következő verseny + Idén még | a főoldali `VersenynaptarFo`, **minden** jövőbeli versennyel (a főoldalon csak az első néhány), a „Teljes versenynaptár →” link nélkül; „Utána jön” helyett „Idén még” |
| Következő verseny gombjai | „Nevezés: hívás” (elsődleges) mellett „+ Naptárba” **másodlagos gomb** (keret grafit, kitöltés nélkül, `.ics`); mobilon a kettő egymás alatt, teljes szélességben. Az „Idén még” lista soraiban a „+ Naptárba” link marad. A komponens közös a főoldallal, ott is így jelenik meg (Norman, 2026. 11. 15.) |
| Nevezés (erdőzöld) | H2 „Nevezni a halőrháznál vagy telefonon tudsz.”, halőrház telefon (CMS), 3 rövid sor (helyek korlátozottak; díj és kiírás a verseny bejegyzésénél; versenyen a horgászrend alól felmentés adható) |
| Eredmények | évenként: 4 statisztika-cella (Versenyek, Versenynapok, Összes fogás, Legnagyobb hal – a lezárt versenyekből számolva, a főoldali üres-állapot mintája), majd sorok: dátum · verseny + tó és napok · győztes · fogás · legnagyobb hal · „Beszámoló →” (blogbejegyzés, verseny kategória). Mobilon a statisztika 2 × 2, a sor adatai egy kis szöveges sorban |

Adat: a meglévő `versenyek` gyűjtemény (`gyoztes`, `fogottKg`, `legnagyobbHal`, `beszamolo`, `kiiras`) elég; a nevezési díj a verseny bejegyzésébe (`kiiras`) kerül. A `.ics` „+ Naptárba” link minden jövőbeli sorban marad.

## Megépítés (Claude Code)
1. Tartalommodell: `telepitesek` – `kg` vagy `db`, több tó; Keystatic-séma magyar címkékkel; a meglévő 5 bejegyzés nem változik.
2. `src/pages/telepitesek.astro`, `src/pages/versenyek/index.astro` (a meglévő `versenyek/[slug].ics.ts` mellé), a főoldali komponensek újrahasznosítva (prop: link elrejtése, „Idén még” felirat, összes jövőbeli verseny).
3. Archívum-sor és évösszesítő komponens közösen a két oldalra.
4. Szűrő: kis script, `data-to` attribútum alapján; `aria-pressed` a gombokon.
5. Az élő oldal telepítéseinek átköltöztetése külön lépés (sok bejegyzés) – előtte mutasd meg 3 bejegyzés átalakítását jóváhagyásra.
6. Ellenőrzés 375 és 1440 px-en; a főoldal változatlan.
