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

### Javítások 1. kör – kész (2026. 11. 10., 375 és 1440 px-en ellenőrizve)
- **Térközök (1.):** a `text-box: trim-both cap alphabetic` miatt a látható távolság = Figma-doboztávolság + a két szöveg vágása. Ez alapján a legközelebbi `--space-*` tokenre állítva (eltérés ≤ 4,5 px): `BlogFo` (kiemelt kártya margók, lista `gap`), `TelepitesekFo` (`_what` `gap`, sorok `row-gap` és padding), `TavakFo` (tény `gap`, tó-szöveg és adat margó), `MiertNalunk` (szolgáltatás `gap`, ikon margó), `SzallasFo` (`_type_body` `gap`, ár margó), `Szabalyzatok` (elemek közti margó), `CtaMain` (akció-szöveg margó).
- **BCM logó (2.):** `src/assets/logo/bcm-felirat.svg` viewBox `0 -0.5 125.332 34` (nav és lábléc).
- **Aláhúzás (3–4.):** új tokenek a `base.css`-ben: `--link-underline-thickness: 0.05em`, `--link-underline-offset: 0.15em`. A `.link` és minden saját aláhúzás (Blog „Tovább”, GYIK, lábléc, nav aktív címke, hero szünet) ezeket használja. Hoverkor a vastagság nem változik, csak a szín.

### Javítások 2. kör – kész (2026. 11. 10., 375 és 1440 px-en ellenőrizve)
- **Info-sor a mobilmenünél (5.):** a felső info-sor (nyitvatartás, Hívás) nyitott menünél is látszik, a menülap alatta kezdődik; a lap magassága ezzel számol (`Nav.astro`).
- **Alapszabály (8.):** bekerült a Horgászat menübe a Telepítések elé (megamenü és mobilmenü közös tömbből). A lábléc marad (Információk: Horgászrend, Házirend, Alapszabály).
- **Egy lenyíló (9.):** nyitáskor a többi bezárul desktopon és mobilon is. Esc: előbb a nyitott lenyílót zárja (fókusz vissza a gombra), utána a mobilmenüt. Kívül kattintás desktopon zár.

### Javítások 3. kör – kész (2026. 11. 10., 375 és 1440 px-en ellenőrizve)
- **Kattintható hírsáv (6.):** a hero „Verseny” / „Telepítés” sora teljes szélességében link (`.hero-main_news_link::after { inset: 0 }`), a fókuszkeret a teljes soron (`:has(:focus-visible)`), hoverkor az aláhúzás színt vált. Mobilon a „→” `aria-hidden`, a link neve `sr-only` szöveg.
- **Safari-adószám (7.):** `<meta name="format-detection" content="telephone=no">` a `BaseHead`-ben; a `tel:` linkek változatlanok. Valódi iPhone-on még nincs kipróbálva.

## Lezárás előtt: javítások (Norman, 2026. 11. 10–11.)
A lista még bővül. Az 1–9. pont kész (lásd fent).

10. **Animációk** (döntés: Norman, 2026. 11. 11.; a korábbi „csak színváltás” szabály felülírva). Minden 200 ms, `prefers-reduced-motion` esetén kikapcsol; csak CSS (a nav-hoz a meglévő görgetésfigyelő script), külső könyvtár nélkül.
    - Nyíl (`→` linkek, kártyák): hoverre/fókuszra 0,25em-et jobbra mozdul.
    - Lenyíló „+”: nyitáskor 45°-ot fordul („×”), záráskor vissza.
    - Mobilmenü és GYIK modal (`<dialog>`): be- és kiúszás / áttűnés.
    - Nav magassága: a görgetéskori 88 → 56 px váltás animált (a logó mérete is).
    - **Nincs:** görgetésre beúszó szakaszok, számfelpörgetés, parallax.
11. **Info-sor (nav feletti sáv) – új viselkedés, desktopon és mobilon azonosan** (a korábbi 5. pontot pontosítja):
    - Az oldal tetején látszik.
    - Lefelé görgetéskor felcsúszik és eltűnik a nav fölött (ahogy most mobilon).
    - Felfelé görgetéskor bárhol az oldalon újra megjelenik.
    - Nyitott mobilmenüben csak akkor látszik, ha zárt menünél is látszana (a menü nyitása nem hozza elő és nem tünteti el). (Jóváhagyva: Norman, 2026. 11. 11.)
    - Az animáció a 10. pont szerint 200 ms; `prefers-reduced-motion` esetén azonnali váltás.
12. **Hero „Videó megállítása”:** a látható szöveg kikerül, csak az ikon marad. Az akadálymentes név maradjon (`aria-label`, állapot szerint „Videó megállítása” / „Videó indítása”), a kattintható terület legalább 44 × 44 px.
13. **Tavaink H2:** „50 éve Baranya legnépszerűbb nagyhalas horgásztava” helyett **„Nagyhalas horgásztavak, 1977 óta.”** (döntés: Norman, 2026. 11. 12.; a 11. 11-i „Három tó, 1977 óta.” helyett). `TavakFo.astro`, a záró pont maradjon.

### Főoldal-átrendezés és további javítások (Norman, 2026. 11. 12.)
14. **Szakaszok le a főoldalról, a komponensek maradnak:** `VersenynaptarFo`, `TelepitesekFo`, `Szabalyzatok` kikerül az `index.astro`-ból (import is), de a fájlok nem törlődnek – a Versenyek / Telepítések aloldalak szakaszai lesznek, a Szabályzatok máshol kerülhet elő. Az új sorrend: Hero → Gyors infó → Tavaink → Miért nálunk → Szállás → CTA → Blog → Támogatás → lábléc. Ellenőrizni:
    - ami eddig ezekre a szakaszokra mutatott (hírsáv, horgonyok, „Teljes versenynaptár”, „Telepítések” linkek), az a `/versenyek` és `/telepitesek` oldalra mutasson (horgony helyett);
    - két erdőzöld (`theme="brand"`) szakasz ne kerüljön egymás mellé;
    - a `datumok.ts` ne dobjon hibát, ha a hiányzó szakaszok elemeit nem találja.
15. **Gyors infó – Útvonal helyett „Következő verseny” cella** (a 4. cella):
    - címke: „Következő verseny”; érték (H3, mint a többi cellában): a kezdőnap, pl. „Május 12.”;
    - alatta 1–2 sor részlet: a verseny neve, a napok (pl. „5 nap · május 12–16.”), a tó; és a „még N nap” narancs címkén (a meglévő dátumscripttel);
    - link: „Versenynaptár →” → `/versenyek`;
    - adat a `versenyek` gyűjteményből: a legközelebbi, még nem véget ért verseny. Ha épp tart: érték „Most zajlik”, alatta a név és „május 12–16.”. Ha nincs kiírt verseny: érték „Még nincs kiírva”, alatta „A következő szezon versenyei hamarosan.”, link ugyanaz;
    - az állapotot (következő / folyamatban / lezárt) a meglévő `data-` dátumos script dönti el, ugyanúgy, mint a hírsávnál; JS nélkül a dátum látszik;
    - az útvonal továbbra is a CTA (megközelítés) szakaszban van, onnan nem tűnik el.
16. **Gyors infó, Napijegy cella: 7 kártyalogó-helykitöltő** (most 6; `GyorsInfo.astro`, `length: 6` → 7). Mobilon is férjen ki törés nélkül, vagy törjön szabályosan két sorba.
17. **Felesleges rés a listák soraiban → 0** – a soros adatlistákban a sorok/cellák között kb. 20 px üres köz van. Javítani nullára, a sorokat csak a vonal válassza el (dupla vonal ne legyen):
    - Tavaink: a tavak adatai (terület, mélység stb.);
    - Miért nálunk › „Ami a parton vár” lista;
    - Szállás: a fotók alatti 3 hasábos rács.
    Valószínűleg közös ok (`gap` a vonalas listán) → egy helyen javítani, ha közös a minta.
18. **Szállás vízszintes görgetője desktopon egérrel is húzható** (most csak a gombokkal): `pointerType === "mouse"` esetén húzás = görgetés, kurzor `grab` / `grabbing`; húzás után a kártyára ne kattintson rá; a scroll-snap a húzás alatt ki, elengedéskor vissza. A gombok, a billentyűzet és az érintéses görgetés maradnak. Előbb nézd meg, van-e erre a Lumosban kész minta / komponens.

## Hátra (a javítások után)
- `noindex` a workers.dev előnézetre (`X-Robots-Tag` vagy `robots.txt`); élesen nem.
- Tartalmi ellentmondás: kiemelt szám 30 ha, a három tó összege 28,4 ha.
- Facebook-link: valódi oldal URL-je.
- 768 / 1024 px ellenőrzés, billentyűzetes bejárás, `prefers-reduced-motion`.
- A Lumos skillek közül a `lumos-import-figma` csak útmutatóként volt használva (a `convert.mjs` nem futott); a `lumos-audit-props` még nem futott.
- **Hero videó optimalizálása:** a `public/video/bcm_hero.mp4` 23,8 MiB, 8,8 Mbit/s (1920 × 1080, 22,6 mp) – túl nehéz egy háttérvideóhoz. Cél: 2–2,5 Mbit/s, kb. 6–7 MB, ugyanazzal a fájlnévvel; mellé `poster` állókép az első kockából (`public/video/bcm_hero.jpg`), és a `HeroMain` kapjon `poster` propot. A tömörítést a claude.ai-oldal elvégezheti.
- Kártyalogók, térképkép, fotók.
- Nem megtervezett: Blog lenyíló, megamenü 6. pont (Alapszabály) – Figmában.
