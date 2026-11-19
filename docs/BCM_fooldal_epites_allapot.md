# BCM Kovácshida – Főoldal építés: állapot – 2026. 11. 10.

*Folytatás: docs/BCM_atadas_fooldal_epites.md. Ez a doksi azt rögzíti, mi került a repóba, és mi van még hátra.*

## Holnap innen folytatjuk (2026. 11. 19.)
- **Hol tartunk:** az új oldalak mind készen vannak – Tavak, Kapcsolat, GYIK, Egyesület, Adatvédelem, Impresszum, 404 (a véglegesítés 5. köre lezárva; részletek lent, a saját szakaszaikban). A hátralévő körök közül az 1. (javítások 44–49, 52, 53) kész – lent: „Javítások 44–49, 52, 53 – kész”.
- **A hátralévő körök sorrendje:**
  1. ~~Javítások 44–49 + 46/53 (közös „szöveges gomb” minta) + 52.~~ – kész (2026. 11. 19.).
  2. ~~36 – Keystatic magyarul (`locale`).~~ – kész (2026. 11. 19.; lent, a 36. pontnál).
  3. ~~37 + 40 – görgetők billentyűzettel, közös lightbox.~~ – kész (2026. 11. 19.; lent, a 37. és a 40. pontnál).
  4. ~~30–35 + 35a + 31 – Lumos-takarítás.~~ – kész (2026. 11. 19.; lépésenként külön commit, B–G):
     - **B (30, 33):** rácselhelyezési utility-k törölve (lent: szándékos eltérés), `--_szallas-inset`. **C (31):** oldalfájlban nincs CSS (Szállás, 404, GYIK, Kapcsolat, Egyesület komponensei). **D (34, 32):** 26 nyers térköz tokenre (mindhárom szélességen ≤ 2 px); nyers maradt: Foglaltsag (border-spacing + fix cella), Footer nyitvatartás-sorai (`0.25rem` / `0.375rem`; utólag visszaállítva: soronként +2 px, a négy sor a lábléc saját magasságát 1440-en 8 px-szel növelte – a ≤ 2 px-es szabály a láblécre összeadódva nem teljesült; a lábléc főoldali 24 px-es elmozdulása viszont csak a fölötte lévő ≤ 2 px-es változások összege), TavakOsszevetes (jelölő-eltolások), Nav:680 (vegyes értékek), HeroMain:350 (képlet), további 48 érték > 2 px-re esett volna. Ikonok: `--icon-size-large` 42 px, `--icon-size-medium` 33 px (31,5 → 33). **E (35a):** közös `InfoFejlec`, 0 pixel eltérés, nyomtatási nézet rendben.
     - **F:** közös `.foto-link` nagyítós hover (3%, a keret vág; `:focus-visible` ugyanígy; csökkentett mozgásnál nagyítás helyett 85% halványítás), a blog galéria átállt; Szállás nagy rácskép fix arány (861/560, `object-fit: cover`, `--image-focus`) – álló próbafotóval 375/768/1440-en ellenőrizve, utána visszaállítva.
     - **G:** a térköz-ellenőrző 6. esete a `::before`/`::after` vonalakat is méri (CDP `DOM.getBoxModel`); érintett vonalak: Kapcsolat címkék alatti vonal, nav aktív jelzés, HeroMain hírsor-vonal (ha látszik). Próba: elrontott Kapcsolat-rés jelez (−1 / 10). Teljes oldal: 0.
     - **H (38):** ellenőrizve valódi kattintással: a sötétítés mindhárom lenyílónál (Horgászat, Blog +, Kapcsolat +) megjelenik, váltáskor nem villan, Esc zár és a gombra visz, háttérkattintás zár; 375/768-on nincs. Kódváltozás nem kellett.
     - **I (lumos-audit-props, csak lista):** `EvesArchivum.ev` number-prop `@int`/`@min` nélkül; `TenySor` tényelemének `jubileum` mezője ugyanígy; „dokumentálatlan” mezők csak belső adattípusokban (GyorsInfo `Valtozat`/`Cella`, Nav `Sub`/`Item`, HeroMain `Sor`); a 6 `render`-megjegyzés téves (mindenhol első). Javítás Norman döntésére.
     - **Összevetés a kör eleje (v0b) óta:** csak a D szándékolt eltérései (tokenek, ikonok, ebből a lábléc legfeljebb 24 px elmozdulása 1440-en). `astro check` 0, `npm test` 40/40, build rendben, térköz-ellenőrző 0.
  5. `_redirects` – élesítés előtt kötelező.
  6. Titkári útmutató + végső ellenőrzés.
- **Következő:** 5. `_redirects` – a terv kész, jóváhagyásra vár: `docs/BCM_redirects_terv.md` (a régi sitemap mind az 58 URL-je, 4 [?]-es párosítás és 3 javaslat Normannak). A 4. kör pusholva (`ea719f2`; a lábléc nyitvatartás-sorai utólag nyers értékre vissza, lent a D-nél).
- **Nyitott pont – Norman ellenőrzi iPhone-on, az előnézeten (11. 19.):** 46 – a szabályzatok „Hatályos: …” szövege és „Nyomtatás” gombja; 44 – a Gyors infó (03 Napijegy) logósorának rése. Ha valamelyik hibás, új javítási pont.
- **Nyitott pont – Keystatic (36., 11. 19.):** iPhone-on van-e vessző a tizedes mezők billentyűzetén (ha nincs: az útmutató szerint számítógépről); Cloud-bejelentkezés és élő admin; push után az élő Cloud-admin címkéi kikapcsolt böngészőfordítással („Megment” vagy „Mentés”) – az útmutató ezeket használja.
- **Nyitott pont – érintéses lapozás iPhone-on (37 + 40., 11. 19.):** Norman az előnézeten: a főoldali Szállás csúszka, a Szállás mobil galériája, a foglaltsági naptár és a lightbox húzással lapoz-e, a lightbox bezárása után a megnyitó elemen marad-e a fókusz. Ehhez fotó kell a CMS-ben (Szállás › Vendégház fotói, Főoldali fotók) – ma mindkettő üres, ezért az oldalon a galéria nem jelenik meg.
- **Nyitott tartalmi kérdések:** `docs/BCM_tisztazando.md` (új: 37. – a vendégház ára hiányzik az Árlistából, a build figyelmeztet).

## Szándékos eltérések a Lumostól (egy `lumos-upgrade-version` ezeket ne hozza vissza)
- **Rácselhelyezési utility-k törölve (30., 2026. 11. 19.):** a `utilities.css` teljes `col-span-*`, `col-start-*`, `row-start-*` készlete (a `-sm-`, `-md-`, `-lg-` változatokkal, ~420 sor). Nem használta semmi (keresve: `src`, `src/content` Markdown és beágyazott HTML, `keystatic.config.tsx`, `public`); az egyetlen használat (`Nav.astro` › `col-span-lg-4`) a Nav saját `.nav_info_nyitva` szabálya lett. A fájlban a helyén megjegyzés áll.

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

### Javítások 10–18 · 4. kör – kész (2026. 11. 12., 375 és 1440 px-en, headless Edge-ben valódi egér/görgetés eseményekkel ellenőrizve)
- **Animációk (10.):** mind 200 ms (`--open-duration` / `--hover-duration`), `prefers-reduced-motion` esetén a `base.css` kikapcsolja; csak CSS + a meglévő nav-script.
    - Nyíl: minden „→” saját `<span class="arrow" aria-hidden="true">` (34 helyen; a képernyőolvasó nem olvassa fel), hoverre/fókuszra 0,25em-et jobbra (`patterns.css`, `left`, így az aláhúzás megmarad); kártyáknál a testvér link is mozgatja (`:has()`), a Blog kiemelt kártyájánál külön szabály. A Szállás ←/→ gombjai kimaradtak.
    - Lenyíló „+”: egyetlen „+” elem, nyitva 45° („×”), mobilon és desktopon (a „−” és az `::after` kikerült).
    - Mobilmenü: lefelé kinyíló lap (`clip-path`) + menü-áttűnés; záráskor `is-closing`, az `is-open` csak az animáció végén kerül le.
    - GYIK modal: áttűnés + beúszás (mobilon alulról), háttér-áttűnés; `@starting-style` + `allow-discrete`, régebbi böngészőben animáció nélkül.
    - Nav 88 → 56 px: `@property --_bar-height` (initial-value `0px` – `rem`-mel a böngésző eldobja), a logó szélessége is átmenettel.
- **Szállás-görgető húzása (18.):** a Lumos `Slider.astro` húzásmintája a `SzallasFo` scriptjében: csak egér, 6 px küszöb, `grab`/`grabbing`, húzás alatt snap ki, elengedéskor a legközelebbi képre áll, húzás után nincs kép-kattintás (sima kattintás átmegy); gombok, billentyűzet, érintés változatlan.

### Javítások 19–21 – kész (2026. 11. 15., 375, 1440 és 1600 px-en, headless Edge-ben valódi egér/görgetés eseményekkel ellenőrizve)
- **Kártyalogók (19.):** 8 helykitöltő (`GyorsInfo.astro`). 375 és 1440 px-en is egy sorban fér el (266 px a 299 px-es sorban); ahol keskenyebb, a meglévő `flex-wrap` szabályosan töri.
- **Blog lenyíló (20.):** a `.drop` panel pontosan olyan széles, mint a fölötte lévő menücella. A cella a jobb oldali gutterre is kinyúlik (`100% + gutter`), ezért a panel jobb széle is: `inset-inline: 0 calc(var(--site-gutter) * -1)`, az utolsó menüpontnál `0`. Ugyanaz a szabály mindkét lenyílóra; a Kapcsolatnál nem változott semmi (ott a cella és a panel eddig is egyforma volt, 193 px). Mérve 1440 px-en: Blog cella és panel 945–1164, Kapcsolat 1164–1357. A szöveg a panelen belül tör.
- **Szállás görgető (21.):** a sáv balra is az ablak széléig fut. `--szallas-inset` = a tartalom bal szélének távolsága az ablak szélétől (`max(--site-margin, (100vw − --max-width-main) / 2)`); ugyanez a negatív margó, a padding és a `scroll-padding-inline-start`, így a kezdőpozíció és a snap mindig a tartalom bal szélére esik. JS nem változott (a gombok és a húzás a fotók egymáshoz viszonyított helyével számolnak). Ellenőrizve: kezdéskor, ←/→ gombbal, egérhúzással (előre, vissza) és 375 px-en görgetéssel az aktuális fotó mindig pontosan az eyebrow vonalán áll, a számláló követi; 1600 px-en a sáv bal széle a görgetősáv felével (7 px) túlnyúlik, ezt a `body` levágja, nem látszik.
- Nincs vízszintes görgetés (a felhasználó számára; a `body` `overflow-x: clip` – a Tavak kép és a Szállás sáv jobbra kilógó pár pixele már korábban is így volt), nincs konzolhiba, `astro check` 0 hiba.

### Javítások 22–23 – kész (2026. 11. 15., headless Edge-ben képkockánként mérve, 375 és 1440 px)
- **Mobilmenü layout shift (22.):**
    - **Mért ok:** nyitáskor a teljes `.nav_wrap` `position: fixed` lett, kikerült a folyásból. Az oldal tetején a `main` 89 px-et ugrott (89 → 0), görgetve a Chrome scroll anchoringja a `scrollY` állításával (1500 → 1411 → 1500) eltakarta, a Safari (nincs scroll anchoring) nem – ez a felvételen látott ugrás. Elrejtett info-sornál ráadásul a nav `top` átmenete nyitáskor −32 → 0, záráskor vissza csúsztatta a bart (logó, „Bezárás”).
    - **Javítás (`Nav.astro`):** a nav nyitott menünél is `sticky` marad, ugyanazzal a `top`-pal és változatlan barral; csak a `.nav_menu` lesz a lap: `position: fixed`, a bar alsó szegélye alól (`--_sheet-head` + szegély, elrejtett info-sornál csak a bar) az ablak aljáig, saját görgetéssel (`overflow-y: auto`, `overscroll-behavior: contain`). A lefelé kinyíló `clip-path` animáció a menülapra, az áttűnés a lap tartalmára került; a zárás végét jelző `animationend` a menülapot figyeli. A `html` `overflow: hidden` maradt (nem változtat a görgetési pozíción).
    - **Ellenőrizve (375 px, minden képkockán, nyitás és zárás):** az oldal tetején, lefelé görgetve (elrejtett info-sor) és visszagörgetve (látható info-sor) – a `scrollY`, a `main`, a logó és a gomb pozíciója egyetlen képkockán sem változik, kikapcsolt scroll anchoringgal (Safari-szimuláció) sem; a lap a bar szegélye alatt indul (89, ill. 57 px). A lapon belül kinyitott almenü a lapon belül görget, az Esc bezár; desktopon a mega- és a lenyíló menük változatlanok.
- **GYIK modal zárás (23.):**
    - **Mért ok** (Safari-szimuláció: `overlay` kivéve az átmenetből): zárás első képkockáján a dialógus elveszti a `:modal` állapotot, `fixed` → `absolute`, és 375 px-en az ablak aljáról a tetejére ugrik (565 → −65 px), 1440 px-en középről 84 px-re – ott halványul el.
    - **Javítás (`GyorsInfo.astro`):** saját `position: fixed; inset: 0` (a meglévő margók: mobilon alul, desktopon középen) és `z-index` a nav fölött – a pozíció nem a UA `:modal` stílusán múlik.
    - **Ellenőrizve:** Safari-szimulációval és anélkül, 375 és 1440 px-en: zárás közben minden képkockán a helyén marad, onnan halványul és csúszik le; nyitás animációja változatlan; Esc (valódi billentyűesemény), „Bezárás” és háttérre kattintás bezár.
- **Nem tudtam ellenőrizni:** valódi iPhone Safarit – a Safari viselkedését Edge-ben szimuláltam (scroll anchoring ki, `overlay` átmenet ki). Norman, kérlek nézd meg telefonon is.
- `astro check` 0 hiba, nincs konzolhiba.

### Javítás 24 és hero poster – kész (2026. 11. 15., headless Edge-ben, 375 és 1440 px)
- **Favicon, Apple touch ikon, manifest (24.):** a `BaseHead.astro` a doksi szerinti öt `<link>` sort kapta (`favicon.ico` 32×32, `favicon-light.svg` / `favicon-dark.svg` a `prefers-color-scheme` szerint, `apple-touch-icon.png`, `site.webmanifest`); a régi `/favicon.svg` hivatkozás (404) kikerült. Ellenőrizve: mind a 7 fájl (a manifest két ikonjával) 200 `astro dev`-ben és `astro build` után `astro preview`-ban (workerd) is; emulált világos/sötét rendszertémánál mindig pontosan a megfelelő SVG-link `media` feltétele teljesül. **Nem ellenőrizhető headless böngészőben:** a fülikon tényleges váltása – Norman, Chrome-ban rendszertéma-váltással nézd meg (a helykitöltők cseréje után a legjobb).
- **Hero poster:** a `HeroMain` `poster` propot kapott, az `index.astro` a `/video/bcm_hero.jpg`-t adja át. A videóról lekerült az `autoplay`, helyette `preload="none"`, és a szkript indítja (`play()`), ha nincs `prefers-reduced-motion`; ha a böngésző mégsem engedi, a gomb „Videó indítása” állapotba vált. Így csökkentett mozgásnál végig az állókép látszik, és a 6,1 MiB-os videó csak a lejátszás gombra töltődik be (korábban automatikusan elindult, letöltődött, és egy véletlen képkockán állt meg). Ellenőrizve: csökkentett mozgásnál a videó áll, nem tölt (`readyState` 0), képen az állókép látszik, a gomb indít és megállít; egyébként a videó fut.
- **Fontok:** `src/assets/fonts/OFL.txt` – a hivatalos https://openfontlicense.org/documents/OFL.txt szövege (bájtra összevetve), az elején az Archivo és a Syne copyright-sorával (a fontfájlok metaadataiból). A nem használt `inter-regular.woff2` törölve; a `LICENSE-THIRD-PARTY.md` táblázata és szövege frissítve. A `syne-semibold.ttf` a weben szintén nem használt (csak a logó betűje) – maradt, Norman döntése.
- `astro check` 0 hiba, nincs konzolhiba, nincs vízszintes görgetés.

## Szabályzat-oldalak – kész (2026. 11. 15., headless Edge-ben, 375 és 1440 px)
Terv: `docs/BCM_szabalyzat_oldalak.md` (Figma `933:280`). Következő: a `/telepitesek` és a `/versenyek` – `docs/BCM_telepitesek_versenyek_oldal.md` (Figma `937:280`).
- **Oldal és sablon:**
    - `src/pages/[szabalyzat].astro`: a `getStaticPaths` név szerint csak a `horgaszrend`, `hazirend`, `alapszabaly` bejegyzésből épít, így az `oldalak` gyűjtemény későbbi bejegyzései nem kapják meg automatikusan ezt a sablont.
    - `src/components/content/SzabalyzatOldal.astro`: fejléc („Hatályos”, Nyomtatás gomb csak JS-sel), ragadós tartalomjegyzék desktopon, mobilon `<details>` „Tartalom +” sáv, fejezetek, lezárás és kapcsolódó linkek. Az Alapszabálynál nincs „Tiszteld a vizeket.”.
    - Az aktív fejezetet `IntersectionObserver` jelöli. A mobil sáv a nav alá tapad, és a nav info-sorának elrejtését is követi (`.is-info-hidden`).
    - A Markdown megjelenése egy helyen van (`.szabalyzat-tartalom`): táblázat (fejléc nélkül is), „Fontos” idézet, felsorolás, számozott pont.
    - Nyomtatási stíluslap: a záró sor csak nyomtatásban jelenik meg.
- **Fejezetszám:** ha a cím római számmal kezdődik (Alapszabály), a szám a kis címkébe kerül; ha nem (Horgászrend, Házirend), sorrend szerinti római szám, ahogy a régi Horgászrend tartalomjegyzékében is.
- **Séma, CMS:**
    - `oldalak.modositva` nem kötelező. Üresen narancs „[dátum pontosítandó]” jelenik meg a fejlécben és a főoldali „Szabályzatok” blokkban is.
    - Keystatic: a mező címkéje „Hatályos”, a szövegmezőn engedélyezett a táblázat, a mező alatt rövid súgó.
    - Hatályos dátumok: Horgászrend 2023-01-01, Alapszabály 2020-09-13 (Siklós), Házirend: nincs (`docs/BCM_tisztazando.md` 11.).
- **Keystatic-mentés, két lelet:**
    1. **A táblázatot Markdoc-szintaxissal (`{% table %}`) menti**, amit az Astro Markdownja nem ért. Az `src/utils/markdoc-tabla.mjs` Sätteri-plugin (`astro.config.mjs` › `markdown.processor: satteri({ mdastPlugins })`) Markdown-táblává alakítja; a Sätteri az Astro saját feldolgozója, új csomag nem kell. Ez a blogra is vonatkozik.
    2. **A számozott listákat 1-től újraszámozza**, és a szövegben álló saját számokat („2\. …”) is listává alakítja. Ezért a forrás számozott pontjai számmal és nem törő szóközzel kezdődő bekezdések, nem Markdown-listák (`2.&nbsp;…`). A sablon ezek számát külön hasábba teszi.
    - Ellenőrizve: Keystatic-mentés után a Horgászrend és az Alapszabály szövege sorról sorra azonos (a Keystatic a nem törő szóközt `&nbsp;`-ként írja; mindkettőt kezeli a sablon); a próbamentések visszaállítva.
- **Tartalom-átvétel (egyszeri szkript, az élő oldalak DOM-jából):** szó szerint, csak a szerkezet tisztítva. Az élő oldalak alján lévő ár- és nyitvatartás-blokk nem része a szabályzatnak, kimaradt.

  | Tisztítás | Horgászrend | Házirend | Alapszabály |
  |---|---|---|---|
  | Üres bekezdés törölve | 0 | 0 | 143 |
  | Saját számot tartalmazó lista → számozott bekezdés | 0 | 0 | 30 lista |
  | Sima számozott lista → számozott bekezdés (a forrás számával) | 0 | 0 | 11 lista (24 pont) |
  | Mondat közbeni sortörés → szóköz | 0 | 0 | 52 |
  | Nem egyértelmű sortörés – maradt, `docs/BCM_tisztazando.md` 12. | 0 | 0 | 7 |
  | Dupla / nem törő szóköz → egy szóköz | igen | igen | igen |
  | Írásjel a kiemelésen kívülre (pl. `meg.**A` nem zárt volna) | 3 | 0 | 0 |
  | Csak írásjelből álló kiemelés elhagyva | 1 | 0 | 0 |
  | Div-ekből rakott táblázat → Markdown-tábla | 2 | – | – |
  | Összevont cella értéke soronként kiírva (a büntetések táblája) | 6 cella → 15 sor | – | – |

  A büntetések táblájának az élő oldalon nincs fejléce; itt sincs (üres fejlécsor, a sablon elrejti).
- **Ellenőrizve:**
    - **Szöveg:** szavanként összevetve az élő oldallal. A Házirendnél 0 eltérés. Az Alapszabálynál csak a 11 lista 24 sorszáma tér el: élőben ezeket a böngésző rajzolta ki, most szövegként állnak. A Horgászrendnél csak a nagybetűs táblafejléc és a soronként kiírt eltiltási idők.
    - **Tartalomjegyzék és horgonyok:** mindhárom oldalon, 375 és 1440 px-en minden tartalomjegyzék-link a nav, illetve a mobil sáv alá érkezik, és a jó tétel aktív. Mobilon a lista kattintásra bezárul. A ragadós lista az utolsó fejezetnél is látszik.
    - **Billentyűzet, JS nélkül:** Tab-bal elérhető a tartalomjegyzék, Enterrel nyílik. JS nélkül sima linklista, és a Nyomtatás gomb rejtve van.
    - **Nyomtatás:** nav, lábléc, tartalomjegyzék és kapcsolódó linkek rejtve, fekete-fehér, a táblavonalak megmaradnak, a záró sor látszik.
    - **Egyéb:** nincs vízszintes görgetés és nincs konzolhiba; a navban a „Horgászat” aktív. `astro check` 0 hiba, `astro build` hibátlan, a sitemapben ott a három URL.
- **Hátra:** a tisztázandó kérdések (`docs/BCM_tisztazando.md` 1–4., 9., 11–12.); a végleges szöveget a titkárral közösen kell átnézni.

## Blog (Norman, 2026. 11. 17.) – kész (1–3. kör)
Terv: `docs/BCM_blog_oldal.md` (Figma `972:306`: lista, bejegyzés galériával és nélküle, lightbox, kategóriaoldal, Blog + lenyíló desktopon és mobilon). Körök a doksi végén.

**1. kör – lista és kategóriaoldal: kész (2026. 11. 17.).**
- **Oldalak** (`paginate`, 20 / oldal):
  - `src/pages/blog/[...page].astro`: `/blog`, `/blog/2`…;
  - `src/pages/blog/kategoria/[kategoria]/[...page].astro`: `/blog/kategoria/[k]`, `…/[k]/2`. Csak a nem üres kategóriákhoz, üres kategóriának nincs oldala (404).
  - A cím a 2. oldaltól jelzi az oldalszámot.
- **Adat:**
  - a séma `kategoria` enumja kiegészült az `egyeb` értékkel; a Keystatic-ben az „Egyéb” a lista végén van, az alapérték „Egyesület”;
  - a borító a Keystatic-ben kötelező, a sémában opcionális (régi bejegyzések);
  - `bcm.ts`:
    - `BLOG_KATEGORIAK`: a sorrend a Figmáé, a leírás mellette (a leírások a `BCM_tisztazando.md` 19. pontjában, a titkárral átnézendők). A `KATEGORIAK` ebből készül, ezért a nav lenyíló sorrendje is a Figmáé lett;
    - `blogKategoriak()`: a nem üres kategóriák darabszámmal (a chipek forrása, a 3. körben a nav-lenyílóé is);
    - `blogKep()`: borító → a galéria első fotója → nincs kép;
    - `kepSzam()`.
- **`BlogLista.astro`:**
  - fejléc (`OldalFejlec`) és alatta a kategória-chipek. A chipek linkek, JS nélkül is működnek. Az aktív chipen `aria-current="page"`, a lapozott oldalakon `"true"`;
  - kiemelt (csak a `/blog` 1. oldalán): kép 3:2 az 1–8. hasábon, kép nélkül a szöveg az 1–8. hasábon. Mobilon „Legfrissebb · kategória · dátum” egy sorban;
  - évenkénti index az `EvesArchivum` keretével (az „N bejegyzés” az egész év, nem csak a lap). Bélyegkép a 11–12. hasábon, kép nélkül a cím a sor végéig ér. Mobilon címke, H5, képszám, 6 × 4 rem-es kép;
  - lapozás: „x / y. oldal”, „← Újabb” és „Régebbi →”.
- **Közös chip-minta** (`patterns.css` › `.chip-sor`, `.chip`): a Telepítések tó-szűrője is ezt használja, a saját CSS-éből a másolat törölve. Előtte–utána mérve: a chipek pixelre ugyanott vannak. A sáv mobilon kap egy fókusznyi belső térközt (27-es szabály, bal oldalon is).
- **Ellenőrizve** 375 és 1440 px-en, ideiglenes képekkel (borító; csak galéria; kép nélkül), és ideiglenesen 2-es, illetve 1-es lapmérettel (lapozás, `aria-current`, 404). Utána minden visszaállítva.
  - A chipek fókuszkerete teljes, és a chipsor oldalra görget.
  - JS nélkül a chipek működnek.
  - Nincs vízszintes oldalgörgetés. `astro check` 0, a build hibátlan, a sitemapben a `/blog` és a kategóriaoldalak szerepelnek.
**2. kör – bejegyzésoldal: kész (2026. 11. 17.).** Figma `974:306`, mobil `975:306` / `975:426`, lightbox `976:306` / `976:313`.
- **Oldal:** `src/pages/blog/[bejegyzes].astro`, minden bejegyzésnek egy oldal; a lista linkjei már nem adnak 404-et.
  - `og:type` = `article`, a leírás a kivonat.
  - `og:image`: 1200 × 630-as JPG a `blogKep` sorrendjében (borító → a galéria első fotója); ha egyik sincs, a webhely alapképe (`/og-image.jpg`).
- **`BlogBejegyzes.astro`:**
  - fejléc: „← Blog”, kategória (link) · dátum, H1 az 1–9., kivonat az 1–6. hasábon;
  - borító 16:9, teljes szélességben, `eager` + `fetchpriority="high"`; ha nincs, a szakasz elmarad;
  - szöveg: Lumos `RichText`, 64rem felett az 5–10. hasábon, balra (1–3.) az adatsorok vonalakkal (Kategória, Dátum, Galéria „N fotó” → `#galeria`, csak ha van fotó); alatta mobilon. Hosszú szöveg mobilon is 1,5-ös sorközzel (29.). A `##` és `###` H4 kinézetű, de `h2` / `h3` marad; szögletes listajel; a kép teljes szélességű;
  - galéria (`#galeria`, csak legalább 1 fotóval): címke, H2 a kategóriától (`BLOG_KATEGORIAK.galeriaCim`; Felhívás, Egyesület, Egyéb → „Fotók”), „N fotó · kattints a nagyításhoz”; rács 3:2, desktopon 4, mobilon 2 hasáb. Minden kép egy link a nagy fájlra (≤ 2000 px), így JS nélkül is megnyílik; JS-sel a lightbox nyílik az adott fotónál;
  - további bejegyzések (`kapcsolodoBejegyzesek`): előbb az azonos kategória, utána a többi, a legfrissebb elöl; az aktuális kimarad; legfeljebb 3, 0-nál a szakasz elmarad. Desktopon kártyák (kép 3:2, kategória · dátum, H4), mobilon sorok 6 rem-es képpel és alattuk „Minden bejegyzés →”. A cím linkje az egész kártyát lefedi.
- **Képaláírás a szövegben:** a Keystatic szövegszerkesztő képe új „Képaláírás” mezőt kapott (`keystatic.config.tsx`, Markdown-title). Az `src/utils/markdown-kepalairas.mjs` (Sätteri `hastPlugins`) a csak képet tartalmazó bekezdésből `figure` + `figcaption`-t csinál; a kép optimalizált marad. Az Astro képlépése egy üres `title=""`-t visszaír az `img`-re – ártalmatlan, nincs tooltip.
- **`FotoLightbox.astro` (új, újrahasznosítható):** Lumos `Modal` új `lightbox` variánssal (teljes képernyő, beépített bezárógomb nélkül; BCM-kiegészítés) + `Slider`, `theme-dark`. Felül „3 / 14” (`aria-live`) és „Bezárás ×”; a fotó a képernyőhöz igazítva, nem vágva; desktopon alul balra a képaláírás, jobbra „← Előző / Következő →” (a végeken halványan, letiltva); mobilon a képaláírás a kép alatt, a gombok legalul a két szélen. Bármely `data-modal-open` + `data-lightbox-index` elem nyitja.
- **`Slider` (BCM-kiegészítések, 37. részben):**
  - ←/→ a fókuszált csúszkán, illetve lightboxban az egész nyitott dialógusban (a „Bezárás” gombról is); űrlapmezőben és módosítóbillentyűvel nem; `prefers-reduced-motion` esetén ugrás;
  - gyors ismétlésnél (billentyű vagy gomb) a következő lépés a már elindított célhoz képest számol, nem vész el lépés;
  - közös számláló: bármely `[data-slider-counter="<csúszka id>"]` elem „3 / 14”-et mutat. A Szállás vendégház két csúszkája erre állt át, a saját számlálószkript törölve; a kinézet változatlan.
- **Ellenőrizve** 375 és 1440 px-en, ideiglenes képekkel (borító + galéria + szövegközi kép képaláírással és anélkül; csak galéria; kép nélkül), utána minden visszaállítva:
  - Tab a 3. rácsképre, Enter → a lightbox a 3/5. fotónál nyílik, a fókusz a „Bezárás” gombon; gyors → ×2 → 5/5, a „Következő” letiltva; ← → 4/5; két gyors „Előző” kattintás → 2/5; Esc zár, a fókusz visszakerül a 3. rácsképre (fókuszkeret látszik);
  - Szállás: mobil csúszka → ×3 → 4/12, lightbox 1440-en → ×2 → 3/12, a kinézet változatlan;
  - JS nélkül: a rácsképek sima linkek a nagy fájlra, a kapcsolódók és a „← Blog” sima linkek (a markupban ellenőrizve);
  - `og:image` a 3 esetben helyes (buildben is); nincs vízszintes görgetés, nincs konzolhiba; `astro check` 0, a build hibátlan, a sitemapben mind az 5 bejegyzésoldal.
  - Nem próbáltam: a kapcsolódók 0 vagy 2 elemes esetét élőben (5 bejegyzés van; a kód a hosszra szűr), és valódi érintéses eszközt.
**3. kör – nav Blog + lenyíló és a 38-as javítás: kész (2026. 11. 17.).** Figma `976:320`, mobil `976:403`.
- **Egy adatforrás:** a Nav a `blogKategoriak()`-ből építi a lenyílót, ugyanabból, mint a chipeket (a saját számolás törölve). Az „Összes bejegyzés” mellett az összes bejegyzés száma áll.
- **Sorok:** a Blog almenüpontjai `db`-t kapnak megjegyzés helyett (`.nav_sub_link.is-szamlalo`): egy sor, balra a név, jobbra a szám (`--text-2`, táblázatos számok; felolvasva „5 bejegyzés”). Desktopon 52 px-es sorok (+ 1 px vonal) nyíl nélkül, a cella szélességében; mobilon a menülap behúzott soraiban. A Kapcsolat + lenyíló változatlan.
- **Aktív almenüpont (talált hiba):** a menü előtagra illesztett, így a `/blog/kategoria/fogas` oldalon az „Összes bejegyzés” is zöld volt. Most egy panelben csak a legpontosabban illeszkedő pont aktív: a saját oldalán `aria-current="page"`, alatta (lapozott oldal, bejegyzés) `"true"`; mindkettő zöld. Bejegyzésoldalon az „Összes bejegyzés” az aktív.
- **38.:** a `syncOverlay()` a `.has-drop` nyitott állapotára is bekapcsolja a sötétítést (desktopon). Váltáskor az új panel ugyanabban a lépésben nyílik, így nem villan.
- **Ellenőrizve:** 1440 px-en Blog, Kapcsolat nyitva → sötétítés; Blog → Kapcsolat váltás közben is marad; Esc zár, a fókusz a gombra kerül, a sötétítés eltűnik; a háttérre kattintás zár. 375 px-en a mobil menülap Blog sorai a Figma szerint, sötétítés nincs, nincs vízszintes görgetés. Az aktív almenüpont a `/blog`, `/blog/kategoria/fogas`, egy bejegyzés, `/horgaszrend`, `/arak`, `/kapcsolat` oldalon helyes. Nincs konzolhiba, `astro check` 0, a build hibátlan.
- **Hátra a Blogból:** a végső ellenőrzés (billentyűzet, JS nélkül, sitemap) a körökben megvolt; a régi URL-ek átirányítása (`_redirects`) a webstratégia szerint, külön.

## VÉGLEGESÍTÉS – minden tartalom és metaadat a CMS-ből (Norman, 2026. 11. 18.) – a következő fejlesztési szakasz
Terv és körök: `docs/BCM_veglegesites.md`.
- **1. kör (50–51) – kész** (`7f9e6f4`, lásd lent „Javítások 50–51”).
- **4. kör – négy részben** (Norman, 2026. 11. 18.): 4a Árak + fotósáv + nav-előnézet · 4b Szállás · 4c Telepítések, Versenyek, Blog, szabályzatok · 4d Főoldal + lábléc. A döntések: `docs/BCM_veglegesites.md`, 4. kör.
- **4d – kész** (2026. 11. 18.; főoldal és lábléc 375, 768 és 1440 px, a többi oldal betöltése; térköz-ellenőrző 19 oldalon: 0 hiba; `astro check` 0 hiba; `npm test` 26/26; üres videót, üres kiemeléseket, üres lábjegyzetet és ismeretlen jelölőt ideiglenes tesztadattal próbáltam ki, utána visszaállítottam). **Ezzel a 4. kör kész.**
  - **`fooldal` singleton bővült** (Keystatic: Oldalak → Főoldal, szakaszonként egy csoport): nyitókép (`h1`, bevezető, kiemelések, videó és állókép fájlmezővel a `public/video/`-ba, képaláírás), Gyors infó (címke, GYIK-cím), Tavaink (címke, cím, bevezető), Miért nálunk (címke, cím, 3 ígéret linkkel, a szolgáltatások címe, 6 szolgáltatás ikonválasztóval – 12 ikonból), Szállás (címke, cím, bevezető), CTA (cím, bevezető, térképfelirat), Blog (címke, cím), Támogatás (címke, cím, szöveg). A szövegek a maiak; az `index.astro` szakasz-`aria-label`-jei is innen.
  - **H1 ≠ szlogen** (Norman): a H1 a `hero.h1` („Napijegyes horgásztavak és szállás Kovácshidán”, pont nélkül); a nagy display-sor és a lábléc nagy sora a `webhely.szlogen`. A komponens régi képaláírás-alapértéke („Kertalja-tó, hajnal”) megszűnt.
  - **Jelölők a főoldalon** (`fooldal()` a `meta.ts`-ben, ugyanaz a `jelolok()`): `{ár}` (legolcsóbb napijegy), `{alapítás éve}`, `{távolság}`. Használat: Tavaink cím („…, {alapítás éve} óta.”) és bevezető („…, {távolság}-re.”), a „Korrekt ár” ígéret („Napijegy {ár}.”). A súgó minden érintett mezőnél felsorolja őket.
  - **Távolság egy helyen:** új `beallitasok.tavolsag` {km: 4, honnan: „Harkánytól”}; innen a Tavaink tény-értéke, a CTA „Útvonal” alsora és a `megkozelites` szöveg `{távolság}` jelölője (`bcm.ts`: `tavolsagSzoveg`, `megkozelites()`). A Kapcsolat oldal első megközelítés-sora is ebből jön majd (beírva a véglegesítési doksi Kapcsolat-körébe). Az alapítás éve a Tavaink tényeiben a `webhely.alapitasEve`.
  - **Nem törő szóköz** (`nemTor()` a `bcm.ts`-ben; Norman, 4d): az utolsó két szó együtt marad a szlogenben (hero, lábléc), a főoldal H1-ében és H2-iben, a Miért nálunk ígéret-címeiben, és **minden CMS-ből jövő H1-en és H2-n a többi oldalon is** (OldalFejlec, Árak fejléc, bejegyzés, szabályzat; Árak, Szállás, Telepítések, Versenyek H2-i, UtalasSor). Bevezetőkön és bekezdéseken nem. Túlcsordulás egyik szélességen sincs (a hero keskeny H1-oszlopa 768 px-en is elfér).
  - **Lábléc a `webhely`-ből:** felső címke = `nev`, nagy sor = `szlogen`, „Copyright © {egyesuletNeve} {alapitasEve}–{év}”, lábjegyzet a `labjegyzet`-ből (üresen elmarad). Az oszlopcímek és a linkek felület, kódban maradtak.
  - **Apró viselkedésváltozások:** a CTA „Jegyek és árak” alsora a `beallitasok.fizetes`-ből jön („Napijegy · bankkártya · OTP SZÉP-kártya”, eddig kézzel „bankkártya, OTP SZÉP-kártya”). Üres ígéret-link, szolgáltatás-alsor, bevezető vagy térképfelirat esetén az elem elmarad; üres kiemeléseknél a jobb oldali blokk elmarad.
  - **Maradt a kódban, szándékosan:** a Tavaink légifotó-helykitöltője és felirata (a Tavak körben a `tavakOldal` légifotójából jön, lásd a véglegesítési doksi 5. pontját), a CTA térkép-helykitöltője (Kapcsolat kör), a „30 ha” (Tavak kör), a gombok, a cellacímkék és a tény-címkék (felület).
- **4c – kész** (2026. 11. 18.; `/telepitesek`, `/versenyek`, `/blog`, kategóriaoldal, bejegyzés, a 3 szabályzat és a főoldal 375, 768 és 1440 px; térköz-ellenőrző 19 oldalon: 0 hiba; `astro check` 0 hiba; `npm test` 26/26; a szezonvégi nézetet és egy bejegyzés-galériát ideiglenesen kényszerítettem, utána visszaállítottam):
  - **`telepitesekOldal`:** fejléc, fotósáv, archívum (címke, cím).
  - **`versenyekOldal`:** fejléc, `naptar.utanaCim` („Idén még”), `uresAllapot` (a főoldali Gyors infó is innen), szezon vége (cím, következő-év címke, köszönet, szöveg, összesítő címke), fotósáv, nevezés (cím + pontok), eredmények (címke, cím). A „Nevezés” / „Halőrház” címke felület, kódban.
  - **`{következő szezon}` jelölő** (Norman, 4c): a következő év raggal, kiejtés szerint (`src/utils/rag.ts`: `sRag`, `evRaggal` – 2027-es, 2028-as, 2035-ös, 2036-os, 2100-as …). Ugyanaz a `jelolok()` kezeli, mint a 4b-ben. **Teszt:** `npm test` (Node beépített `node:test`, új csomag nélkül; `src/utils/rag.test.ts`: 2026–2040 minden év + kerek évek, 26 eset).
  - **`blogOldal`:** fejléc + **kategóriánként rögzített csoport** (8: leírás, galériacím; Norman, 4c). A kategóriaoldal bevezetője és `description`-je, a bejegyzés galériacíme innen. A `bcm.ts` `BLOG_KATEGORIAK`-ban csak a kulcs és a név maradt; a kulcslista egy helyen: `BLOG_KATEGORIA_KULCSOK` (`content.config.ts`), a Keystatic-választó és a csoportok a `keystatic.config.tsx` `BLOG_KATEGORIAK`-ából. **Új kategória:** a három listába egy-egy sor.
  - **Szabályzatok:** új `lezaras` mező („Záró mondat”); Horgászrend és Házirend: „Tiszteld a vizeket.”, Alapszabály: üres. A kódbeli Alapszabály-kivétel megszűnt.
  - **Észrevétel (nem 4c, nem javítottam):** a szezonvégi nézetben 375 px-en a „A következő szezon” címke szorosan a nagy évszám alá kerül (a markup változatlan, a szöveg ugyanaz). Érdemes ránézni, mielőtt a szezon tényleg véget ér.
- **4b – kész** (2026. 11. 18.; `/szallas` és főoldal 375, 768 és 1440 px; térköz-ellenőrző 19 oldalon: 0 hiba; `astro check` 0 hiba; a főoldali fotókat és az ismeretlen jelölőt ideiglenes tesztadattal próbáltam ki, utána visszaállítottam):
  - **`szallas` singleton bővült** (a kulcs és az `index.yaml` marad): `fejlec`, `fotosavVendeghaz`, `fotosavSatrazas`, `vendeghaz.cim`, `satrazas.cim`, `lakokocsi.cim`, `foglaltsag` {cimke, cim, hivasSzoveg}, `foglalas` {cimke, cim, megjegyzes}, `erkezesIdo` / `tavozasIdo` (ÓÓ:PP, ma 14:00 / 11:00), `fooldaliFotok` [{kep, felirat}]. A `seo` az űrlap elejére került. A szövegek a maiak.
  - **Érkezés / távozás egy helyen:** a naptár jelmagyarázata és a napok felolvasott szövege az új mezőkből jön; az „Érkezés és távozás” szabály szövegében `{érkezés}` / `{távozás}` jelölő van. A Keystatic foglalásnaptár súgója általános lett (a konfiguráció a tartalmat nem olvassa): „délutántól / délelőttig …, a pontos időpontok: Oldalak → Szállás → Érkezés / Távozás”.
  - **Jelölők, közösen** (`jelolok()` a `bcm.ts`-ben; Norman, 4b): ismeretlen jelölő vagy üres érték → az oldalon kimarad (nyers „{…}” soha), a build `[BCM] …` figyelmeztetést ír a hely megnevezésével. Ugyanez az Árak H1-ének `{ár}`-jára. A szabályok szövegmezőjének súgója felsorolja: `{ár}`, `{érkezés}`, `{távozás}`.
  - **Viselkedésváltozás:** ahol eddig a hiányzó ár „[ár] Ft” jelölőként látszott a szabály szövegében, most üresen marad. **A vendégháznak most nincs ára az Árlistában** → a „Bérleti díj” szöveg „ / éjszaka, …”-val kezdődik, és a build figyelmeztet. Teendő (Norman / titkár): az Árlista „Vendégház” tételébe az ár.
  - **Főoldali `SzallasFo`:** a görgető a `fooldaliFotok` listából dolgozik; üres listánál a görgető, a számláló és a nyilak elmaradnak (a mai 5 szürke „Fotó” doboz megszűnt). A blokk szövegei a 4d-ben kerülnek a `fooldal`-ba.
  - A vendégház-galéria súgója javítva: fotó nélkül a galéria elmarad (nem helykitöltő).
  - **Dev-tudnivaló:** a `content.config.ts` sémaváltása után a futó `astro dev` „Hiányzik: …” hibát adhat → újraindítás.
- **4a – kész** (2026. 11. 18.; 375, 768 és 1440 px; térköz-ellenőrző 19 oldalon: 0 hiba; `astro check` 0 hiba; a fotósávot és a nav-előnézetet ideiglenes tesztképpel is kipróbáltam, utána visszaállítottam):
  - **Közös mezők** (`keystatic.config.tsx` + `content.config.ts`): `fejlecMezok` (címke, H1, bevezető), `fotosavMezo` (kép + képaláírás; a súgó a javasolt képet írja le). Az `oldalSingleton` saját mezőket is kaphat. Új `oldal(kulcs)` segédfüggvény (`src/utils/meta.ts`): egy oldal-singleton teljes adata.
  - **`arakOldal`:** fejléc (a H1-ben `{ár}` = a legolcsóbb napijegy, számolva), „Mi kell a napijegyhez?” (cím, lista, külsős sor), 3 fotósáv, 01–07 címek, bevezetők, megjegyzések, tagság-szöveg, szállás-utalás. A szövegek a maiak. A `kulsosSor` a `beallitasok`-ból ide költözött.
  - **`FotoSav`:** valódi kép (Img, a vágás CSS-ből, 40%), alatta opcionális képaláírás a hero-felirat sorával. **Kép nélkül a sáv elmarad** – a Szállás, a Telepítések és a Versenyek régi szürke helykitöltő-sávja is már most eltűnt (a CMS-mezőjük a 4b/4c-ben jön).
  - **Nav megamenü előnézet:** Jegyek és árak → az Árak 1. fotósávja; Telepítések → a legutóbbi telepítés fotója (vagy a bejegyzése borítója); Tavak → üres hely (a Tavak körben kap képet); a Szabályzatok sorai a képet nem váltják (a képaláírás vált, mint eddig). A doboz kép nélkül is 417 × 308 arányú, szürke háttér nélkül.
  - **Dev-tudnivaló:** ha egy feltöltött képet törölsz, a futó `astro dev` `ImageNotFound`-dal elszállhat (a modulgráf még a régi fájlt keresi) – újraindítás megoldja. A buildet nem érinti.
- **3. kör (Webhely + SEO) – kész** (2026. 11. 18.; 375, 768 és 1440 px, térköz-ellenőrző 19 oldalon: 0 hiba; `astro check` 0 hiba; `astro build` rendben):
  - **Keystatic:** `ui.navigation` csoportok (Webhely · Oldalak · Tartalom · Árak és szállás). Új `webhely` singleton (név „BCM Kovácshida Horgásztavak”, egyesület neve, alapítás éve, szlogen, alapértelmezett leírás, alapértelmezett megosztási kép, Facebook, Instagram, lábjegyzet). A Facebook és az Instagram ide került a `beallitasok`-ból; a `beallitasok` címkéje „Elérhetőség és nyitvatartás” lett, és kapott egy `koordinata` mezőt. Új oldal-singletonok egyelőre csak SEO-mezővel: Főoldal, Jegyek és árak, Telepítések, Versenyek, Blog (lista), 404. A szállás, a tavak, a blog-bejegyzések és a szabályzatok is kaptak „Keresők és megosztás (SEO)” mezőt: cím, leírás, kép, noindex.
  - **Metaadat:** minden oldalcím a CMS-ből jön, „{cím} · {webhely neve}” alakban; a főoldalé csak a név. A leírás az oldal saját leírása, ha nincs, a webhely alapértelmezett leírása. Új meta: `og:site_name`, `og:locale` (hu_HU), `og:image:width/height/alt`. A `SITE_NAME` és a `SITE_DESCRIPTION` kikerült a `consts.ts`-ből. A `noindex` a CMS-ből a sitemapből is kiveszi az oldalt (`src/utils/seo-sitemap.ts`, kipróbálva a szálláson). A 404 noindex marad.
  - **Megosztási kép:** `/megosztas/<kulcs>.jpg`, 1200 × 630, buildkor sharp-pal vágva 40%-os függőleges fókusszal (`src/pages/megosztas/[kulcs].jpg.ts`). Forrás: az oldal saját képe; a blognál a borító; egyébként a webhely alapképe. Az alapkép a `public/og-image.jpg` helyett `src/content/webhely/megosztasiKep.jpg`.
  - **JSON-LD:** `SportsActivityLocation` a főoldalon (`src/components/utility/JsonLd.astro`), később a /kapcsolat-on is. Adatai: cím, telefon, e-mail, szezononkénti nyitvatartás dátumokkal, alapítás éve, közösségi linkek, és ha meg van adva, a koordináta. A schema.org-validátort még nem futtattam, mert az külső szolgáltatás; élesítés előtt érdemes megnézni.
  - **`prerenderEnvironment: "node"`** (`astro.config.mjs`): a Cloudflare-adapter alapból workerd-ben prerenderel, ott a sharp nem fut. Így a megosztási képek Node-ban készülnek. Futásidőben csak a /keystatic megy a Workerben.
  - **Norman teendője:** a koordinátát ki kell tölteni az „Elérhetőség és nyitvatartás” alatt; amíg üres, a JSON-LD-ből kimarad a `geo`.
  - ~~**Hátra (4. kör):** a lábléc szövegeinek (szlogen, egyesület neve, lábjegyzet) és a főoldal nagy címének bekötése a `webhely`-ből; az oldal-singletonok tartalmi mezői.~~ Kész (4a–4d).
- **Frissítési teendő:** Astro-frissítéskor a sharp verzióját is igazítani kell. Ehhez nézd meg, melyik sharp-verziót használja az Astro (`node_modules/astro/package.json`), és ahhoz igazítsd a `package.json`-ban lévő `sharp`-ot (most `~0.35.5`). Utána építsd újra a megosztási képeket: `astro build`, majd nézd meg a `dist/client/megosztas/` mappát.
- **2. kör (felmérés) – kész** (2026. 11. 18.; Norman döntései: `b0002f2`): `docs/BCM_felmeres_beegetett.md` – metaadat-tábla, `public/` és konfiguráció, oldalanként a beégetett tételek besorolva (CMS / felület / számolt) javasolt mezővel, a `bcm.ts` állandói, Keystatic-vázlat oldalanként külön singletonnal (`ui.navigation`: Webhely · Oldalak · Tartalom · Árak és szállás), a még meg nem épült oldalak mezőivel együtt; 10 talált ellentmondás és 8 döntendő kérdés (9. pont). Kód nem változott. Következő: a 3. kör (Webhely + SEO) Norman döntései után. Ebben vannak Norman kiegészítései a Kapcsolat, Egyesület (vezetőség 4 fő + Halőr szakasz, mérföldkövek CMS), GYIK, Adatvédelem és Impresszum (MediaCenter, Cloudflare, GitHub) tervéhez is.

## Adatvédelem, Impresszum, 404 (Norman, 2026. 11. 18.) – a véglegesítés 5. köre, kész (I1–I4)
Terv: `docs/BCM_adatvedelem_impresszum_404.md` (Figma `995:308`). Tisztázandók: `BCM_tisztazando.md` 31–32. Körök: I1 adat · I2 Adatvédelem + Impresszum oldal (új közös `InfoOldal.astro`, Norman jóváhagyta, csak Lumos-tokenekkel) · I3 404 · I4 végső ellenőrzés.

- **I1 – adat: kész (2026. 11. 18.).**
  - **`adatvedelemOldal`** singleton (Oldalak → Adatvédelem): `src/content/adatvedelem-oldal/index.md`, frontmatterben `seo`, `fejlec`, `hatalyos`, `modositva` (dátum, üresen narancs „[dátum]” lesz), a törzsben a tájékoztató Markdownban (Címsor 2 = szakasz). Szöveg a Figmából (`995:309`); a jogi részek „[…]” helykitöltők (tisztázandó 32.), valódi az alapállítás (nincs követő süti, analitika, hirdetési kód, űrlap; a térkép statikus kép), a Szállásfoglalás és a Külső oldalak mondata.
  - **`impresszumOldal`** singleton (Oldalak → Impresszum): `index.json`, `fejlec`, `modositva`, `blokkok` [{cím, sorok [{címke, érték}], szöveg}]. Az értékben jelölők: `{adószám}`, `{telefon}`, `{e-mail}`, `{cím}` (Beállítások; a feloldás az I2-ben). Öt blokk a Figmából (`995:426`): Az egyesület (hivatalos adatok helykitöltők, tisztázandó 31.), Elérhetőség, Szolgáltatók (MediaCenter · Cloudflare, Inc. · GitHub, Inc., cím és elérhetőség helykitöltő), Felelősség, Fotók és szövegek.
  - **`nemTalalhato`** bővítve: `cim`, `szoveg`, `linkek` (legfeljebb 4: Főoldal, Jegyek és árak, Tavak, Blog, egy-egy mondattal). A „404” és a halőrház sora a kódban (a szám a Beállításokból).
  - `oldalak.ts`: `adatvedelemOldal` (/adatvedelem), `impresszumOldal` (/impresszum); Keystatic-navigáció: … Egyesület, Adatvédelem, Impresszum, 404.
  - Ellenőrizve: `astro check` 0 hiba, `npm test` 40/40, a három Keystatic-űrlap betölt (blokkok, linkek, dátum, Markdown), a meglévő oldalak változatlanok (a térköz-ellenőrző: nincs hiba; az ismert 46/53 vágott sorok). Az `/adatvedelem` és az `/impresszum` még 404 (I2).
- **I2 – Adatvédelem és Impresszum oldal: kész (2026. 11. 18.).**
  - **`InfoOldal.astro`** (új, Norman jóváhagyta, csak Lumos-tokenek): a meglévő `OldalFejlec` (címke, H1, bevezető), alatta vonal, a dátumok („Hatályos: … · Módosítva: …”, üresen narancs „[dátum]”) és a Nyomtatás gomb (csak JS-sel; a WebKit-vágás ellen padding + negatív margó, mint az Adószám másolása), a szöveg slotban az 5–10. hasábon (64rem alatt teljes szélesség). Közös szakasz-osztályok: `.info_szakasz` (vonal fölötte), `.info_szakasz_cim` (H4, mobilon H6-méret, mint a Figmában; a szöveg `--title-gap`-re), `.info_sorok` / `.info_sor` (címke | érték 2 : 4 arányban 48rem-től, alapvonalra igazítva; mobilon a címke az érték fölött). Saját nyomtatási szabály: nav, lábléc, Nyomtatás rejtve, fekete szöveg, teljes szélesség.
  - **`/adatvedelem`**: a Markdown-törzs `##`-enként szakaszokra bontva (`meta.ts: adatvedelem()`), a „[…]” narancs (`szogletesHtml`). A fejléc a SEO-jelölőkkel.
  - **`/impresszum`**: blokkonként H2 + adatsorok (`<dl>`) és/vagy szöveg. Az értékek és a szöveg a közös jelölő-cserével (`jelolok`, `impresszumJelolok()`: a SEO-jelölők + `{adószám}`, `{telefon}`, `{e-mail}`, `{cím}`); ismeretlen vagy üres jelölő kimarad, és a build figyelmeztet (mint máshol). A Keystatic „Blokkok” súgója (és az Érték, a Szöveg mezőé) felsorolja a jelölőket. A „[…]” narancs.
  - A nav nem jelöl aktív pontot (egyik menüpont sem ide mutat); a lábléc Adatvédelem / Impresszum és az Egyesület Impresszum-linkje már él.
  - Ellenőrizve 1440, 768, 375 px-en (a Figma méretei: szöveg 506–1138 px-en 1440-nél, sorköz 36 px, szakaszköz 42 px); nyomtatás headless Edge PDF-be (mindkét oldal 2 lap, nav/lábléc/gomb nélkül); térköz-ellenőrző: nincs hiba; `astro check` 0; `npm test` 40/40.
  - Következő: I3 (404).
- **I3 – 404: kész (2026. 11. 18.).** A `src/pages/404.astro` az új terv szerint (Figma `995:552`, mobil `996:479`): nagy „404” (`text-style-number-xl`, a képernyőolvasónak rejtve), H1 a CMS-ből („Ez a part üres.”), egy mondat (`--title-gap`), a linkek (Oldalak → 404 → Linkek, legfeljebb 4; cím nyíllal H5-stílusban, alatta egy mondat `--title-gap-small`-ra): fölöttük sötét vonal, 64rem-től egymás mellett világos elválasztókkal, alatta világos vonal; 64rem alatt sorok (768-on a négy hasáb túl keskeny: „Jegyek és / árak”). Alul „Kérdésed van? Halőrház: …” – a szám a Beállításokból, `tel:` linkként. A CSS az oldalon, mint a Kapcsolat / GYIK / Egyesület oldalnál (LUMOS.md szerint komponensbe való – a 31. ponttal együtt nézendő). Ellenőrizve 1440, 768, 375 px-en (HTTP 404 státusszal); térköz-ellenőrző: nincs hiba, vágott szöveg 0; `astro check` 0; `npm test` 40/40. Következő: I4 (végső ellenőrzés).
- **I4 – végső ellenőrzés: kész (2026. 11. 18.).** Build hiba nélkül (csak a régi Szállás `{ár}` figyelmeztetés). Sitemap: 25 URL, benne az `/adatvedelem` és az `/impresszum`; a 404 kimarad, `noindex, nofollow`. JS nélkül a teljes szöveg a HTML-ben, a Nyomtatás gomb rejtve (`hidden`). A 404, az Adatvédelem, az Impresszum és az Egyesület minden belső linkjének van célja a buildben; a lábléc Adatvédelem / Impresszum és az Egyesület Impresszum-linkje él. Billentyűzet: a 404 öt linkje (4 oldal + telefon) és az Info-oldalak Nyomtatás gombja sorban fókuszt kap, látható fókuszgyűrűvel. **Nyitott:** a jogi szövegek és az egyesület hivatalos adatai helykitöltők (tisztázandók 31–32), élesítés előtt jogi átnézés.

## Kapcsolat, Egyesület, GYIK (Norman, 2026. 11. 18.) – megtervezve, fejlesztésre vár
Terv: `docs/BCM_kapcsolat_egyesulet_gyik.md` (Figma `990:308`: mindhárom oldal desktopon és mobilon, megjegyzések). Körök a doksi végén. Tisztázandók: `BCM_tisztazando.md` 25–30.

## Tavak oldal (Norman, 2026. 11. 18.) – a véglegesítés 5. köre, kész (T1–T4)
Terv: `docs/BCM_tavak_oldal.md` (Figma `984:306`: desktop, mobil, megjegyzések). Körök a doksi végén. Tisztázandók: `BCM_tisztazando.md` 20–24.
- **Bontás (2026. 11. 18.):** T1 adat · T2 felső fél (fejléc, légifotó jelölőkkel, tények, Egy pillantásra; a légifotó a főoldali Tavaink-ba és a megamenübe; Σ terület a főoldalon; megosztási kép) · T3 tavak szakaszai + Indulás előtt · T4 végső ellenőrzés. Mindegyik után megállás.
- **T1 – kész** (2026. 11. 18.; oldal még nincs; `astro check` 0 hiba, `npm test` 26/26, térköz-ellenőrző 19 oldalon: 0 hiba; a főoldal és az Árak éjszakai táblája változatlan; Keystatic-űrlapok: Tavak → Új-tó, Oldalak → Tavak):
  - **`tavak` új mezői** (mind opcionális): `atlagMelyseg`, `maxMelyseg` (szám, a sávokhoz; a súgó szerint a `melyseg` szöveg a kiíráshoz), `jelleg`, `viztercod`, `kiemelesek` (≤ 3), `terkepX` / `terkepY` (a jelölő bal felső sarka a légifotón, %). A `fotok` most `[{kep, felirat}]` (eddig sima képlista, mindhárom tónál üres volt).
  - **Kitöltve a Figmából** (`985:306`, `985:345`, `985:384`): hosszú leírás (a helykitöltők helyett), kiemelések, víztérkód, jelölőhelyek (Szödönyi 21/33, Kertalja 44/62, Új-tó 71/39). Norman döntései: `jelleg` mindháromnál „tőzegbánya-tó” (tisztázandók 24.: csak megerősítés); a Kertalja `keletkezes` 1984 marad (21.); Új-tó `atlagMelyseg` 3,25, `maxMelyseg` 6, kiírás „átlag 3–3,5 m”. A Szödönyi `atlagMelyseg` 1,8. **Üresen:** a Kertalja átlagmélysége és mélység-kiírása (20.), a Szödönyi és a Kertalja legmélyebb pontja.
  - **Új `tavakOldal` singleton** (Oldalak → Tavak, `src/content/tavak-oldal/index.json`; `oldalak.ts`-ben a `/tavak`-kal): `seo`, `fejlec`, `legifoto` {kep, felirat – `{távolság}` jelölővel}, `egyPillantasra` {cimke = ugrólink szövege, cim, 4 szempont {cim, magyarazat}}, `indulasElott` {cimke, cim, 3 link}. A Figma szempont-magyarázatairól a tervezői megjegyzést levettem („a CMS-ből számolva”); a keletkezésé üres (a tengely számolt).
  - **Következő (T2):** a `/tavak` felső fele; a főoldali Σ terület számolva (ma 28,4 ha, a „30 ha” helyett).
- **T2 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 26/26, térköz-ellenőrző 20 oldalon × 375/768/1440: 0 hiba; vízszintes túlcsordulás egyik szélességen sincs; a légifotót ideiglenes tesztképpel néztem meg, utána visszaállítva – a CMS-ben ma nincs légifotó):
  - **`/tavak`** (`src/pages/tavak.astro`): `OldalFejlec` ugrólinkekkel (Egy pillantásra + a tavak neve, `toHorgony`); `TavakLegifoto` (jelölők a `terkepX`/`terkepY` helyén, desktopon szám + név + ha, mobilon csak a szám, a kulcs a képaláírás-sorban; kép nélkül az egész blokk elmarad); tények a közös `TenySor`-ral (tavak száma, Σ terület, a legmélyebb pont tó-névvel – csak ha van `maxMelyseg` –, távolság); `TavakOsszevetes` (terület- és mélység-sávok, a hiányzó adat narancs `--signal-500`; keletkezés idővonala a legkorábbi évtizedtől a mai év utáni évtizedig „Ma” jelölővel, mobilon lista; éjszaka 3 oszlopban).
  - **Új közös függvények** (`bcm.ts`): `tavakOsszterulet()`, `legmelyebbTo()`, `toHorgony()`.
  - **Főoldal:** a Tavaink tényei a `TenySor`-ral és a számolt Σ területtel (28,4 ha); a drónfotó a `tavakOldal.legifoto`-ból, kép nélkül elmarad (a helykitöltő megszűnt).
  - **Megamenü:** a Tavak előnézete a légifotó. **Megosztási kép:** a `/tavak`-nál `seo.kep`, ha nincs, a légifotó, ha az sincs, az alapkép. **Sitemap:** a `/tavak` magától bekerül.
  - **Javítva menet közben:** a `TenySor` a Section-ben nem töltötte ki a szélességet (`width: 100%`); a szempont-cím → magyarázat és a jelölő név → terület rés a közös `--title-gap-small` (29.); 375 px-en az Új-tó mélység-felirata a sáv alá tör (`flex-wrap`).
  - **Normannak jelezve:** a Figma „A jelölőkre kattintva…” szövege a jelölőlista `aria-label`-je lett, nem látható szöveg; az éjszaka mobilon is két sorban áll (Partról / Csónakból); a „Ma” évszáma a build napjából jön; a megamenü „Szödönyi · Kertalja · Új-tó” segédsora kódban maradt.
  - **T3-ra vár:** a tavak horgonyai (`#szodonyi-to`, `#kertalja-to`, `#uj-to`) még nem léteznek, az ugrólinkek és a jelölők a tó-szakaszokkal kezdenek működni.
- **T3 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 29/29, térköz-ellenőrző 20 oldalon × 375/768/1440: 0 hiba; vízszintes túlcsordulás nincs; a fotós változatot ideiglenes tesztfotókkal néztem meg – Szödönyi 5 fotó felirattal, Kertalja 1 felirat nélkül, Új-tó fotó nélkül –, utána visszaállítva; a CMS-ben ma egyik tónak sincs fotója):
  - **„Ma” az idővonalon (Norman, 11. 18.):** a böngészőben frissül a `datumok.ts`-sel (`data-idovonal`): a mai évből a tengely vége, minden pont, a „Ma” jelölő és az évtized-címkék helye, a magyarázat tartaléka („1970–2030”). A build egy tartalék évtizedet rejtve kirajzol. JS nélkül a build éve marad. Közös számolás: `src/utils/idovonal.ts` (+ teszt). Kipróbálva 2031-re állított dátummal: a tengely 2040-ig nyúlik.
  - **Tó-szakasz** (`TavSzakasz.astro`, tavanként egy `Section`, `id` = a tó azonosítója → az ugrólinkek és a légifotó jelölői működnek): sorszám, H2, rövid leírás, a hosszú leírás a Markdown törzsből, kiemelések szögletes jellel, adatsorok (Terület, Mélység, Jelleg, Keletkezés, Víztérkód, Éjszaka; az üres sor elmarad, a hiányzó mélység narancs helykitöltő), legutóbbi telepítés + „Telepítések →”. A 2. tó (Kertalja) erdőzöld (`theme="brand"`) és tükrözött. 64rem alatt egymás alatt.
  - **Fotók:** ≥48rem az első kép nagyban, a lap széléig kifutva (64rem felett), alatta a saját felirata képaláírásként (felirat nélkül semmi); 3 bélyegkép és „Mind a N fotó”; mind a `FotoLightbox`-ot nyitja a megfelelő képnél, benne a feliratok. A képre szöveg nem kerül (Norman, 11. 18.). 48rem alatt `Slider` „1 / N · Mind a fotó” sorral, minden dia alatt a saját felirata. JS nélkül a linkek a nagy képet nyitják. Fotó nélkül a fotóoszlop elmarad, a szöveg 6 hasábon.
  - **Legutóbbi telepítés:** a legutóbbi telepítés, amelynek tételei erre a tóra szólnak; csak a tó saját tételei számítanak („650 kg ponty · 200 kg amur”). Tó nélküli telepítés egyik tónál sem számít (Norman, 11. 18.). Ha nincs, csak a „Telepítések →” link marad. Új függvények (`bcm.ts`): `legutobbiTelepites`, `toMelyseg` (az Egy pillantásra is ezt használja), `toEjszaka` („partról … · csónakból …”; ha a kettő egyezik: „partról és csónakból is …”); a `telepitesMennyisegek` tétel-listát is kaphat.
  - **Indulás előtt** (`TavakIndulas.astro`, új komponens Norman jóváhagyásával): vonal, címke, H2, három link-cella (H4 cím nyíllal, egy mondat) a `tavakOldal.indulasElott`-ból; mobilon egymás alatt.
  - **Billentyűzet:** a bélyegkép a megfelelő fotónál nyitja a lightboxot, zárás után a fókusz visszatér. A lightbox számlálójának frissülését a rejtett böngészőpanelben nem lehetett látni (a Slider `requestAnimationFrame`-mel számol, ez rejtett lapon nem fut; a görgetés a jó diára megtörtént) – a T4-ben látható panellel újranézem.
  - **Eltérés a Figmától:** a mobil Figmában nincs Éjszaka adatsor, a desktopban van – mindkét nézetben megjelenik. A 375 px-es nézetet DOM-méréssel ellenőriztem (a fej nélküli Edge 375 px alatt szélesebben renderel).
- **T4 – kész** (2026. 11. 18.; végső ellenőrzés, tesztfotókkal és tesztlégifotóval, utána visszaállítva; `astro check` 0 hiba, `npm test` 29/29, térköz-ellenőrző 20 oldalon × 375/768/1440: 0 hiba):
  - **Billentyűzet (látható panel):** a bélyegkép a megfelelő fotónál nyitja a lightboxot („2 / 5”), → lapoz („3 / 5”), Esc zár, a fókusz visszatér a bélyegképre; mobilon a Slider gombja lapoz („2 / 5”), a dia alatt a saját felirata. Az ugrólinkek és a jelölők horgonyai mind léteznek.
  - **Fókuszkeret az erdőzöld Kertalja-szakaszban (Norman, 11. 18.):** a nagy fotón, a bélyegképen, a „Mind a N fotó”-n és a „Telepítések →”-en világos (light-100), 2 px-es keret – jól látszik; javítás nem kellett.
  - **Csökkentett mozgás (Norman, 11. 18.):** az oldalon nincs `scroll-behavior: smooth`, az ugrólinkek és a jelölők mindig animáció nélkül ugranak; a Slider mindhárom görgetése (`go`, jelölő, húzás utáni igazítás) `reduce`-nál `auto`; a `base.css` minden átmenetet kikapcsol. Javítás nem kellett.
  - **JS nélkül:** az oldal teljes, az idővonal a build évével (a tartalék évtized rejtve), a fotólinkek a nagy képet nyitják, mobilon a fotósáv húzható (a számláló „1 / N”-en marad, mint a Szállásnál).
  - **Sitemap, linkek, metaadatok:** a `/tavak` a sitemapben; ide visz a főoldali gomb, a megamenü (aktív: `aria-current`) és a lábléc; a `/tavak` saját linkjei élnek (a közös menü `/kapcsolat`, `/gyik`, `/egyesulet`, `/adatvedelem`, `/impresszum` linkjei a későbbi körökben kapnak oldalt). Megosztási kép: a légifotó. **A `seo` cím és leírás üres volt** (a T1-ben kimaradt) – kitöltve (Norman, 11. 18.: cím „Tavak”, a leírás rövidítve, ~155 karakter alatt; tisztázandók 34. – eldöntve).
  - **768 px (Norman, 11. 18.):** a tó-szakaszok egymás alatt, a fotó a tartalom szélességében (kifutás csak 64rem felett), bélyegképek, szöveg max. 36rem; az Egy pillantásra sávjai rendben, az Új-tó mélység-felirata a sáv alá tör.
  - **Javítva:** a mobil fotósor „Mind a fotó” → „Mind a {N} fotó” (Norman nyelvi javítása; máshol nem volt szám nélküli); a mobil Slider gombjai a kifutó sávban a szöveg széléhez igazítva.
  - **Nyitva (tisztázandók):** 20. (hiányzó mélységek), 33. (tó-fotók, légifotó).
- **Főoldal, Tavaink tények (Norman, 2026. 11. 18.):** a „30 ha” helyett a tavak területéből számolt összeg (ma „28,4 ha”) – `TavakFo.astro` 18. sor ma beégetve. Ugyanaz a számolás, mint a `/tavak` tényeiben (egy közös függvény a `bcm.ts`-ben). A Figma (809:2, 850:2, 853:225, 853:683) frissítve. A Tavak oldal 1. körével együtt.

## Kapcsolat oldal (Norman, 2026. 11. 18.) – a véglegesítés 5. köre, kész (K1–K3)
- **Terv:** `docs/BCM_kapcsolat_egyesulet_gyik.md` (Figma `990:309` / `990:475`) + a véglegesítési doksi Kapcsolat-feladatai. Bontás: K1 adat · K2 oldal (+ főoldali CTA térkép, közös `SzezonTabla`) · K3 ellenőrzés; mindegyik után megállás.
- **Norman döntései (11. 18.):** a térkép jelölőjét a kód rajzolja (hely %-ban); a térképkép OpenStreetMap-alapú vagy saját rajz, a forrás a képaláírásban (tisztázandók 35.); közös `SzezonTabla` (rövid + teljes), a CTA is ezt használja; a `beallitasok.parkolas` a megközelítés-sorokba költözik, a mező törölve; a Pécs-adat egy helyen (a megközelítés-sorban), a `megkozelites` szöveg rövidebb.
- **K1 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 29/29, térköz-ellenőrző 20 oldalon × 375/768/1440: 0 hiba; Keystatic: Elérhetőség és nyitvatartás, Oldalak → Kapcsolat):
  - **`beallitasok`:** új `megkozelitesSorok` (címke + érték; az első sor – „Harkánytól · 4 km” – a `tavolsag`-ból jön, a lista csak a többi: „Pécs felől · kb. 40 perc”, „Parkolás · a bejáratnál”), `terkepKep` (opcionális; `src/content/beallitasok/kepek/`; súgó: nem Google-képernyőkép, OSM vagy saját rajz), `terkepForras`, `terkepJelolo` {x, y, felirat – „BCM · halőrház”, 46 / 45 %}. A `parkolas` mező törölve (semmi nem használta). A `megkozelites`: „Kovácshida, az Ormánságban – {távolság}.” – **a főoldali CTA mondata is rövidebb lett** (a „Pécs felől kb. 40 perc” onnan kikerült).
  - **Új `kapcsolatOldal` singleton** (Oldalak → Kapcsolat, a Blog után; `oldalak.ts`-ben a `/kapcsolat`-tal): `seo` (cím „Kapcsolat”, leírás számok nélkül – Norman, 11. 18.: a „4 km” ne legyen kézzel második példány), `fejlec`, `elerhetosegek` {emailSzoveg, facebookSzoveg}, `nyitvatartas` {cimke, cim, szoveg, linkSzoveg, link → `/arak#horgaszido`}, `megkozelites` {cimke, cim, terkepFelirat}, `gyik` {cimke, cim}. Szövegek a Figmából (`990:309`). A cellacímkék (Halőrház, E-mail, Cím) és a link-szövegek („Írj e-mailt →”, „Útvonaltervezés →”, „Minden kérdés →”) felület, kódban maradnak.
- **K2 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 29/29, térköz-ellenőrző 21 oldalon × 375/768/1440: 0 hiba; tesztképpel is nézve, utána visszaállítva):
  - **Közös `SzezonTabla`** (`src/components/content/SzezonTabla.astro`): `rovid` – a főoldali CTA (a régi `cta-main_season*` CSS 1:1 átköltözött, a CTA ugyanúgy néz ki); `teljes` – `/kapcsolat` (név H4, időszak, idő H3 jobbra; mobilon név + idő H5 egy sorban, alatta az időszak). Az aktuális szezont a böngésző frissíti (`datumok.ts`).
  - **Új `Terkep` komponens** (`src/components/content/Terkep.astro`, a CTA és a `/kapcsolat` közös térképe): a `terkepKep`, rajta a kódból rajzolt jelölő (`terkepJelolo`, %), alatta a képaláírás + forrás („… · © OpenStreetMap-közreműködők”) és az „Útvonaltervezés →”. Mobilon a kép a képernyő széléig fut. **Kép nélkül csak az „Útvonaltervezés →” sor marad** – a CTA szürke „Térkép · statikus kép” helykitöltője megszűnt. A CTA-ban alacsonyabb az arány (375/225, 1304/420), a Kapcsolaton a Figmáé (375/280, 1304/560).
  - **`/kapcsolat`** (`src/pages/kapcsolat.astro`): fejléc; Elérhetőségek (erdőzöld; 64rem-től 3 cella függőleges vonalakkal, a címkék alatt végigfutó vonal; telefon H2 egy sorban – szűk cellában a cellához zsugorodik –, „Ma nyitva” a `NyitvaJelzes`-sel, világos „Hívás” gomb; az e-mail/cím mondata csak desktopon; a linkek a gomb szövegével egy magasságban; alatta Facebook-link a `webhely.facebook`-ból); Nyitvatartás `#nyitvatartas` (szöveg az 1–4., tábla a 6–12. hasábon; mobilon a link a tábla alatt); Megközelítés `#megkozelites` (az első sor a `tavolsag`-ból, aztán a `megkozelitesSorok`; mobilon címke + érték egy sorban) + térkép; GYIK (a 4 kiemelt kérdés → `/gyik#…`, „Minden kérdés →”, „Egyesület és vezetőség →”). 64rem alatt minden egy hasábban. JSON-LD (`JsonLd`) a fejben; a menüben a Kapcsolat aktív.
  - **Lábléc:** a „Szezonok és rendkívüli zárás →” most `/kapcsolat#nyitvatartas`.
  - **Mellékesen talált:** a főoldali „Sporthorgászatra tervezve.” 375 px-en levágódott (`nemTor`) – a K3 elején javítva.
- **K3 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 33/33, térköz-ellenőrző 21 oldalon × 375/768/1440: 0 hiba):
  - **`nemTor` (éles hiba, Norman, 11. 18.):** külön modulba került (`src/utils/nemtor.ts` + `nemtor.test.ts`, a `bcm.ts` továbbadja). Csak akkor köti össze az utolsó két szót, ha együtt legfeljebb 16 karakter (`NEMTOR_MAX`; „Valódi vizek.” igen, „Sporthorgászatra tervezve.” nem), **és ha a sor legalább 3 szó** – két szónál nincs árva szó, a kötés csak a tördelést tiltaná: a „Rendezett part.” (H1, 42 px) 320 px-en így 2 px-szel kilógott a hasábból.
  - **Kilógás-mérés 320 és 375 px-en**, 25 oldal, minden cím (168 nem törő szóközös cím): sehol nem lóg ki, és egyik oldal sem szélesebb a képernyőnél. (Nem hiba: a szállás-naptár hónapjai a vízszintes görgetősávban, a Gyors infó rejtett „Május 12.” változata.)
  - **Billentyűzet (`/kapcsolat`):** a fókusz sorrendje rendben; a fókuszkeret az erdőzöld sávban világos (a „Hívás” gombon is), a világos szakaszokban zöld.
  - **JS nélkül:** minden tartalom ott van (a „Ma nyitva” és a „Most” a build napja szerint).
  - **Sitemap, fej:** a `/kapcsolat` a sitemapben; cím, leírás, canonical, JSON-LD rendben.
  - **Linkek:** a `/kapcsolat` és a `/kapcsolat#nyitvatartas` minden oldalról jó. **A `/gyik` (a kérdések `#horgonyaival`) és az `/egyesulet` még 404** – ezek a következő körök oldalai; a GYIK-oldalon a kérdések `id`-je a gyik-bejegyzés azonosítója legyen (pl. `#lehet-ejszakazni`), mert erre mutat a főoldal és a Kapcsolat.
- **SEO-jelölők – kész** (Norman, 2026. 11. 18.; `astro check` 0 hiba, `npm test` 33/33, térköz-ellenőrző 0 hiba):
  - Minden SEO-mezőben (oldal-singletonok `seo` cím + leírás, blogbejegyzések és szabályzatok `seo`-ja, Webhely → Alapértelmezett leírás) működnek a közös jelölők: `{ár}` (legolcsóbb napijegy), `{alapítás éve}`, `{távolság}` és az új **`{tavak száma}`** (a Tavak száma számjeggyel, „3”). Egy helyen: `seoJelolok()` (`src/utils/meta.ts`), a főoldal szövegei is ezt használják (így ott is van `{tavak száma}`). Ismeretlen vagy üres jelölő: kimarad, a build figyelmeztet a mező nevével (kipróbálva).
  - A `webhely()` már kitöltött leírást ad, így a BaseHead alapértelmezése és a JSON-LD `description`-je is. A szabályzatok saját „Leírás (meta)” mezője nem kap jelölőt (az oldalon is megjelenik, a Szabályzatok listában).
  - A súgóban (`SEO_JELOLOK_SUGO`): a SEO-cím, a SEO-leírás és a Webhely leírása alatt a jelölők listája; a főoldal mezőinek súgója ugyanez.
  - Szövegek: Webhely – „Napijegyes horgásztavak és szállás Kovácshidán: {tavak száma} tó, nagy halak, rendezett part, korrekt ár – a BCM Kovácshida Horgászegyesület tavai {alapítás éve} óta.”; Főoldal – ugyanígy, „… korrekt ár – {alapítás éve} óta.” (A pont helyett kettőspont, hogy a mondat ne számjeggyel kezdődjön: „3 tó”.) A Tavak leírásában a „Három” és a tónevek kézzel maradnak (Norman: stabil kulcsszó).

## GYIK oldal (Norman, 2026. 11. 18.) – a véglegesítés 5. köre, kész (G1–G3)
- **Terv:** `docs/BCM_kapcsolat_egyesulet_gyik.md` (Figma `992:308` / `992:476`). G1 adat · G2 oldal · G3 ellenőrzés; mindegyik után megállás.
- **Norman döntései (11. 18.):** a Figma 13 kérdése bekerül, a válasz a CMS-adatból (jelölő vagy link), ahol nincs adat, narancs „[Helykitöltő válasz.]” (tisztázandók 29.); egyszerre több kérdés lehet nyitva, horgonyra érkezve (`/gyik#azonosító`) az a kérdés nyíljon ki; „Ma nyitva” a „Kérdésed maradt?”-ban mobilon is; FAQPage JSON-LD nem kell.
- **G1 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 33/33, térköz-ellenőrző 0 hiba):
  - **Új `gyikOldal` singleton** (Oldalak → GYIK, a Kapcsolat után; `oldalak.ts`: `/gyik`): `seo` (számok nélkül), fejléc („Kapcsolat · GYIK” / „Kérdésed van?” / bevezető), „Kérdésed maradt?” {címke, cím}. Az oldal maga a G2.
  - **`gyik` gyűjtemény:** a kategóriák címkéje a Keystatic-ben a Figma szerint (Jegyek és fizetés · Éjszaka és szállás · Szabályok · Megközelítés · Egyéb; a kulcsok nem változtak); új opcionális `linkSzoveg` + `link` (a válasz alatti link); súgó a sorrendhez, a kiemelthez és a válasz jelölőihez.
  - **Válasz-jelölők** (`gyikJelolok()` / `gyikValasz()`, `src/utils/meta.ts`): a SEO-jelölők + `{fizetés}`, `{telefon}`, `{megközelítés}`, a megközelítés-sorok a címkéjükkel kisbetűvel (`{parkolás}`, `{pécs felől}`), `{éjszaka}` (tavanként, a Tavak éjszakai mezőiből), `{sátrazás}`, `{áram}`, `{foglalás}` (Szállás). A válasz HTML-je kitöltve, a „[Helykitöltő …]” narancs (`.helykitolto`, `patterns.css`). Ismeretlen jelölő: kimarad + figyelmeztetés.
  - **13 kérdés** (azonosító = a kérdés slugja): Jegyek – hol-veszek-napijegyet, hogyan-fizethetek, kell-allami-jegy, mennyibe-kerul-a-napijegy; Éjszaka és szállás – lehet-ejszakazni (a Jegyekből átkerült), van-aramvetelezes, lehet-satrazni, hogyan-foglalhatok-vendeghazat; Szabályok – hozhatok-kutyat, hany-halat-vihetek-haza, hasznalhatok-etetohajot; Megközelítés – hogyan-jutok-el-hozzatok, van-parkolo. A sorrend 1–13 (a Figma sorrendje). 4 narancs helykitöltő: tisztázandók 29.
  - **A főoldali Gyors infó** GYIK-ablaka ugyanezt a választ mutatja (jelölők, narancs helykitöltő) és alatta a linket. A kiemeltek sorrendje a globális sorrend miatt változott: Kell állami jegy?, Lehet éjszakázni?, Van áramvételezés?, Hozhatok kutyát?
- **G2 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 33/33, térköz-ellenőrző 0 hiba, a `/gyik`-en is):
  - **`/gyik` oldal** (`src/pages/gyik.astro`): fejléc a singletonból; 64rem-től balra ragadós kategórialista darabszámmal (1–3. oszlop), az olvasott kategória erdőzöld csíkkal (`aria-current`, mint a szabályzatoknál); a kérdések az 5–12. oszlopban. Mobilon és tableten a kategóriák chip-sora (`#jegyek` stb.).
  - **Kategóriánként** H2 (h3-stílus) és Lumos `Accordion single={false}` (több kérdés is nyitva lehet); a nyíl helyett „+”, nyitva 45°-kal „×”. A válasz a `gyikValasz()` HTML-je, alatta a link. A kategóriák sorrendje és neve: `GYIK_KATEGORIAK` / `gyikKategoriak()` (`bcm.ts`); üres kategória nem jelenik meg.
  - **Horgony:** `/gyik#azonosító` (és a hash változása) kinyitja azt a kérdést és odagörget; JS nélkül a görgetés megmarad, a `details` natívan nyílik.
  - **„Kérdésed maradt?”** vonal alatt: címke + cím balra, jobbra a telefon (tel-link), „Ma nyitva” (mobilon is), Hívás gomb (48rem alatt teljes szélességű) és „vagy írj: e-mail”.
  - Ellenőrizve 375/768/1440 px-en: nincs vízszintes kilógás, billentyűzettel a kérdések nyithatók, fókuszgyűrű látszik; a menüben a Kapcsolat aktív.
- **G3 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 33/33, térköz-ellenőrző 0 hiba):
  - **JS nélkül:** a válaszok benne vannak a HTML-ben, natív `<details>`, kattintásra nyílnak; horgonyra a böngésző odagörget (a kérdés zárva marad).
  - **Oldalon belüli horgony:** a `hashchange` mellett kattintásra is kinyílik a kérdés (ugyanarra a hashre mutató link nem vált ki `hashchange`-et). Kipróbálva válaszba tett és `/gyik#…` alakú linkkel.
  - **Csökkentett mozgás:** a `base.css` globális szabálya eddig nem fogta a `::details-content`-et (a nyitás animációja) – most fogja (minden accordionra). A „+” → „×” forgatás és a nyitás így azonnali, a horgonyra görgetés is.
  - **Linkek:** a Kapcsolat és a főoldali Gyors infó 4 kiemelt kérdése (`/gyik#kell-allami-jegy`, `#lehet-ejszakazni`, `#van-aramvetelezes`, `#hozhatok-kutyat`) a saját kérdésére visz, ott nyitva van, közvetlenül a menü alatt. A főoldalon JS-sel ezek az ablakot nyitják (a döntés szerint), a `/gyik#…` a JS nélküli tartalék; az ablak alján „Összes kérdés” → `/gyik`.
  - **Javítás:** a válasz első sorának ékezetei („Á”) levágódtak (cap-magasságra vágott szöveg + az accordion `overflow: hidden`-je) – az első bekezdés most a szöveg felső széléig vágódik (`text-box-edge: text alphabetic`).
  - Ellenőrizve 375, 768 és 1440 px-en.

## Egyesület oldal (Norman, 2026. 11. 18.) – a véglegesítés 5. köre, kész (E1–E4)
- **Terv:** `docs/BCM_kapcsolat_egyesulet_gyik.md` + `docs/BCM_veglegesites.md` 4. pont (Figma `991:308` / `991:507`, Halőr `1000:316` / `1000:337`). E1 adat · E2 felső fél (fejléc, számok, történet, mérföldkövek, Tagság) · E3 alsó fél (vezetőség, halőr, dokumentumok) · E4 ellenőrzés; mindegyik után megállás.
- **Norman döntései (11. 18.):** a történet a singletonban, formázott (Markdown) szövegként; helykitöltő személyek valódi pozíciókkal (név, telefon, e-mail, portré narancs helykitöltő), új személynél a hozzájárulás alapértéke „nem”; „Halőr hívása”: a halőr saját száma, üresen a halőrházé; az Impresszum-sor átmenetileg 404-re mutat; az „50 év” cella számolt az alapítás évéből – 2027 előtt „50 · év 2027-ben”, 2027-től „[mai év − alapítás éve] · éve”, a böngészőben frissül (`datumok.ts`), mint a többi dátumfüggő elem (E2).
- **E1 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 33/33):
  - **Új `egyesuletOldal` singleton** (Oldalak → Egyesület, a GYIK után; `src/content/egyesulet-oldal/index.md` – az egyetlen Markdown-törzsű oldal-singleton, a törzs a történet; `oldalak.ts`: `/egyesulet`, `fajl: index.md`, a sitemap-szűrő a frontmattert is olvassa): seo, fejléc (a címben és a bevezetőben jelölők: „{alapítás éve} óta horgászunk itt.”), a számok feliratai, történet (címke, cím, archív fotó + felirat), mérföldkövek (címke + lista év + mondat, év szerint rendezve), tagság (címke, cím, bevezető, díjfelirat), vezetőség és halőr (címke, cím; halőr: mondat, gombfelirat), dokumentumok (címke, „Adód 1%-a”, az Impresszum-sor leírása). A Figma szövegei.
  - **Új `szemelyek` gyűjtemény** (Tartalom → Személyek; `src/content/szemelyek/<pozíció>/index.yaml`, a portré mellette): pozíció (slug), név, telefon, e-mail, portré, csoport (vezetőség / halőr), sorrend, hozzájárulás (alapérték: nem; csak a bepipált jelenik meg). 5 helykitöltő: Elnök, Alelnök, Titkár, Ifjúsági- és versenyfelelős, Halőr – „[Helykitöltő név/telefon/e-mail]”, hozzájárulás igen (döntés szerint, hogy az oldal látszódjon).
  - **`beallitasok.tagokSzama`** (opcionális; ma üres → a cella elmarad). Tisztázandók 36.
- **E2 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 36/36, térköz-ellenőrző 0 hiba az `/egyesulet`-en, a főoldalon és a `/tavak`-on):
  - **`/egyesulet` oldal** (`src/pages/egyesulet.astro`), felső fél: fejléc (a címben és a bevezetőben `{alapítás éve}`, `egyesulet()` a `meta.ts`-ben); **Számok** a közös `TenySor`-ral: alapítás éve (Webhely), tavak száma + összterület („tó, 28,4 ha”), tagok száma (üresen elmarad – ma üres, így 3 cella), jubileum; **Történet**: címke + H2 az 1–4., a Markdown-törzs bevezető méretben a 6–11. hasábban, a „[Helykitöltő …]” narancs (`helykitoltoHtml`, a GYIK-kel közös); az archív fotó a meglévő `FotoSav`-val (kép nélkül elmarad); **Mérföldkövek**: desktopon `repeat(min(n, 6))` hasáb, saját felső vonal négyzettel, a hasábok között függőleges vonal, a 7. elem új sorba; 64rem alatt év | mondat sorok; **Tagság** (erdőzöld): meghívó az 1–6., díj (`tagfelveteliDij`, H1) és a két link („Tagság és árak →” `/arak#tagsag`, „Alapszabály →”) a 8–12. hasábban.
  - **Jubileum-cella:** `src/utils/jubileum.ts` (build és böngésző közös): az alapítás + 50. év előtt „50 · év 2027-ben”, attól „[mai év − alapítás éve] · éve”; a `datumok.ts` frissíti (`data-jubileum` a `TenySor` cellán). Új `banRag()` (`rag.ts`: -ban/-ben az évszám kiejtése szerint) + tesztek.
  - Ellenőrizve 375, 768 és 1440 px-en, vízszintes kilógás nincs. **Átmenetileg** a Tagság (erdőzöld) közvetlenül a lábléc fölött van – az E3 szakaszai (vezetőség, halőr, dokumentumok) kerülnek közéjük.
- **Térköz-ellenőrző (Norman, 11. 18.):** a párok rése a két elem **tartalmi dobozai** között (keret és padding nélkül, `scripts/terkoz-doboz.mjs` + teszt, `npm test` futtatja a `scripts/**/*.test.mjs`-t is) – a padding-gel adott rés nem ad ál-hibát. Kipróbálva: a mérföldkövek padding-es változata 20 px-et mér (előtte 0). A mérföldkövek a margin-os megoldással maradnak.
- **E3 – kész** (2026. 11. 18.; `astro check` 0 hiba, `npm test` 39/39, térköz-ellenőrző 0 hiba 23 oldalon, a vágott szöveg ugyanaz a 20 tájékoztató sor – 46., 53.):
  - **Vezetőség:** a `szemelyek` (csoport: vezetőség, csak hozzájárulással; `szemelyek()` a `bcm.ts`-ben) 48rem-től 4 kártya (portré 4:5, pozíció, név H4, telefon, e-mail), alatta sorok kis portréval. A „[…]” értékek narancsban, link nélkül (`helykitolto()`); portré nélkül szürke doboz. Személy nélkül a szakasz elmarad.
  - **Halőr:** vonal alatt; a portré az 1–3. hasábban (a vezetőségével azonos méret, 768-on is: 155 px), az adatok az 5. hasábtól, a mondat és a „Halőr hívása” gomb (a halőr saját száma; üresen vagy helykitöltőként a halőrházé). Mobilon a vezetőség soraihoz igazodik, a mondat és a gomb teljes szélességben.
  - **Dokumentumok és adatok:** vonal alatt, címke az 1–3., sorok a 4–12. hasábban (név | leírás | művelet): Alapszabály, Horgászrend, Házirend (cím és leírás a szabályzatokból), Adód 1%-a (adószám, „Adószám másolása”), Impresszum (`/impresszum` – átmenetileg 404). Mobilon név + művelet (az adószám a név mellett).
  - **Adószám másolása:** a főoldali Támogatás szkriptje közös lett (`src/scripts/masolas.ts`), mindkét oldal ezt használja. A szöveges gomb kis függőleges paddinggel (negatív margóval visszavéve), hogy WebKitben ne vágódjon (46./53. hibafajta) – a 49 (b) nem jelzi. A vágólapot az app böngészője tiltja, ott „A másolás nem sikerült.” – valódi böngészőben ellenőrizendő.
  - Ellenőrizve 375, 768 és 1440 px-en, billentyűzettel (másolás gomb). A Tagság már nem a lábléc mellett van.
- **nemTor-pontosítás (Norman, 11. 18.):** csak akkor köti az utolsó két szót, ha az utolsó szó rövid (`NEMTOR_UTOLSO` = 7 karakter írásjellel) **és** együtt legfeljebb 16 karakter; a kétszavas kivétel marad. „Valódi vizek.” egyben, „Akik a vizet gondozzák.” nem köt (a Figma-törés jön). Tesztek igazítva (`npm test` 40/40). Kilógás-mérés 320 és 375 px-en mind a 23 oldal minden címére: valódi kilógás nincs; a Szállás foglaltsági naptárának hónapcímei a vízszintesen görgethető sávban (`foglaltsag_honapok`, overflow auto) szándékosan esnek a nézeten kívül.
- **E4 – kész** (2026. 11. 18.; térköz-ellenőrző 0 hiba 23 oldalon, `astro check` 0 hiba, `npm test` 40/40):
  - **Billentyűzet:** a Tagság két linkje, a „Halőr hívása”, a dokumentumok linkjei és az „Adószám másolása” sorban kapják a fókuszt, a fókuszgyűrű mindenütt látszik (az erdőzöld szakaszon is).
  - **JS nélkül:** minden tartalom a HTML-ben (történet, mérföldkövek, személyek, adószám); a jubileum-cella a build napjának értékével („50 · év 2027-ben”).
  - **Sitemap:** az `/egyesulet` benne van (23 URL; az Impresszum nincs, amíg nem épül meg).
  - **Linkek:** a menü lenyílója (Egyesület, `aria-current`), a lábléc („Egyesület és vezetőség →”) és a Kapcsolat oldal az `/egyesulet`-re visz; a menüben a Kapcsolat aktív. Az oldal linkjei 200-at adnak, kivéve az `/impresszum`-ot (404, döntés szerint átmenetileg).
  - **Nyitott pont:** az „Adószám másolása” működését valódi böngészőben (asztali és telefon) **Norman ellenőrzi az előnézeten** – az app böngészője tiltja a vágólapot, ott csak a hibaüzenet ág futott (a főoldali Támogatáson és az Egyesületen is).

## Javítások 44–53 (Norman, 2026. 11. 18., iPhone Safari + desktop) – kész (50–51: 11. 18.; a többi: 11. 19.)
Egyszerre egy pont vagy összetartozó csoport; előtte terv. A 41-es térköz-szabály és a `scripts/` térköz-ellenőrző érvényes; ahol a hiba egy szabálypár (címke/cím/szöveg), a közös szabályt használd, ne helyi értéket. Ellenőrzés 375, 768 és 1440 px-en.

44. **Fizetési logók fölött túl nagy a rés (mobil):**
    - főoldal, Gyors infó, 03 Napijegy: a „2 500 Ft-tól” és a logósor között;
    - Árak fejléc: a bevezető bekezdés és a logósor között (a logósor → „Fizetés a halőrháznál…” felirat rés rendben van).
    - Elvárt: a logósor a fölötte lévő szöveghez tartozik, a rés legfeljebb a cím → szöveg rés (`--title-gap`) nagyságrendje; a logósor alatti rés (a következő elemig) maradjon nagyobb, mint a fölötte lévő. Mérd meg desktopon is, és ha ott is túl nagy, ugyanígy.
45. **Lábléc: a telefonszám → „Hívás” gomb rés legyen ugyanakkora, mint a szlogen („Komoly horgászat. Valódi vizek.”) → a nyitvatartás-jelzés/telefonszám blokk rése.** Ma a gomb a telefonszámhoz tapad. Egy közös érték mindkettőre (token vagy a blokk `gap`-je), mobilon és desktopon is.
46. **Szabályzat-oldalak (Horgászrend, Házirend, Alapszabály): a `.szabalyzat_meta` sorában a „Hatályos: …” szöveg és a „Nyomtatás” link/gomb alul-felül levágódik** (iPhone-on az „y” szára és az ékezetek; a képen „Hatálvos”, „Nvomtatás”). Valószínűleg a `text-box: trim` és egy fix magasság / `overflow` / a gomb saját dobozának együttese. Mérd meg, mi vág, és javítsd; a meta sor rései ne változzanak. Ellenőrizd mindhárom oldalon, mobilon és desktopon, nyomtatási nézetben is.
47. **Versenyek, archívum alatti eredménylista (`VersenyEredmenyek` sorai, mobil): túl közel van egymáshoz a cím (pl. „Őszi Bojlis Kupa”), a sorok szövege (tó · időtartam, fogás · legnagyobb hal, győztes) és a „Beszámoló →” link.** Elvárt: a cím → szöveg rés a 29-es szabály szerint (`--title-gap-small`), a szövegsorok között a szöveg normál sorköze, a link előtt nagyobb rés (pl. ugyanaz, mint a cím → szöveg). Desktopon is nézd meg.
48. **Desktop Kapcsolat + lenyíló: a linkek mellől a „→” nyilak kikerülnek** (Kapcsolat, Egyesület, GYIK). A mobilmenühöz igazodva: cím + alcím, nyíl nélkül. A Horgászat-megamenü hover-nyila nem változik (ha Norman mást nem kér). Ellenőrizd, hogy a sor magassága és a kattintható felület nem változik, és hogy a Blog + lenyíló sem kap nyilat.
49. **Megelőzés:** a `scripts/` térköz-ellenőrzőt bővítsd két esettel, ha egyszerű: (a) szöveg → kép/logósor rés nagyobb-e, mint a kép/logósor → következő elem rés (44), (b) vágott szöveg: egy szövegelem látható tartalma (`scrollHeight` / glyph-doboz) kilóg-e a szülő `overflow` által vágott területből (46). Ha nem egyszerű, csak jelezd.
    - **(b) kész** (2026. 11. 18.): a térköz-ellenőrző 4. pontja, 320/375/768/1440 px-en, a zárt `<details>`-eket kinyitva. Jelöli, ha egy szöveg sordoboza (ékezetek, szárak) részben kilóg egy `overflow: hidden/clip` ősből, egy nyitott `<details>` tartalmából, vagy egy `button`/`input`-ból (WebKit a vezérlő tartalmát a saját dobozára vágja). Alapból tájékoztató; `--vagas-hiba` mellett hiba. A GYIK-javítás visszavonásával kipróbálva (12 válasz, fent 3 px). Az első futás 20 sor, 2 eset: (1) Horgászrend, Házirend, Alapszabály – „Nyomtatás” gomb (`button.szabalyzat_nyomtatas`), fent és lent 3 px, minden szélességen (= 46.); (2) Szállás – a foglaltsági naptár „Előző” / „Következő” gombja (`button.foglaltsag_gomb`), fent és lent 3 px. A 46. „Hatályos…” szövege Chromiumban nem vágódik (nincs vágó ős), Safari-specifikus. Javítás: külön döntés. Az (a) rész: kész (2026. 11. 19., lent).

50. **SÜRGŐS – Feltöltött fotók nem jelennek meg mindenhol (Norman, 2026. 11. 18.).** Norman fotót töltött fel a 2026-10-20-as telepítéshez (`foto`) és a hozzá kapcsolt blogbejegyzés borítójának. A `/blog`, a kategóriaoldal és a bejegyzés mutatja, de **a főoldali Blog blokk (`BlogFo`) és a Telepítések blokk (`TelepitesekFo`, a főoldalon és a `/telepitesek` oldalon) ma is beégetett szürke helykitöltőt mutat**, nem olvassa a mezőt.
    - `BlogFo`: kiemelt és bélyegképek a `blogKep()` sorrendjével (borító → a galéria első fotója → kép nélküli elrendezés, mint a `/blog`-on).
    - `TelepitesekFo`: a telepítés `foto` + `fotoFelirat` mezője; ha nincs, a kapcsolt blogbejegyzés `blogKep()`-e; ha az sincs, a képhely elmarad (terv előtte, hogyan rendeződik a sor kép nélkül). Szürke helykitöltő élesben nincs.
    - **Átnézés az egész oldalon:** minden komponens, amely ma `placeholder` osztályt használ (`BlogFo`, `CtaMain`, `FotoSav`, `SzallasFo`, `SzallasVendeghaz`, `TavakFo`, `TelepitesekFo`, `Nav`, `HeroMain`): ahol a CMS-ben már van hozzá képmező (pl. `tavak.fotok`, a szállás `fotok`), kösd be, a helykitöltő csak tartalék legyen; ahol nincs mező, listázd (ezekről Norman dönt: új képmező vagy marad statikus kép).
    - Ellenőrzés a valódi feltöltött képpel, 375, 768, 1440 px-en: főoldal (Blog, Telepítések), `/telepitesek`, `/blog`, a bejegyzés.
51. **Álló fotó a 16:9-es borítón (blogbejegyzés) és más fekvő kivágásokban:** a feltöltött álló fotónál a 16:9-es vágás a fej felét levágja. Javaslat: a borító és a fekvő kivágások alapértelmezett fókusza ne a közép legyen, hanem kicsit feljebb (pl. `object-position: 50% 30%`), közös szabályként az `Img`-n vagy a borító-mintán. Mutasd előtte–utána a feltöltött képpel. (Ha a Keystatic-ben lenne fókuszpont-mező, az külön döntés – most nem kell.)
52. **`/kapcsolat`, Elérhetőségek (erdőzöld sáv): a cellacímkék (Halőrház, E-mail, Cím) a felső vonalra tapadnak** (Norman, 2026. 11. 19.) – a címke teteje szinte érinti a vonalat, a vonal a címke fölött fut. A Figma szerint (`990:309`) a címkék a vonal FÖLÖTT állnak, kb. 18 px réssel, és a vonal a címke és a tartalom (nagy telefonszám, e-mail, cím) között fut; a függőleges elválasztók a címkék magasságában indulnak és a cellák aljáig futnak. Javítás: a Figma-sorrend (címke → rés → vonal → tartalom), a rés a közös térközből. Nézd meg a többi „címke + vonal” mintát is (Szállás áttekintő, Tavak és Egyesület tényei, Árak, Egyesület dokumentumai), hogy sehol ne tapadjon a címke a vonalra; ha egyszerű, a térköz-ellenőrzőbe is kerüljön ilyen eset (szöveg és a közvetlenül fölötte/alatta lévő vonal közti minimális rés). Mobilon és 768 px-en is ellenőrizd.
53. **Szállás, foglaltsági naptár: a lapozógombok („← Előző” / „Következő →”, `button.foglaltsag_gomb`) felirata levágódik** (Norman, 2026. 11. 18.; a térköz-ellenőrző 49 (b) első futása: fent és lent 3 px, WebKit-vezérlő). Nézd meg 320, 375, 768 és 1440 px-en, és **a 46-tal együtt** javítsd: ugyanaz a hibafajta (vágott szöveg + a gomb / overflow vágása). A javítás után a 49 (b) ellenőrzőn ne maradjon vágott sor.
   - **Javasolt megoldás a 46-hoz és az 53-hoz (Norman, 2026. 11. 18.; a javításuk körében, most nem):** egy közös „szöveges gomb” minta (osztály, pl. a `patterns.css`-ben): a WebKit a gomb tartalmát a saját dobozára vágja, ezért a levágott (`text-box: trim`) szövegű gomb kap belső térközt fent-lent (`padding: 0.3em 0`), és ugyanennyi negatív margót (`margin-block: -0.3em`), így a látható rések nem változnak. Ez már működik az `InfoOldal.astro` › `.info_nyomtatas` és az Egyesület › `.egyesulet-dok_masol` gombján. A javításkor erre áll át: a szabályzat-oldalak Nyomtatás gombja (`.szabalyzat_nyomtatas`), a naptár lapozógombjai (`.foglaltsag_gomb`), az InfoOldal Nyomtatás gombja és az Adószám másolása; a saját szabályaik törlődnek. Ellenőrzés: a 49 (b) vágott-szöveg futás 320/375/768/1440 px-en üres.

### Javítások 44–49, 52, 53 – kész (2026. 11. 19., a hátralévő körök 1. köre; 375, 768 és 1440 px-en, a vágott szöveg 320 px-en is)
- **Szöveges gomb (46., 53.):** közös `.szoveges-gomb` minta a `patterns.css`-ben (`padding: 0.3em 0`, `margin-block: -0.3em`, keret és háttér nélkül, `[hidden]` → rejtve). Rá áll: a szabályzatok Nyomtatás gombja, az InfoOldal Nyomtatás gombja, a foglaltsági naptár lapozógombjai (a saját szabályból csak a `:disabled` maradt), az Egyesület „Adószám másolása” gombja (az `egyesulet.astro`-ból CSS került ki, nem be). A nyomtatási elrejtés (`!important`) változatlan. Mérve: a meta sor doboza és a gomb szövegének helye nem változott (a gomb doboza fent-lent 4,8 px-szel nagyobb, a margó visszaveszi). A 49 (b) vágott-szöveg lista 20 sorról **0-ra** csökkent (320/375/768/1440). A „Hatályos: …” szöveg Chromiumban nem vágódik (nincs vágó őse) – valódi iPhone-on Norman nézi meg.
- **Logósor (44.):** mérve. **Árak fejléc:** a bevezető → logósor rés 26–33 px volt, a logósor → „Fizetés a halőrháznál…” 10–16 px; most `--title-gap-small` (10–16 px), a felirat a logósorhoz tartozik. **Gyors infó (03 Napijegy):** Chromiumban rendben – mobilon ár → logósor 10 px, alatta 19 px; 768-on 11 / 23; 1440-en (a „Bankkártya…” sor után) 14 / 37 px; nem változott. Ha iPhone-on mégis nagy, kérlek küldj képet.
- **Lábléc (45.):** egy közös érték, `--_footer-blokk-gap: var(--space-7)`, a `.footer_top` sorközére és a `.footer_call` résére; a nyitva-jelzés és a telefonszám egy csoportban (`.footer_call_info`, `--space-3`). Mérve: mobilon szlogen → nyitva-jelzés 33 px = telefonszám → „Hívás” 33 px; desktopon telefonszám → „Hívás” 42 px (a szlogen ott a blokk mellett áll).
- **Archívum-sorok (47., `EvesArchivum.astro`, a Versenyek és a Telepítések közös sora):** mobilon eddig minden rés egyforma volt (10 px). Most: cím → szöveg `--title-gap-small` (10 px, a 29-es szabály); a további szövegsorok a szöveg sorközével (`1lh − 1cap` = 9,3 px); a „Beszámoló →” előtt `--title-gap` (16 px). A Telepítések archívumában a cím után közvetlenül álló sor is `--title-gap-small` maradt (térköz-ellenőrző `--elozo`: egyetlen rés sem lett kisebb). Desktop változatlan.
- **Kapcsolat + lenyíló (48.):** a desktop lenyílókban nincs „→” (az alap-szabály rejti; a Blog-sorok külön elrejtése törölve). Mérve: a sorok magassága (98 / 80 / 61 px) és szélessége (191 px) változatlan; a megamenü hover-nyila és a mobilmenü változatlan.
- **Címke + vonal (52., Figma `990:309`):** **mért ok:** a cellák `container-type: inline-size`-a elrendezés-elzárást ad, és ez kikapcsolja a `grid-template-rows: subgrid`-et (számolt érték: `none`). Így a szülő rács 1. sora csak 1 px lett (a `::before` vonal), és a vonal a címkék fölött futott. Javítás: a konténer a cellák tartalom-blokkjára költözött (`.kapcsolat-elerheto_tartalom`, a telefonszám `13cqi`-je ugyanakkora). Most desktopon címke → `--space-4` (20 px) → vonal → tartalom, a függőleges vonalak a címke tetejétől a cella aljáig. **Mobilon és 768-on** a Figma (`990:475`) vonal → címke sorrendű (24 px), a kód ezzel egyezik, nem változott. Más `container-type` + `subgrid` páros nincs a kódban. A többi „címke + vonal” minta az új ellenőrzővel átnézve (25 oldal, 3 szélesség): sehol nem tapad.
- **Térköz-ellenőrző (49 a + 52.):** két új eset a `scripts/terkoz-ellenorzo.mjs`-ben. **5. képsor:** a csak képekből álló sor (≥ 2 img/svg, szöveg nélkül) fölötti rés nem lehet nagyobb az alattinál – hiba. A logósor szöveg nélküli `li`-jei kikerültek a cím → szöveg párokból. **6. vonal:** a szöveg tartalmi doboza és a közvetlenül fölötte/alatta futó `border` közti rés legalább `--space-2` – alapból tájékoztató, `--vonal-hiba` mellett hiba; a keretes doboz (chip, gomb) nem vonal; **korlát:** a `::before`/`::after`-rel rajzolt vonalat nem méri (a böngésző nem adja a dobozát) – ezért az 52-es konkrét hibát nem jelezte volna; a bővítés a Lumos-takarítás körébe került (Norman, 11. 19.). Kipróbálva: az Árak régi rése 3 hibát ad, a Kapcsolat mobil cellájának nullázott vonal alatti rése 4 sort.
- **Ellenőrizve:** térköz-ellenőrző 25 oldalon 0 hiba (képsor 0, vonal 0, vágott szöveg 0, „kisebb rés, mint előtte” 0), `astro check` 0 hiba, `npm test` 40/40, nincs vízszintes kilógás 12 oldalon 375/768/1440-en, nincs konzolhiba. **Nem ellenőrizhető itt:** valódi iPhone Safari (46, 53, 44).

### Javítások 50–51 – kész (2026. 11. 18., a véglegesítés 1. köre; 375, 768 és 1440 px-en, a feltöltött fotóval)
- **`BlogFo` (50.):** a kiemelt borító (3:2) és a bélyegképek (1:1) a `blogKep()`-ből (borító → a galéria első fotója). Kép nélkül a kiemelt kártya borító nélkül indul, a listasor `is-kep-nelkul`, a szöveg kitölti a sort (mint a `/blog`-on).
- **`TelepitesekFo` (50.):** a telepítés `foto` + `fotoFelirat` mezője; ha nincs, a kapcsolt bejegyzés `blogKep()`-e; ha az sincs, az ábra elmarad, és desktopon a szöveg az 5–12. hasábon fut (bekezdés legfeljebb 40rem). A főoldalon ma nincs Telepítések blokk (14. javítás), csak a `/telepitesek`-en.
- **`SzallasVendeghaz` (50.):** a 12 szürke helykitöltő kikerült; üres `vendeghaz.fotok` mellett a galéria, a „Mind a N fotó” link és a lightbox is elmarad.
- **Képfókusz (51.):** új token `--image-focus: 50% 40%` (`base.css`), a globális `img` szabály `object-position`-je; a `.image.transparent` (`contain`) marad középen. **Mért ok:** a kivágást nem a CSS csinálta – ahol az `Img` szélességet és magasságot is kapott, az Astro (sharp) buildkor középre vágott (`position=center`), a sharp százalékot nem fogad el. Ezért a 8 kivágó `Img` (`BlogFo` 2, `TelepitesekFo`, `BlogLista` 2, `BlogBejegyzes` 3) csak szélességet kap: a szerver arányosan kicsinyít, a vágást a CSS végzi a tokennel. Ára: álló fotónál a teljes magasság töltődik le. A feltöltött képen összevetve (közép / 30% / 40% / `attention` / `entropy`): a 40%-nál a fej és a hal is egészben látszik, a 30% a halat vágja (Norman döntése: CSS-vágás, 40%).
- **Ellenőrizve:** főoldal Blog, `/telepitesek`, `/blog`, a bejegyzés, `/szallas` – minden kép kitölti a dobozát, nincs vízszintes görgetés; térköz-ellenőrző 0 hiba (19 oldal), `astro check` 0 hiba, `astro build` rendben (a `datum` mező a Keystatic-mentés után idézőjel nélküli – a séma elfogadja).
- **Maradék helykitöltők** (Norman döntései a `BCM_veglegesites.md` köreiben): `TavakFo` drónfotó (Tavak kör), `CtaMain` térkép (Kapcsolat kör), `FotoSav` és `SzallasFo` (4. kör), `HeroMain` videó/poster cserélhetősége (4. kör). **Nav megamenü előnézet:** marad (a Figma `951:281`-ben van kép), új képmező nélkül a meglévő forrásokból – Árak fotósáv, legutóbbi telepítés, `tavakOldal` légifotó; a 4. körben és a Tavak körében (`BCM_veglegesites.md`). Figma-fájl: `rMqW5oaSrmkCaHpuE7Trb2`.

## Lumos-takarítás, Keystatic, billentyűzet, nav: javítások 30–43 (Norman, 2026. 11. 17.) – később, egy-két új oldal után
Audit a Lumos kiinduló commitjához (`4afb990`) képest, `bf6299c` állapoton. **Összkép rendben:** a `base.css` egyetlen Lumos-tokent sem vesztett, 20 új token jött (skálabővítés, `--number-xl-*`, aláhúzás, fókusz, `--title-gap*`), mind használt és a Lumos mintáját követi; a térközök ~85%-a tokenből jön (395 vs. 68 nyers `rem`); nincs `px` (3 indokolt kivétel) és beégetett szín. Cél: minimalizálás, látvány- és viselkedésváltozás nélkül. Egy commit; előtte terv.

30. **Halott utility-k (~400 sor):** a `utilities.css` teljes `col-span-*` / `col-start-*` / `row-start-*` készlete (`-sm-`, `-md-`, `-lg-` változatokkal) törlendő. Egyetlen használat: `Nav.astro` › `<NyitvaJelzes class="col-span-lg-4" />` → a komponens saját CSS-ébe. Előtte keresés az egész `src`-ben; a `.tabular-nums` és a `.background-3` marad.
31. **CSS az oldalon:** a `src/pages/szallas.astro` `<style>` blokkja (`.szallas-foglaltsag`) kerüljön a megfelelő content komponensbe (LUMOS.md: oldal nem hordoz CSS-t). **Bővítve (Norman, 2026. 11. 18.):** egy körben az összes oldalfájl CSS-e – Szállás, Kapcsolat, GYIK, Egyesület, 404 – komponensbe kerül. **Addig új CSS már nem kerül oldalfájlba** (új oldalrész = content komponens a saját `<style is:global>`-jával).
32. **Ikonméretek:** öt nyers `font-size` öt komponensben (`SzallasFo` 0,8125 / 1,3125 rem, `MiertNalunk` 1,03125 / 1,3125, `SzallasVendeghaz` 1,375, `SzallasAttekintes` és `SzallasSatorLakokocsi` 1,75). A Figma két méretére (42 és 33 px desktopon, mobilon arányosan) összevonni, egy helyen: egy ikonméret-minta a `patterns.css`-ben vagy két token, amelyik kevesebb. Pixelben mutatni, mi változik.
33. **Elnevezés:** `SzallasFo` › `--szallas-inset` → `--_szallas-inset` (csak a komponens használja, Lumos-konvenció a privát változóra).
34. **Nyers térközök (68 db; főleg `Nav` 11, `HeroMain` 7, `CtaMain` 6, `Foglaltsag` 5):** ahol a legközelebbi `--space-*` legfeljebb 2 px-re van, cserélni; a többit listázni indoklással (pl. Figmához igazított eltolás).
35. **`lumos-audit-props`** futtatása (még sosem futott): a találatok listája, javítás külön döntés után.
35a. **Egy fejléc-minta (Norman, 2026. 11. 18.) – később, most nem:** a `SzabalyzatOldal` fejléce (címke, H1, bevezető, a vonal alatt dátum + Nyomtatás) álljon át az `InfoOldal.astro` közös fejlécére (Adatvédelem, Impresszum, I2), hogy egy fejléc-minta legyen a szabályzatokra és az információs oldalakra. A szabályzat saját része (tartalomjegyzék, fejezetek, záró blokk) marad.
- **Szándékosan marad:** a csak egyszer használt alapértékek (`--letter-spacing-snug`, `--letter-spacing-tighter`, `--line-height-tight`) – a Lumos-skála része.
- **Ellenőrzés:** minden oldal 375 és 1440 px-en előtte–utána képernyőképpel (eltérés ≤ 2 px), `astro check` 0, a build hibátlan, állapotdoksi.

36. **Keystatic admin magyarul (`locale`):** ellenőrizni a `node_modules/@keystatic/core`-ban (l10n / locales), hogy a `hu-HU` támogatott-e. Ha igen: `keystatic.config.tsx` › `config({ locale: "hu-HU", … })`.
    - Korlát: a Keystatic `locale` ma csak ~27 kulcsot fordít (Mentés, Mégse, Törlés, Keresés, gyűjtemény, singleton, git/ág szavak); a szerkesztő eszköztára, a gyűjtemény- és bejegyzésoldalak, az irányítópult, a bejelentkezés/Cloud-képernyők és a képmező gombjai („Choose file”, „Remove”) angolok maradnak (Keystatic issue #1578). A saját mezőcímkéink és súgóink már magyarok.
    - Ellenőrzés helyben a `/keystatic`-on: a fő gombok magyarul, a foglalásnaptár és a dátummezők működnek, nincs konzolhiba. Az állapotdoksiba: mely felületek maradnak angolul.
    - **Kész (2026. 11. 19., a hátralévő körök 2. köre; helyben, Edge-ben):** `config({ locale: "hu-HU" })` a `keystatic.config.tsx`-ben. A mentett fájlok formátuma nem változik.
        - **Számmezők (Norman döntése: a Keystatic értelmezését nem kerüljük meg):** magyar felületen a tizedesjel a vessző; „28,4” → a fájlba `28.4`. A **ponttal** beírt tizedest a Keystatic csendben eldobja („28.4” → 284; en-US-ben ugyanez a vesszővel). Egész mezőben a „12 500” és a „12.500” is 12500 – az ármezők rendben, nem nyúltunk hozzájuk. A min/max nem vágja le az értéket: piros hibát ad és nem enged menteni, de a hibaüzenet angol („… must be at most …”, a Keystatic-ben beégetett).
        - **Ezért minden tizedes mező** súgója: „Tizedesvesszővel, pl. X. Ha piros hibát látsz, tizedesvesszőt használj.” (`tizedes()` segédfüggvény), és tág korlátot kapott, hogy a tízszeres érték hibát adjon: Távolság (km) 0,1–30 · térkép X/Y 0–100 · Szélesség 45–49, Hosszúság 16–23 (példák a címkében vesszővel) · Terület 0,1–30 · Átlagmélység 0,1–10 · Legmélyebb pont 0,1–15 · tó térkép X/Y 0–100 · telepítés kg 1–10 000 · átlagsúly / felső érték 0,01–10 · fogott kg 0,1–2000 · legnagyobb hal 0,1–50. Minden mai tartalom a korlátokon belül van.
        - **Dátumok:** a dátum- és a foglalásnaptár-mentés formátuma változatlan (`2026-11-26`). A dátum-idő mezőt a Keystatic – locale-tól függetlenül, a saját `serialize`-a szerint – idézőjel nélkül, `…T07:30:00.000Z` alakban menti (a kézzel írt `"…T07:30"` helyett); a `content.config.ts` `dateLike`-ja ezt visszavágja `2027-05-13T07:30`-ra, a falióra-idő megmarad. Próbamentések után a tartalom visszaállítva.
        - **Angolul marad (a 6. kör szójegyzékéhez, Edge, helyi mód):** singleton fejléce: „Reset”, „Save”, „Copy entry”, „Paste entry” (a gyűjteményelemé „Megment”, ott „Reset changes”, „Delete entry…”, „Copy / Paste / Duplicate entry” angol); „Unsaved”; „N entries”; „Name”, „Slug”, „Regenerate”; „Choose file”; „Empty list” / „Add the first item to see it here.”; a törlés-párbeszéd („Delete entry”, „Are you sure? This action cannot be undone.”, „Cancel”, „Yes, delete”); a szerkesztő eszköztára (Bold, Italic, Strikethrough, Code, Clear formatting, Bullet / Numbered list, Divider, Quote, Code block, Table, Image, Paragraph); „Sign into Cloud”; aria-címkék (theme, Resize, Open app navigation, show search); a validációs üzenetek; vegyes toast: „Restored draft from 1 percel ezelőtt”. Magyar: Irányítópult, Megment, Hozzáadás, a szám ± gombjai, a dátum kiírása („2026. 09. 12.”). A saját mezőcímkék és súgók mind magyarok; a foglalásnaptár súgója „Mentés gomb”-ot mond, a singletonon ma „Save” látszik – a 6. körben a Cloudban látott címkéhez igazítjuk.
        - `astro check` 0 hiba, `npm test` 40/40, build hibátlan, térköz-ellenőrző 0 hiba (a weboldal nem változott).
        - **Nyitott (Norman, az előnézeten):** (1) iPhone-on van-e vessző a tizedes mezők billentyűzetén (`inputmode=numeric`) – ha nincs, az útmutató szerint ezeket számítógépről töltik; (2) Keystatic Cloud bejelentkezés és az élő admin; (3) push után az élő Cloud-admin címkéi **kikapcsolt böngészőfordítással** („Megment” vagy „Mentés”) – az útmutató azokat használja.
    - A titkári útmutatóba rövid angol–magyar szótár a megmaradt angol feliratokhoz.
    - Ha nincs `hu-HU`: csak jelezni, kerülőút (a Keystatic belsejének foltozása) nincs.

37. **Görgetők billentyűzettel (←/→):** a fókuszált görgető a nyílbillentyűkre lapozzon, ahol megoldható:
    - főoldal, Szállás görgető (`SzallasFo`): ma gombbal, egérhúzással és érintéssel lapozható;
    - Szállás oldal, a „Mind a 12 fotó →” lightbox `Slider`-e és a mobil galéria `Slider`-e;
    - minden más görgető az oldalon (keresd meg: Lumos `Slider` példányok, vízszintesen görgethető sávok, pl. a Foglaltság naptár hónapjai mobilon).
    - Elvárt: ha a görgető (vagy benne egy elem) fókuszban van, a ←/→ az előző/következő elemre lapoz, a számláló és az `aria-live` követi; a görgető fókuszálható (`tabindex="0"`, beszédes `aria-label`), és nem veszi el a nyilakat az űrlapmezőktől. A lightboxban az Esc továbbra is zár. Ha a Lumos `Slider`-ben már van ilyen, azt használd, ne írj újat.
    - Ellenőrzés: Tabbal a görgetőre, ←/→ lapoz, a fókuszkeret látszik, 375 és 1440 px-en; `prefers-reduced-motion` esetén ugrás animáció nélkül.
    - **Részben kész (2026. 11. 17., Blog 2. kör):** a Lumos `Slider` kapta meg a ←/→-t és a közös számlálót, így a Szállás mobil galériája és a „Mind a 12 fotó” lightbox, valamint a blog lightboxa kész. **Hátra:** a főoldali `SzallasFo` görgető és a foglaltsági naptár hónapjai mobilon.
    - **Kész (2026. 11. 19., a hátralévő körök 3. köre):**
        - `SzallasFo.astro`: a fókuszált sávon ←/→ a meglévő `go(±1)`-et hívja (módosítóbillentyűvel nem; csökkentett mozgásnál ugrás); címke „Szállás fotók – lapozás a nyilakkal”; a „01 / 04” számláló `aria-live="polite"`, és csak változáskor íródik. A sáv a képernyő széléig fut, ezért a fókuszkeret befelé kerül (`--focus-offset: var(--focus-offset-inner)`, a 39. mintája) – 375 és 1440 px-en mind a négy oldala látszik.
        - `Foglaltsag.astro`: JS-sel (ahol lapozható) a hónapsáv `tabindex="0"`-t és a „Foglaltsági naptár – lapozás a nyilakkal” címkét kapja; ←/→ = az Előző / Következő gomb (a végeken nem lép); a felolvasás a meglévő `aria-live` „látszik” szövegből jön. Fókuszkeret kívül, a sáv saját belső térközében látszik.
        - Nem csúszka, ezért kimaradt: a Telepítések tószűrője és a blog kategóriái (`.chip-sor`) – minden gombja Tabbal elérhető, fókuszkor a böngésző a látóterébe görgeti.
        - Ellenőrizve valódi billentyűkkel (Edge, 375/768/1440, ideiglenes tesztfotókkal, utána visszaállítva): Tab a sávra, ←/→ lapoz, a számláló követi, az oldal nem görget el. A panel böngészője a sima görgetést ~2 mp-es késéssel rajzolja – a meglévő gomboknál ugyanígy, nem a kód.

38. **Lenyílók sötétítése desktopon (Norman, 2026. 11. 17.):** a Kapcsolat + (és a megépülő Blog +) lenyíló nyitásakor ugyanaz a sötétítő háttér jelenjen meg, mint a Horgászat-megamenünél (`.nav_overlay`, grafit 40%). Ma a `syncOverlay()` csak a `.has-mega` nyitott állapotára kapcsolja be; a lenyílókra (`.drop`) is kell. A háttérre kattintás zár (ma is zár kívül kattintásra), az Esc változatlan. A panel kerete marad a mostani `--border` (20%) – a Figmában (`976:320`, `877:280`) is erre igazítva.
    - Ellenőrzés 1440 px-en: Horgászat, Blog, Kapcsolat nyitva → sötétítés; másik lenyíló nyitásakor nem villan; zárás után eltűnik; mobilon nincs változás.
    - **Kész (2026. 11. 17., Blog 3. kör)** – részletek a Blog szakaszban.

39. **Szabályzat-oldalak, mobil tartalomjegyzék: oldalra görgethető (Norman, 2026. 11. 17., nem szándékos).** A ragadós „Tartalom +” sáv (`SzabalyzatOldal.astro` › `.szabalyzat_toc-mobil`) mobilon vízszintesen is elgörgethető.
    - Valószínű ok: nyitott állapotban `overflow-y: auto` van rajta, ami a CSS szerint a vízszintes irányt is `auto`-ra állítja, így bármi, ami pár pixellel szélesebb a sávnál, vízszintes görgetést ad. Előbb mérd meg, melyik elem lóg ki (pl. az aktív link behúzása, a hosszú fejezetcímek, a „+” forgatása, a szegélyek), és azt javítsd; mellé `overflow-x: clip` a sávra, hogy ne fordulhasson elő újra.
    - Zárt állapotban is nézd meg (a sáv és a `summary`), és mindhárom oldalon (Horgászrend, Házirend, Alapszabály).
    - Ellenőrzés 375 és 320 px-en, valódi érintéses görgetéssel is: a sáv csak függőlegesen görget (nyitva), oldalra semmi nem mozdul; a desktop tartalomjegyzék változatlan.
    - **Kész (2026. 11. 17.).** Mérve mindhárom oldalon, 375 és 320 px-en: zárva semmi nem lóg ki, és nyitva sem a szöveg (a leghosszabb szó, „Gépjármű-közlekedésre”, 169 px a 268 px-ből). **Az ok a 45°-ban elforgatott „+”** volt: a 10 × 22 px-es doboza elforgatva 22,9 px széles, így 6,45 px-rel túlnyúlt a sáv jobb szélén (`scrollWidth` 341 vs. `clientWidth` 335).
      - Javítás (`SzabalyzatOldal.astro`, csak CSS): `overflow-x: clip` a `summary`-n (a forgatott „+” nem növeli a görgethető területet) és a sávon (védőháló; nyitva is `clip` marad).
      - Fókuszkeret (Norman): a vágás miatt a keret befelé került (`--focus-offset: var(--focus-offset-inner)`, csak ebben a komponensben). Hogy ne fedje a betűket, a `summary` és a linkek mobilon 4 px-es oldalsó belső térközt kaptak (`2 × --focus-width`). Az aktív link a saját behúzását tartja.
      - Utána: a sáv `scrollWidth` = `clientWidth`, a `scrollLeft` 0 marad, a „×” nincs levágva, a fókuszkeret Tabbal teljes (375, 320). Desktopon a tartalomjegyzék változatlan, nincs vízszintes görgetés, nincs konzolhiba, `astro check` 0. Valódi érintéses eszközön nem próbáltam, csak emulációban és `scrollLeft`-tel.

40. **Egy lightbox az egész oldalon (Norman, 2026. 11. 17.):** a blog lightboxa (Figma `976:306`, `976:313`: grafit háttér, „3 / 14”, „Bezárás ×”, vágatlan fotó, képaláírás, „← Előző / Következő →”) újrahasznosítható komponensként készül; a Szállás vendégház-galériája is erre áll át (ma ikonos bezárás, nyílgombok, 3:2-re vágott kép). A Szállás saját lightbox-kódja és CSS-e törlődik. Ellenőrzés: mindkét oldalon ugyanaz a kinézet és billentyűzet, 375 és 1440 px.
    - **Állapot (2026. 11. 17., Blog 2. kör):** a komponens kész: `src/components/content/FotoLightbox.astro` (Modal `lightbox` variáns + Slider). A Szállás átállítása hátra: a „Mind a 12 fotó →” link nyissa (`data-modal-open`), a rácsképek is a saját fotójuknál (`data-lightbox-index`). Amíg nincs feltöltött fotó, a szürke helykitöltőket meg kell oldani (a `FotoLightbox` csak valódi képet fogad). A Szállás számlálója és ←/→-je már a közös `Slider`-ből jön.
    - **Kész (2026. 11. 19., a hátralévő körök 3. köre):**
        - `SzallasVendeghaz.astro`: a három rácskép link (`href` = a nagy kép, JS nélkül az nyílik; `data-lightbox-index` = a saját fotója), a „Mind a N fotó →” a 0. fotónál nyitja a közös `FotoLightbox`-ot. Mobilon a csúszka marad, a számláló mellé „· Mind a N fotó” link került (a Tavak mintája, `text-style-small`). Felirat nélküli fotó alt-ja: „Vendégház, N. fotó”.
        - **Törölve:** a Szállás saját `Modal variant="full-screen"` példánya a benne lévő `Slider`-rel és számlálóval, a `.szallas-vh_lightbox` és a `.szallas-vh_felirat` CSS-e, a `Modal` import. A `full-screen` variáns csak a Lumos-példaoldalon maradt.
        - **Közös rácskép-minta:** `.foto-link` a `patterns.css`-ben (blokk, vágás, a kép kitölti a hívó képarányát, hoverre 85% átlátszóság a `--hover-*` tokenekkel; fókusz a globális keret). A Tavak bélyegképei (`.tav-szakasz_belyeg`) is ezt használják, a saját hover-szabályuk törölve. A blog galériájának saját, nagyítós hovere maradt – egységesítése a 4. körbe (Lumos-takarítás) való.
        - **`Modal.astro` (minden lightbox és modal):** nyitáskor megjegyzi a megnyitót (a kattintott elemet, különben a fókuszban lévőt), záráskor – Esc, Bezárás, háttér – `focus({ preventScroll: true })`-szal visszaállítja; nem a böngésző natív visszaadására épít.
        - Ellenőrizve (valódi billentyűkkel, Edge): 1440 px-en a 2. rácskép Enterre a „2 / 4”-nél nyílik, → „3 / 4” a Bezárás gombon állva is, Esc zár, a fókusz a 2. rácsképre kerül vissza; 375 px-en a „Mind a 4 fotó” ugyanígy; 768 px-en a rács látszik, nincs vízszintes görgetés. A blogban és a Tavaknál ma nincs galériafotó, de ugyanazt a komponenst használják.
        - Megfigyelés: álló (portré) első fotónál a nagy rácskép a kép arányát veszi fel (768 px-en ~990 px magas) – a régi változatban is így volt; ha a feltöltött fotók között lesz álló, külön pont.

41. **SÜRGŐS – Címke (eyebrow) → cím térköz, az egész oldalon (Norman, 2026. 11. 17.).** Ha a cím két sorba törik, a cím sorai között nagyobb a köz, mint a cím első sora és a fölötte lévő címke (eyebrow) között – így a címke a címhez tapad, a cím „szétesik”. Szinte minden oldalon előfordul. Példák: a blogbejegyzés kapcsolódó kártyái (címke → H4, 2 sor), a bejegyzés fejléce (címke → H1); a `/blog` kiemeltje rendben van.
    - **Szabály (rendszerszintű, nem helyenként):** a címke → cím látható rés legalább akkora, mint a cím saját sorköze (két sora közti látható rés). Mivel a szövegek `text-box: trim`-mel vágottak, a cím sorai közti látható rés `1lh − 1cap`. Javaslat: egy közös szabály a címkét követő címre, pl. `.text-style-eyebrow + :is(h1, h2, h3, h4, h5, h6, [class*="text-style-h"]) { margin-block-start: calc(1lh - 1cap); }` – így minden címméret a saját sorközét kapja, nincs új token. Ahol a címke és a cím nem testvér (pl. külön burkolóban), ott a komponens ugyanezt az értéket használja (vagy egy közös osztályt), ne saját `--space-*`-ot. A mostani helyi `margin-top`-okat a címke → cím pároknál erre cseréld.
    - **Másodlagos:** ha a nagy címeknél (H1–H3, 1,1-es sorköz) a rés így túl nagy, a H1–H3 sorköze csökkenthető (pl. 1,05); erre előtte–utána képpel tegyél javaslatot, ne magadtól.
    - **Ellenőrzés:** a 29-es felmérő szkriptet bővítsd a címke → cím párokkal (több soros címmel is), mentsd a repóba (`scripts/`), és futtasd minden oldalon 375, 768 és 1440 px-en; hibás pár nem maradhat. Képernyőkép: blogbejegyzés (fejléc, kapcsolódók), `/blog`, főoldal, Árak, Szállás, Telepítések, Versenyek, szabályzat.
    - **Kész (2026. 11. 17.), címke → cím és címke → érték is.** Közös szabály a `patterns.css` végén: `.text-style-eyebrow + :is(h1–h6), .cimke-utan { margin-block-start: var(--space-3); margin-block-start: max(0px, calc(1lh - 1cap - var(--_cimke-gap, 0px))); }`. Az első sor tartalék a `lh`/`cap` egységet nem ismerő böngészőknek. A `--_cimke-gap` a pár közé eső flex-/grid-`gap`, ez beleszámít. Nem testvér, vagy nem h-elem cím: `.cimke-utan` (`ArakFejlec` H1, `TavakFo` H2, lábléc szlogenje). A lábléc szlogenje `max(space-4, 1lh − 1cap)`-et kap, a tartalékágon `space-4`-et, hogy a korábbi 16 px-es rés 375 és 768 px-en ne csökkenjen.
        - **Kiváltott helyi rések:** a címke `margin-bottom`-ja (`OldalFejlec`, `SzabalyzatOldal` ×2, `ArakFejlec`, `ArakNapijegyek`, `ArakTabla`, `ArakTagsag` (a H2 előtt), `Foglaltsag`, `SzallasFoglalas`, `TelepitesArchivum`, `Nevezes` (a H2 előtt), `VersenyEredmenyek`, `BlogBejegyzes`). A cím `margin-top`-ja (`BlogBejegyzes` H1 és kártyacím, `BlogLista` kiemelt, `VersenynaptarFo`, `Footer` szlogen, `TavakFo` intro).
        - **`--_cimke-gap` a meglévő gap mellett:** `UtalasSor`, `TelepitesekFo`, `MiertNalunk` ×2, `BlogFo` ×2, `TavakFo` tavak, `BlogLista` sor. Ahol 48rem felett a címke a cím mellé kerül (alapvonalra igazítva), ott a margó 0. A szabályzat horgonyának `scroll-margin`-je az új réssel számol.
        - **Mérve** (`node scripts/terkoz-ellenorzo.mjs`, 19 oldal × 375/768/1440): előtte 222 hibás címke → cím és 65 hibás címke → érték pár, most 0 (`--ertek-hiba`). A cím → szöveg (29.) párok közül sem hibás egy sem. A kiinduló méréshez képest (`--elozo`) egy pár rése sem lett kisebb, és a korábban is rendben lévő párok közül csak a GyorsInfo nyila → a következő cella rése változott (+3–5 px, a magasabb cella miatt). A kulcsban nincs benne a pár típusa, így a típust váltó pár is összevethető a kiinduló méréssel. A szkript azt is jelzi, ha egy cím a címkéje mellett áll (vagy rejtett címke után), mégis kap margót: 0 ilyen. Vízszintes görgetés sehol, `astro check` 0 hiba, a build hibátlan.
        - **Ál-pozitív, kizárva:** `FotoSav` képaláírás → a következő szakasz címe; `SzallasVendeghaz` galériaszámláló → jellemző.
    - **Címke → érték (Norman döntése: mind):** az érték `.cimke-utan`, a helyi rés `--_cimke-gap` vagy törölve. GyorsInfo (`--_cimke-gap: 0.25rem`, 64rem felett a meglévő `space-6` marad), Támogatás adószám, Versenyeredmények statisztika, lábléc telefon (`--_cimke-gap: space-3`), Nevezés telefon, tagfelvételi díj (a címke `margin-bottom`-ja törölve). 375 px-en: GyorsInfo 4 → 10,8, tagdíj 6 → 17,4, a többi 10 → 11–14 px.
42. **Lábléc 768 px-en: az e-mail-cím átlóg a második hasábba, a hasábok túl keskenyek** (pl. „INFORMÁCIÓ / K” is szótörés nélkül törik). A 48–64rem tartományban az öt hasáb nem fér el: itt a mobil elrendezés (vagy 2–3 hasábos rács) kell, desktop-elrendezés csak 64rem felett. Mellé biztonsági háló: a hosszú linkek (e-mail, URL) `overflow-wrap: anywhere`. Ellenőrzés 768 és 1024 px-en (és 375, 1440 változatlan).
    - **Kész (2026. 11. 17.).** `Footer.astro`: 48–64rem között az oszlopok 4–4–4 hasábot kapnak, két sorban, a forrás sorrendjében: Elérhetőségek · Horgászat · Látogatás / Információk · Nyitvatartás. A Nyitvatartás (Norman kérése) kitölti a második sor maradékát (`5 / -1`, 8 hasáb), így a táblázat széles. Az öt oszlop egy sorban (3 + 2 + 2 + 2 + 3) csak 64rem felett. A `.footer_link` `overflow-wrap: anywhere`-t kapott.
        - **Mérve 768 px-en:** előtte az Elérhetőségek oszlop 155 px volt, az e-mail-cím 201 px, így rálógott a „Jegyek és árak” linkre, az „INFORMÁCIÓK” pedig kettétört. Most egy oszlop kb. 213 px: minden elfér, a Nyitvatartás táblája is szellősebb. 900 és 1000 px-en is rendben.
        - **375, 1024 és 1440 px-en** a lábléc képe bájtra azonos az előzővel. Vízszintes görgetés nincs. A térköz-ellenőrző 0 hibát ad, egy rés sem csökkent. `astro check` 0 hiba, a build hibátlan.

43. **Keystatic: „Unsaved” jelzés a gyűjteménylistákban (Norman, 2026. 11. 17.) – előbb vizsgálat, építés csak jóváhagyással.** A bejegyzésszerkesztő jobb felső sarkában megjelenő lila „Unsaved” címke a gyűjtemények (Árak, Blog, Tavak stb.) listájában is látsszon a mentetlen (helyi piszkozatos) bejegyzés neve mellett.
    - A lista a Keystatic saját felülete; a config ma nem ad hozzá beépülési pontot (a mező csak a saját értékét kapja – lásd 25. javítás). Nézd meg a telepített `@keystatic/core`-ban, van-e erre támogatott út (config-opció, a lista oszlopai / `columns`, státusz-jelzés, ami GitHub/Cloud módban az ághoz képest változott bejegyzéseket jelöli).
    - Ha van támogatott út: terv, utána építés. Ha nincs: **ne** foltozd a Keystatic belsejét (patch, fork, saját admin-felület) – az frissítéskor eltörik (ugyanaz az elv, mint a 36-nál). Ilyenkor csak jelezd, és írd le, mit csinál ma a lista Cloud módban (pl. „Changed / Added” jelzés az ág szerint), hogy a titkári útmutatóba bekerüljön.
    - **Vizsgálat kész (2026. 11. 17.), kódolvasással a telepített `@keystatic/core` 0.6.9-ben; Cloud módban élőben nem próbáltam.** Eredmény: **nincs támogatott út.** Nem építünk és nem foltozunk.
        - **Az „Unsaved” címke** csak a szerkesztő állapota (`hasChanged`: az űrlap eltér a mentett tartalomtól). A mentetlen változás piszkozatként a böngésző IndexedDB-jébe kerül (`keystatic` / `items`, kulcs: gyűjtemény + slug). Ez gépenként és böngészőnként külön él, a repóba és a Cloudba nem jut el. Ha a bejegyzést újra megnyitod, a piszkozat visszajön, és erről értesítés is megjelenik.
        - **A gyűjteménylista** (`CollectionTable`) a piszkozatokat nem olvassa. A config egyetlen ide tartozó opciója a `columns`: ez a mentett fájlból mutat meg mezőértékeket, a piszkozatot nem látja. Más beépülési pont (saját oszlop, cellarenderelő, jelvény) a config típusaiban nincs.
        - **Amit a lista ma Cloud módban mutat** (a BCM configjában `storage.kind = "cloud"` élesben, `cloud.project` beállítva): egy státuszoszlopot, amely a bejegyzést az alapértelmezett ághoz (`main`) hasonlítja. Zöld „+” négyzet: új (Added). Kiemelt pöttyös négyzet: módosult (Changed). A kezdőlap csempéin ugyanígy „N changes” vagy „Changed” jelvény jelenik meg. **Ez az oszlop csak akkor látszik, ha nem a fő ágon dolgozol.** A fő ágon (és helyi módban) rejtve marad, mert ott nincs mihez hasonlítani. A titkár a fő ágon szerkeszt, ezért nála a lista **semmilyen** változásjelzést nem mutat. A „Save” azonnal commitol a fő ágra, mentett, de másutt még nem látható állapot nincs.
        - **A titkári útmutatóba:** „Az »Unsaved« (lila) jelzés csak a megnyitott bejegyzésben látszik. A listában nincs jelölés, ezért szerkesztés után mindig nyomd meg a Save gombot, mielőtt továbblépsz. A mentetlen változás csak ezen a gépen és ebben a böngészőben marad meg, és csak akkor kerül fel a honlapra, ha elmentetted.”

## Javítások 25–29 (Norman, 2026. 11. 17.) – fejlesztésre vár
Scope: a teljes weboldal (és a Keystatic), nem csak a Szállás. Norman iPhone Safari-s képernyőképei alapján (előnézet, 2026. 11. 17.). Egyszerre egy pont vagy egy összetartozó csoport; minden pont előtt terv, utána ellenőrzés 375 és 1440 px-en.

25. **Keystatic foglalásnaptár – a mentetlen (piszkozat) foglalások jelölése.** Ha Norman kijelöl egy sávot, átlép egy másik menübe, majd visszalép, a Keystatic visszatölti a piszkozatot, és felirattal jelzi is, de a mezőben nem látszik, melyik foglalás nincs még mentve (commitolva).
    - Elvárt: a mentetlen foglalás a listában jelölve, a dátumok mellett vagy a sorban (pl. „Nincs mentve” címke), és a naptárban is megkülönböztethető (pl. más kitöltés vagy keret, nem csak színnel). Ugyanígy a mentetlenül törölt vagy módosított foglalás.
    - Előbb vizsgáld meg, honnan tudja a mező a mentett állapotot (helyi és Cloud módban is). Ha a Keystatic nem adja át megbízhatóan, állj meg és szólj, mielőtt kerülőutat építesz.
26. **Szállás – a három lehetőség kártyái (`SzallasAttekintes`):**
    - A nevek (Vendégház, Sátrazás, Lakókocsi és áram) `text-style-h4` stílust kapjanak (most `text-style-h3`). A HTML-szint maradjon logikus a szakaszcímhez képest.
    - Az egység („/ éj” stb.) most külön sorban áll az ár alatt; kerüljön szebb helyre, pl. az árral egy sorban, alapvonalra igazítva, kisebb szöveggel („[ár] Ft / éj”). Előtte mutass rá javaslatot (képernyőkép 375 és 1440 px-en).
27. **Szállás – Foglaltság naptár: a hónapfeliratok („2026. november”, „2026. december”, „2027. január”) alul és felül le vannak vágva.** Valószínű ok: `text-box` vágás vagy fix magasság / `overflow` a fejlécen. Javítás után az ékezetek (pl. „Ő”) és az alsó szárak (pl. „j”) is teljesen látszanak, desktopon és mobilon.
28. **Mobil navigáció: a jobbra mutató nyilak („→”) kikerülnek** a mobilmenü soraiból. A lenyílók „+” jele marad (nyitva „×”). A desktop megamenü és a lenyílók nem változnak. Ellenőrizd, hogy a sorok magassága és a koppintási felület (min. 44 px) ne változzon, és ne maradjon üres hely a nyíl helyén.
29. **Mobil tipográfia: a címek alsó margója és a bekezdések sorköze.** Több helyen nagyobb a bekezdés sorai közti távolság, mint a cím és a bekezdés közötti, így a cím nem tartozik vizuálisan a szövegéhez. Példák Norman képeiről (375 px):
    - főoldal, „Ami a parton vár”: a kártyák leírása („Többnapos / horgászathoz”);
    - Árak, napijegy-kártyák: a feltételsorok („2 nemes hal összesen”, „max. 1 ragadozó” …);
    - Árak, területi engedélyek: az összetevő-sor két sora;
    - Árak, Horgászidő: „Nappal” / „Éjszaka” cím és a bekezdés;
    - Árak, Tagság („Legyél BCM-tag.” és bevezetője), a Szállás-utalás („Több napra jönnél?” és mondata).
    - Elvárt: rendszerszintű javítás a tokenekben (a `text-style-*` sorköze mobilon és a címek alsó margója), nem helyenként. Először mérd fel a teljes oldalon (minden oldal 375 px-en), és tegyél javaslatot értékekkel. A cél, hogy a cím és a bekezdés közti távolság legalább akkora legyen, mint a bekezdés sorköze, és a bekezdés sorköze se legyen indokolatlanul tág. Csak a jóváhagyás után módosíts.
    - Utána minden oldal 375 és 1440 px-en képernyőképpel (főoldal, `/arak`, `/szallas`, `/telepitesek`, `/versenyek`, a három szabályzat), mert a token-változás mindenhol hat.

### Állapot (2026. 11. 17.)
- **Kész: 28.** `Nav.astro`: a menülap sorainak „→” jele kikerült (felső szintű linksorok és almenüsorok), a halott `.nav_sub_mark` szabályokkal együtt; az almenüsor mobilon egyoszlopos, nincs rés a nyíl helyén. Marad: „+”/„×”, az info-sor „Hívás →” és a mega-lábléc „Minden ár egy oldalon →” (szöveges linkek). Mérve 375 px-en: fősor 56 px, almenüsor 55,9 px (változatlan), a címke a sor végéig ér; 1440 px-en a nav változatlan (88 px, hover-nyíl megvan).
- **Kész: 27.** Ok: a `text-box: trim-both cap alphabetic` miatt az ékezet és az alsó szár kilóg a szövegdobozból, a vízszintesen görgethető tároló (`overflow-x: auto`) pedig függőlegesen is vág. Javítás: a tároló `padding-block: var(--space-2)` + azonos negatív `margin-block` (a trim és az elrendezés marad). Mérve: a felirat körül 6 px (375) / 10 px (1440) tartalék; JS nélkül nincs görgető tároló, a 3 hónap felirata teljesen látszik.
    - Teljes oldalas felmérés (minden görgető tároló, 375 és 1440 px): ugyanez a hiba a **főoldali szállás-galériában** (`SzallasFo.astro`, `.szallas-fo_strip`) is megvolt – a képaláírás („Vendégház – nappal”) szára az alsó élen vágódott; ugyanígy javítva (`padding-block-end` + negatív `margin-block-end`). Nem érintett: Telepítések szűrőgombsor (a gomb belső térköze védi a szöveget), szabályzattáblák (a cellákon nincs trim), Szállás vendégház-slider (helyőrzők, a szöveg a doboz közepén).
    - iPhone Safarin előnézeten ellenőrizendő (itt Chromiumban mértem).
- **Kész: 26.** `SzallasAttekintes.astro`: a nevek `text-style-h4`-et kaptak (a tag `<p>` marad, mert lejjebb mindhárom saját H2-t kap; mobilon a név és az ár marad h5, egy sorban). Az egység az ár bekezdésébe került: „[ár] Ft / éj”, alapvonalra igazítva, `--text-2` színnel, mobilon `--text-small`, desktopon `--text-main` mérettel. Ezzel megszűnt a mobilos átfedés is (a külön „/ éj” sor szinte ráült a leírásra). Mérve: 375 px-en név/ár 16 px, egység 13 px; 1440 px-en név 26 px, ár 42 px, egység 16 px, az ár fölötti térköz változatlan (42 px). A töréspontnál (~1036 px) hatjegyű árral is ~95 px tartalék marad a kártyában.
- **Kész: 29.** Felmérés 375 px-en, 13 oldalon: a cím → szöveg rést a komponensek helyben adták (`space-1`–`space-3`, 4–10 px), ez kisebb volt a szöveg sorközénél (main 13 px, small 10,6 px). A `--hN-margin-bottom` tokeneket semmi nem használta.
    - Tokenek (`base.css`):
      - új skálaérték: `--line-height-snug: 1.3`;
      - új térközök: `--title-gap` (= `space-4`, 16–20 px) és `--title-gap-small` (= `space-3`, 10–16 px);
      - a `--h4/h5/h6-margin-bottom` a `--title-gap`-re mutat;
      - mobilon (< 48rem): `text-main` és `text-small` 1,4, `text-large` 1,3;
      - a hosszú, folyó szöveg (`.szabalyzat-tartalom`, `.rich-text` – ez lesz a blog és a GYIK) mobilon is 1,5.
    - 11 helyen a helyi rés helyére a token került: `MiertNalunk`, `ArakNapijegyek` (alcím, feltétellista), `ArakTabla` (szövegblokk, mobil sor), `UtalasSor`, `SzallasAttekintes`, `SzallasVendeghaz` (jellemzők, házirend), `EvesArchivum` (fő cella, mobil sor), `VersenynaptarFo`.
    - Mérve 375 px-en: minden cím → szöveg rés ≥ a sorköz (main 16 vs 11,4; small 10 vs 9,3; Tagság 20 vs 12,3). Az újrafuttatott felmérés nem talált hibás párt; a maradék találatok egymás melletti elemek, vagyis ál-pozitívak. A szabályzat bekezdése mobilon 24/16 maradt. 375 px-en a „g/j” szár és az „Ő/é” ékezet nem ér össze (Tagság, Szállás fejléc).
    - **Desktopon (1440) változott:** „Ami a parton vár” 16 → 20 px; napijegy-alcím 10 → 16; vendégház-jellemzők 10 → 16; házirend-blokkok 16 → 20; Telepítések/Versenyek archívum fő cellája (cím → szürke alsor) **6 → 16 px – ez tér el leginkább a Figmától**. Az előtte–utána képek alapján Norman jóváhagyta (2026. 11. 17.): desktopon is így marad.
- **Kész: 25.** Vizsgálat: a Keystatic egyedi mezője csak `value`/`onChange`-et kap, a mentett állapotot nem; a visszatöltött piszkozat (IndexedDB) a mezőnek ugyanolyan érték, mint a mentett. Norman döntése: a mező azzal veti össze magát, **ami a weboldalon látszik**.
    - Új statikus végpont: `src/pages/foglalasok/[szallas].json.ts` → `/foglalasok/vendeghaz.json`. Ugyanabból a `foglalasok()`-ból készül, mint a naptár. Kimarad a keresőkből: `robots.txt` `Disallow: /foglalasok/`, `public/_headers` `X-Robots-Tag: noindex` és `Cache-Control: no-cache`, a sitemapben nincs benne.
    - `FoglalasNaptar.tsx` (új `szallas` paraméter, `keystatic.config.tsx`: `"vendeghaz"`):
      - a weboldalon még nem szereplő foglalás mellett „Még nincs a weboldalon” címke, a naptárban szaggatott belső keret és kiegészített `aria-label`;
      - a weboldalon még látszó, de törölt foglalás áthúzott sorban, „Törölve, a weboldalon még látszik” címkével;
      - a mező alatt: „Ha a Mentés gomb aktív, a változás még nincs mentve.”;
      - újralekérés fókuszkor és láthatóvá váláskor, eltérés esetén 15 mp-enként; ha a JSON nem érhető el, nincs jelölés és nincs hiba.
    - Helyben ellenőrizve (`/keystatic` → Foglaltság):
      - új foglalás → címke és keret;
      - újratöltés után a visszatöltött piszkozat is jelölve (ez volt az eredeti hiba);
      - mentett foglalás törlése → „Törölve…” sor;
      - mentés után a címkék eltűnnek;
      - módosítás → „Még nincs…” és „Törölve…”;
      - blokkolt JSON → nincs jelölés, nincs hiba;
      - a próbaadat visszaállítva.
    - **Cloudban a címke a build lefutásáig marad (szándékos).**
- **Hátra:** a Cloud-próba (lásd a Szállás-kör „Nyitott” pontját). A 25–29-es javítások ezzel lezárva.

## Szállás oldal + foglaltsági naptár (Norman, 2026. 11. 16.)
Terv: `docs/BCM_szallas_oldal.md` (Figma `955:280`). Foglaltság: saját naptár a CMS-ből; szerkesztés kattintós Keystatic-mezővel (D), tartalékként dátumpáros űrlap (A).

Körök: 1. adat és CMS (A változat) · 2. `Foglaltsag` komponens · 3. a `/szallas` oldal · 4. kattintós naptármező a Keystatic-ben (D változat).

### 1. kör – kész (2026. 11. 16.): foglaltsági adat és CMS (A változat)
- **Adat:** `src/content/foglalasok/vendeghaz.yaml`, mezők: `frissitve` és `foglalasok` (`erkezes`, `tavozas` dátumpárok). Személyes adat nincs benne.
- **MINTAADAT – élesítés előtt cserélendő:**
    - a 3 foglalás (nov. 20–23., nov. 23–25., 2026. dec. 27. – 2027. jan. 2.) a naptár tesztjéhez van: egymásba érő foglalás, valamint hónap- és évhatár;
    - a fájlba írt komment nem marad meg, mert a Keystatic mentéskor törli; ezért itt jelölöm.
- **Séma (`src/content.config.ts`, `foglalasok` gyűjtemény):**
    - a `frissitve` kötelező; minden foglaláson `tavozas > erkezes`, különben a build a magyar üzenettel áll le („A távozásnak az érkezés utáni napra vagy későbbre kell esnie.”);
    - a dátumok a meglévő `datum` előfeldolgozóval stringként jönnek.
- **`foglalasok(szallas)`** (`src/utils/bcm.ts`): érkezés szerint rendezett lista + `frissitve`. Átfedő foglalásnál a buildnaplóba ír figyelmeztetést (`[foglalasok/vendeghaz] Átfedő foglalás: …`), a build nem áll le.
- **Keystatic:** „Foglaltság – vendégház” singleton (`format: yaml`).
    - Kötelező „Frissítve” dátum, „Foglalások” lista (Érkezés, Távozás).
    - Súgó: „Nevet, telefonszámot ide ne írj – a naptár nyilvános. Érkezés napján 14.00-tól, távozás napján 11.00-ig foglalt; …”.
    - A listaelem címkéje „2026. nov. 20. – nov. 23.”; más évre eső távozásnál annak is van éve („2026. dec. 27. – 2027. jan. 2.”).
- **„Frissítve” dátum forrása: a `frissitve` mező, nem a git-módosítási idő.**
    - A Cloudflare a repót sekély klónnal is hozhatja, a mélységet nem mi állítjuk. 1 mélységű klónban minden fájl „utolsó módosítása” a HEAD commit ideje, így bármelyik másik mentés (blog, ár) átírná a naptár dátumát.
    - A `git fetch --unshallow` lassítana, és a Cloudflare beállításától függne.
    - A mező mindenhol ugyanazt adja, és az Árak `arakFrissitve` mintáját követi.
    - Hátránya: kézzel kell átírni (súgó + titkári útmutató).
- **A 4. kör (D változat) követelménye:** ütközésfigyelmeztetés a CMS-ben átfedő foglalásnál. Az A változat ezt nem tudja, ott csak a buildnapló jelez.
- **Ellenőrizve:**
    - `astro check` 0 hiba, a build hibátlan.
    - Ideiglenes átfedő foglalással a build lefut, és figyelmeztet; fordított dátummal a magyar hibával áll le. Mindkettő után visszaállítva.
    - Keystatic helyben (headless Edge): a singleton a 3 foglalással nyílik. Egy foglalás (2027. márc. 10–14.) felvétele és mentése után a fájlban szerepel, törlés és mentés után a fájl bájtra azonos az eredetivel (a komment nélkül): a formátum körbeér.
    - Az ideiglenes tesztoldal (`zz-foglalas-teszt`) törölve; a buildben és a sitemapben nincs nyoma.
- **Nyitott:** a 14.00 / 11.00 idősáv egyeztetése (`docs/BCM_tisztazando.md` 18.).

### 2. kör – kész (2026. 11. 16.): `Foglaltsag` naptárkomponens
- **`src/components/content/Foglaltsag.astro`** (`szallas="vendeghaz"`, Figma `956:299`):
    - fejléc: címke, H2, „Frissítve: …” a `frissitve` mezőből, jobbra „← Előző / Következő →”;
    - hónaponként egy `<table>`;
    - jelmagyarázat vékony vonal alatt.
    - A „Foglalni telefonon tudsz…” sor és a Hívás gomb az oldalé (3. kör).
- **Cellaállapotok** (`naptarHonapok()` a `bcm.ts`-ben, az éjszakákból: egy éjszaka foglalt, ha érkezés ≤ nap < távozás):
    - mindkét éjszaka foglalt → foglalt;
    - csak az aznapi → érkezés (jobb alsó átlós fél);
    - csak az előző → távozás (bal felső átlós fél);
    - egyik sem → szabad.
    - Egymásba érő foglalásnál (pl. nov. 23.) a nap foglalt, mert arra a napra nem jöhet más.
- **Megjelenés:** szögletes cellák 4 px réssel, keret nélkül; a foglalt grafit, tört fehér számmal; az átlós felek CSS-gradiensből. A mai nap sarkában narancs négyzet, az elmúlt napok halványak. Desktopon 3 hónap, két gutternyi hézaggal, mobilon 1.
- **Mai nap és elmúlt napok:** a build a saját napját jelöli (`data-ma`, `data-elmult` a `data-naptar-nap` cellákon); a `src/scripts/datumok.ts` a böngészőben a valódi mai naphoz igazítja (a rejtett „, ma” szöveggel együtt). Új export: `maIso()`.
- **Lapozás:**
    - A HTML-ben a build hónapja és az utána következő 12 hónap van.
    - JS nélkül az első 3 hónap látszik: desktopon egymás mellett, mobilon egymás alatt, a lapozó rejtve.
    - JS-sel a hónapok `scroll-snap`-es sávba kerülnek, mobilon húzással is lapozható. A gombok egy hónapot léptetnek.
    - A sáv a böngésző szerinti hónapnál indul (a korábbi hónapok rejtve), a határokon a gomb `disabled`.
    - Egy rejtett `aria-live` régió kimondja a látható hónapokat.
- **Akadálymentesség:**
    - `<caption>` hónapnévvel, `th abbr="hétfő"…`.
    - Minden cellában rejtett szöveges állapot, pl. „november 20., érkezés napja, 14.00-tól foglalt”, a mai napnál „, ma”.
    - A görgethető sáv `role="group"` „Hónapok” névvel.
- **Ellenőrizve (ideiglenes tesztoldalon a mintaadattal, headless Edge, 375 és 1440 px; az oldal utána törölve, a buildben és a sitemapben nincs nyoma):**
    - A cellák állapota és szövege a mintaadat szerint: nov. 20. érkezés, 21–24. foglalt, 25. távozás; dec. 27. érkezés … jan. 2. távozás. Nov. 16. „ma”, a korábbi napok halványak.
    - 1440 px:
        - 12× „Következő” után 2027. szeptember – november, a „Következő” tiltva;
        - vissza a novemberig, ott az „Előző” tiltva;
        - billentyűzettel (Enter a „Következő”-n) is lapoz.
    - 375 px: 1 hónap, érintéses húzással a következő hónapra lapoz.
    - JS nélkül 3 hónap (1440 px-en egymás mellett, 375 px-en egymás alatt), lapozó nélkül.
    - Nincs vízszintes görgetés és nincs konzolhiba. `astro check` 0 hiba, a build hibátlan.
- **Javítva menet közben:** a hónapcím teteje levágódott a görgethető sávban (a tábla felső negatív margója); most csak oldalra húzódik ki.
- **Megjegyzés:** egy régebbi build mellett a sáv a böngésző hónapjától legfeljebb a build + 12. hónapig lapozható; ezt a napi újraépítés (`docs/BCM_atadas_fejlesztes.md`) oldaná meg.

### 3. kör – kész (2026. 11. 16.): a `/szallas` oldal (Figma `955:281`, mobil `957:305`)
- **Tartalom a CMS-ből:** új `szallas` gyűjtemény és Keystatic-singleton „Szállás oldal” (`src/content/szallas/index.yaml`, mappás, a fotók mellé kerülnek).
    - `vendeghaz`: `bevezeto`, `jellemzok` (ikon + cím + szöveg), `szabalyok` (cím + szöveg + kiegészítés; a szövegben a `{ár}` helyére az arlista ára kerül), `fontos`, `fotok` (kép + felirat).
    - `satrazas`, `lakokocsi`: `bevezeto`, `feltetelek`.
    - A szövegek a Figmából, változatlanul; a Sátrazás és a Lakókocsi helykitöltői is.
    - A szakaszcímek a kódban maradnak (mint az Árakon).
- **Árak az arlistából:** az áttekintő kártyák a `szallas` kategóriából, a Lakókocsi sorai a `kiegeszito` `lakokocsi` (1 000 Ft / nap) és `lakokocsi-behajtasi-dij` (35 000 Ft / év) tételéből. **Kitöltendő a CMS-ben:** a `vendeghaz`, a `satrazas` és a `lakokocsi-aram` ára üres, ezért „[ár] Ft” látszik (a kártyákon, a Bérleti díj szövegében és a Sátorhely sorban).
- **Új komponensek:** `UgroLinkek`, `SzallasAttekintes`, `SzallasVendeghaz`, `SzallasSatorLakokocsi`, `SzallasFoglalas`; új ikon `ikon-agy.svg` (Figma `959:487`).
- **Módosult:**
    - `OldalFejlec`: nem kötelező `ugrok` prop. A Telepítések és a Versenyek nem adja meg, náluk nem változik semmi.
    - `ArakFejlec`: a közös `UgroLinkek`-et használja, a saját ugrólink-CSS kikerült. A képernyőkép előtte és utána bájtra azonos 375 és 1440 px-en.
    - Lumos `Slider`: nem kötelező `prevLabel`, `nextLabel`, `slideLabel`, `markerLabel` propok magyar feliratokhoz; az alapértékek a Lumoséi.
- **Galéria és lightbox:**
    - Desktopon 1 nagy + 2 kis kép és „Mind a {db} fotó →”. A link a Lumos `Modal`-t nyitja (`full-screen`, `aria-label` „Vendégház fotói”), benne `Slider` és `aria-live` számláló.
    - Mobilon `Slider` az összes fotóval és „1 / 12” számlálóval, „Mind” link nélkül.
    - Amíg a `fotok` üres, 12 szürke helykitöltő látszik.
- **Hívás:** a naptár alatti gomb és a Foglalás szakasz száma is a `beallitasok.telefon` mezőből jön.
- **Ellenőrizve (headless Edge, 375 és 1440 px):**
    - Teljes oldali képernyőkép, összevetve a Figmával.
    - Mind a 4 ugrólink a saját szakaszára visz, a cím a nav alatt (1440 px-en 108–133 px, 375 px-en 104–123 px; a nav alja 57 px).
    - Lightbox:
        - nyílik, a fókusz bent van;
        - 2× „Következő fotó” után „3 / 12”, a dia neve „3. fotó (12 közül)”;
        - Tabbal a fókusz nem kerül az oldal mögötti elemeire (a natív `<dialog>` a böngésző felületére engedi ki, ez a megszokott viselkedés);
        - Esc-re zárul, a fókusz visszakerül a „Mind a 12 fotó →” linkre.
    - Mobil galéria: érintéses húzással lapoz („2 / 12”).
    - JS nélkül: a naptár 3 hónapja látszik, a „Mind” link a `#vendeghaz-galeria` horgonyra visz.
    - Nav: a „Szállás” aktív. A főoldal (nav, `SzallasFo`) és az Árak utalása a `/szallas`-ra mutat.
    - Nincs vízszintes görgetés és nincs konzolhiba. `astro check` 0 hiba, a build hibátlan, a `/szallas` a sitemapben.
- **Eltérés a Figmától:** a H1 („Vízpart, amihez visszatérsz.”) 1440 px-en egy sorban fér el, a Figmában két sor.
- **Hátra:** a 4. kör (kattintós naptármező, Figma `957:540`); valódi fotók és árak a CMS-ben.

### 4. kör – kész (2026. 11. 16.): kattintós naptármező a Keystatic-ben (D változat, Figma `957:540`)
- **`src/keystatic/FoglalasNaptar.tsx`:** egyedi Keystatic-mező (`BasicFormField`, `kind: "form"`) a „Foglaltság – vendégház” singletonban, „Foglalt napok” címmel.
    - **Kattintás:**
        - első kattintás = érkezés, második = távozás;
        - folyamatban lévő kijelölésnél a foglalt napra kattintás is távozás (pl. egy másik foglalás érkezési napja);
        - korábbi napra kattintva új érkezés;
        - kijelölés nélkül foglalt éjszakára kattintva a foglalás kiemelődik a listában.
    - **Lista:** „2026. nov. 20. – nov. 23. · 3 éjszaka · Módosítás · Törlés”, az elmúltak halványan. Módosítás: két új kattintás, Esc vagy Mégse visszavon.
    - **Ütközés:** átfedő sávot nem vesz fel, figyelmeztet („Ütközik: …”). Ha a fájlban kézi szerkesztésből átfedés van, a mezőben figyelmeztetés jelenik meg, a mentés nem áll le.
    - **Figyelmeztetés a mező alatt:** „Mentés után a weboldal néhány percen belül frissül. Nevet, telefonszámot ide ne írj – a naptár nyilvános.”
    - **Dátumok:** mindig „ÉÉÉÉ-HH-NN” string, számolás csak UTC-ben (`Date.UTC`), így az éjszakák száma óraátállításnál is pontos.
    - **Fájlformátum:** ugyanaz, mint az A változaté, a mentés bájtra azonos kimenetet ad.
    - **Akadálymentesség:** a napok `<button>`-ok beszédes névvel („2026. november 21., foglalt: 2026. nov. 20. – nov. 23.”), billentyűzettel is kattinthatók.
- **`@keystar/ui` `~0.10.0`** a `package.json`-ban (Norman jóváhagyásával): a Keystatic saját UI-ja, csak ebben a mezőben. A nyilvános oldalak buildje nem változott.
- **Tartalék (A változat):** a `keystatic.config.tsx`-ben a `foglalasokUrlap` megmaradt. Visszaállítás: a singletonban a `foglalasok:` sort cseréld erre: `foglalasok: foglalasokUrlap,`. Kipróbálva: az űrlap a 3 foglalással nyílik.
- **Ellenőrizve (headless Edge, Europe/Budapest időzóna, 1280 és 375 px):**
    - Felvétel kattintással: 2027. márc. 10. → 14. (4 éjszaka). Óraátállításon átnyúló foglalás: márc. 26. → 30., billentyűzettel (Enter), a lista 4 éjszakát mutat, a fájlban `2027-03-26` / `2027-03-30` áll.
    - Mentés után a fájlban szerepelnek. A `/szallas` naptárában márc. 26. „érkezés napja”, 27–29. foglalt, 30. „távozás napja”.
    - Ütközés: nov. 19. → 26. nem kerül be, figyelmeztet; Esc megszakítja.
    - Foglalt napra mint távozásra: a nov. 20–23. mellett nov. 18. → 20. bekerül, ütközés nélkül.
    - Foglalt éjszakára kattintás (nov. 21.) kiemeli a nov. 20–23. foglalást.
    - Módosítás: márc. 10–14. → márc. 11–15.
    - Törlés és mentés után a fájl bájtra azonos az eredetivel.
    - Átfedő fájl: figyelmeztetés a mezőben, a mentés átmegy.
    - Nincs konzolhiba. `astro check` 0 hiba, a build hibátlan.
    - Nyilvános build a módosítás előttihez képest: a főoldal, a `/szallas` és az `/arak` HTML-je és az általuk betöltött `_astro` fájlok bájtra azonosak. Csak a `keystatic-page` JS változott, és az `.ics` fájlok `DTSTAMP`-je (buildidő).
- **Frissítési teendő:** Keystatic-frissítéskor az `@keystar/ui` verzióját a Keystatic függőségéhez kell igazítani (`node_modules/@keystatic/core/package.json`), és a naptármezőt újra ki kell próbálni (felvétel, ütközés, törlés, mentés). Ha nem működik, a tartalék egy sor cserével visszaállítható.
- **Nyitott:** push után Norman kipróbálja a mezőt a Keystatic Cloudban, az előnézeten: felvétel, törlés, és hogy a `/szallas` frissül-e. Ugyanott (25.): mentés után a „Még nincs a weboldalon” címke a build végéig megmarad, utána eltűnik (fókuszváltáskor vagy legfeljebb 15 mp-en belül).
- **A Szállás köre (1–4.) lezárva**, a nyitott Cloud-próbától eltekintve.

## Ugrólinkek: sorszám és nyíl nélkül (Norman, 2026. 11. 16.) – Árak: kész · Szállás: az oldal építésénél
Szabály minden oldalra: az oldalon belüli ugrólinkeken (gyorslinkeken) **nincs sorszám (01, 02 …) és nincs lefelé mutató nyíl (↓)**, csak a szakasz neve.
- **Árak (`src/components/content/ArakFejlec.astro`):** a `.arak-fejlec_jump` linkjeiből vedd ki a `{nr(i)}` sorszámot és a `<span aria-hidden="true">↓</span>` nyilat; a `nr` segédfüggvény ezután törölhető, ha máshol nem kell. Marad: Napijegyek · Területi engedélyek (mobilon Engedélyek) · Díjak · Horgászidő · Tagság · Nyitvatartás. A link stílusa (eyebrow, aláhúzás hoverre) változatlan; a sorköz igazodjon, hogy ne maradjon üres hely a szám helyén.
- **Szállás (építéskor):** ugrólinkek ugyanígy: Vendégház · Foglaltság · Sátrazás · Lakókocsi és áram. A szakaszcímek (Vendégház, Sátrazás, Lakókocsi és áram) és a felső áttekintő kártyák fölött/mellett **sincs sorszám**, mert az ikon mellett zavaró; csak cím + ikon (Figma `955:281`, `957:305` frissítve).
- Ellenőrzés 375 és 1440 px-en.

### Árak – kész (2026. 11. 16., headless Edge, 375 és 1440 px)
- **`ArakFejlec.astro`:** az ugrólinkekből kikerült a sorszám és a ↓ nyíl, csak a szakasz neve maradt. Az `nr` segédfüggvény törölve; máshol nem használta semmi.
- **Változatlan:**
    - a linkek stílusa (eyebrow, aláhúzás hoverre) és a horgonyok;
    - a mobilon rövidebb „Engedélyek” felirat;
    - a sor hézaga: a szám helyén nem maradt üres hely, mert a hézag a linkek között van.
- **Elrendezés:** 1440 px-en egy sor, 375 px-en két sor.
- **Ellenőrizve:**
    - Képernyőkép a teljes fejlécről mindkét méretben.
    - Mind a 6 link kattintással kipróbálva: a cél szakasz címe a nav alatt látszik (1440 px-en 133–137 px, 375 px-en 119–123 px, a nav alja 57 px), a hash helyes.
    - Nincs vízszintes görgetés és nincs konzolhiba. `astro check` 0 hiba.
- **Szállás:** kész a Szállás 3. körében (közös `UgroLinkek` komponens).

## Dupla koppintásos nagyítás kikapcsolása (Norman, 2026. 11. 16.) – kész, a valódi eszközös teszt nyitott
- `touch-action: manipulation` a `html` elemen (`base.css`). Ez csak a dupla koppintásos nagyítást kapcsolja ki (és vele a koppintás kb. 300 ms-os késését); a **két ujjas nagyítás megmarad**, így nem sérti az akadálymentességet (WCAG 1.4.4).
- **Tilos** a viewport metában a `user-scalable=no` és a `maximum-scale=1` – ezek a csípéses nagyítást is letiltanák, ami akadálymentességi hiba. A mostani `<meta name="viewport">` maradjon `width=device-width, initial-scale=1`.
- Ellenőrzés: iOS Safari és Android Chrome, dupla koppintás nem nagyít, két ujjal nagyítható.

### Kész (2026. 11. 16., headless Edge, főoldal és `/arak`, 375 és 1440 px)
- **`base.css`:** új `html { touch-action: manipulation; }` szabály a „Reset & base” szakaszban, a `*` és a `body` között. Eddig a `html` elemnek nem volt saját szabálya, a meglévők nem változtak.
- **Viewport meta** (`BaseHead.astro`): változatlanul `width=device-width, initial-scale=1`, nincs benne `user-scalable=no` és `maximum-scale`.
- **Ütközés:** a projektben máshol nincs `touch-action` (gombok, Szállás-görgető, Slider, mobilmenü, GYIK modal), így semmi nem írja felül. A Szállás-görgető és a Slider saját húzása csak egérre fut; érintésre a natív görgetés és a `scroll-snap` dolgozik, amit a `manipulation` megenged.
- **Ellenőrizve:**
    - A `html` számított `touch-action` értéke mindenhol `manipulation`, a viewport meta változatlan.
    - A Szállás-görgető egérrel húzható (0 → 556 px). Érintéssel is lapoz (0 → 296 px, egy kép), a szabállyal és nélküle ugyanúgy.
    - A mobilmenü nyílik, a Horgászat lenyílik, a menü zárul.
    - Nincs konzolhiba. `astro check` 0 hiba.
- **Nyitott (Norman):** valódi iOS Safarin és Android Chrome-on: a dupla koppintás nem nagyít, két ujjal nagyítható.

## Horgászat-megamenü v2, kompakt (Norman, 2026. 11. 16.)
Figma: `07 · Navigáció` szekció, „Megamenü · Horgászat v2” (`951:281`); az eredeti (`771:142`) érintetlen.
- **Desktop:** a nagy (H3-as, 84 px-es) sorokban csak három pont, ebben a sorrendben: **01 Jegyek és árak · 02 Telepítések · 03 Tavak** (segédsoruk marad).
- Alattuk **egy kisebb sor:** a három szabályzat egymás mellett, `text-style-ui` linkként (Horgászrend · Házirend · Alapszabály), jobbra „Szabályzatok” címke a segédsorok helyén; fölötte és alatta vékony vonal.
- Utána a meglévő állapotsor (ma nyitva + „Minden ár egy oldalon →”). Az előnézeti kép a három nagy sor és a szabályzatsor magasságáig ér. A panel így kb. 490 px (eddig 612).
- **Mobil menü:** a kinézet marad, csak a sorrend: Jegyek és árak, Telepítések, Tavak, Horgászrend, Házirend, Alapszabály. A lábléc Horgászat/Információk oszlopai nem változnak.
- A menüpontok a közös adatból (nav-tömb) jöjjenek, hogy desktop és mobil sorrendje egy helyen változzon.

### Kész (2026. 11. 16., headless Edge-ben, 375 és 1440 px)
- **`Nav.astro`, közös adat:**
    - A Horgászat elemei új sorrendben: Jegyek és árak, Telepítések, Tavak, Horgászrend, Házirend, Alapszabály. Ez a desktop és a mobil sorrend egyaránt.
    - Új, nem kötelező mező: `csoport` (a szabályzatoknál „Szabályzatok”). A csoport nélküli elemek a nagy sorok (sorszám 01–03), a csoportosak egy kisebb sor. A csoportos elemek a lista végén vannak.
- **Desktop:**
    - A 3 nagy sor alatt egy 56 px-es sor: Horgászrend · Házirend · Alapszabály aláhúzott `text-style-ui` linkként, a nagy címekkel egy vonalban (mindkettő 384 px-nél kezdődik), jobbra a „Szabályzatok” címke. Fölötte és alatta egy-egy vékony vonal.
    - Az aktív oldal linkje (pl. `/horgaszrend`) erdőzöld.
    - Az előnézet 417 : 308 arányú, alja a szabályzatsor aljával egy vonalban (507 px). Alapfelirata a Jegyek és áraké, hoverre és fókuszra a kis sor linkjeinél is vált.
    - Az állapotsor a szabályzatsor alá húzódott (≈ 26 px, Figma).
    - **A panel 692 px helyett 514 px.** A Figma 488 px-éhez képest a különbség a panel meglévő alsó belső margója.
- **Mobil:** a kinézet ugyanaz, csak a sorrend új. A két lista egy folytonos listának látszik, behúzott elválasztóval (képernyőképpel előtte és utána összevetve).
- **Ellenőrizve:**
    - A Tab-sorrend egyezik a vizuális sorrenddel.
    - A Blog és a Kapcsolat legördülő menüje változatlan.
    - Nincs konzolhiba. `astro check` 0 hiba, a build hibátlan.

## Fizetési logók (Norman, 2026. 11. 16.)
**7 logó** a Gyors infóban és az Árak fejlécben (eddig 8 helykitöltő). A SZÉP-kártyához nincs hivatalos digitális logó: **nem rajzolunk helyette**, csak a felirat említi („Fizetés a halőrháznál: bankkártya, OTP SZÉP-kártya”). A fájlok helye: `src/assets/fizetes/` (`01-…svg` … `07-…svg`, a sorrend a fájlnévből); eredeti színek, egyforma magasság, `alt` szöveg a nevével. Közös komponens a két helyre; a sor a darabszámhoz igazodjon.

### Kész (2026. 11. 16., headless Edge-ben és képernyőképen, 375 és 1440 px)
- **`src/components/content/FizetesiLogok.astro`:**
    - A `src/assets/fizetes/*.svg` fájlokat `import.meta.glob`-bal veszi, fájlnév szerinti sorrendben; új logóhoz elég egy új fájl.
    - Az `alt` szöveg egy névtáblából jön (Visa, Mastercard, Maestro, UnionPay, JCB, American Express, Apple Pay); ismeretlen fájlnévnél a fájlnévből képzi.
    - Lista `aria-label="Elfogadott kártyák"`, a Lumos `Img` komponensével (az SVG változatlanul megy ki, eredeti színekkel).
    - Magasság: mobilon 21 px, 48 rem felett 26 px; a szélesség az arányból jön (31,5, illetve 39 px). A sor `flex-wrap`, darabszám nélkül.
    - A logók gyári lekerekítése maradt (hivatalos elfogadási jelek, nem rajzoljuk át – Norman jóváhagyta).
- **`GyorsInfo.astro`, `ArakFejlec.astro`:** a 8 üres keret és a hozzá tartozó CSS helyére ez a komponens került. A Gyors infó logói eddig 28 × 18 px-esek voltak, most egyformán 26/21 px magasak.
- **Ellenőrizve:**
    - Mind a 4 helyen (főoldal, `/arak` × 375/1440) 7 logó, a jó sorrendben és `alt` szöveggel, betöltve, konzolhiba nélkül. A buildben `/_astro/…svg`.
    - Az `/arak`-on mindkét méretben, a főoldalon 375 px-en egy sorban.
    - **A főoldalon 1440 px-en két sorban:** a Gyors infó cellája 299 px széles, a 7 logó 26 px magassággal 321 px-et kér, ezért az Apple Pay új sorba kerül.
- **Mellékes lelet (nem ettől a körtől):** a főoldalon 1440 px-en a Tavak és a Szállás kifutó képei 8 px-re (a görgetősáv szélessége) túlnyúlnak a viewporton (`scrollWidth` 1433 / 1425).

## Telepítések és Versenyek oldal – körök (Norman, 2026. 11. 16.)
Terv: `docs/BCM_telepitesek_versenyek_oldal.md` (Figma `937:280`). Körök:
1. tartalommodell: kg vagy db, több tó;
2. a két oldal;
3. az élő Telepítések oldal bejegyzéseinek átköltöztetése, előtte 3 bejegyzés átalakítása jóváhagyásra.

### 1. kör – kész (2026. 11. 16.): telepitesek tartalommodell
- **Az élő oldal 44 bejegyzésének esetei**, ezekre készült a modell:
    - egy tó;
    - megosztva, ismert megosztással („5-5 mázsa”, „4-4-4”, „2 000 + 1 000 db süllő”);
    - több tó megosztás nélkül („20 mázsa a Kertalja- és Szödönyi-tóba”);
    - tó nélkül („tavainkba”);
    - darabszám („3 000 db előnevelt süllő”);
    - átlagsúly-tartomány („2–2,5 kg”).
- **Séma (`content.config.ts`, `keystatic.config.tsx`, magyar címkékkel és súgóval):**
    - `to` nem kötelező: „ha minden tétel ide ment”.
    - Új tételmezők: `db`, `atlagsulyIg` (a tartomány felső értéke), `tavak`. A `tavak` a tétel saját tava vagy tavai, több tó esetén közös mennyiséggel.
    - `kg` nem kötelező, de a `kg` vagy a `db` közül legalább egy kell. Ezt a Zod ellenőrzi; hiány esetén a build leáll: „A tételnél a kg vagy a db közül legalább az egyik kell.”
    - Egy tétel tava: a saját `tavak`, ha az üres, a bejegyzés `to`-ja, ha az is üres, „tavainkba”. A meglévő 5 bejegyzés nem változott.
- **Javítva (régi hiba, menet közben derült ki):** a „Következő telepítés” Keystatic-mezőjének mintája üres értékre is hibát adott, ezért a Keystatic egyetlen olyan telepítést sem engedett menteni, amelynél ez üres (az 5-ből 4). Most az üres érték érvényes, a Zod a `""`-t „nincs megadva”-ként kezeli.
- **`src/utils/bcm.ts`:**
    - Új függvények: `tetelTavak`, `telepitesTavak`, `telepitesDb`, `telepitesMennyisegek`, `telepitesHova`.
    - A `telepitesMennyisegek` fajonként és egységenként összevonja a tételeket; a megosztott süllő így egy sor: „3 000 db süllő”.
    - A `telepitesHova` szövegei: „Az Új-tóba”, „A Szödönyi-tóba és a Kertalja-tóba”, „Mindhárom tóba”, „Tavainkba”.
    - `telepitesKg`: csak a kg-os tételeket adja össze.
    - `telepitesCim`: darabos tételt is kezel.
    - `telepitesLeiras`: tartományt kezel („2–2,5 kg-os átlagsúllyal”), a „kb. N hal” csak egyetlen átlagsúllyal megadott, kg-os tételekből számolódik.
- **Komponensek:** a `TelepitesekFo`, a `GyorsInfo` és a hírsáv (`HeroMain`) az új függvényeket használja, a régi, kötelező `to`-ra épülő kód megszűnt.
- **Ellenőrizve:**
    - Ideiglenes tesztbejegyzés (2 000 + 1 000 db süllő külön tavakba, 2 000 kg ponty 2–2,5 kg két tóba közösen, bejegyzésszintű tó nélkül), majd törölve:
        - cím: „3 000 db süllő és 2 000 kg ponty”, leírás: „A Szödönyi-tóba és a Kertalja-tóba.”;
        - Gyors infó: „3 000 db süllő, 2 000 kg ponty · Szödönyi-tó, Kertalja-tó”;
        - a hírsávban: „… a Szödönyi-tóba és a Kertalja-tóba”;
        - idén eddig: csak a kg-ok összege.
    - A meglévő 5 bejegyzés kimenete változatlan. A főoldal buildelt HTML-je a módosítás előtt és után azonos (a fájlnév-hashektől eltekintve), CSS nem változott.
    - A Zod-hiba hiányzó kg és db esetén a várt magyar üzenettel jelent meg.
    - Keystatic-mentés (headless Edge): a `db`, a `tavak` lista és az `atlagsulyIg` körbeér, az üres `to` és a hiányzó `kg` kimarad a fájlból, az oldal utána is renderel.
    - `astro check` 0 hiba, `astro build` hibátlan.
- **Megjegyzés:** a `TelepitesekFo` a 13–17. javítások óta nincs a főoldalon; a 2. körben a `/telepitesek` oldalon kerül vissza.
- **A 3. körhöz:** a meglévő 5 bejegyzés mintaadat, nem egyezik az élő oldal 2026-os telepítéseivel; erről a 3. kör tervében kell döntés.

### 2. kör – kész (2026. 11. 16.): a `/telepitesek` és a `/versenyek` oldal
- **`/telepitesek`** (`src/pages/telepitesek.astro`):
    - Fejléc (`OldalFejlec`).
    - `TelepitesekFo` erdőzöld szakaszban, az „Összes telepítés” link nélkül (új `osszesLink` prop).
    - `FotoSav`.
    - `TelepitesArchivum`: „Korábbi telepítések” szűrőgombokkal (Mind és a tavak a gyűjteményből).
        - Sor: dátum · tó · hal · részlet · „Fotók →”, ha van blogbejegyzés.
        - A szűrő a sor `data-tavak` attribútuma szerint dolgozik (egy sor több tóhoz is tartozhat), a gombokon `aria-pressed`. Ahol egy évben nem marad sor, az év is eltűnik.
        - JS nélkül nincs szűrő, és minden sor látszik. Mobilon a gombsor vízszintesen görgethető.
- **`/versenyek`** (`src/pages/versenyek/index.astro`, a meglévő `.ics` útvonal mellett):
    - Fejléc.
    - `VersenynaptarFo` új propokkal: `osszes` (minden jövőbeli verseny), `utanaCim="Idén még"`, `osszesLink={false}`.
    - `FotoSav`.
    - `Nevezes` (erdőzöld, halőrház telefon a CMS-ből).
    - `VersenyEredmenyek`: évenként 4 statisztika-cella (mobilon 2 × 2), majd sorok: dátum · verseny + tó · napok · győztes · fogás · legnagyobb hal · „Beszámoló →”. A hiányzó érték „–”, a „[helykitöltő]” győztes narancs.
    - A naptároldalon a következő verseny és az „Idén még” sorai `id`-t kapnak, így a főoldali `/versenyek#…` linkek a helyükre ugranak.
- **Közös:**
    - `EvesArchivum`: egy év évfejléccel, összesítővel, oszlopfejléccel, a sor-CSS egy helyen.
        - A 2 legutóbbi év nyitva, a régebbiek `<details>` (`osszecsukva` prop): az évsor a kapcsoló, a „+” „×”-re fordul.
        - Desktopon a 12 hasábos rács, a cellák a `--_hasab` szerint; mobilon dátum + fő cella és kis szöveges sorok.
    - `OldalFejlec`: címke, H1, bevezető.
- **`bcm.ts`:**
    - `telepitesReszlet`: „á. 2,5 kg · kb. 320 hal”, „á. 1 kg / 4 kg”, megosztásnál „2 000 db Kertalja · 1 000 db Szödönyi”.
    - `telepitesEvOsszesito`: „9 telepítés · 5 640 kg + 3 000 db süllő”.
    - `versenyStatok`: a főoldali üres állapot is ezt használja.
    - `toRovid`.
- **„+ Naptárba”:** a következő versenynél másodlagos gomb lett (keretes, mobilon teljes szélességben, a „Nevezés: hívás” alatt). A `VersenynaptarFo` jelenleg nincs a főoldalon, így ott nem látszik.
- **Ellenőrizve (headless Edge, 375 és 1440 px; ideiglenes 2025-ös, 2024-es és 2022-es telepítéssel és 2 régi versennyel, utána törölve):**
    - A két legutóbbi év nyitva, a régebbiek csukva és nyithatók. Az évösszesítők helyesek, a darabos süllő külön („+ 3 000 db süllő”).
    - A szűrő mind a 4 gombnál csak a jó sorokat mutatja, az üres évek eltűnnek, „Mind”-re minden visszajön.
    - Versenyek:
        - az „Idén még” mind a 4 hátralévő versenyt mutatja;
        - a „Teljes versenynaptár” linkek nincsenek;
        - a `/versenyek#…` horgonyok a nav alá érkeznek;
        - a `.ics` 200, `text/calendar`;
        - a statisztika az adatból jön.
    - A navban „Horgászat”, illetve „Versenyek” aktív. Nincs vízszintes görgetés és nincs konzolhiba. Képernyőképen összevetve a Figmával.
    - A főoldal buildelt HTML-je változatlan. `astro check` 0 hiba, a build hibátlan, a sitemapben ott a `/telepitesek` és a `/versenyek`.
- **Hátra:** a 3. kör; valódi fotók a helykitöltők helyére.

### 3. kör – kész (2026. 11. 16.): az élő Telepítések oldal átköltöztetése
- **Tartalom:**
    - Az élő https://www.kovacshidaitavak.hu/telepitesek mind a 44 bejegyzése (2021. október 26. – 2026. október 20.) átkerült: `src/content/telepitesek/<dátum>-<tó>/index.yaml`.
    - Az 5 mintabejegyzés törölve (Norman döntése), velük a 2026. november 4-i minta „Következő telepítés” is. Az élő oldal szerint a következő telepítés ideje nincs közzétéve.
- **Szabályok:**
    - **Mennyiség:** mázsa/q = 100 kg; „5-5”, „4-4-4”, „7-6” mázsa, illetve „2.000-1.000” db → tavanként külön tétel; több tó megosztás nélkül (2025. ápr. 1.: 20 mázsa) → egy tétel több tóval.
    - **Átlagsúly:** a tartomány `atlagsuly` + `atlagsulyIg`; tó nélkül („tavaiba”, „tavainkba”) → nincs tó, „Tavaink”.
    - **Kimaradt:** a régi címek („Októberi telepítés”).
    - **Megjegyzés:** csak a tényszerű többlet került a megjegyzésbe (további telepítés várható, bónusz halak, „bő 2,5 kilós”, verseny melletti horgászhatóság, következő várható telepítés); a hangulati mondatok kimaradtak.
    - **Dátum:** mindig az élő oldal dátuma; a 3 „tegnapi nap során” bejegyzés a `docs/BCM_tisztazando.md` 15. pontjában.
- **Archívum:** a sor a megjegyzést is mutatja (kis szürke sor a hal alatt). A „Legutóbbi telepítés” blokk „A telepítés fotói →” linkje blogbejegyzés nélkül a `/telepitesek` oldalon nem jelenik meg (magára mutatna).
- **Évösszesítők az új oldalon:**
    - 2026: 7 telepítés · 6 200 kg
    - 2025: 9 telepítés · 9 430 kg
    - 2024: 10 telepítés · 8 700 kg
    - 2023: 11 telepítés · 8 150 kg
    - 2022: 6 telepítés · 6 700 kg + 3 000 db előnevelt süllő
    - 2021: 1 telepítés · 1 115 kg
- **Ellenőrző táblázat** (élő szöveg → az új oldal sora; a „kb. N hal” a Figma szerinti számolt érték, az élő oldalon nem szerepelt):

| Dátum | Élő oldal szövege | Az új oldalon (tó · hal · részlet) |
|---|---|---|
| 2026-10-20 | Összesen 800kg, 2,5kg átlagsúlyú pontyot telepítettünk az Új-tóba. | Új-tó · 800 kg ponty · á. 2,5 kg · kb. 320 hal |
| 2026-07-21 | Összesen 800kg, 2kg átlagsúlyú ponty érkezett a Kertalja-tóba. | Kertalja-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2026-06-23 | Összesen 8 mázsa, 2,2kg átlagsúlyú ponty érkezett a Szödönyi-tóba. | Szödönyi-tó · 800 kg ponty · á. 2,2 kg · kb. 360 hal |
| 2026-05-19 | Érkezik 4 mázsa ponty az Új-tóba és 6 mázsa ponty a Kertalja-tóba. | Kertalja-tó, Új-tó · 1 000 kg ponty · 400 kg Új · 600 kg Kertalja |
| 2026-04-28 | 800kg ponty érkezik az Új-tóba és 400kg ponty érkezik a Kertalja-tóba. | Kertalja-tó, Új-tó · 1 200 kg ponty · 800 kg Új · 400 kg Kertalja |
| 2026-03-31 | 8 mázsa 2,5kg átlag súlyú ponty érkezik a Kertalja-tóba. | Kertalja-tó · 800 kg ponty · á. 2,5 kg · kb. 320 hal |
| 2026-03-03 | 8 mázsa 2,5kg átlag súlyú ponty érkezik a Szödönyi-tóba. | Szödönyi-tó · 800 kg ponty · á. 2,5 kg · kb. 320 hal |
| 2025-11-11 | Új tó: 8 mázsa 2,5kg átlag súlyú ponty és 130 kg dévérkeszeg. November folyamán további süllő telepítés várható. | Új-tó · 800 kg ponty · 130 kg dévérkeszeg · á. 2,5 kg |
| 2025-10-14 | 5-5 mázsa 2,5kg átlag súlyú ponty: Kertalja- és Új-tó. Októberben további 10-20kg közötti nagytestű ponty várható. | Kertalja-tó, Új-tó · 1 000 kg ponty · á. 2,5 kg · 500 kg Kertalja · 500 kg Új |
| 2025-09-16 | 5 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja-tóba. | Kertalja-tó · 500 kg ponty · á. 2 kg · kb. 250 hal |
| 2025-08-11 | 5-5 mázsa 2kg átlagsúlyú ponty érkezett a Szödönyi- és Kertalja-tóba. | Szödönyi-tó, Kertalja-tó · 1 000 kg ponty · á. 2 kg · 500 kg Szödönyi · 500 kg Kertalja |
| 2025-08-05 | 5-5 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja- és Új-tóba. | Kertalja-tó, Új-tó · 1 000 kg ponty · á. 2 kg · 500 kg Kertalja · 500 kg Új |
| 2025-06-17 | 10 mázsa 2kg átlagsúlyú ponty érkezett a Szödönyi-tóba. | Szödönyi-tó · 1 000 kg ponty · á. 2 kg · kb. 500 hal |
| 2025-05-06 | Összesen 10 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja-tóba. | Kertalja-tó · 1 000 kg ponty · á. 2 kg · kb. 500 hal |
| 2025-04-01 | Összesen 20 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja- és Szödönyi-tóba. | Szödönyi-tó, Kertalja-tó · 2 000 kg ponty · á. 2 kg · kb. 1 000 hal |
| 2025-03-11 | 10 mázsa 2kg átlagsúlyú ponty érkezett az Új-tóba. | Új-tó · 1 000 kg ponty · á. 2 kg · kb. 500 hal |
| 2024-11-05 | 7-6 mázsa 2kg átlagsúlyú ponty érkezett az Új- és Kertalja tóba. | Kertalja-tó, Új-tó · 1 300 kg ponty · á. 2 kg · 700 kg Új · 600 kg Kertalja |
| 2024-10-22 | 8 mázsa 2kg átlagsúlyú ponty érkezett a Szödönyi tóba. | Szödönyi-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2024-09-03 | 5-5 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja és Új tóba. | Kertalja-tó, Új-tó · 1 000 kg ponty · á. 2 kg · 500 kg Kertalja · 500 kg Új |
| 2024-08-06 | 8 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja tóba. | Kertalja-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2024-07-02 | 8 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja tóba. | Kertalja-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2024-06-04 | 8 mázsa 2,2kg átlagsúlyú ponty érkezett a Szödönyi tóba. | Szödönyi-tó · 800 kg ponty · á. 2,2 kg · kb. 360 hal |
| 2024-05-07 | 8 mázsa 2kg átlagsúlyú ponty érkezett az Új tóba. | Új-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2024-04-02 | 8 mázsa 2kg átlagsúlyú ponty érkezett a Kertalja tóba. | Kertalja-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2024-03-12 | 8 mázsa 2kg átlagsúlyú ponty érkezett a Szödönyi tóba. | Szödönyi-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2024-02-21 | 8 mázsa 2kg átlagsúlyú ponty érkezett az Új tóba. | Új-tó · 800 kg ponty · á. 2 kg · kb. 400 hal |
| 2023-12-05 | Kedden 5q ponty érkezett a Kertalja tóba. A halak átlag súlya 2 kg körül van. Gyertek a karácsonyi halat megfogni! | Kertalja-tó · 500 kg ponty · á. 2 kg · kb. 250 hal |
| 2023-11-03 | A tegnapi nap során új lakók érkeztek a Kertalja tóba. 5 q pontyot telepítettünk bő 2,5 kilós átlagsúllyal. A hétvégére már valószínűleg éhesek lesznek az új lakók. Gyertek és talán sikerül megismerkednetek néhányukkal. | Kertalja-tó · 500 kg ponty · á. 2,5 kg · kb. 200 hal |
| 2023-10-04 | A mai napon 500 kg ponty érkezett a Szödönyi tóba, 2,2 kg átlag súllyal. | Szödönyi-tó · 500 kg ponty · á. 2,2 kg · kb. 230 hal |
| 2023-09-13 | Szeptember 13-án, szerdán 5 mázsa, 2 kg átlagos súlyú ponty került telepítésre az Új-tóba. A következő várható telepítés október 4., Szödönyi-tó. | Új-tó · 500 kg ponty · á. 2 kg · kb. 250 hal |
| 2023-08-23 | A héten szerdán 5 q 2 kg átlagos súlyú ponty került telepítésre a Kertalja tóba. A meleg hétvégén talán sokaknak fognak örömet szerezni. | Kertalja-tó · 500 kg ponty · á. 2 kg · kb. 250 hal |
| 2023-08-14 | A tegnapi nap során 500 kg ponty érkezett az Új tóba. Nagyjából 2 kg az átlagos súlyuk. Ők is és mi is várunk benneteket! | Új-tó · 500 kg ponty · á. 2 kg · kb. 250 hal |
| 2023-07-13 | A tegnapi nap során 500 kg ponty került telepítésre a Kertalja tóba. | Kertalja-tó · 500 kg ponty |
| 2023-06-01 | A mai napon 5-5 mázsa ponty került telepítésre. Kertalja és az Új tavakba. A Szödönyin zajló verseny ellenére a most telepített tavak szabadon horgászhatóak. | Kertalja-tó, Új-tó · 1 000 kg ponty · 500 kg Kertalja · 500 kg Új |
| 2023-04-30 | A mai délelőtt folyamán 5 q ponty költözött a Kertalja tóba. | Kertalja-tó · 500 kg ponty |
| 2023-04-06 | A mai napon az Új tóba 1150 kg (2 kg átlagsúlyú ) ponty érkezett. | Új-tó · 1 150 kg ponty · á. 2 kg · kb. 580 hal |
| 2023-02-24 | A mai napon 20 mázsa ponty került kihelyezésre a Szödönyi és Kertalja tavakba (10-10 q). A halak 2-2,5 kg súlyúak átlagosan. | Szödönyi-tó, Kertalja-tó · 2 000 kg ponty · á. 2–2,5 kg · 1 000 kg Szödönyi · 1 000 kg Kertalja |
| 2022-11-09 | Folytatjuk az őszi haltelepítést: a mai napon az Új tóba érkezett 5 mázsa ponty 2-3 kg közötti egyedsúllyal. | Új-tó · 500 kg ponty · á. 2–3 kg |
| 2022-10-26 | Megkezdtük az őszi haltelepítést. A Kertalja tóba a mai napon 500 kg 2 kg átlagsúlyú ponty érkezett. | Kertalja-tó · 500 kg ponty · á. 2 kg · kb. 250 hal |
| 2022-06-28 | A mai napon 12q pontyot telepítettünk (néhány bónusz hallal). Mindhárom tavunkba 4-4-4 mázsa ponty került kihelyezésre. A halak súlya 2kg-2.5kg között mozog! | Szödönyi-tó, Kertalja-tó, Új-tó · 1 200 kg ponty · á. 2–2,5 kg · 400 kg Szödönyi · 400 kg Kertalja · 400 kg Új |
| 2022-05-31 | A mai napon 15 mázsa ponty érkezett tavainkba. Kertalja-tó 10 mázsa, Új-tó 5 mázsa. A halak súlya 1,6-2,2 kg között mozog. | Kertalja-tó, Új-tó · 1 500 kg ponty · á. 1,6–2,2 kg · 1 000 kg Kertalja · 500 kg Új |
| 2022-05-23 | A jövő reménységei… A mai napon 3.000 db előnevelt süllő került kihelyezésre a Kertalja és a Szödönyi tóba (2.000-1.000). A kis süllők elevenek voltak, reméljük hamar megtalálják számításaikat vizeinkben. | Szödönyi-tó, Kertalja-tó · 3 000 db előnevelt süllő · 2 000 db Kertalja · 1 000 db Szödönyi |
| 2022-03-11 | 2022. március 11-én a BCM Kovácshida HE tavaiba 30q 2.2 kg átlagsúlyú ponty került telepítésre. Szeretettel várjuk horgászainkat. | Tavaink · 3 000 kg ponty · á. 2,2 kg · kb. 1 360 hal |
| 2021-10-26 | A mai napon 1115 kg, 2,5 kg átlagsúlyú ponty került telepítésre tavainkba. | Tavaink · 1 115 kg ponty · á. 2,5 kg · kb. 450 hal |

- **Ellenőrizve:** a 44 sor a fenti táblázat szerint; a `/telepitesek` 375 és 1440 px-en (2026 és 2025 nyitva, 2024–2021 csukva, nincs vízszintes görgetés, nincs konzolhiba); a főoldal Gyors infója a 2026. október 20-i telepítést mutatja (szándékos változás: eddig a minta nov. 4-ét). `astro check` 0 hiba, a build hibátlan.
- **Hátra:** a tisztázandó 15–17. pont; valódi fotók; blogbejegyzés-kapcsolatok, ha lesznek.

## Árak oldal (/arak) – körök (Norman, 2026. 11. 15.)
Terv: `docs/BCM_arak_oldal.md`, Figma „04 · Árak oldal (/arak)” (desktop 909:281, mobil 915:280). Körök: 0. előkészítés · 1. tartalommodell (arlista → „egy fájl = egy ár”) · 2. az oldal · 3. aktív menüpont.

### 0. kör – kész (2026. 11. 15.): noindex a workers.dev előnézetre, test.astro törölve
- **Noindex:** `public/_headers` (Cloudflare Workers Static Assets), hostnév szerinti szabály: `https://:version.:subdomain.workers.dev/*` → `X-Robots-Tag: noindex` (a Cloudflare doksi „Prevent your workers.dev URLs showing in search results” mintája). A `:név` egy hostnév-címkét jelöl, így illeszkedik a `kovacshidaitavak.norman-pal0320.workers.dev` és a verzió-előnézetek is; az éles domain nem. Robots.txt / `<meta>` nem jó erre: minden oldal statikus, a Cloudflare Worker nélkül szolgálja ki, tartalmuk nem függhet a hosttól. Az adapter build-kor a saját `/_astro/*` Cache-Control szabályát hozzáfűzi a fájlhoz (nem írja felül). A `_headers` a Worker-válaszokra (`/keystatic`, `/api/keystatic`) nem hat – ezeket a `robots.txt` tiltja.
- **Ellenőrizve** a buildelt workerrel helyben (`wrangler dev -c dist/server/wrangler.json`, Host fejléccel; az `astro preview` idegen hostot 403-mal elutasít, ott nem mérhető): mindkét workers.dev host (éles és verzió-előnézet alakú) minden statikus válaszán `x-robots-tag: noindex` (főoldal, `robots.txt`, kép, `/_astro/*`); `www.kovacshidaitavak.hu` és `127.0.0.1` hoston nincs; a `/_astro/*` immutable Cache-Control megmaradt; `/_headers` 404. **Élesben ellenőrizendő:** `curl -I https://kovacshidaitavak.norman-pal0320.workers.dev/` → `x-robots-tag: noindex`.
- **test.astro** (Lumos rácsteszt) törölve, a `NOINDEX_ROUTES`-ból a `/test` kikerült; `/test` 404, a sitemapben nincs.
- **og-image:** a munkakönyvtárban (commit nélkül) törölt `public/og-image.jpg` visszaállítva (Norman döntése) – a `BaseHead` alapértelmezett `og:image`-e erre mutat.
- `astro check` 0 hiba; főoldal 375 és 1440 px-en változatlan, nincs 404-es erőforrás.

### 1. kör – kész (2026. 11. 15.): tartalommodell – arlista „egy fájl = egy ár”
- **`arlista` gyűjtemény** (`src/content/arlista/<azonosító>.yaml`, az azonosító a névből képzett fájlnév; a régi `arlista.json` singleton törölve). Mezők: `nev`, `kategoria` (`napijegy-partolo` / `napijegy-sport` / `teruleti-engedely` / `kiegeszito` / `szallas`), `ar`, `feltetelek` (szöveglista), `osszetevok` (`{ nev, ar, megjegyzes }`), `idoszak` (éves / egyszeri / naponta), `egyseg`, `megjegyzes`, `sorrend`. A Zod-séma (`content.config.ts`) engedélynél megköveteli az összetevőket és tiltja a kézi árat (ellenőrizve egy ideiglenes hibás fájllal: magyar hibaüzenet). A végösszeg: `arOsszeg()` (`src/utils/bcm.ts`) – az összetevők összege, máshol az `ar`.
- **Adatok (Norman, a Figma 909:281 és a mostani élő oldal szerint):** 4 pártoló napijegy (5 000 / 3 500 / 3 500 / 6 000 Ft) és 3 sportjegy (2 500 / 5 000 / 2 500 Ft) a feltételeikkel; 4 területi engedély összetevőkkel (számolt végösszeg: 66 600 / 78 100 / 47 100 / 2 600 Ft – egyezik a Figmával); 5 kiegészítő díj időszakkal; a 3 szállás változatlanul, `szallas` kategóriában (Norman döntése; a főoldali Szállás szakasz használja, az Árak oldal nem). Megszűnt: „Napijegy, 1 bot”, „Napijegy, 2 bot”, „24 órás jegy”, „Áramvételezés”, „Csónakdíj” (árak nélküli helykitöltők voltak; a Figma-lista lép a helyükbe). Az I./II. engedély különbsége továbbra is nyitott kérdés.
- **`beallitasok` új mezői:** `tagfelveteliDij` (195 000), `kulsosSor` (helykitöltő: „[Külsős feltétel – pontosítandó]”), `arakFrissitve` (2026-11-15, Keystatic dátummező). A mezőnév `tagfelveteliDij` (a doksi szerint; a kérésben `tagfeltetelDij` szerepelt).
- **Keystatic:** `arlista` gyűjtemény magyar címkékkel, a listában név / kategória / ár / sorrend oszloppal; a három új beállításmező.
- **Kód:** `napijegyTol()` a két napijegy-kategória legkisebb árából számol (2 500 Ft – a nappali és a pergető sportjegy); a nav megamenü előnézetének „24 órás” ára a `24-oras-sportjegy` tételből jön (5 000 Ft, eddig „[ár] Ft”); a `SzallasFo` a `szallas` kategóriát olvassa, az ikonok a fájlnévhez kötve (`vendeghaz`, `satrazas`, `lakokocsi-aram`) – átnevezéskor ott is igazítani kell.
- **Ellenőrizve:**
    - Helyben a `/keystatic`-ban mind a 19 tétel listázódik.
    - Egy napijegy árának és egy engedély összetevőjének mentése a várt fájlt írta át; a Keystatic `osszetevok: []` / `idoszak: ''` sorokkal egészíti ki a fájlt, ezeket a séma elfogadja, az engedély végösszege átszámolódott. Utána mindkét fájl visszaállítva.
    - A beállítások mentése a dátumot `"ÉÉÉÉ-HH-NN"` szövegként tartja meg.
    - Főoldal 1440 és 375 px-en: „Napijegy 2 500 Ft-tól” mindenhol (nav info-sor, Gyors infó, Miért nálunk, CTA), a megamenüben „24 órás 5 000 Ft”, a Szállás árai változatlanok („[ár] Ft / éj”). Nincs vízszintes görgetés, nincs hibás erőforrás.
    - `astro check` 0 hiba, `astro build` hibátlan.

### 2. kör – kész (2026. 11. 15.): az Árak oldal (`/arak`)
- **Oldal:** `src/pages/arak.astro`, Lumos `Section`-ökből; az oldalon nincs CSS. Sorrend a Figma szerint: Fejléc → fotó → 01 Napijegyek → fotó → 02 Éves területi engedélyek → 03 Csónak, kézikocsi, lakókocsi → fotó → 04 Horgászidő → 05 Tagság (erdőzöld) → 06 Halőrház nyitvatartás → 07 Szállás-utalás.
- **Új tartalomkomponensek (`src/components/content/`, Norman jóváhagyásával):**
    - `ArakFejlec`: eyebrow, H1 a `napijegyTol()`-ból, nem törő szóközzel és kötőjellel („Napijegy 2 500 Ft‑tól.” – mobilon 2 sor, a „Ft-tól” nem törik); bevezető; 8 fizetési logó helykitöltő (40×26 / 32×21); „Fizetés a halőrháznál: …” a `beallitasok.fizetes`-ből; „Mi kell a napijegyhez?” + a `kulsosSor`; 6 ugrólink (mobilon „02 Engedélyek”).
    - `ArakNapijegyek`: „Minden ár bruttó. Frissítve: [dátum]” (`arakFrissitve`); pártoló (4 × 3 hasáb) és sportjegy (3 × 4 hasáb) kártyák, a vonal a gutterben; mobilon 2 hasáb, soronként vonallal; a feltételek mobilon kis szöveggel (a Figma szerint egy sorba férnek).
    - `ArakTabla`: közös vonalas tábla (valódi `<table>`, a sorok rácsban a Figma hasábszélességeivel; mobilon név + ár egy sorban, alatta a részletek kis szöveggel egy csak mobilon látszó cellában). Változatok: `ar` (az utolsó oszlop ár) és `cimkes` (mobilon „Partról: … · Csónakból: …”). Opcionális szöveghasábok a tábla fölött (Horgászidő: Nappal / Éjszaka), táblacím, megjegyzés (`nyitott`: narancs). A nyitvatartási sor „Most” jelzése build-kor számolt, a böngészőben a meglévő `datumok.ts` frissíti (`data-szezon` → `data-aktiv`) – ugyanabból a `beallitasok.nyitvatartas`-ból, mint a főoldal és a lábléc.
    - `FotoSav`: teljes szélességű, kifutó fotó-helykitöltő felirattal (desktop 9:4, mobil 375:280), háromszor.
    - `ArakTagsag`: „Legyél BCM-tag.”, a tagfelvételi díj a `tagfelveteliDij`-ből, link az Alapszabályra.
    - `UtalasSor`: általános egysoros utalás (eyebrow, cím, mondat, link) – most a Szállásra; más aloldalak végén is használható.
- **Új CMS-mezők (Norman döntése: minden szabály a CMS-ben, a komponensben nincs beégetett szabály):** `beallitasok.horgaszidoNappal`, `horgaszidoEjszaka` (a Figma szövegével, minden számmal); `tavak.ejszakaPartrol`, `ejszakaCsonakbol` (Szödönyi és Kertalja: partról minden halfajra, csónakból csak ragadozó; Új-tó: mindkettő minden halfajra; üresen a tó kimarad). A `kulsosSor` a mobil Figma valódi szövegét kapta („Tagság nélkül: „külsős” egységes állami horgászokmány 12 600 Ft + pártoló éves tagdíj 5 000 Ft = 17 600 Ft.”).
- **Helykitöltő maradt:** az I./II. engedély különbsége (narancs megjegyzés a tábla alatt), a fotók, a fizetési logók.
- **Ellenőrizve (headless Edge, valódi kattintással):**
    - 1440 és 375 px teljes oldalas képeken, a Figmával szakaszonként összevetve.
    - Nincs vízszintes görgetés.
    - Mind a 6 ugrólink a saját szakaszára görget, a cím a nav alatt látszik (mindkét szélességen).
    - A „Most” csak a Télnél aktív (2026. 11. 15.).
    - A Keystatic-ban mentett ár (Kézikocsi-helydíj 2 100 Ft) azonnal megjelent az oldalon – visszaállítva.
    - A négy új mező látszik a Keystatic-ban.
    - `astro check` 0 hiba, `astro build` hibátlan, a sitemapben ott az `/arak`, nincs konzolhiba.
- **Megjegyzés:** a dev szerver a sémaváltáskor (új kötelező mezők) egyszer elejtette a beállításokat („Hiányzik: …altalanos.json”) – újraindítás után rendben; buildet nem érint.
### 3. kör – kész (2026. 11. 15.): aktív menüpont a navban
- **`Nav.astro`:** az aktív menüpont az, amelyiknek a saját oldala vagy bármelyik almenüpontja (aloldalakkal együtt, az `isCurrent()` szerint) az aktuális útvonal. Link a saját oldalán `aria-current="page"`, alatta és a lenyíló gombokon `aria-current="true"`. Jelölés: erdőzöld felirat + 3 px-es erdőzöld vonal a cella alján, a cella teljes szélességében (a gutterrel és a függőleges elválasztóval együtt, ahogy a Figmában), a bar 1 px-es alsó vonalára takarva. A korábbi aláhúzás (`aria-current="page"`) helyett ez él minden menüpontra. Mobilon (a Figmában nincs rá terv) a lap sorában ugyanez: erdőzöld felirat, a sor alján 3 px-es vonal.
- **Ellenőrizve (headless Edge):** `/arak`, `/tavak`, `/telepitesek/…` → Horgászat; `/szallas` → Szállás; `/versenyek` → Versenyek; `/blog`, `/blog/kategoria/fogas` → Blog; `/gyik`, `/kapcsolat` → Kapcsolat; főoldal → egyik sem – mindig pontosan egy, 1440 és 375 px-en. A vonal 3 px, a cella teljes szélességében, alja a bar aljával egyezik az oldal tetején és görgetve (56 px-es bar) is; nyitott megamenünél a megszokott zöld cella. A nem létező oldalakat a dev szerver 404 oldala mutatta a navval. `astro check` 0 hiba, `astro build` hibátlan.
- **Az Árak oldal köre (0–3.) lezárva.**
### Utójavítás – kész (2026. 11. 15.): darabszámtól független napijegy-rács
- **`ArakNapijegyek.astro`:** desktopon (≥ 64rem) soronként legfeljebb 4 kártya a 12 hasábos rácson; minden sor kitölti a teljes szélességet egyforma kártyákkal. A kártya `--_span`-ja build-kor számolódik: 12 / a sora darabszáma (4 → 3, 3 → 4, 2 → 6, 1 → 12); 5+ jegynél 4-esével tör, a maradék sor is kitölt (5 → 4 + 1 teljes, 7 → 4 + 3 harmad). Vonalak CSS-ből: a sor eleje (`4n+1`) nem kap bal vonalat, a soron belül a kártyák fél gutterrel kilógnak (és paddingként visszakapják), így a szöveg a rácshasábon marad, a függőleges vonal a gutter közepén, a sorok közti vízszintes vonal (`n+5`, felső vonal) megszakítás nélkül fut. Mobilon a 2 hasábos rács marad (`odd`/`even` csak < 64rem); páratlan darabnál az utolsó kártyának nincs bal vonala. A „4” a JS-ben (`SOR`) és a CSS-ben (`4n`) együtt változtatandó.
- **`ArakTabla.astro`:** a horgászidő-szövegek elhelyezése nem két szövegre égetett (`& + &`): páratlan → 1–4., páros → 6–9. hasáb, soronként kettő. A táblák sorai (engedélyek, díjak, tavak, szezonok) eddig is tartalomból jöttek, darabszámtól függetlenek; a fejléc, a tagság és az utalás fix blokk, nem lista.
- **Ellenőrizve (headless Edge, ideiglenes tesztjegyekkel, utána visszaállítva):** csoportonként 1, 2, 3, 4, 5, 7 jegy, 375 és 1440 px-en – a sorok mindig kitöltenek (1289 px), a sor első kártyáján nincs bal vonal, a 2. sortól van felső vonal, nincs vízszintes görgetés; a valódi 4 + 3 jegy elrendezése változatlan. Horgászidő 3 szöveggel: 1440-en kettő egymás mellett + egy új sorban balra. `astro check` 0 hiba, `astro build` hibátlan.

## Keystatic (Norman, 2026. 11. 13.)
**Előbb a CMS beépítése**, utána a 19–24. javítás. Terv és lépések: `docs/BCM_atadas_fejlesztes.md` › „Keystatic beépítése”. Projekt: `bcm-kovacshida/kovacshidaitavak` (Keystatic Cloud). Az `arlista` mezői: `docs/BCM_arak_oldal.md` › „Tartalommodell”. Az Árak oldal (`/arak`) megépítése külön kör, a Keystatic után.

**Ág:** a Keystatic munka a `keystatic` ágon fut (nem a `main`-en), a GitHubra push-olva; a `main` érintetlen marad, amíg a Cloud-kör (2. kör) le nem zárul.

### 1. kör – kész (2026. 11. 13.): telepítés, helyi mód, séma
- Csomagok: `@keystatic/core`, `@keystatic/astro`, `@astrojs/react`, `react`, `react-dom`. `astro.config.mjs`: `integrations: [..., react(), keystatic()]`; a Cloudflare-adapter és az `output` váltás a 2. körre marad (helyi `astro dev`-hez nem kell). `vite.optimizeDeps.include: ["react-dom/client"]` kellett, különben a Keystatic admin hidratálása hibára fut (lásd lent).
- `keystatic.config.tsx` a gyökérben, séma = a mostani `content.config.ts`. ~~**Eltérés az átadó-doksitól:** az `arlista` singleton~~ – megszűnt: 2026. 11. 15. óta gyűjtemény, „egy fájl = egy ár” (lásd „Árak oldal · 1. kör”).
- A hosszú szövegek (`tavak`, `blog`, `gyik`, `oldalak`) `fields.markdoc({ extension: "md" })` mezőt kaptak: a szerkesztő Keystatic rich-text felület, de a fájlba **valódi Markdown** kerül (1. szabály), nem Markdoc-szintaxis.
- **A `telepitesek` és a `versenyek` gyűjtemény `.md` → `.yaml`-re váltott** (5, illetve 7 fájl, a frontmatter `---` határolók nélkül): sem a kettőben nincs hosszú szöveg, és a Keystatic content field nélkül `.yaml`-t vár, nem `.md`-t – a `content.config.ts` glob mintája is ennek megfelelően változott. A `telepitesek`-nek nincs cím-mezője, ezért kapott egy önálló, nem kötelező `slug` mezőt csak a fájlnévhez (a `content.config.ts` Zod-sémája ezt figyelmen kívül hagyja, nem jelenik meg az oldalon).
- `src/content.config.ts`: az `arlista.ar` `.nullable()` mellé `.optional()` is kellett (a Keystatic a kitöltetlen számot elhagyja, nem `null`-t ír); a `datum`/`datumIdo` Zod-séma elé egy `z.preprocess` került, mert a Keystatic dátum/idő mezője a YAML-ben idézőjel nélküli (dátumszerű) értéket ír, amit a betöltő natív `Date`-ként olvas vissza – ez most stringgé alakítja vissza.
- `robots.txt.ts`: `Disallow: /keystatic` és `/api/keystatic`.
- **Ellenőrizve helyben (`astro dev`, `/keystatic`):** egy ár (Napijegy, 1 bot → 2 500 Ft) és egy blogbejegyzés szövege (800 kg ponty…) a Keystaticban szerkesztve a várt fájlt írta át (`arlista.json`, illetve a bejegyzés `.md`-je), a főoldal az új árat mutatja. Egy telepítés-bejegyzés megjegyzését is sikerült menteni a `.yaml`-re váltás után.
- **Nyitva maradt, a következő körben (Cloud) vagy a valódi képeknél dől el:** a képmezők (`fields.image`) egyelőre egy közös, nem bejegyzésenkénti mappára mutatnak (`src/assets/blog`, `src/assets/tavak`, `src/assets/telepitesek`); a 2. szabály szerinti „bejegyzésenként saját mappa” a mappánkénti (`*/ ` végű) gyűjteményelrendezést igényelné, ami a jelenlegi lapos fájlstruktúrát (`blog/<slug>.md`) megváltoztatná – egyelőre nincs valódi kép, ezért ez várhat.

### 1. kör – kiegészítés (2026. 11. 13.): kötelező mezők, időzóna-ellenőrzés
- **Kötelező mezők:** végignéztem minden `content.config.ts`-beli kötelező (nem `.optional()`) mezőt, és pótoltam a hiányzó `validation: { isRequired: true }`-t / tömb-`validation: { length: { min: 1 } }`-et a `keystatic.config.tsx`-ben, ahol hiányzott. Két helyen volt hiány: `beallitasok.nyitvatartas` és `telepitesek.tetelek` – mindkettő a `content.config.ts` `.min(1)`-jét kapta meg a Keystatic-oldalon is (ellenőrizve: a felületen most csillaggal „Nyitvatartási szezonok*”). A `select` mezők (pl. `csoport`, `kategoria`) szerkezetileg sosem lehetnek üresek (mindig van `defaultValue`-juk), ezért nem kaptak `isRequired`-et. Az `arlista.ar`-on szándékosan maradt a `.optional()` is: a Keystatic a kitöltetlen számot elhagyja, nem `null`-t ír (forrásban ellenőrizve: `integer`/`number`/`url`/`relationship`/`image`/`text` mind `undefined`-ot ír üresen, nem `null`-t), az eddigi, kézzel írt `"ar": null` sorok miatt kell a `.nullable()` is. A `content.config.ts` validálása nem lazult sehol – csak a ténylegesen hiányzó Keystatic-oldali kötelezőség pótlódott.
- **Időzóna:** a `src/scripts/datumok.ts` és a `.ics` végpont (`src/pages/versenyek/[slug].ics.ts`) már eddig is helyesen, budapesti faliórázóként kezelte ezeket az értékeket (`Intl.DateTimeFormat` `Europe/Budapest`-tel, illetve `DTSTART;TZID=Europe/Budapest:…` VTIMEZONE-blokkal) – ezen nem kellett módosítani. Valódi kockázat csak ott volt, hogy a Keystatic a mentéskor eltéríti-e magát az **értéket**: egy versenyen a `kezdes`/`vege` mezőt újra elmentve a fájlban `kezdes: 2027-05-12T08:00:00.000Z` jelent meg (teljes ISO, Z-vel) a korábbi `"2027-05-12T08:00"` helyett – de a Keystatic a budapesti falióra-számjegyeket írja a „Z” mögé is (nem tényleges UTC-eltolással), ezért a visszaolvasás (`Date.toISOString().slice(0,16)`) pontosan az eredeti időt adja vissza. Ellenőrizve: a `.ics` ugyanerre a versenyre utána is `DTSTART;TZID=Europe/Budapest:20270512T080000`-t ad (08:00 budapesti idő, nem 08:00 UTC / 10:00 helyi). A tesztmentés nincs a commitban (visszaállítva).

### 2. kör – kész (2026. 11. 13.): Cloud mód, Cloudflare-adapter
- Csomag: `@astrojs/cloudflare` (+ peer: `wrangler`). `astro.config.mjs`: `adapter: cloudflare({ imageService: "compile" })` – a képek build-kor, Sharp-pal készülnek, mint eddig; **nem** a fizetős Cloudflare Images binding (annak bekötése külön döntés lenne). `session: false`: a site nem használ `Astro.session`-t, ez nélkül az adapter automatikusan kérne egy KV-névteret a session-bindinghez – ez volt az átadó-doksiban nyitva hagyott „kell-e KV / sessions-binding” kérdés; a válasz: **nem kell**.
- `keystatic.config.tsx`: `storage` most `import.meta.env.PROD` szerint vált – `astro dev`-ben helyi mód marad, build/éles környezetben (`npx astro build`, amit a Cloudflare futtat) felhő mód. **Nem kell titkos kulcs vagy GitHub App a mi oldalunkon:** forrásban ellenőrizve, hogy felhő módban a mi `/api/keystatic` végpontunk minden kérésre 404-et ad – a Keystatic admin felülete a böngészőben közvetlenül a Keystatic Cloud szerverével beszél, a saját hitelesítésével; a `KEYSTATIC_SECRET`/`KEYSTATIC_GITHUB_CLIENT_ID` env változók csak az önálló (GitHub-módú) telepítéshez kellenének, ide nem.
- `wrangler.jsonc` (új fájl, a gyökérben): `name: "kovacshidaitavak"` (a mostani előnézet URL-je alapján feltételezve – **Norman, ellenőrizd/igazítsd a valódi Cloudflare Worker névhez**), `compatibility_date`, `assets.directory`. A build (`astro build`) ebből és az adapterből állítja össze a teljes, telepíthető konfigurációt (`dist/server/wrangler.json`) – ellenőrizve: `kv_namespaces: []`, images-kötés nincs, `assets` a helyes könyvtárra és binding-névre mutat.
- **Ellenőrizve helyben:** `astro build` hibátlan, `astro check` 0 hiba. `astro preview` (ami a valódi Cloudflare Workers futtatókörnyezetet, a `workerd`-et indítja el helyben) a főoldalt és a `/keystatic`-ot is kiszolgálta; a `/keystatic` a várt „Log in with Keystatic Cloud” bejelentkező képernyőt mutatta (ezen túl a valódi belépést – GitHub-fiókkal – már csak élesben, Norman vagy a titkár tudja kipróbálni).
- **Nem én csinálom, Norman dolga marad:** a Cloudflare irányítópulton ellenőrizni/beállítani, hogy a projekt build parancsa (`npm run build` / `astro build`) és a Worker neve (`wrangler.jsonc` → `name`) egyezik-e a már élesben futó projekttel; a belépés kipróbálása Keystatic Cloud-fiókkal az előnézeten, miután ez az ág build-elve fut ott. A kód ehhez a `keystatic` ágon van, a `main`-t nem érintettem.

### 3. kör – kész (2026. 11. 13.): képkicsinyítő GitHub Action
- `.github/workflows/resize-images.yml` + `.github/scripts/optimize-images.mjs`: a `main`-re kerülő, `src/assets/**` alá eső új/módosított JPG/PNG/WebP a hosszabb oldalán max. 2400 px-re kicsinyül (EXIF-forgatás után, `fit: inside`, nem nagyít), a JPEG/WebP ~80% minőségre tömörül újra (mozjpeg); a PNG a pixeleit nem veszti el, csak a tömörítési szint maximális (lossy palettázás nem volt kérve, és fotóknál csíkozást okozhatna). Csak az adott push-ban ténylegesen változott fájlokat dolgozza fel (`git diff` a push előtti és utáni commit között), és csak akkor commitol, ha valamelyik fájl ténylegesen kisebb lett – helyben tesztelve: egy 3600×2000-es és egy már kicsi/újrafuttatott képpel is a várt eredményt adta (kicsinyít + tömörít, illetve „nincs teendő”).
    - **Végtelen ciklus ellen (út- és szerzőszűrő, ahogy kérve volt):** a `paths` szűrő csak a képmappát figyeli; a job feltétele kizárja a `github-actions[bot]` szerzőjű és `[skip resize]` üzenetű commitokat (ezt a visszacommit maga állítja be). Ezen felül a GitHub-szabály is segít: az alapértelmezett `GITHUB_TOKEN`-nel végzett push önmagában sem indít új workflow-futást – a saját szűrőnk csak akkor számítana, ha ezt később valaki saját PAT-ra cserélné.
    - **„Ne buildeljen kétszer feleslegesen”** – ezt csak a GitHub Actions oldalán tudom garantálni (nincs felesleges/ismételt feldolgozás, nincs üres commit, ha nincs tényleges változás). A Cloudflare-oldali build a feltöltés-commitra és a kicsinyítés-visszacommitra külön-külön lefuthat (ez Cloudflare saját webhookja, a GitHub Actionből nem látható/állítható) – ha ezt Norman szeretné csökkenteni, a Cloudflare irányítópulton kell megnézni, van-e erre beállítás (pl. build-debounce vagy commit-üzenet alapú build-kihagyás).
    - **Jogosultság, amit Norman állít be:** a repó Settings → Actions → General → „Workflow permissions” legyen „Read and write permissions”, különben a visszacommit push-lépése jogosultsági hibával elbukik.

### Képmezők bejegyzésenkénti saját mappába (2026. 11. 13.)
- **A `tavak`, `blog`, `telepitesek` gyűjtemény mappánkénti szerkezetre váltott:** `src/content/<gyűjtemény>/<slug>.md` → `.../<slug>/index.md` (`telepitesek`-nél `.yaml`), 13 fájl, `git mv`-vel (a git history megmaradt). `src/content.config.ts` loader-mintája `*/index.md`/`*/index.yaml`-re állt. **Forrásban ellenőrizve (Astro `getContentEntryIdAndSlug`):** a záró `/index` levágásával az `id`/`slug` pontosan ugyanaz marad, mint a `<slug>.md`-ből – a reference-ek (`reference("tavak")`, Keystatic `relationship`) és minden hivatkozó kód változatlan.
- **Ok:** a Keystatic `fields.image` `directory` opciója nem sablonozható a bejegyzés slugja szerint – az egyetlen beépített, bejegyzésenkénti mechanizmus a mappánkénti gyűjtemény, ahol a `directory` elhagyásával a kép a bejegyzés saját adatfájljával azonos mappába kerül. Emiatt a kép a `src/content/<gyűjtemény>/<slug>/` alá kerül, nem a `src/assets/`-be (az átadó-doksi szó szerinti példájától eltérően – ott is frissítve, indoklással). A `keystatic.config.tsx`-ben a 4 érintett képmezőről (`tavak.fotok`, `blog.borito`, `blog.galeria[].kep`, `telepitesek.foto`) lekerült az explicit `directory`.
- **Mellékesen javítva:** a `telepitesek` önálló, csak-fájlnévhez-való `slug` mezője átnevezve `azonosito`-ra – az Astro content-loader a nyers frontmatterben külön figyeli a `slug` kulcsot, és ha nem üres, felülírta volna vele a mappanévből számolt azonosítót. Ma minden fájlban üres volt, tehát még nem okozott gondot, de a mappánkénti átállással egy menetben javítva.
- **Ellenőrizve:** a homepage változatlanul megjeleníti a tartalmat (`800 kg ponty · Új-tó` stb.); `astro check` 0 hiba; egy ideiglenes teszt-oldallal és egy teszt-képpel (mindkettő törölve a commit előtt) megerősítve, hogy a `src/content/blog/<slug>/teszt-kep.jpg` az `astro:assets`-szel helyesen felismerhető és optimalizálható épp úgy, mint korábban a `src/assets` alatt – a build `_astro/teszt-kep….webp`-t generált belőle.
- **Képkicsinyítő Action:** a `resize-images.yml` `paths` szűrője és a `git diff` útvonalai kiegészültek a `src/content/**/*.jpg|png|webp` mintákkal (ugyanaz a logika, csak több helyen figyel).
- **Külön talált hiba – megoldva (2026. 11. 15., lásd lent):** a `/keystatic` admin helyi fejlesztéskor (`astro dev`) a Cloudflare-adapter (2. kör) óta minden gyűjtemény-API-hívásnál („Unable to load collection”) `exports is not defined` hibával elszállt. Nem a mappánkénti átállás okozta.

### Helyi Keystatic javítva (2026. 11. 15.): Cloudflare-adapter csak buildkor
- **Ok (forrásban végigkövetve):** az adapter dev-módja a kéréseket `workerd`-ben futtatja; a Keystatic `injectRoute`-tal felvett `/api/keystatic` útvonala nincs a dev `pageMap`-ben, ezért az Astro nyers, Vite nélküli `import()`-ra esik vissza, ami a `micromark` által behúzott CJS `debug` csomagon elhasal. Vite-beállítással (`optimizeDeps`, `ssr.noExternal`, alias, `nodejs_compat`) nem javítható; verziót nem frissítettünk.
- **Javítás – `astro.config.mjs`:** az adapter csak akkor kapcsol be, ha az Astro-parancs nem `dev` (`process.argv` első nem kapcsoló argumentuma; az `astro dev --background` gyerekfolyamata is `dev`-vel indul). `astro dev` alatt adapter nélkül, Node-ban fut a Keystatic helyi API-ja – ahogy a 2. kör előtt. Build/preview/check alatt változatlan.
- **Ellenőrizve:**
    - `astro build` kimenete a javítás előtti buildével **azonos** (77 fájl SHA-256 kivonata és a `dist/server/wrangler.json` is egyezik; a `/versenyek/*.ics` fájlok a `DTSTAMP` sor nélkül, az `entry.mjs` az Astro buildenként véletlen `"key"` értéke nélkül hasonlítva – ez két változatlan build között is eltér).
    - `astro preview` (workerd): főoldal 200, `/keystatic` → „Log in with Keystatic Cloud”, `/api/keystatic/tree` 404 (felhő mód), mint eddig.
    - `astro dev --background`: mind a 6 gyűjtemény (Tavak 3, Telepítések 5, Versenyek 7, Blog 5, GYIK 5, Oldalak 3) és mindkét singleton betölt; egy blogbejegyzés és egy telepítés mentése a fájlba írt (`git diff`), majd visszaállítva. A Keystatic mentéskor a saját formátumára normalizálja a fájlt (idézőjelek, `galeria: []`, `azonosito: ''`, kibontott `tetelek`) – a séma ezeket kezeli, Cloud-mentésnél is így lesz.
    - `astro check` 0 hiba; főoldal 375 és 1440 px-en hibátlan (nincs vízszintes görgetés, nincs konzolhiba) – vizuálisan semmi nem változott.
### Admin-logó csere (2026. 11. 15.)
- `keystatic.config.tsx` › `BcmJel`: a régi tömör jel helyett a `01_logo/Vector.svg` (sugarak + hal), beágyazva, `viewBox 0 0 197 160`, 24 × 19,5 px, `currentColor` (a fájl fix `#1E2421`-e helyett, hogy a sötét témában is látsszon). Ellenőrizve `/keystatic`-on világos és sötét témában; `astro check` 0 hiba.

## Lezárás előtt: javítások (Norman, 2026. 11. 10–11.)
Az 1–18. pont kész (lásd fent).

*(Nincs nyitott pont.)*

### További javítások (Norman, 2026. 11. 13.)
A 19–24. pont kész (lásd fent: „Javítások 19–21”, „Javítások 22–23”, „Javítás 24 és hero poster”). Norman teendője: a `public/` helykitöltő ikonjainak cseréje a végleges fájlokra, ugyanezekkel a nevekkel.

19. **Gyors infó, Napijegy: még egy kártyalogó-helykitöltő** (7 → 8; `GyorsInfo.astro`, `length: 7` → 8). Mobilon is férjen ki, vagy törjön szabályosan.
20. **Nav – Blog lenyíló szélessége = a Blog menüpont szélessége** (a menüpont rácscellájának szélessége). Ami nem fér ki, törjön új sorba. A Kapcsolat lenyíló maradjon, ahogy van, hacsak nem egyszerűbb ugyanazt a szabályt alkalmazni rá is (ezt jelezd).
21. **Szállás görgető: a balra kigörgetett fotókat ne vágja le a szülő elem** – a sáv a bal oldalon is fusson ki a viewport széléig, ahogy jobbra. A görgetés kezdőpozíciója és a snap maradjon a rácshoz igazítva (`scroll-padding-inline-start` a `--site-margin`-nal / a tartalom bal szélével), a gombok és az egérhúzás (18.) működjön tovább.
22. **Mobil (Chrome és Safari): layout shift a nav menü nyitásakor és zárásakor.** Norman képernyőfelvétele (iPhone, Safari, 2026. 11. 13.) alapján:
    - **Minden nyitásnál és zárásnál 1–2 képkockányi ugrás:** a menü mögötti oldaltartalom (hero videó, címsor) 10–45 px-et felfelé, majd zárásnál lefelé ugrik, utána visszaáll. Az oldal tetején és görgetett állapotban is előfordul.
    - **Görgetett állapotban nyitáskor a nav maga is elmozdul** (a BCM logó és a „Bezárás” pár px-et feljebb kerül egy pillanatra, majd visszaáll).
    - **Valószínű ok:** nyitáskor a nav (vagy a fejléc tartója) kikerül a dokumentum folyásából (`position: fixed`), ezért alatta a tartalom felcsúszik a helyére; záráskor visszakerül, és a tartalom visszaugrik. Ehhez jöhet még a görgetés letiltása (`overflow: hidden` a `html`/`body`-n), ami iOS Safariban elmozdíthatja a görgetési pozíciót.
    - **Javítás iránya:** a nav helye a folyásban nyitott menünél is maradjon meg (a fejléc tartója tartsa a magasságát, csak a menülap legyen `position: fixed; inset: 0`), és a menü nyitása ne változtasson a háttér görgetési pozícióján (ha kell görgetésgátlás, a menülap kapjon `overscroll-behavior: contain`-t, a body-t ne pozicionáld át).
    - **Elvárt:** nyitáskor és záráskor semmi nem mozdul el a háttérben; a nav és az info-sor pontosan ott marad, ahol nyitás előtt volt. Ellenőrizni képkockánként (rögzítés vagy lassított animáció), 375 px-en, az oldal tetején és görgetve is.
23. **GYIK modal bezárásakor a képernyő tetején halványan látszik a bezáródó ablak** (mobil, a felvételen Safariban egyértelmű: a kérdés, a válasz és a „Bezárás” a képernyő tetején, a Gyors infó cellái fölött halványul el). Ok: zárás közben a `<dialog>` kikerül a top layerből (a Safari nem támogatja az `overlay` átmenetet), elveszti a `:modal` UA-pozicionálását, és a halványulás az alapértelmezett, oldal tetejére eső helyén fut le. Javítás: a dialógus pozíciója ne a UA `:modal` stílusán múljon (saját `position: fixed`, `inset-inline: 0`, `inset-block-end: 0` mobilon, középen desktopon), vagy ahol az `overlay` átmenet nem támogatott, a zárás animáció nélkül történjen (`@supports`). Nyitáskor maradjon az animáció (a felvételen a nyitás rendben van).
24. **Favicon, Apple touch ikon, manifest.** A `public/`-ban **helykitöltők** vannak (szürke négyzetek, 2026. 11. 13.); a végleges fájlokat Norman cseréli ugyanezekre a nevekre. A Lumos alapértelmezett `favicon.svg`-je törölve.
    - `favicon-light.svg`, `favicon-dark.svg` – világos és sötét böngészőtémához;
    - `favicon.ico` (16 + 32 px) – tartalék (Safari, régebbi böngészők);
    - `apple-touch-icon.png` (180 × 180, átlátszóság nélkül);
    - `icon-192.png`, `icon-512.png` + `site.webmanifest` (Android kezdőképernyő).
    **Claude Code feladata** a `BaseHead.astro` `<link>` sorainak átírása (a mostani `/favicon.svg` hivatkozás 404-re fut):
    ```html
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link rel="icon" type="image/svg+xml" href="/favicon-light.svg" media="(prefers-color-scheme: light)" />
    <link rel="icon" type="image/svg+xml" href="/favicon-dark.svg" media="(prefers-color-scheme: dark)" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    ```
    Ellenőrizni Chrome-ban világos és sötét rendszertémával (a fülön váltson a favicon), és hogy egyik fájl sem ad 404-et.

## Hátra (a javítások után)
- ~~`noindex` a workers.dev előnézetre~~ – kész (2026. 11. 15., lásd „Árak oldal · 0. kör”).
- Tartalmi ellentmondás: kiemelt szám 30 ha, a három tó összege 28,4 ha.
- Facebook-link: valódi oldal URL-je.
- 768 / 1024 px ellenőrzés, billentyűzetes bejárás, `prefers-reduced-motion`.
- A Lumos skillek közül a `lumos-import-figma` csak útmutatóként volt használva (a `convert.mjs` nem futott); a `lumos-audit-props` még nem futott.
- **Hero videó:** tömörítve (2026. 11. 13.): `public/video/bcm_hero.mp4` 23,8 MiB → 6,1 MiB (H.264, 1920 × 1080, ~2,3 Mbit/s, hang nélkül, `faststart`). Állókép kész: `public/video/bcm_hero.jpg` (első kocka). Poster bekötve (2026. 11. 15., lásd „Javítás 24 és hero poster”).
- Kártyalogók, térképkép, fotók.
- Nem megtervezett: Blog lenyíló, megamenü 6. pont (Alapszabály) – Figmában.
