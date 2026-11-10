# BCM Kovácshida – Főoldal építés: állapot – 2026. 11. 10.

*Folytatás: docs/BCM_atadas_fooldal_epites.md. Ez a doksi azt rögzíti, mi került a repóba, és mi van még hátra.*

## Kész és böngészőben ellenőrizve (1440, 375, 320 px; dev szerver 127.0.0.1:53181)
- **Alapok:** `base.css` tokenek (színek, φ-skála, térközök, `--viewport-min: 375`, sarok 0, `--signal-500` narancs, `--number-xl` + `.text-style-number-xl` = `min(token, 29.4vw)`), `.text-style-ui`, `.text-style-eyebrow`, `hyphens: auto` a címeken, `--focus-color`, `--text-2` 70%. `utilities.css`: `col-span-*`, `col-start-*` (`-sm-`, `-md-`, `-lg-`), `.tabular-nums`, `.background-3`. `patterns.css`: `.link`, `.signal-square`, `.placeholder`. Archivo **helyi fájlokból** (`src/assets/fonts/archivo-*.ttf`, Astro `fontProviders.local()`), nincs Google-link. `trailingSlash: "never"`, `consts.ts`, `lang="hu"`. Gomb: sarok 0, Medium, min. 56 px. Eyebrow: marker nélkül + `signal` variáns.
- **Tartalom:** `src/content.config.ts` + helykitöltő fájlok (`beallitasok`, `arlista`, `tavak`, `telepitesek`, `versenyek`, `blog` + `telepites` kategória, `gyik`, `oldalak`). Segédfüggvények: `src/utils/bcm.ts`.
- **Nav** (info-sor, rácsos menü, Horgászat megamenü, Blog + és Kapcsolat + lenyíló, görgetve 56 px, mobil teljes képernyős menü), **lábléc** (erdőzöld, K4 sarok, nagy BCM felirat).
- **Szakaszok:** `section/HeroMain`, `content/GyorsInfo` (GYIK `<dialog>` működik), `VersenynaptarFo` (+ üres állapot), `TelepitesekFo`, `TavakFo`, `MiertNalunk`, `SzallasFo`, `CtaMain`, `BlogFo`, `Szabalyzatok`, `Tamogatas`.
- **Dinamika:** `src/scripts/datumok.ts`; `.ics` végpont `src/pages/versenyek/[slug].ics.ts` (ellenőrizve).
- Nincs vízszintes görgetés 320 / 375 / 1440 px-en; a szakaszmagasságok desktopon ±100 px-en belül egyeznek a Figmával.
- Előnézet: https://kovacshidaitavak.norman-pal0320.workers.dev/

## Lezárás előtt: javítások (Norman, 2026. 11. 10.)
A lista még bővül.
1. **Térközök a szövegblokkokban:** a cím, a kenyérszöveg és a link túl közel van egymáshoz (pl. Blog kártya: cím → szöveg → „Elolvasom”; Telepítések: a legutóbbi telepítés sorai). Sortávot és a blokkok közti térközt is ellenőrizni a Figmához és a tokenekhez (`--space-*`) képest, az egész oldalon.
2. **Nagy BCM logó desktopon (alapállapot, nem görgetett):** a „C” alsó és felső íve le van vágva. Gyanú: az SVG viewBoxa vagy a tartó magassága / `overflow` vágja. A C a betűmagasságon picit túllóg (Figmában 343,3 a 343-as kereten).
3. **Aláhúzás távolsága:** egyes linkeknél túl messze van a szövegtől (GYIK-kérdések, lábléc linkjei). Egységesen a `.link` mintában: `text-underline-offset` kisebbre.
4. **Aláhúzás vastagsága:** legyen picit vékonyabb (`text-decoration-thickness`), mindenhol azonos.
5. **Mobil: a hírsáv eltűnik, ha megnyílik a menü.** Maradjon látható (a menülap alatta kezdődjön, vagy a sáv legyen felette).
6. **Telepítés és verseny alsó sávja:** az egész sáv legyen kattintható, ne csak a nyíl (kiterjesztett link: `a::after { inset: 0 }`, a fókuszkeret a teljes sávon).
7. **Safari:** az adószámot telefonszámnak ismeri fel és linkké alakítja. Megoldás: `<meta name="format-detection" content="telephone=no">`, a valódi telefonszámok maradnak `tel:` linkek.
8. **Horgászat menü sorrendje:** Tavak, Jegyek és árak, Horgászrend, Házirend, **Alapszabály**, Telepítések (az Alapszabály a Telepítések elé). Desktop megamenü, mobil menü, lábléc egyezzen.
9. **Egyszerre csak egy lenyíló lehet nyitva** (desktop és mobil menü): ha `<details>`, közös `name` attribútum; ha script, nyitáskor a többi bezárul. Esc és kívül kattintás zár.
10. **Animációk:** a korábbi döntés (csak gomb- és linkszínváltás) felülírva – a kör és a lista még egyeztetés alatt, **addig ne építsd**. `prefers-reduced-motion` esetén kikapcsol; csak CSS / Lumos, külső animációs könyvtár nélkül.

## Hátra (a javítások után)
- `noindex` a workers.dev előnézetre (`X-Robots-Tag` vagy `robots.txt`); élesen nem.
- Tartalmi ellentmondás: kiemelt szám 30 ha, a három tó összege 28,4 ha.
- Facebook-link: valódi oldal URL-je.
- 768 / 1024 px ellenőrzés, billentyűzetes bejárás, `prefers-reduced-motion`.
- A Lumos skillek közül a `lumos-import-figma` csak útmutatóként volt használva (a `convert.mjs` nem futott); a `lumos-audit-props` még nem futott.
- Valódi videó → `HeroMain video="/…"`; kártyalogók, térképkép, fotók.
- Nem megtervezett: Blog lenyíló, megamenü 6. pont (Alapszabály) – Figmában.
