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

### Javítások 10–18 · 1. kör – kész (2026. 11. 12., 375, 768 és 1440 px-en ellenőrizve)
- **Tavaink H2 (13.):** „Nagyhalas horgásztavak, 1977 óta.” (`TavakFo.astro`).
- **Főoldal-átrendezés (14.):** a `VersenynaptarFo`, `TelepitesekFo`, `Szabalyzatok` kikerült az `index.astro`-ból (a fájlok maradnak). Sorrend: Hero → Gyors infó → Tavaink → Miért nálunk → Szállás → CTA → Blog → Támogatás. A linkek már eddig is `/versenyek` / `/telepitesek` oldalra mutattak (ezek az oldalak még nincsenek meg); nincs két brand szakasz egymás mellett; a `datumok.ts` hiányzó elemeknél sem dob hibát (konzol tiszta).
- **Kártyalogók (16.):** 7 helykitöltő, mobilon és desktopon is egy sorban; szűkebb helyen `flex-wrap`-pel szabályosan tör.
- **Listarések (17.):** közös ok: desktopon a cellák csak balra tolódtak a hasábköz közepéig, jobbra nem → 13 px rés, megszakadó alsó vonal. Javítás: `&:not(:last-child)` jobbra is kitol (`TavakFo` tények és tavak, `MiertNalunk`, `SzallasFo`); rés 0, a vonal folytonos, a szöveg nem mozdult. A minta egysoros listára épül (CSS-megjegyzés jelzi).

### Javítások 10–18 · 2. kör – kész (2026. 11. 12., 375 és 1440 px-en ellenőrizve)
- **Következő verseny cella (15.):** a Gyors infó 4. cellája az Útvonal helyett (`GyorsInfo.astro`; az útvonal a CTA-ban marad). Érték a kezdőnap („Május 12.”), részlet: név + „5 nap · május 12–16. · tó”, narancs „Még N nap” címke (`Eyebrow signal` + `data-meg-nap`), link „Versenynaptár →” → `/versenyek`. „Most zajlik” és „Még nincs kiírva” állapot.
- Minden még véget nem ért versenyhez két időablak (következő / folyamatban), a végén „nincs kiírva”; a `datumok.ts` meglévő `data-latszik-tol/ig` logikája választ, így ritka build mellett is jó állapot látszik; JS nélkül a build idejű változat. Új segéd: `versenyHonapNapok` (`bcm.ts`, nem törő szóközzel).

### Javítások 10–18 · 3. kör – kész (2026. 11. 12., 375 és 1440 px-en, valódi görgetéssel ellenőrizve)
- **Info-sor (11.):** desktopon és mobilon azonosan: az oldal tetején látszik, lefelé görgetve felcsúszik (`.is-info-hidden` → `top: -info`), felfelé görgetve bárhol visszajön; 200 ms, `prefers-reduced-motion` esetén azonnali (base.css). A felfelé irány a fordulóponttól 48 px után számít, így a nav 88 → 56 px-es zsugorodásakor fellépő 32 px-es görgetéshorgony-ugrás nem hozza vissza. Nyitott mobilmenüben az állapot nem változik (rejtett sorral a lap 100svh − sáv). Tab-fókusz a sorban előhozza (`:has(:focus-visible)`).
- **Videógomb (12.):** csak ikon, 44 × 44 px; `aria-label` állapot szerint „Videó megállítása” / „Videó indítása”, `aria-pressed` helyett `data-paused` (a változó felirat mellett ellentmondásos lenne). A felirat-sor magassága nem nőtt.

## Lezárás előtt: javítások (Norman, 2026. 11. 10–11.)
A lista még bővül. Az 1–9. és 11–17. pont kész (lásd fent).

10. **Animációk** (döntés: Norman, 2026. 11. 11.; a korábbi „csak színváltás” szabály felülírva). Minden 200 ms, `prefers-reduced-motion` esetén kikapcsol; csak CSS (a nav-hoz a meglévő görgetésfigyelő script), külső könyvtár nélkül.
    - Nyíl (`→` linkek, kártyák): hoverre/fókuszra 0,25em-et jobbra mozdul.
    - Lenyíló „+”: nyitáskor 45°-ot fordul („×”), záráskor vissza.
    - Mobilmenü és GYIK modal (`<dialog>`): be- és kiúszás / áttűnés.
    - Nav magassága: a görgetéskori 88 → 56 px váltás animált (a logó mérete is).
    - **Nincs:** görgetésre beúszó szakaszok, számfelpörgetés, parallax.
### Főoldal-átrendezés és további javítások (Norman, 2026. 11. 12.)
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
