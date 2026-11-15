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

## Keystatic (Norman, 2026. 11. 13.)
**Előbb a CMS beépítése**, utána a 19–24. javítás. Terv és lépések: `docs/BCM_atadas_fejlesztes.md` › „Keystatic beépítése”. Projekt: `bcm-kovacshida/kovacshidaitavak` (Keystatic Cloud). Az `arlista` mezői: `docs/BCM_arak_oldal.md` › „Tartalommodell”. Az Árak oldal (`/arak`) megépítése külön kör, a Keystatic után.

**Ág:** a Keystatic munka a `keystatic` ágon fut (nem a `main`-en), a GitHubra push-olva; a `main` érintetlen marad, amíg a Cloud-kör (2. kör) le nem zárul.

### 1. kör – kész (2026. 11. 13.): telepítés, helyi mód, séma
- Csomagok: `@keystatic/core`, `@keystatic/astro`, `@astrojs/react`, `react`, `react-dom`. `astro.config.mjs`: `integrations: [..., react(), keystatic()]`; a Cloudflare-adapter és az `output` váltás a 2. körre marad (helyi `astro dev`-hez nem kell). `vite.optimizeDeps.include: ["react-dom/client"]` kellett, különben a Keystatic admin hidratálása hibára fut (lásd lent).
- `keystatic.config.tsx` a gyökérben, séma = a mostani `content.config.ts`. **Eltérés az átadó-doksitól:** az `arlista` ott collectionként szerepel („egy fájl = egy ár”), a kódban viszont egyetlen JSON egy `tetelek` tömbbel – a Keystatic ezt tükrözi (singleton); a fájlonkénti modell az Árak-körre marad.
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

## Lezárás előtt: javítások (Norman, 2026. 11. 10–11.)
Az 1–18. pont kész (lásd fent).

*(Nincs nyitott pont.)*

### További javítások (Norman, 2026. 11. 13.)
A 19–21. pont kész (lásd fent: „Javítások 19–21”); a 22–24. pont nyitott.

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
- `noindex` a workers.dev előnézetre (`X-Robots-Tag` vagy `robots.txt`); élesen nem.
- Tartalmi ellentmondás: kiemelt szám 30 ha, a három tó összege 28,4 ha.
- Facebook-link: valódi oldal URL-je.
- 768 / 1024 px ellenőrzés, billentyűzetes bejárás, `prefers-reduced-motion`.
- A Lumos skillek közül a `lumos-import-figma` csak útmutatóként volt használva (a `convert.mjs` nem futott); a `lumos-audit-props` még nem futott.
- **Hero videó:** tömörítve (2026. 11. 13.): `public/video/bcm_hero.mp4` 23,8 MiB → 6,1 MiB (H.264, 1920 × 1080, ~2,3 Mbit/s, hang nélkül, `faststart`). Állókép kész: `public/video/bcm_hero.jpg` (első kocka). **Claude Code:** a `HeroMain` kapjon `poster` propot, és az `index.astro` adja át: `poster="/video/bcm_hero.jpg"`; `prefers-reduced-motion` esetén az állókép látszik, a videó nem indul.
- Kártyalogók, térképkép, fotók.
- Nem megtervezett: Blog lenyíló, megamenü 6. pont (Alapszabály) – Figmában.
