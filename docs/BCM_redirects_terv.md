# BCM – `_redirects` terv (5. kör) – 2026. 11. 19.

Forrás: a régi oldal sitemapja (`https://www.kovacshidaitavak.hu/sitemap.xml`, 58 URL; letöltve 2026. 11. 19.). Ellenőrizve, hogy teljes: a főoldal minden belső linkje benne van, a valószínű további utak (`/szallas`, `/tavak`, `/versenyek`, `/egyesulet`, `/impresszum`, `/adatvedelem`, `/gyik` …) a régi oldalon 404-et adnak; a `?page=2` csak lista-lapozás (a `_redirects` a lekérdezést figyelmen kívül hagyja). A párosításhoz minden régi hír és album címét és nyitó szövegét elolvastam.

Jelölés: **✓** biztos · **[?]** valószínű, Norman ellenőrzi · **javaslat** nincs egyértelmű új oldal, döntés kell.
Minden sor 301. A cél mindig a végső URL (nincs lánc). A blogcélok csak a régi hírek / albumok átköltöztetése után léteznek (ma 5 mintabejegyzés van) – lásd „Sorrend”.

## 1. Oldalak – azonos útvonal, nem kell szabály (7)
| Régi | Új | |
|---|---|---|
| `/` | `/` | ✓ azonos |
| `/alapszabaly` | `/alapszabaly` | ✓ azonos |
| `/arak` | `/arak` | ✓ azonos |
| `/hazirend` | `/hazirend` | ✓ azonos |
| `/horgaszrend` | `/horgaszrend` | ✓ azonos |
| `/kapcsolat` | `/kapcsolat` | ✓ azonos |
| `/telepitesek` | `/telepitesek` | ✓ azonos |

## 2. Listaoldalak (2)
| Régi | Új | |
|---|---|---|
| `/hirek` | `/blog` | ✓ (webstratégia) |
| `/galeria` | `/blog/kategoria/galeria` | ✓ a galériás bejegyzések szűrt listája; a lapozás (`?page=`) is ide |

## 3. Hírek (27)
| Régi `/hirek/…` | Új | |
|---|---|---|
| `158-felhivas-csonaktulajdonosok-reszere` | `/blog/felhivas-csonaktulajdonosok-reszere` | ✓ azonos cím és szöveg, mint a számozatlan – egy bejegyzés lesz |
| `162-horgaszengedely-valtas-2022` | `/blog/horgaszengedely-valtas-2022` | ✓ a régi rendszer sorszáma elhagyva |
| `164-palyazati-felhivas-verseny-tamogatoi-program` | `/blog/palyazati-felhivas-verseny-tamogatoi-program` | ✓ sorszám elhagyva |
| `2-helyezes-az-ibcc-n` | `/blog/2-helyezes-az-ibcc-n` | ✓ a „2” a helyezés, nem sorszám – marad |
| `2022-juniusi-24-oras-verseny-eredmenyek` | `/blog/2022-juniusi-24-oras-verseny-eredmenyek` | ✓ |
| `2022-tavaszi-bojlis-barati-talalkozo` | `/blog/2022-tavaszi-bojlis-barati-talalkozo` | ✓ |
| `24-oras-a-kertaljan-ii-fordulo` | `/blog/24-oras-a-kertaljan-ii-fordulo` | ✓ |
| `bcm-he-team-kovacshida-a-2024-es-ibcc-n` | `/blog/bcm-he-team-kovacshida-a-2024-es-ibcc-n` | ✓ |
| `egyesuleti-horgaszverseny` | `/blog/egyesuleti-horgaszverseny` | ✓ a 2023-as verseny meghirdetése – külön bejegyzés |
| `egyesuleti-verseny` | `/blog/egyesuleti-verseny` | ✓ eredménybeszámoló |
| `egyesuletunket-kepviseltek-zalaszentmihalyban` | `/blog/egyesuletunket-kepviseltek-zalaszentmihalyban` | ✓ |
| `elso-okomenikus-hittan-horgasztabor-a-kovacshidai-horgasztavakon` | `/blog/elso-okomenikus-hittan-horgasztabor-a-kovacshidai-horgasztavakon` | ✓ |
| `feeder-bajnoksag-iii-fordulo` | `/blog/feeder-bajnoksag-iii-fordulo` | ✓ |
| `feeder-nyari-fordulo` | `/blog/feeder-nyari-fordulo` | ✓ |
| `felhivas-csonaktulajdonosok-reszere` | `/blog/felhivas-csonaktulajdonosok-reszere` | ✓ |
| `harcsafogo-barati-talalkozo-versenyeredmenyek` | `/blog/harcsafogo-barati-talalkozo-versenyeredmenyek` | ✓ |
| `horgaszrend-kiegeszites` | `/blog/horgaszrend-kiegeszites` | **javaslat:** bejegyzésként marad (dátumhoz kötött vezetőségi döntés). Ha a kiegészítés már benne van a CMS-beli Horgászrendben, akkor inkább `/horgaszrend` |
| `horgasztabor-2022-junius-20-24` | `/blog/horgasztabor-2022-junius-20-24` | ✓ meghirdetés (a beszámoló külön) |
| `horgasztabor-a-bcm-kovacshidai-tavakon` | `/blog/horgasztabor-a-bcm-kovacshidai-tavakon` | ✓ |
| `kozgyules-es-tisztujitas` | `/blog/kozgyules-es-tisztujitas` | ✓ |
| `one-night-12-oras-ejszakai-verseny-eredmenyek` | `/blog/one-night-12-oras-ejszakai-verseny-eredmenyek` | ✓ |
| `one-night-2023` | `/blog/one-night-2023` | ✓ |
| `oszi-pergetoverseny` | `/blog/oszi-pergetoverseny` | ✓ |
| `tavaszi-barati-bojlis-talalkozo` | `/blog/tavaszi-barati-bojlis-talalkozo` | ✓ a 2026-os – a hasonló slugú másiktól külön |
| `tavaszi-barati-bojlis-talalkozo-2024-eredmenyek` | `/blog/tavaszi-barati-bojlis-talalkozo-2024-eredmenyek` | ✓ |
| `tavaszi-bojlis-barati-talalkozo` | `/blog/tavaszi-bojlis-barati-talalkozo` | ✓ régebbi (esős, 3 db 15 kg feletti) – külön bejegyzés |
| `tibi-es-a-vizi-bajszos` | `/blog/tibi-es-a-vizi-bajszos` | ✓ |

## 4. Albumok (22)
A webstratégia szerint: a hírhez tartozó album a hír galériája lesz (cél: a hír `#galeria` szakasza, ez az id a bejegyzésoldalon már megvan); az önálló albumból azonos slugú „Galéria” kategóriás bejegyzés; a telepítési album a `/telepitesek`-re.

| Régi `/galeria/…` | Új | |
|---|---|---|
| `2022-es-egyesuleti-verseny` | `/blog/egyesuleti-verseny#galeria` | **[?]** az eredménybeszámolóhoz; a másik (`egyesuleti-horgaszverseny`) a 2023-as meghirdetés |
| `2022-es-feeder-nyari-fordulo` | `/blog/feeder-nyari-fordulo#galeria` | ✓ |
| `2022-es-feeder-oszi-fordulo` | `/blog/feeder-bajnoksag-iii-fordulo#galeria` | **[?]** az őszi forduló = a III. forduló? |
| `2022-tavaszi-bojlis-barati-talalkozo` | `/blog/2022-tavaszi-bojlis-barati-talalkozo#galeria` | ✓ azonos cím |
| `2022-tavaszi-fogasok` | `/blog/2022-tavaszi-fogasok` | ✓ önálló Galéria-bejegyzés |
| `24-oras-a-kertaljan-ii-fordulo` | `/blog/24-oras-a-kertaljan-ii-fordulo#galeria` | ✓ azonos cím |
| `24-oras-verseny-eredmenyek` | `/blog/2022-juniusi-24-oras-verseny-eredmenyek#galeria` | **[?]** a 2022-es Kertalja 24 órás; ha más évé, önálló bejegyzés |
| `amurok-archivum` | `/blog/amurok-archivum` | ✓ önálló |
| `elso-okomenikus-hittan-horgasztabor` | `/blog/elso-okomenikus-hittan-horgasztabor-a-kovacshidai-horgasztavakon#galeria` | ✓ |
| `harcsafogo-barati-talalkozo` | `/blog/harcsafogo-barati-talalkozo-versenyeredmenyek#galeria` | ✓ |
| `harcsak-archivum` | `/blog/harcsak-archivum` | ✓ önálló |
| `honlap-fotok` | `/tavak` | **javaslat:** a régi oldal saját illusztrációs fotói, hírértékük nincs – a helyük a tavak fotói között; ha mégis bejegyzés kell: `/blog/honlap-fotok` |
| `honlap-fotok-2` | `/tavak` | **javaslat:** mint fent (vagy összevonva az előzővel egy bejegyzésbe) |
| `horgasztabor-a-bcm-kovacshidai-tavakon` | `/blog/horgasztabor-a-bcm-kovacshidai-tavakon#galeria` | ✓ azonos cím |
| `one-night-2022` | `/blog/one-night-12-oras-ejszakai-verseny-eredmenyek#galeria` | **[?]** kizárással: a `one-night-2023` a 2023-as |
| `oszi-pergetoverseny` | `/blog/oszi-pergetoverseny#galeria` | ✓ azonos cím |
| `ponty-archivum-i` | `/blog/ponty-archivum-i` | ✓ önálló (**javaslat:** összevonható a II-vel `/blog/ponty-archivum`-ba, ha a galéria-limit engedi) |
| `ponty-archivum-ii` | `/blog/ponty-archivum-ii` | ✓ önálló (lásd fent) |
| `tavaszi-bojlis-barati-talalkozo` | `/blog/tavaszi-bojlis-barati-talalkozo#galeria` | ✓ azonos cím |
| `telepitesek-archivum` | `/telepitesek` | ✓ (webstratégia) |
| `vegyes-fotok` | `/blog/vegyes-fotok` | ✓ önálló |
| `vegyes-verseny-archivum` | `/blog/vegyes-verseny-archivum` | ✓ önálló |

## 5. Biztonsági háló (a fenti sorok után; az első egyező szabály nyer)
| Régi | Új | |
|---|---|---|
| `/hirek/*` | `/blog` | **javaslat** a v0.2 `/blog/:splat` helyett: minden ismert régi URL-nek saját sora van, egy ismeretlen slug `:splat`-tal 301 után 404-re futna |
| `/galeria/*` | `/blog/kategoria/galeria` | ugyanígy |

## Megvalósítás (javaslat)
- **Forrás:** a blog `regiUrl` mezője **listává** válik (`regiUrlek`, Keystatic tömb), mert egy bejegyzéshez több régi URL tartozhat (hír + album, a `158-…` duplikátum). Albumnál a `#galeria` a generáláskor kerül a célra (ha a régi URL `/galeria/…` és a bejegyzés nem önálló galéria). A nem-blog sorok (listaoldalak, `telepitesek-archivum`, `honlap-fotok`, biztonsági háló) kódbeli listában (`src/utils/atiranyitasok.ts`).
- **Generálás:** Astro integráció, `astro:build:done`: a `dist/client/_redirects` a kódbeli lista + a blog frontmatterek `regiUrlek`-jei (Node, új csomag nélkül). Ugyanaz a tiszta függvény állítja össze, mint amit a teszt ellenőriz.
- **Ellenőrzés (`npm test` + szkript):** minden régi URL (a sitemapból, a repóba mentve) pontosan egy szabállyal egyezik; a cél egy buildelt oldal (200) – nincs lánc, nincs hurok, nincs 404; a `_redirects` sorszáma a Cloudflare-korlát alatt. Helyben a buildelt workerrel (`wrangler dev`, mint a `_headers`-nél): 301 + `Location`, a `#galeria` megmarad.
- **Sorrend:** a `_redirects` csak a régi hírek és albumok átköltöztetése után élesíthető (ma a blogban 5 mintabejegyzés van, a célok nagy része nem létezik). Javaslat: 5a – generátor, lista, teszt (a hiányzó célokat a teszt figyelmeztetésként listázza); 5b – az átköltöztetés után a figyelmeztetés hibává válik.

## Nyitott pontok Normannak
1. A négy **[?]** párosítás (2022-es egyesületi verseny, feeder őszi forduló, 24 órás verseny eredmények, One Night 2022).
2. **Javaslatok:** `horgaszrend-kiegeszites` (bejegyzés vagy `/horgaszrend`), `honlap-fotok` és `-2` (`/tavak` vagy bejegyzés), ponty-archívum összevonása.
3. **Apex → www:** a `_redirects` csak útvonalat lát, hostot nem – a `kovacshidaitavak.hu` → `www.` 301 Cloudflare-szabály (Redirect Rule) a domainen, élesítéskor. A kanonikus: `www` (`SITE_URL`).
4. A régi hírek / albumok átköltöztetése (szöveg, képek) – melyik kör, ki végzi.
