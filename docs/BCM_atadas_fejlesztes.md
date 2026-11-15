# BCM Kovácshida – Átadás: fejlesztés (kovacshidaitavak.hu) – v0.1, 2026. 11. 07.

*Élő dokumentum: a webdesign közben bővül. Kapcsolódó: docs/BCM_webstrategia.md (sitemap, tartalommodell, átirányítások, vizuális döntések), docs/BCM_atadas_webdesign.md, docs/BCM_markaplatform.md.*

## Stack (döntés: Norman, 2026. 11. 07.)
| Elem | Választás |
|---|---|
| Keretrendszer | **Astro** (7.4.x) |
| CSS / komponensek | **Lumos for Astro 1.0.2** (MIT, a projektbe másolva) – lumosframework.com/docs |
| Vizuális szerkesztés | **Stacki** (ugyanattól a szerzőtől, mint a Lumos; a projekt fájljait írja) |
| Egyedi kód | VS Code + Claude Code |
| Verziókezelés / hosting | GitHub + Cloudflare (Pages) |
| CMS | **Keystatic**, Cloud módban (git-alapú; admin a `/keystatic` útvonalon, belépés Keystatic Cloud-fiókkal, GitHub-fiók nélkül; döntés 2026. 11. 13. – a Sveltiát váltja) |
| Fejleszt és frissít | Norman |

**Projektmappa:** `G:\code\kovacshidaitavak` – Lumos-scaffold (2026-11-07). Konvenciók: `LUMOS.md`, `AGENTS.md`; skillek: `.agents/skills/` (Claude Code: `.claude/skills/` symlinkek).

## Miért Lumos és nem Mast (2026. 11. 07.)
- **Lumos:** stabil 1.0.x, saját Astro-dokumentáció, Stacki-integráció („Start from Lumos”), beépített akadálymentesség és csökkentett mozgás, Figma styleguide, agent skillek.
- **Mast (mast-astro):** klasszikus 12 hasábos `row` / `col` rács (svájci logikához közelebb), de az Astro-változat béta, egy fejlesztő, a fő dokumentáció a Webflow-változatról szól.
- Kockázat: a Lumos / Stacki szerzője (Timothy Ricks) 2026 szeptemberében a Webflow-hoz csatlakozott; a fejlesztés azóta is aktív. MIT-licenc, a kód nálunk van – nincs bezártság.

## A rácsteszt tanulságai (`src/pages/test.astro`, 2026. 11. 07.)
Mérve a böngészőben, 1280 és 375 px-en; a teszt tokenjei csak a tesztoldalon élnek.

**Működik**
- Archivo (400 / 500 / 600) betöltés, erdőzöld szögletes gombok, tört fehér háttér, φ-skála fluid tokenekkel.
- 12 hasábos `Grid`, 3 hasábos képrács (4:5), `ContentWrapper variant="breakout"` = kifutó hero-kép.
- Nincs konzolhiba, nincs vízszintes görgetés mobilon.

**Fejlesztéskor megoldandó**
1. **Hasábfoglalás hiányzik.** A Lumos `Grid` csak egyenlő hasábokat ad; nincs `span` / `start`. A svájci, aszimmetrikus rácshoz reszponzív segédosztályok kellenek a `utilities.css`-be (pl. `col-span-4`, `col-start-6`, töréspontonként), mobilon alapból teljes szélesség. Az inline `grid-column` mobilon szétesik (a címke ~50 px-es csíkba szorul) – ezt mértük.
2. **Gomb sarka:** a `Button.astro` fix `border-radius: 0.5em`-et ír, nem tokent → a komponensben javítani (token: 0).
3. **Képhelykitöltő:** a `Card` és az `Img` valódi képfájlt vár → semleges helykitöltő kép a `src/assets`-be, vagy kis helykitöltő komponens; a fotózás után csak a forrás cserélődik.
4. **Hero-igazítás:** a `breakout` szövegoszlopa 7 px-szel beljebb kezdődik, mint a rács (1280 px-en 36 vs. 43) → a rácshoz igazítani.
5. **Alapbeállítások:** `consts.ts` (SITE_NAME, SITE_DESCRIPTION, SITE_URL = https://www.kovacshidaitavak.hu, SITE_LOCALE = hu-HU), `BaseLayout` `lang="hu"`, Inter → Archivo az Astro fonts API-ban (Google vagy a csomag `05_betuk` fájljai), Lumos logó a Navban / Footerben → BCM.

## Tokenek (a tesztből, véglegesen `src/styles/base.css`)
A `lumos-import-figma` skill elhelyezési szabályai szerint (`:root` sorrend; a színeket minden theme-blokkban).

| Token | Érték | Megjegyzés |
|---|---|---|
| `--light-300` (háttér) | #F2EFE6 tört fehér | |
| `--light-200` (háttér 2) | #E9E5DA | **feltételezés**, nem palettaszín |
| `--light-100` | #FFFFFF | |
| `--dark-900` (szöveg) | #1E2421 grafit | |
| `--dark-800` | #1D4A2B erdőzöld | |
| `--dark-700` | #63725F hajnalzöld | |
| `--brand-500` / `--brand-text` | #1D4A2B / #F2EFE6 | gomb: erdőzöld, tört fehér szöveg |
| `--primary-family` | Archivo | Syne a weben nincs (csak logó) |
| címsúly | 600 (SemiBold) | Lumos alap: 500 |
| `--letter-spacing-tight` | −0,02em | **feltételezés** (Lumos: −0,03em) |
| `--radius-*` | 0 | minden szögletes |
| display | 53 → 110 | min → max px, 320 → 1440 viewport |
| h1 · h2 · h3 | 42 → 68 · 33 → 53 · 26 → 42 | φ-skála |
| h4 · h5 · h6 | 20 → 26 · 16 → 20 · 16 | |
| text large · main · small | 20 · 16 · 13 | a 13 **feltételezés** (φ lefelé fél-lépés) |
| `--section-space-small` · `-medium` · `-large` | 42 → 68 · 68 → 110 · 110 → 177 | ritmus (2026. 11. 07.); a tesztben a medium még 68 → 177 volt |
| `--space-1` … `--space-8` | 4→6 · 6→10 · 10→16 · 16→20 · 20→26 · 26→33 · 33→42 · 42→68 | φ-lépések |
| `--site-margin` | 20 → 68 | rács B változat (döntés 2026. 11. 07.) |
| `--site-gutter` | 16 → 26 | rács B változat |
| `--max-width-main` | 1440 (90rem) | Lumos alap, marad |

**Tipográfia (2026. 11. 07.)**
- `--line-height-*`: display 1,0 · h1–h3 1,1 · h4–h6 1,25 · `text-large` 1,4 · `text-main` / `text-small` 1,5.
- Sorhossz: `maxWidth` (ch) – szöveg ~65, bevezető ~45, cím ~20.
- Súlyok: címek 600, címke / gomb / menü 500, szöveg 400; dőlt nincs.
- **`Eyebrow`: a `.eyebrow_marker` (függőleges vonal) elhagyva** → variáns vagy a default módosítása; címke 13 px, 500, `text-transform: uppercase`, `letter-spacing: 0.05em`.
- Árlista / nyitvatartás: `font-variant-numeric: tabular-nums` – ellenőrizni, hogy az Archivo tartalmaz-e `tnum`-ot.
- Linkek: aláhúzás; hover: erdőzöld aláhúzás (`--link-border-hover: var(--brand-500)`).

**Szövegstílusok a Figmában ↔ tokenek (2026. 11. 08.)**
Figma-változógyűjtemény: „Web · Tipográfia” (`VariableCollectionId:788:273`), módok: Desktop (`788:0`) / Mobil (`788:1`). Változónevek = Lumos-tokennevek (`font-size/h1` → `--h1-font-size`); a Desktop érték = clamp max, a Mobil = clamp min. A 375 px-es frame-ek Mobil módban vannak, így ugyanaz a stílus mindkét méreten helyes. Minden web-frame szövege ezekre a stílusokra van kötve (369 szövegréteg, 2026. 11. 08.).

| Figma-stílus | Token (méret) | px mobil → desktop | Súly | Sortáv | Betűköz | Egyéb |
|---|---|---|---|---|---|---|
| Web/Display (h0) | `display` | 53 → 110 | 600 | 1,0 | −2% | |
| Web/H1 | `h1` | 42 → 68 | 600 | 1,1 | −2% | |
| Web/H2 | `h2` | 33 → 53 | 600 | 1,1 | −2% | |
| Web/H3 | `h3` | 26 → 42 | 600 | 1,1 | −2% | |
| Web/H4 | `h4` | 20 → 26 | 600 | 1,25 | −1% | |
| Web/H5 | `h5` | 16 → 20 | 600 | 1,25 | 0 | |
| Web/H6 | `h6` | 16 | 600 | 1,25 | 0 | |
| Web/Bevezető | `text-large` | 20 | 400 | 1,4 | 0 | |
| Web/Szöveg | `text-main` | 16 | 400 | 1,5 | 0 | |
| Web/Felirat (UI: gomb, menü, táblázatcella) | `text-main` | 16 | 500 | 1,25 | 0 | |
| Web/Link | `text-main` | 16 | 500 | 1,25 | 0 | aláhúzott |
| Web/Kis szöveg | `text-small` | 13 | 400 | 1,5 | 0 | |
| Web/Címke (eyebrow) | `text-small` | 13 | 500 | 1,4 | +5% | verzál |
| Web/Címke link | `text-small` | 13 | 500 | 1,4 | +5% | verzál, aláhúzott |
| Web/Szám XL | **új:** `number-xl` | 110 → 177 | 600 | 0,85 | −4% | csak nagy számokhoz (versenynap, évszám) |

- A `number-xl` nincs a Lumosban → saját token a `base.css`-ben: `--number-xl-font-size: clamp(6.875rem, …, 11.0625rem)`, ugyanazzal a fluid képlettel, mint a többi.
- A Felirat / Link / Címke nem saját méret-token, hanem a `text-main` / `text-small` + súly/betűköz kombinációja → CSS-ben osztály (`.u-text-ui`, `.u-eyebrow`) vagy az `Eyebrow` komponens.
- Mobilon a 26 px-es nagy dátumszám (napszám a listában) H3, desktopon a 42 px-es H3 – azonos stílus, más mód.

**Színek, felületek, gombok (2026. 11. 07.)**
- Témák: `:root` / `.theme-light` = tört fehér alap; váltó felület (`--background-3` vagy új világos téma) = fehér; `.theme-brand` = erdőzöld felület (több szekció is lehet – az „oldalanként egy” szabály elengedve, 2026. 11. 09.) és **erdőzöld lábléc**; `.theme-dark` = grafit (egyelőre nincs kijelölt használat).
- `--text-2`: `color-mix(in lab, currentcolor 70%, transparent)` (Lumos: 60% → 4,05:1 tört fehéren, kevés).
- `--border`: grafit 20%.
- `--button-*`: háttér erdőzöld, szöveg tört fehér, hover háttér grafit. `--button-2-*`: keret grafit, hover kitöltés grafit + tört fehér szöveg. `.theme-brand` gombjai: tört fehér háttér, erdőzöld szöveg, hover fehér.
- Fókusz: 2 px erdőzöld (`.theme-brand`-ben tört fehér) – a Lumos `--focus-width` 0,125rem marad.
- Parti narancs (#E0702F): csak jelzés (címke, pötty); nem gomb, keret, fókusz, és nem szöveg tört fehér alapon (2,8:1).
- Nincs `box-shadow`, nincs lekerekítés.

**Fejléc és lábléc (2026. 11. 07.)**
- `Nav.astro`: logó = harmadlagos kompakt (BCM) SVG; magasság 88 px (`--nav-height: 5.5rem`); ragadós, alsó vonal statikus (nincs animáció); Horgászat lenyíló (`Dropdown`); jobbra kis elsődleges „Hívás” (`tel:`). Mobil: Hívás ikon + Menü, teljes képernyős menülap (h3 linkek, alul telefon + nyitvatartás a CMS-ből).
- Nincs mobil alsó sáv; helyette „Gyors infó” blokk (Árak, Útvonal, nyitvatartás) minden oldal alján a lábléc előtt – valószínűleg a `BaseLayout`-ba.
- `Footer.astro`: `.theme-brand` (erdőzöld); elsődleges lockup tört fehér; 4 + 3 oszlop; alsó sor: ©, adatvédelem, impresszum, tagline.

## Lumos-szabályok, amiket betartunk (LUMOS.md kivonat)
- Oldal a meglévő komponensekből: `Section` → `ContentWrapper` → `Eyebrow` / `Heading` / `Paragraph` / `ButtonWrapper`; hasábokhoz `Grid`.
- Saját komponens csak saját CSS vagy script miatt; tartalomblokk: `src/components/content/` (pl. `HeroMain`), szekció: `src/components/section/`.
- Könyvtári komponensre csak utility osztály kerül; új megjelenés = variáns. Az oldal nem tartalmaz CSS-t.
- Osztálynév: gyökér `_wrap`-re végződik, gyerekek a család nevével (`arlista_wrap`, `arlista_row`); szerep szerint, nem mechanizmus szerint.
- Nincs `px`: `rem`, szövegszélesség `ch`, betűhöz kötött `em`. Töréspontok a `Grid`-ből: 30 / 48 / 64rem.
- Skillek: `lumos-import-figma` (Figmából tokenek / oldal), `lumos-audit-props` (prop-sorrend), `lumos-scaling-graphic` (egyben skálázódó grafika), `lumos-upgrade-version`.

## A webdesign döntései, amik a fejlesztést érintik
- Svájci rács és tipográfia, minimalista visszafogottsággal, meleg fotókkal; világos alap, sok levegő.
- Fotó: kifutó és rácsba zárt is; képarány szakaszonként; helykitöltők a fotózásig.
- Syne, Hajnal, K4: a weben egyelőre nincs.
- **Animáció: csak a gombok és linkek színváltása** (Lumos `--hover-duration` 200 ms); nincs beúsztatás, nincs fejléc-animáció; `prefers-reduced-motion` esetén ez sem.
- Képek: szöveg nem kerül a fotóra; képaláírás 13 px, `--text-2`; nincs keret / árnyék / lekerekítés.
- Ikonok: a 19 szögletes ikon (`06_grafikai_elemek`) SVG-ként, `Icon` komponenssel, 26 / 42 px; csak információhordozó helyen.
- **Jubileum: 2. ütem** – a `/jubileum` oldal, a jubileumi sáv és a `tortenetek` gyűjtemény most nem épül.

## Átvett tételek a webstratégiából (részletek: docs/BCM_webstrategia.md)
- Sitemap v0.3 (Egyesület, GYIK, Kapcsolat ▾ kis lenyíló); Blog = Hírek + Galéria; `/jubileum` a 2. ütemben; nincs Carpteam-aloldal.
- `public/_redirects` (tervezet v0.2, 4 bizonytalan párosítás) · `trailingSlash: 'never'` · kanonikus domain: www.
- Tartalommodell (content collections): beállítások, árlista, tavak, oldalak, versenyek, blog (+ galéria), gyik (`/gyik` oldal + „kiemelt” kérdések a Gyors infóba), szemelyek (`/egyesulet`: vezetőség, halőr – portré, elérhetőség, hozzájárulás), történetek (2. ütem).
- Mérés: Cloudflare Web Analytics + eseménymérés (Umami / Plausible) a `tel:` / `mailto:` / útvonal kattintásokra.

## Dinamikus adatok statikus oldalon (2026. 11. 08.)
- Elv: csak egyszerű git-alapú CMS-sel, kézi adminisztráció nélkül megépíthető felületek. Állapotmező nincs; ami dátumból számolható, az számolódik.
- A statikus oldal csak építéskor ismeri a dátumot → a „ma”, „4 napja”, „még 23 nap”, következő / folyamatban / lezárt verseny, „Friss telepítés” hírsáv **kis böngészős scriptből** jön: a dátumok `data-` attribútumként (ISO) a HTML-ben, a script csak összehasonlít és szöveget cserél; JS nélkül a dátum látszik (progresszív javítás). Alternatíva / kiegészítés: napi automatikus újraépítés (Cloudflare Pages deploy hook + ütemezett GitHub Action).
- **.ics:** versenyenként statikus végpont (`src/pages/versenyek/[slug].ics.ts`, építéskor generálva) → „+ Naptárba” link. A 2. ütemes versenyoldal nélkül is működik (slug a CMS-ből).
- **Nyitvatartás-jelzés:** „Ma nyitva · 07.00–18.00” + narancs négyzet, az aktuális szezonból (`beallitasok` › nyitvatartás); a nyitva/zárva állapot megjelenítése még nyitott (webstratégia).
- Telepítések: összes kg, darab (kg / átlagsúly, 10-re kerekítve), „Idén eddig” – építéskor számolva; az eltelt napok a scriptből.

## Keystatic beépítése (terv, 2026. 11. 13.)
*Döntés és indok: docs/BCM_webstrategia.md, „CMS”. Ez a szakasz a megvalósítás lépései. A Keystatic bekötése önálló kör a Claude Code-ban, a főoldali javítások után; a csomagok telepítését ez a terv jóváhagyja (CLAUDE.md).*

### Kötelező szabályok
1. **Markdown** a hosszú szövegeknél (`.md` + frontmatter), nem Markdoc (`.mdoc`); minden más YAML / JSON.
2. **Képek a repóban**, bejegyzésenként külön mappában; Keystatic Cloud Images nem.
3. **A Keystatic-séma és a `content.config.ts` ugyanazokat a fájlokat és mezőneveket írja/olvassa** – a Keystatic csak szerkesztőfelület, az oldal továbbra is az Astro content collectionsből épül.
4. A mezők **címkéi magyarul**, a titkár nyelvén (ezt látja nap mint nap): pl. „Jegy neve”, „Ár (Ft)”, „Feltételek”.

### Előkészítés (Norman)
- Keystatic Cloud-fiók, csapat (pl. `bcm`) és projekt, a `normanpal/kovacshidaitavak` repóhoz kötve (a Keystatic GitHub-appja telepítve a repóra).
- A titkár meghívása a csapatba (ingyenes csomag: max. 3 fő).
- **Kész (2026. 11. 13.):** Keystatic Cloud projekt **`bcm-kovacshida/kovacshidaitavak`**, a `normanpal/kovacshidaitavak` repóhoz kötve, helyi fejlesztés engedélyezve. Project URL-ek: `https://www.kovacshidaitavak.hu` (elsődleges) és `https://kovacshidaitavak.norman-pal0320.workers.dev` (előnézet).

### Telepítés
- Csomagok: `@keystatic/core`, `@keystatic/astro`, `@astrojs/react` (az admin felülete React), `@astrojs/cloudflare` (adapter). `@astrojs/markdoc` csak akkor, ha a `.md` mentés Markdoc-integráció nélkül nem megy – **ellenőrizni**.
- `astro.config`: `output: "static"` marad, `adapter: cloudflare()`, `integrations: [react(), keystatic()]`. Minden oldal előre renderelt; csak a `/keystatic` és az `/api/keystatic` fut szerveroldalon (Workers). A Cloudflare-telepítés emiatt statikus assetekről Worker + assetekre vált – a `wrangler` beállítást ehhez igazítani, és ellenőrizni, kell-e KV / sessions-binding.
- `keystatic.config.ts`: fejlesztéskor `storage: { kind: "local" }`, élesen `{ kind: "cloud" }` + `cloud: { project: "bcm-kovacshida/kovacshidaitavak" }`. Márka az admin felületen: név „BCM Kovácshida”, jel: a BCM tömör jel.
- A `/keystatic` útvonal `noindex`, és ne kerüljön a sitemapbe.

### Séma: gyűjtemények → Keystatic
| Astro gyűjtemény | Keystatic | Formátum, megjegyzés |
|---|---|---|
| `beallitasok` (`altalanos.json`) | singleton „Általános beállítások” | JSON. Telefon, e-mail, cím, adószám, fizetés, közösségi linkek, **nyitvatartás szezonokkal** (név, kezdet `HH-NN`, vég `HH-NN`, nyit, zár). Új mezők: `tagfelveteliDij`, `kulsosSor`, `arakFrissitve` (dátum – vagy automatikusan az `arlista` utolsó módosításából). |
| `arlista` | collection „Árak” | JSON, egy fájl = egy ár. Mezők: docs/BCM_arak_oldal.md („Tartalommodell”). Kategória választóval; az engedélyek végösszege számolt. |
| `tavak` | collection „Tavak” | JSON / YAML + leírás. |
| `telepitesek` | collection „Telepítések” | JSON / YAML: dátum, tó (hivatkozás), tételek (halfaj, kg). |
| `versenyek` | collection „Versenyek” | JSON / YAML: név, kezdet, vég, tó, nevezés; beszámoló = hivatkozás a blogbejegyzésre. |
| `blog` | collection „Blog” | **`.md`** (Markdown-mező `.md` kiterjesztéssel – a pontos Keystatic-beállítást ellenőrizni), kategória (Hír / Telepítés / Verseny), borítókép + galéria a bejegyzés saját képmappájában. |
| `gyik` | collection „GYIK” | JSON / YAML: kérdés, válasz, kategória, „Kiemelt a főoldalon”, sorrend. Kiinduló lista: docs/BCM_gyik_gyujtes.md. |
| `oldalak` | collection „Oldalak” | `.md`: Horgászrend, Házirend, Alapszabály, Egyesület stb. szövege. |

### Képek
- `fields.image` a bejegyzés saját mappájába (`src/content/<gyűjtemény>/<slug>/`, nem `src/assets/`), relatív útvonallal, hogy az `astro:assets` optimalizálja. **Pontosítás (2026. 11. 13.):** a Keystatic `directory` opciója nem sablonozható a bejegyzés slugja szerint – az egyetlen beépített, bejegyzésenkénti mechanizmus az, hogy a mappánkénti (`"<gyűjtemény>/*/"` végű) gyűjteményben a kép a bejegyzés saját adatfájljával (`index.md`/`index.yaml`) azonos mappába kerül. Ezért a `tavak`, `blog`, `telepitesek` gyűjtemény mappánkénti szerkezetre váltott; a slugok nem változtak.
- **Feltöltéskori kicsinyítés:** GitHub Action a `src/assets/**` alá került új JPG/PNG/WebP képekre: max. 2400 px, ~80 % minőség (`sharp`), visszacommitolva. Ügyelni, hogy a visszacommit ne indítson végtelen ciklust (útvonal- és szerzőszűrő), és ne buildeljen kétszer feleslegesen.
- 1 GB repóméret fölött: galériaképek Cloudflare R2-re (később).

### Ellenőrzés
- Helyben: `astro dev`, `/keystatic`, minden gyűjteményben egy szerkesztés → a fájl a várt helyen és formátumban változik, a `content.config.ts` validálja, az oldal frissül.
- Élesben: belépés Keystatic Cloud-fiókkal (Norman és a titkár), mentés → commit a `main`-re → Cloudflare build → a változás megjelenik.
- A nyitvatartás szezonjainak átírása után a főoldal, a lábléc és az Árak oldal ugyanazt mutatja.

## Nyitott (fejlesztés)
- ~~CMS kiválasztása~~ – Keystatic Cloud (2026. 11. 13.; részletek és kötelező szabályok: docs/BCM_webstrategia.md, „CMS”). Ellenőrizni: a Stacki desktop / Studio helyi mód és a Keystatic ugyanazokat a gyűjteményfájlokat írják – a fájlformátum (Markdown + frontmatter / YAML / JSON) legyen közös.
- Keystatic bekötése: `@keystatic/astro` + `@astrojs/cloudflare` adapter; az oldal statikus marad (prerender), csak a `/keystatic` és `/api/keystatic` útvonal fut szerveroldalon (Workers). Ellenőrizni, kell-e ehhez KV vagy más tár Cloud módban.
- Képoptimalizálás feltöltéskor (a Keystatic nem kicsinyít): GitHub Action, ami a `src/content/**` alá került új JPG/PNG képeket max. 2400 px-re és ~80%-os minőségre (WebP vagy JPG) alakítja és visszacommitolja. Az Astro build közben a weboldalra a kisebb méreteket a `astro:assets` állítja elő.
- Eseménymérés eszköze.
- **Rendkívüli zárás** (ünnep, verseny, időjárás): most nincs rá mező, a szezonok évről évre ismétlődnek. Javaslat: `beallitasok` › `rendkivuliZaras` lista (dátumtól–dátumig, szöveg), amit a dátumscript a szezon elé helyez, és a hírsáv is megjelenít.
- ~~`test.astro` törlése vagy átalakítása rácsmintává.~~ – törölve (2026. 11. 15.).
