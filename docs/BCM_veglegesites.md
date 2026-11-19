# BCM – Véglegesítés: minden tartalom a CMS-ből (Norman, 2026. 11. 18.)

**Cél:** a projekt kész állapotra kerül úgy, hogy a titkár és Norman **fejlesztő nélkül** tudjon minden tartalmat cserélni a Keystatic-ben: szövegeket, képeket, adatokat, **metaadatokat (title, description) és megosztási (OpenGraph) képeket** is. A kódban nem maradhat beégetett tartalom.

## 1. Alapelv: mi kerül a CMS-be, mi marad a kódban
- **CMS-be:** minden, amit egy látogató tartalomként olvas, és ami változhat: oldalfejlécek (címke, H1, bevezető), szakaszcímek és -bevezetők, számok és tények, képek és képaláírások, elérhetőségek, nyitvatartás, árak, szabályok, személyek, GYIK, jogi szövegek, **minden oldal metaadata és megosztási képe**.
- **Kódban marad:** a szerkezet és a felület szövegei, amik nem tartalmak – nav-menüpontok és -sorrend, gombfeliratok („Tovább →”, „Hívás”, „Mind a 12 fotó”), oszlopfejlécek („Dátum”, „Tó”), üres állapotok, akadálymentességi címkék, a kategória-listák (blog, GYIK) kulcsai és címkéi.
- **Számolt (sem CMS, sem kód):** minden, ami adatból következik (Σ terület, „Ma nyitva”, aktuális szezon, darabszámok, „N napja”, legutóbbi telepítés, versenyösszesítők) – ezek **sosem** íródnak be kézzel.
- Szürke helykitöltő élesben sehol: ha egy képmező üres, a kép helye elmarad (a 50. javítás szabálya).

## 2. Metaadat és megosztási kép (SEO)
- **Új singleton: „Webhely” (`webhely`)** – a webhely egészére:
  - webhely neve (a `<title>` utótagja, pl. „ · BCM Kovácshida”; az elválasztó „ · ” – Norman, 11. 18.),
  - alapértelmezett leírás (description),
  - **alapértelmezett megosztási kép** (OpenGraph / Twitter, 1200 × 630; ma `public/og-image.jpg` – ez kerül át a CMS-be),
  - közösségi linkek (Facebook, a `beallitasok`-ból ide vagy ott maradva – egy helyen),
  - opcionálisan: favicon / ikonok (ha a Keystatic-ben egyszerűen cserélhető; ha nem, marad a `public/`-ban, és a titkári útmutató leírja).
- **Oldalanként egy `seo` objektum** minden oldal-singletonban: `cim` (title, opcionális – üresen az oldal H1-e), `leiras` (description, opcionális – üresen a bevezető vagy az alapértelmezett), `kep` (megosztási kép, opcionális – üresen az alapértelmezett), `noindex` (ritkán kell).
- **Gyűjtemény-elemeknél automatikus**, felülírható: blogbejegyzés → cím, kivonat, `blogKep()`; tó → név, rövid leírás, első fotó; szabályzat → cím, leírás. Mindegyiknél ugyanaz az opcionális `seo` felülírás.
- A `Layout` / `BaseHead` csak ezekből dolgozik: nincs oldal, ahol a `title` / `description` a kódban áll (ma: `index`, `arak`, `telepitesek`, `szallas`, `404` – ezek átkerülnek).
- Kanonikus URL, `og:url`, `og:type`, `og:locale` (hu_HU), `twitter:card` automatikus; a sitemap és a robots.txt is.
- Javaslat: **LocalBusiness / SportsActivityLocation JSON-LD** a `beallitasok`-ból (név, cím, telefon, nyitvatartás szezononként, koordináta) – számolt, nem kézi.
- Keystatic-ben a súgó mondja meg: a megosztási kép 1200 × 630, a leírás kb. 150 karakter.

## 3. Oldal-singletonok (a beégetett fejlécek és szakaszszövegek helyett)
Minden oldalnak legyen egy singletonja a saját fejlécével, szakaszszövegeivel és `seo`-jával (**döntve, 11. 18.: oldalanként külön singleton, „Oldalak” csoport**; mezők: `docs/BCM_felmeres_beegetett.md` 6. pont). Érintett: Főoldal (hero, Gyors infó, Tavaink tények, Miért nálunk, CTA, Szállás-blokk, Szabályzatok-blokk, Blog-blokk, Támogatás), Árak, Telepítések, Versenyek, Szállás, Tavak, Blog (lista-fejléc), Kapcsolat, Egyesület, GYIK, Adatvédelem, Impresszum, 404.
- Előbb **felmérés**: listázd az összes beégetett tartalmat komponensenként (szöveg, szám, kép, URL, meta), és tegyél javaslatot, melyik melyik singletonba / mezőbe kerül. A felület szövegei (1. pont) maradnak.
- A Keystatic-ben a sorrend és a csoportosítás a titkár szemével: „Webhely”, „Beállítások” (elérhetőség, nyitvatartás), „Oldalak” (oldalanként), gyűjtemények.

## 4. Az új oldalak (a tervek szerint)
- `/tavak` – `docs/BCM_tavak_oldal.md` (Norman: rendben).
- `/kapcsolat`, `/egyesulet`, `/gyik` – `docs/BCM_kapcsolat_egyesulet_gyik.md`, Norman kiegészítéseivel (lent).
- `/adatvedelem`, `/impresszum`, 404 – `docs/BCM_adatvedelem_impresszum_404.md`, kiegészítéssel (lent).

### Norman kiegészítései (2026. 11. 18.)
- **Kapcsolat:** a 4 kiemelt kérdés ugyanaz, mint a főoldali Gyors infóban (a `gyik` „kiemelt” jelölője + sorrend, az első 4).
- **Egyesület – vezetőség:** 4 fő: Elnök, Alelnök, Titkár, Ifjúsági- és versenyfelelős. Mindenkinél: **pozíció, név, telefon, e-mail** (+ portré); bemutatkozás nincs. Figma `991:402` (desktop), `991:572` (mobil).
- **Egyesület – Halőr külön szakasz** a vezetőség után: „A parton ő a gazda.”, portré a vezetőségével azonos méretben (4:5, 1–3. hasáb), **az adatok a képtől jobbra** (5. hasábtól: pozíció, név, telefon, e-mail), alattuk egy mondat és „Halőr hívása” gomb; mobilon a vezetőség soraival azonos. Figma `1000:316` (desktop), `1000:337` (mobil). Adat: ugyanaz a `szemelyek` gyűjtemény, `csoport: vezetoseg | halor`.
- **`szemelyek` mezői:** pozíció, név, telefon, e-mail, portré, csoport, sorrend, hozzájárulás (csak az „igen” jelenik meg).
- **Egyesület – mérföldkövek CMS-lista** (év + egy mondat), év szerint rendezve. Tördelés: desktopon **6 egyforma hasáb soronként**; ha több elem van, a 7. új sorba kerül, saját felső vonallal (rács, `grid-template-columns: repeat(6, 1fr)`); ha kevesebb, a hasábok száma = az elemek száma (legfeljebb 6). Mobilon függőleges lista (év balra, mondat jobbra). Hosszú mondat a saját hasábján belül tördelődik.
- **GYIK:** teljesen CMS – kérdés, válasz (Markdown), kategória (választólista: Jegyek és fizetés · Éjszaka és szállás · Szabályok · Megközelítés · Egyéb), sorrend, kiemelt. Új kategória a kódban, a listában (egy sor).
- **Adatvédelem:** a teljes szöveg a CMS-ből (`oldalak`, Markdown), a módosítás dátumával.
- **Impresszum:** a CMS-ből; a „Szolgáltatók” blokk: **MediaCenter** – e-mail-tárhely, domain · **Cloudflare, Inc.** – tárhely, közzététel · **GitHub, Inc.** – forráskód, fejlesztés (cím, elérhetőség a CMS-ből). Figma `995:467` (desktop), `996:411` (mobil).

## 5. Ami még vár (állapotdoksi)
Javítások 50–51 (sürgős: feltöltött fotók, helykitöltők), 44–49, 36 (Keystatic magyarul), 37 (görgetők billentyűzettel), 40 (egy közös lightbox), 30–35 (Lumos-takarítás). ~~A Figma átigazítása a 41-es térközhöz~~ – ellenőrizve (2026. 11. 18.): a Figma mind a 33 oldalkeretén (főoldal, Árak, Szabályzat, Telepítések, Versenyek, megamenü, Szállás, Blog, Tavak, Kapcsolat, Egyesület, GYIK, Adatvédelem, Impresszum, 404; desktop és mobil) minden címke → cím pár látható rése ≥ a cím saját sorköze (1lh − 1cap), változtatás nem kellett. A Figma rései a kód minimumánál általában nagyobbak (pl. H2 előtt ~29 px a minimum ~22 helyett); a kód a közös szabállyal a minimumot adja.

## 6. Átadás a titkárnak
- `docs/BCM_titkari_utmutato.md`: belépés a Keystatic Cloudba; mit hol talál (Webhely, Beállítások, Oldalak, gyűjtemények); képek és megosztási kép cseréje; mentés („ha a Mentés gomb aktív, még nincs mentve”), mikor frissül az oldal; a tisztázandók listája (`BCM_tisztazando.md`).
- Meghívó a Keystatic Cloudba (Norman).

## Körök (Claude Code) – javasolt sorrend
1. **50–51** (fotók, helykitöltők) – sürgős. `BlogFo`, `TelepitesekFo` (a `foto` → a kapcsolt bejegyzés `blogKep()`-e → kép nélkül), `SzallasVendeghaz` (üres `fotok`: a galéria a „Mind a N fotó” linkkel együtt elmarad), közös képfókusz (51). – kész (`7f9e6f4`).
   - **Nav megamenü előnézet (Norman, 2026. 11. 18., Figma `951:281`):** a v2-ben van előnézeti kép (jobb hasáb, 417 × 308, alatta élő képaláírás) – **marad, új képmező nélkül**, a meglévő forrásokból: Jegyek és árak → az Árak oldal fotósávjának képe (4. kör, Árak-singleton) · Telepítések → a legutóbbi telepítés fotója (számolt, mint a `TelepitesekFo`-ban: `foto` → a kapcsolt bejegyzés `blogKep()`-e) · Tavak → a `tavakOldal` légifotója (Tavak kör). Ha nincs kép: az előnézet üres, **szürke doboz nélkül**, és a panel mérete nem ugrik (a képhely megtartja a 417 × 308-as arányát). A Szabályzatok sorhoz (Horgászrend, Házirend, Alapszabály) a Figmában nincs saját kép – rámutatáskor az előnézet nem vált. Építés: a 4. körben (Árak és Telepítések), a Tavak a Tavak körében egészül ki.
2. **Felmérés: beégetett tartalom és meta** (3. és 2. pont) – csak lista + javaslat, építés nélkül. – kész: `docs/BCM_felmeres_beegetett.md` (`ac40915`). **Norman döntései (2026. 11. 18., a felmérés 9. pontja):**
   - **Cím-elválasztó „ · ”** (pl. „Jegyek és árak · BCM Kovácshida”).
   - **Oldalanként külön singleton**, a Keystatic menüjében „Oldalak” csoportban (`ui.navigation`); a közös singleton elvetve. Az **Adatvédelem** és az **Impresszum** is külön singleton (nem az `oldalak` gyűjtemény); az Adatvédelem Markdown + módosítás dátuma + Nyomtatás, mint a szabályzatok.
   - **Kódban marad:** a nav szövegei (megamenü-bevezető, alcímek, előnézeti feliratok), a Tavaink tény-címkéi, a „Horgászat · Szabályzat” címke.
   - **`kulsosSor`** a `beallitasok`-ból az `arakOldal`-ba költözik (4. kör).
   - **Megosztási kép:** a közös 40%-os fókusszal vágva, 1200 × 630; fókuszpont-mező nincs.
   - **Blog `borito`:** a Keystatic-ben kötelező, a Zod-ban opcionális – szándékos, marad.
   - **`_redirects`:** külön kör a végén (8.), élesítés előtt kötelező.
3. **Webhely + SEO** (2. pont): singleton, `seo` objektumok, Layout/BaseHead, JSON-LD.
4. **Oldal-singletonok** a meglévő oldalakra (3. pont), oldalanként, szövegváltozás nélkül. Képmezők (Norman döntése, 2026. 11. 18., az 50. javításból):
   - **`FotoSav`** (Árak, Szállás, Telepítések, Versenyek – 7 helyen): kép + képaláírás mező az adott oldal singletonjában; üresen a sáv elmarad.
   - **`SzallasFo`** (főoldali görgető): új lista a szállás-singletonban (kép + felirat), **nem** a `vendeghaz.fotok`.
   - **`HeroMain`**: a videó és a poster cserélhető a főoldal-singletonban; a helykitöltő (videó nélkül) marad.
   - **Nav megamenü előnézet:** Jegyek és árak → az Árak fotósávjának képe, Telepítések → a legutóbbi telepítés fotója; üresen nincs szürke doboz, a panel nem ugrik (lásd az 1. kört).
   - **Bontás és döntések (Norman, 2026. 11. 18.):** négy rész, mindegyik után megállás – **4a** közös `fejlec` / `fotosav` + Árak + nav-előnézet · **4b** Szállás · **4c** Telepítések, Versenyek, Blog, szabályzatok (`lezaras`) · **4d** Főoldal + lábléc. A 404 az 5. körbe kerül (új terv).
     - **Árak nav-előnézet:** az Árak **első** fotósávja (halőrház, napijegyváltás) – a Figma is ezt mutatja.
     - **4d – a főoldal H1-e nem a szlogen** (webstratégia): a H1 a kulcsszavas mondat marad („Napijegyes horgásztavak és szállás Kovácshidán.”), kisebb címként → `fooldal.hero.h1` saját mező a mai szöveggel. A nagy display-sor a szlogen („Komoly horgászat. Valódi vizek.”), **nem H1** → `webhely.szlogen`; a lábléc szlogenje is onnan.
     - **4b – érkezés / távozás:** `szallas.erkezesIdo` / `tavozasIdo`. Ha a Keystatic foglalásnaptár súgója nem tud ezekből olvasni, általános szöveg legyen (ne maradjon benne kézzel „14.00 / 11.00”).
     - **4d – hero videó:** a képkicsinyítő Action az MP4-et hagyja ki.
     - **4d – „1977” és „4 km” (Norman, 11. 18.):** az alapítás éve a `webhely.alapitasEve`-ből (`{alapítás éve}` jelölő); a távolság egyetlen forrása az új `beallitasok.tavolsag` (km + honnan: 4, „Harkánytól”), a szövegekben `{távolság}` („Harkánytól 4 km”) – a `beallitasok.megkozelites`-ben is. A H1 pont nélkül marad.
     - **4d – nem törő szóköz (Norman, 11. 18.):** a kód automatikusan az utolsó szóköz helyére teszi (`nemTor()`), de **csak a rövid nagy sorokon**: szlogen, H1, display-sorok, H2-k. Folyó szövegen (bevezetők, bekezdések) nem.
5. **Új oldalak:** Tavak → Kapcsolat → GYIK → Egyesület → Adatvédelem, Impresszum, 404 – mindegyik eleve CMS-ből, `seo`-val.
   - **Tavak körében:** a főoldali `TavakFo` drónfotója a `tavakOldal` légifotójából jön (közös forrás a `/tavak`-kal); üresen elmarad. Ugyanez a kép a Nav megamenü „Tavak” előnézete.
   - **Tavak körében – megosztási kép** (Norman, 11. 18.): a `/tavak` és a tavak képeire is a 3. kör közös megosztásikép-vágása vonatkozik (1200 × 630, 40%-os fókusz, ugyanaz a függvény és végpont); a `/tavak` alapból a légifotót, egy tó az első fotóját adja, a `seo.kep` felülírja.
   - **Kapcsolat körében:** a főoldali `CtaMain` térképe a `beallitasok.terkepKep`-ből (ugyanaz, mint a Kapcsolat oldalon); üresen elmarad.
   - **Kapcsolat körében – megközelítés (Norman, 11. 18.):** a megközelítés-sorok közül az **első** a `beallitasok.tavolsag` mezőből jön („Harkánytól 4 km”, a 4d-ben bevezetett egyetlen forrás); a `megkozelitesSorok` **csak a többit** tartalmazza. A `megkozelites` szöveg `{távolság}` jelölője a `bcm.ts` `megkozelites()`-ével töltődik ki (a főoldali CTA már ezt használja).
6. **44–49** (+ 52, 53) – kész (2026. 11. 19.), **36** – kész (2026. 11. 19.), **37, 40** – kész (2026. 11. 19.), végül **30–35** (Lumos-takarítás) – kész (2026. 11. 19.).
7. **Titkári útmutató** + végső ellenőrzés: minden oldal 375, 768, 1440 px; térköz-ellenőrző; `astro check`; build; sitemap; a „nincs beégetett tartalom” ellenőrzése (keresés a komponensekben magyar szöveg-literálokra a felület-szövegek kivételével).
8. **`_redirects`** (Norman, 11. 18.; élesítés előtt kötelező): a blog `regiUrl` mezőjéből generálva + kódbeli lista a régi oldal-URL-ekről (webstratégia); ellenőrzés: minden régi URL 301-gyel a helyére visz, nincs lánc és hurok.
