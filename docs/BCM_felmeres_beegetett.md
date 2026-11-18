# BCM – Felmérés: beégetett tartalom és metaadat (véglegesítés 2. köre, 2026. 11. 18.)

*Csak lista és javaslat, építés nélkül. Alap: `docs/BCM_veglegesites.md` 1–3. pont, Norman kiegészítései (2026. 11. 18.): a `public/` és a konfiguráció is benne van; a `bcm.ts` állandói besorolva; a Keystatic-vázlatban a még meg nem épült oldalak tervezett mezői is; **oldalanként külön singleton**, a Keystatic menüjében „Oldalak” csoportba rendezve (`ui.navigation`).*

**Besorolás** (a véglegesítési doksi 1. pontja szerint):
- **CMS** – tartalom, amit a látogató olvas, és ami változhat.
- **Felület** – a kódban marad: menüszerkezet, gombfeliratok, oszlopfejlécek, üres állapotok, akadálymentességi címkék, mértékegységek, hónap- és napnevek, a listák kulcsai.
- **Számolt** – adatból következik, sosem kézzel.

**Átnézve:**
- 10 oldalfájl (`src/pages`);
- a `content/` 32 komponense és a `HeroMain`;
- a `Nav`, a `Footer`, a `BaseLayout` és a `BaseHead`;
- a `consts.ts`, az `astro.config`, a `robots.txt.ts` és a `public/`;
- a `bcm.ts` és a `keystatic.config.tsx`.

---

## 1. Összefoglaló
- **Metaadat:** 7 oldalon (`index`, `arak`, `szallas`, `telepitesek`, `versenyek`, `blog`-lista, `404`) a `title` / `description` a kódban áll. A webhely neve és az alapértelmezett leírás a `consts.ts`-ben van, a megosztási kép a `public/og-image.jpg`. **Egyik sem cserélhető a CMS-ből.** A blogbejegyzés, a blog-kategória és a szabályzatok már a tartalomból kapják a sajátjukat.
- **Szakaszszövegek:** a főoldal minden szakaszcíme, címkéje és bevezetője, a hero, a Miért nálunk listái, a CTA, a Támogatás, valamint az Árak, Szállás, Telepítések és Versenyek fejléce és szakaszszövegei a kódban vannak. Összesen kb. **150 tartalmi tétel.**
- **Már a CMS-ben van:**
  - elérhetőség, nyitvatartás, horgászidő, tagfelvételi díj, adószám (`beallitasok`);
  - árak (`arlista`);
  - a vendégház szövegei és fotói (`szallas`);
  - tavak, telepítések, versenyek, blog, GYIK, szabályzatok.
- **Ellentmondások, hibák** (8. pont): a cím-elválasztó (`|` vs. `·`), nincs `og:locale` és JSON-LD, a megosztási kép középre vágása, a GYIK-kategóriacímkék eltérnek a tervtől, a blog `borito` kötelezősége eltér a Keystatic és a Zod között, nincs `_redirects`.

---

## 2. Metaadat (SEO)

| Oldal | `title` ma | `description` ma | Megosztási kép ma | Javasolt forrás |
|---|---|---|---|---|
| Főoldal | – (csak a webhely neve) | kódban (`index.astro`) | `/og-image.jpg` | `fooldal.seo` → üresen `webhely` |
| Árak | „Jegyek és árak” (kód) | kódban | alapértelmezett | `arakOldal.seo` |
| Szállás | „Szállás” (kód) | kódban | alapértelmezett | `szallas.seo` |
| Telepítések | „Telepítések” (kód) | kódban | alapértelmezett | `telepitesekOldal.seo` |
| Versenyek | „Versenyek” (kód) | kódban | alapértelmezett | `versenyekOldal.seo` |
| Blog-lista (`/blog`, `/blog/N`) | „Blog” + „– N. oldal” (kód) | kódban | alapértelmezett | `blogOldal.seo`; a lapszám-utótag számolt |
| Blog-kategória | `{név} · Blog` | `BLOG_KATEGORIAK.leiras` (kód) | alapértelmezett | a kategória leírása a `blogOldal`-ból (5. pont); `title` számolt |
| Blogbejegyzés | `cim` ✓ | `kivonat` ✓ | `blogKep()` 1200 × 630 ✓ | marad, + opcionális `seo` felülírás |
| Szabályzatok (3) | `cim` ✓ | `leiras` ✓ | alapértelmezett | marad, + opcionális `seo` |
| 404 | kódban | kódban | alapértelmezett | `nemTalalhato.seo`, `noindex` fixen (kód) |
| Tavak, Kapcsolat, GYIK, Egyesület, Adatvédelem, Impresszum | (még nincs) | | | a saját singleton `seo`-ja; egy tó: név, `rovidLeiras`, első fotó |

**`BaseHead` – mi számolt, és mi hiányzik:**
- Kanonikus URL, `og:url`, `og:type`, `twitter:card` ✓; `noindex` a `NOINDEX_ROUTES`-ból ✓ (kód), a sitemap ebből szűr ✓.
- **Hiányzik:** `og:locale` (`hu_HU`), `og:image:width` / `height` / `alt`, JSON-LD (LocalBusiness / SportsActivityLocation a `beallitasok`-ból – 3. kör).
- **Cím-elválasztó:** a kód ` | `-t használ (`Árak | BCM Kovácshida Horgásztavak`), a véglegesítési doksi ` · `-t ír. Döntendő (9. pont); a jel kódban marad, a név a `webhely`-ből jön.
- **Megosztási kép vágása:** a bejegyzésnél a `getImage({ width: 1200, height: 630, fit: "cover" })` a sharppal **középre** vág, ugyanúgy, mint ami az 51. javításnál a borítót elrontotta (a fej levágódik). A 3. körben ezt meg kell oldani: kézi kivágás a 40%-os fókusszal (`sharp.extract`) vagy egy fókuszmező. Ha más kép nincs, a CMS-ből jövő alapértelmezett és oldal-képekre is ez vonatkozik.

---

## 3. Webhely-szint, `public/`, konfiguráció

| Tétel | Ma | Besorolás | Javasolt hely |
|---|---|---|---|
| Webhely neve „BCM Kovácshida Horgásztavak” (`SITE_NAME`) | `consts.ts` | CMS | `webhely.nev` |
| Alapértelmezett leírás (`SITE_DESCRIPTION`) | `consts.ts` | CMS | `webhely.leiras` |
| `public/og-image.jpg` (alapértelmezett megosztási kép) | `public/` | CMS | `webhely.megosztasiKep` (1200 × 630, súgóval) |
| Facebook, Instagram | `beallitasok` | CMS ✓ | **áthelyezés** a `webhely`-be (egy helyen; a lábléc és a Versenyek is innen) |
| Az egyesület neve „BCM Kovácshida Horgászegyesület” (lábléc ©, szabályzat nyomtatási lába) | kód | CMS | `webhely.egyesuletNeve` |
| Alapítás éve 1977 (lábléc ©, hero, Tavaink tény, Egyesület) | kód, 4 helyen | CMS | `webhely.alapitasEve`; az „50 év 2027-ben” és a „© 1977–ÉÉÉÉ” számolt |
| Szlogen „Komoly horgászat. Valódi vizek.” (hero H1 és lábléc) | kód, 2 helyen | CMS | `webhely.szlogen` (egy forrás) |
| Lábléc felelősségi mondata („Az egyesület csak ezen honlapján…”) | kód | CMS | `webhely.labjegyzet` |
| `favicon.ico`, `favicon-light/dark.svg`, `apple-touch-icon.png`, `icon-192/512.png` | `public/` | **kód** | marad; a Keystatic nem tud .ico-t és több méretet előállítani. A titkári útmutató leírja, hogy fejlesztő kell hozzá. |
| `site.webmanifest` (név „BCM Kovácshida”, rövid „BCM”, színek) | `public/` | kód | marad (ritkán változik, a színek a tokenekből). Alternatíva: végpont a `webhely.nev`-ből – nem javaslom. |
| Hero videó `bcm_hero.mp4` (6,1 MiB) + poster `bcm_hero.jpg` | `public/video/` | CMS | `fooldal.hero.video` (`fields.file`), `.poster` (kép) – 4. kör (döntve) |
| `SITE_URL` (`https://www.kovacshidaitavak.hu`) – `consts.ts`, `astro.config` `site` | kód | kód | marad (telepítési beállítás, nem tartalom) |
| `SITE_LOCALE`, `SITE_TIME_ZONE` | kód | kód | marad |
| `robots.txt` (`robots.txt.ts`) | számolt | számolt ✓ | marad |
| Sitemap (`@astrojs/sitemap`) | számolt | számolt ✓ | marad; a `seo.noindex` oldalak kimaradnak (3. kör) |
| `public/_headers` | kód | kód | marad |
| `_redirects` | **nincs** | számolt + kód | a blog `regiUrl` mezőjéből generálva (a mező megvan, de semmi nem használja), plusz a webstratégia oldal-átirányításai egy kódbeli listában. Külön kör a véglegesítés végén – döntendő. |

---

## 4. Oldalak és komponensek

*Jel: **C** = CMS, **F** = felület, **S** = számolt. A felületi tételeket csak ott sorolom fel, ahol a határ nem egyértelmű.*

### 4.1 Főoldal (`index.astro` + szakaszkomponensek) → `fooldal` singleton

| Komponens | Tétel (mai érték röviden) | Bes. | Javasolt mező |
|---|---|---|---|
| `index.astro` | description | C | `fooldal.seo.leiras` |
| `HeroMain` | felső sor „Napijegyes horgásztavak és szállás Kovácshidán” | C | `hero.cimke` |
| | H1 „Komoly horgászat. Valódi vizek.” | C | `webhely.szlogen` (közös a lábléccel) |
| | bevezető „Három tó Kovácshidán, rendezett part…” | C | `hero.bevezeto` |
| | „Nagy halak. / Rendezett part. / Korrekt ár.” | C | `hero.kiemelesek` (lista, 3) |
| | videó, poster, képaláírás („A horgásztavak madártávlatból”; a komponens alapértéke „Kertalja-tó, hajnal”) | C | `hero.video`, `hero.poster`, `hero.felirat` |
| | „Jegyek és árak”, „Szállás” gomb | F | |
| | hírsáv („Friss telepítés”, verseny/telepítés sor) | S / F | marad |
| | „Videó-helykitöltő · hajnal a parton” | F | tartalék, döntve: marad |
| `GyorsInfo` | „Gyors infó”, „Gyakori kérdések” (szakaszcímek) | C | `gyorsInfo.cimke`, `gyorsInfo.gyikCim` |
| | cellacímkék (Nyitvatartás, Utolsó telepítés, Jegyek és árak, Következő verseny), „Még nincs kiírva”, „Ma kezdődik” | F | |
| | „A következő szezon versenyei hamarosan.” | C | `versenyekOldal.uresAllapot` (közös a Versenyekkel) |
| | értékek, napszámok | S | |
| `TavakFo` | „Tavaink”, H2 „Nagyhalas horgásztavak, 1977 óta.”, bevezető | C | `tavak.cimke`, `.cim`, `.bevezeto` |
| | tények: 1977 · tavak száma · 30 ha · 4 km | 1977: C (`webhely.alapitasEve`) · darab: S · terület: **S** (Σ – Tavak kör) · 4 km: C (`beallitasok.tavolsag`, közös a `/tavak`-kal és a Kapcsolattal) |
| | tény-címkék („óta horgászunk itt”, „tó, egymás mellett”, „vízfelület”, „Harkánytól”) | F | kódban (döntés 3) |
| | drónfotó + képaláírás | C | `tavakOldal.legifoto` (Tavak kör, döntve) |
| | „Bővebben a tavakról”, „Mindhárom tó részletesen” | F | |
| `MiertNalunk` | „Miért nálunk”, H2 „Sporthorgászatra tervezve.” | C | `miertNalunk.cimke`, `.cim` |
| | 3 ok: cím + szöveg + link (a 3. szövegben a napijegy ára) | C (+S) | `miertNalunk.okok` (cím, szöveg, link). Az ár a szövegben `{napijegy}` jelölővel, a meglévő `{ár}` minta szerint (`SzallasVendeghaz`). |
| | „Ami a parton vár” + 6 szolgáltatás (cím + egy sor) | C | `miertNalunk.szolgaltatasokCim`, `.szolgaltatasok` (lista) |
| `SzallasFo` | „Szállás”, H2 „Vízpart, amihez visszatérsz.”, bevezető | C | `fooldal.szallas.*` (a `/szallas` fejléce más szöveg, nem közös) |
| | 5 kép + felirat | C | `szallas.fooldaliFotok` (4. kör, döntve) |
| | típusok, árak | S (`arlista`) ✓ | |
| | „Görgesd oldalra”, „Érdeklődés: hívás”, „Szállás részletesen” | F | |
| `CtaMain` | H2 „Mikor jössz?”, bevezető | C | `cta.cim`, `.bevezeto` |
| | „Szezonok · halőrház nyitvatartás”, „Megközelítés” | F | |
| | akció-sorok alszövegei („Harkánytól 4 km · Google Térkép”, „Napijegy · bankkártya, OTP SZÉP-kártya”) | C | a `beallitasok`-ból összerakva (`tavolsag`, `fizetes`) – S |
| | térkép + felirat („Kattintásra a Google Térkép nyílik meg…”) | C | `beallitasok.terkepKep` (döntve) + `cta.terkepFelirat` |
| `BlogFo` | „Blog · hírek és galéria”, H2 „Friss a parton.” | C | `fooldal.blog.cimke`, `.cim` |
| `Tamogatas` | „Támogatás”, H2 „Adód 1%-ával…”, szöveg | C | `tamogatas.*`; az adószám ✓ `beallitasok` |
| `Szabalyzatok` (a főoldalról kivéve, a fájl megvan) | „Tiszteld a vizeket.”, bevezető | C | ha visszakerül: `fooldal.szabalyzatok`; most nincs teendő |
| `VersenynaptarFo` (a főoldalról kivéve; a `/versenyek` használja) | lásd 4.5 | | |

### 4.2 Árak (`arak.astro`, `ArakFejlec`, `ArakNapijegyek`, `ArakTabla`, `ArakTagsag`) → `arakOldal`

| Tétel | Bes. | Javasolt mező |
|---|---|---|
| title, description | C | `arakOldal.seo` |
| Fejléc: „Horgászat · Jegyek és árak”, H1, bevezető („Pártoló jegyet váltasz…”) | C | `fejlec.cimke`, `.cim`, `.bevezeto` |
| „Mi kell a napijegyhez?” + 3 feltétel (állami jegy, egyesületi tagság, személyazonosító) | C | `fejlec.feltetelekCim`, `.feltetelek` (lista); a külsős sor ✓ `beallitasok.kulsosSor` (áthelyezhető ide) |
| ugrólinkek (Napijegyek, Engedélyek, Díjak, Horgászidő, Tagság, Nyitvatartás) | F | a szakaszcímek rövid alakja, szerkezet |
| 3 fotósáv + felirat | C | `fotosavok` (3 elem, rögzített helyen; 4. kör, döntve) |
| 01 „Napijegyek”, „Pártoló jegyek”, „Fogd meg, engedd vissza” | C | `napijegyek.cim`, `.partoloCim`, `.sportCim` |
| 02 „Éves területi engedélyek”, bevezető, megjegyzés („[Az I. és a II. … pontosítandó.]”) | C | `engedelyek.cim`, `.bevezeto`, `.megjegyzes` |
| 03 „Csónak, kézikocsi, lakókocsi” | C | `dijak.cim` |
| 04 „Horgászidő”, „Nappal” / „Éjszaka”, „Éjszaka, tavanként”, megjegyzés | C (a címek) | `horgaszido.cim`, `.tablaCim`, `.megjegyzes`; a szövegek ✓ `beallitasok` |
| 05 Tagság: „Legyél BCM-tag.”, szöveg, „Új tagfelvételi díj (halasítás)”, „Alapszabály és tagság” | C (cím, szöveg) / F (link) | `tagsag.cim`, `.szoveg`, `.dijCimke`; az összeg ✓ `beallitasok` |
| 06 „Halőrház nyitvatartás”, bevezető, megjegyzés („Rendkívüli zárásról…”) | C | `nyitvatartas.*` |
| 07 utalás: „Szállás”, „Több napra jönnél?”, „Vendégház 6 ággyal…” | C | `szallasUtalas.*` |
| szakaszszámok (01–07) | S | sorrendből |
| oszlopfejlécek („Engedély”, „Összetevők”, „Ár, bruttó”…), „Most” | F | |
| `IDOSZAK` („Éves”, „Egyszeri”, „Naponta”) | F | |

### 4.3 Szállás (`szallas.astro` + `Szallas*`, `Foglaltsag`) → a meglévő `szallas` singleton bővítése

| Tétel | Bes. | Javasolt mező |
|---|---|---|
| title, description | C | `szallas.seo` |
| Fejléc: „Szállás”, „Vízpart, amihez visszatérsz.”, bevezető | C | `szallas.fejlec.*` |
| ugrólinkek (Vendégház, Foglaltság, Sátrazás, Lakókocsi és áram) | F | |
| 2 fotósáv + felirat | C | `szallas.fotosavok` (4. kör) |
| „Vendégház, saját horgászhellyel” (H2) | C | `vendeghaz.cim` |
| „Mikor szabad a vendégház?”, „Foglaltság” | C | `foglaltsag.cim`, `.cimke` |
| „érkezés napja, 14.00-tól foglalt” / „távozás napja, 11.00-ig foglalt” – az **időpontok** | C | `szallas.erkezesIdo`, `.tavozasIdo` (most a jelmagyarázatban kétszer, kézzel) |
| „Foglalni telefonon tudsz vagy a halőrháznál.” | C | `foglaltsag.hivasSzoveg` |
| „Sátrazás”, „Sátorhely”, „Lakókocsi és áram”, „Lakókocsi”, „Behajtási díj” (`SzallasSatorLakokocsi`) | C (szakaszcímek) / F (árcímkék) | `satrazas.cim`, `lakokocsi.cim` |
| Foglalás: „Foglalás”, „Hívd a halőrházat, megnézzük…”, „Nyitvatartási időben, minden nap.” | C | `foglalas.*` |
| főoldali görgető fotói | C | `szallas.fooldaliFotok` (döntve) |
| naptár: napnevek, „Előző/Következő hónap”, „Szabad”, „Foglalt”, „Ma” | F | |

### 4.4 Telepítések (`telepitesek.astro`, `TelepitesekFo`, `TelepitesArchivum`) → `telepitesekOldal`

| Tétel | Bes. | Javasolt mező |
|---|---|---|
| title, description | C | `seo` |
| Fejléc: „Horgászat · Telepítések”, „Rendszeresen telepítünk.”, bevezető | C | `fejlec.*` |
| fotósáv | C | `fotosav` (4. kör) |
| „Legutóbbi telepítés”, „Idén eddig”, „Következő telepítés”, „A telepítés fotói”, „Összes telepítés” | F | adatblokk-címkék |
| „Archívum”, „Korábbi telepítések” | C | `archivum.cimke`, `.cim` |
| leírások, „N napja”, összesítők, „mindhárom tóba” | S | |

### 4.5 Versenyek (`versenyek/index.astro`, `VersenynaptarFo`, `Nevezes`, `VersenyEredmenyek`) → `versenyekOldal`

| Tétel | Bes. | Javasolt mező |
|---|---|---|
| title, description | C | `seo` |
| Fejléc: „Versenyek”, „Sporthorgászatra tervezve.” (**ugyanaz, mint a Miért nálunk H2-je**), bevezető | C | `fejlec.*` (két külön mező; az egyezés véletlen) |
| fotósáv | C | `fotosav` (4. kör) |
| „Idén még” (`utanaCim`), „Utána jön” | C | `naptar.utanaCim` |
| szezon vége: „A szezon véget ért”, „Köszönjük, hogy idén is velünk versenyeztél.”, „A következő szezon”, „A szezon számokban” | C | `szezonVege.*` |
| „A következő szezon versenyei hamarosan.” | C | `uresAllapot` (közös a Gyors infóval) |
| Nevezés: „Nevezés”, „Nevezni a halőrháznál vagy telefonon tudsz.”, 3 pont („Helyek száma…” stb.) | C | `nevezes.cim`, `.szoveg`, `.pontok` |
| „Archívum”, „Eredmények” | C | `eredmenyek.cimke`, `.cim` |
| „Tó”, „Időtartam”, „+ Naptárba”, „Győztes:”, „Beszámoló”, „Nevezés: hívás” | F | |
| összesítők, napszámok | S | |

### 4.6 Blog (`blog/*`, `BlogLista`, `BlogBejegyzes`) → `blogOldal`

| Tétel | Bes. | Javasolt mező |
|---|---|---|
| lista title, description | C | `blogOldal.seo` |
| lista fejléce: „Blog”, „Friss a parton.” (ugyanaz, mint a főoldali blokk H2-je), bevezető | C | `blogOldal.fejlec.*` |
| kategória-fejléc „Blog · Kategória” | F | |
| kategóriák leírása és galériacíme (`BLOG_KATEGORIAK.leiras`, `.galeriaCim`) | C | `blogOldal.kategoriak` (lista: kategória [választó] + leírás + galériacím). Kulcs és név: kód (5. pont). |
| „Legfrissebb”, „Mind”, „Tovább”, „Újabb/Régebbi bejegyzések”, „Kapcsolódó”, „További bejegyzések”, „N fotó” | F | |

### 4.7 Szabályzatok (`[szabalyzat].astro`, `SzabalyzatOldal`) → `oldalak` gyűjtemény (marad)

| Tétel | Bes. | Javasolt mező |
|---|---|---|
| cím, leírás, hatályos, szöveg | C ✓ | marad |
| „Horgászat · Szabályzat” (címke) | F | kódban (döntés 4) |
| lezárás „Tiszteld a vizeket.” (az Alapszabálynál nincs) | C | `oldalak.lezaras` (üresen elmarad – a mai kódbeli kivétel megszűnik) |
| „Kapcsolódó” linkek (Jegyek és árak, Gyakori kérdések) | F | szerkezet |
| „Nyomtatás”, „Tartalom”, „[dátum pontosítandó]” | F | |
| seo felülírás | C | `oldalak.seo` (opcionális) |

### 4.8 404 (`404.astro`) → `nemTalalhato`
A mai oldal (H1 „Ez az oldal nem létezik”, egy mondat, gomb) a terv szerint cserélendő („Ez a part üres.”, 4 link mondattal, a halőrház száma). Minden szöveg C; a „404” és a gomb F; a telefonszám a `beallitasok`-ból.

### 4.9 Navigáció és lábléc

| Tétel | Bes. | Javaslat |
|---|---|---|
| menüpontok, sorrend, URL-ek, csoport („Szabályzatok”) | F | a doksi szerint kód |
| megamenü bevezető („Három tó, egy rend. Minden, ami a parton kell – egy helyen.”) | F | kódban (döntés 2) |
| menüpont-alcímek („Mit, mikor, mivel”, „Halőrház, nyitvatartás, útvonal”…) és előnézeti feliratok („Horgászrend · módszerek, darabszám…”) | F | ugyanaz a döntés; az árak és a dátumok S ✓ |
| megamenü előnézeti kép | C | meglévő forrásokból (döntve, 1. kör) |
| info-sor: nyitvatartás, napijegy ár, telefon | S ✓ | |
| lábléc: szlogen, egyesület neve, ©-év, felelősségi mondat | C | `webhely.*` (3. pont) |
| lábléc: oszlopcímek és linkek | F | |
| lábléc: telefon, e-mail, cím, térkép, Facebook, Instagram | C ✓ | `beallitasok` / `webhely` |

---

## 5. `src/utils/bcm.ts` állandói

| Állandó | Besorolás | Megjegyzés |
|---|---|---|
| `HONAPOK`, `HONAPOK_ROVID`, `NAPOK` | F | |
| `BLOG_KATEGORIAK.slug`, `.nev` → `KATEGORIAK` | F | kulcsok és címkék a kódban (a véglegesítési doksi 1. pontja) |
| `BLOG_KATEGORIAK.leiras`, `.galeriaCim` | **C** | `blogOldal.kategoriak` (4.6) |
| `IDOSZAK_EGYSEG` („év”, „alkalom”, „nap”), az `arak.astro` `IDOSZAK`-ja | F | mértékegység |
| `"[ár] Ft"`, `"[ár] Ft-tól"`, `"[dátum pontosítandó]"`, `[helykitöltő]` | F | a hiányzó adat jelzése, élesben nem látszik |
| mondatgenerálók (`telepitesLeiras`: „Az Új-tóba, 2,5 kg-os átlagsúllyal – kb. 320 hal.”, `hovaSzoveg`, „Mindhárom tóba”, „Tavainkba”, „Összes fogás”) | S | a szerkezet kód, az adat CMS |
| hibaüzenetek („Hiányzik: …”, „Átfedő foglalás”) | F | fejlesztői |
| `SZALLAS_IKONOK` (`content.config`) | F | ikonkulcsok |
| GYIK-kategóriák (`gyik.kategoria` enum) | F | de a címkék eltérnek a tervtől – 8. pont |

---

## 6. Keystatic-vázlat (oldalanként külön singleton, `ui.navigation`)

```ts
ui: {
  navigation: {
    "Webhely": ["webhely", "beallitasok"],
    "Oldalak": ["fooldal", "arakOldal", "szallas", "tavakOldal", "telepitesekOldal",
                "versenyekOldal", "blogOldal", "kapcsolatOldal", "gyikOldal",
                "egyesuletOldal", "impresszum", "adatvedelem", "nemTalalhato"],
    "Tartalom": ["blog", "telepitesek", "versenyek", "tavak", "gyik", "szemelyek", "oldalak"],
    "Árak és szállás": ["arlista", "foglaltsagVendeghaz"],
  },
}
```
- A Keystatic-ben a sorrend a titkár szemével: Webhely → Beállítások → Oldalak → gyűjtemények. Az `oldalak` gyűjtemény menücíme „Szabályzatok” lesz (ma „Oldalak”, ez az új csoporttal összekeverhető).
- A `szallas` kulcsa marad (nincs adatköltöztetés), csak a címkéje lesz „Szállás oldal” → „Szállás”.

**Közös mezőcsoportok** (egy segédfüggvény a `keystatic.config.tsx`-ben, hogy mindenhol egyforma legyen):
- `seo` (objektum, minden mező opcionális): `cim` (title; üresen az oldal H1-e), `leiras` (súgó: kb. 150 karakter; üresen a bevezető, majd a `webhely.leiras`), `kep` (1200 × 630; üresen a `webhely.megosztasiKep`), `noindex` (jelölő).
- `fejlec` (objektum): `cimke`, `cim` (H1), `bevezeto`.
- `fotosav` (objektum): `kep`, `felirat` – üresen a sáv elmarad.

**Singletonok és mezőik:**

| Singleton | Mezők |
|---|---|
| `webhely` – **új** | `nev`, `egyesuletNeve`, `alapitasEve`, `szlogen`, `leiras`, `megosztasiKep`, `facebook`, `instagram` (a `beallitasok`-ból áthozva), `labjegyzet` |
| `beallitasok` (meglévő, menücím: „Elérhetőség és nyitvatartás”) | a mai mezők − Facebook / Instagram; **új:** `tavolsag` („Harkánytól 4 km”: szám + hely), `megkozelitesSorok` (lista: címke + érték – Kapcsolat), `terkepKep` (Kapcsolat, főoldali CTA), `tagokSzama` (Egyesület, opcionális); a `kulsosSor` átköltözik az `arakOldal`-ba (döntés 7) |
| `fooldal` – új | `seo`; `hero` {cimke, bevezeto, kiemelesek[3], video (file), poster, felirat}; `gyorsInfo` {cimke, gyikCim}; `tavak` {cimke, cim, bevezeto} (a tény-címkék kódban – döntés 3); `miertNalunk` {cimke, cim, okok[{cim, szoveg, linkSzoveg, href}], szolgaltatasokCim, szolgaltatasok[{cim, szoveg}]}; `szallas` {cimke, cim, bevezeto}; `cta` {cim, bevezeto, terkepFelirat}; `blog` {cimke, cim}; `tamogatas` {cimke, cim, szoveg} |
| `arakOldal` – új | `seo`, `fejlec`, `feltetelekCim`, `feltetelek[]`, `kulsosSor` (a `beallitasok`-ból áthozva – döntés 7), `fotosavok[3]`, `napijegyek` {cim, partoloCim, sportCim}, `engedelyek` {cim, bevezeto, megjegyzes}, `dijak` {cim}, `horgaszido` {cim, tablaCim, megjegyzes}, `tagsag` {cim, szoveg, dijCimke}, `nyitvatartas` {cim, bevezeto, megjegyzes}, `szallasUtalas` {cimke, cim, szoveg} |
| `szallas` (meglévő, bővül) | + `seo`, `fejlec`, `fotosavok[2]`, `fooldaliFotok[{kep, felirat}]`, `erkezesIdo`, `tavozasIdo`, `foglaltsag` {cimke, cim, hivasSzoveg}, `vendeghaz.cim`, `satrazas.cim`, `lakokocsi.cim`, `foglalas` {cim, szoveg, kiegeszites} |
| `tavakOldal` – új (Tavak kör) | `seo`, `fejlec`, `legifoto` {kep, felirat}, `egyPillantasra` {cim, szempontok magyarázata: terület, mélység, keletkezés, éjszaka}, `indulasElott` {cimke, cim, linkek[{cim, szoveg, href}]} |
| `telepitesekOldal` – új | `seo`, `fejlec`, `fotosav`, `archivum` {cimke, cim} |
| `versenyekOldal` – új | `seo`, `fejlec`, `fotosav`, `naptar` {utanaCim}, `uresAllapot`, `szezonVege` {cim, szoveg, kovetkezoCim, szamokCim}, `nevezes` {cim, szoveg, pontok[]}, `eredmenyek` {cimke, cim} |
| `blogOldal` – új | `seo`, `fejlec`, `kategoriak[{kategoria (választó), leiras, galeriaCim}]` |
| `kapcsolatOldal` – új (Kapcsolat kör) | `seo`, `fejlec`, `elerhetosegek` {emailSzoveg, megkozelitesSzoveg?, facebookSzoveg}, `nyitvatartas` {cimke, cim, szoveg}, `megkozelites` {cim, terkepFelirat}, `gyik` {cim} – a 4 kiemelt kérdés a `gyik.kiemelt`-ből (S) |
| `gyikOldal` – új (GYIK kör) | `seo`, `fejlec`, `kerdesedMaradt` {cim, szoveg} |
| `egyesuletOldal` – új (Egyesület kör; a terv `oldalak › egyesulet`-et írt – a singleton ezt váltja ki) | `seo`, `fejlec`, `tortenet` {cim, szoveg (Markdown), archivFoto, archivFelirat, merfoldkovek[{ev, szoveg}]}, `tagsag` {cim, bevezeto}, `vezetoseg` {cim}, `halor` {cim, szoveg}, `dokumentumok` {cim} – a számok S (`alapitasEve`, Σ ha, `tagokSzama`) |
| `impresszum` – új | `seo`, `fejlec`, `modositva`, `egyesulet` {szekhely, nyilvantartasiSzam, kepviselo}, `szolgaltatok[{nev, szerep, cim, elerhetoseg}]` (MediaCenter, Cloudflare, GitHub), `szoveg` (Markdown: felelősség, fotók és szövegek) – a név, az adószám és az elérhetőség a `webhely` / `beallitasok`-ból |
| `adatvedelem` – új | `seo`, `fejlec`, `modositva`, `szoveg` (Markdown); Nyomtatás, mint a szabályzatoknál (döntés 5) |
| `nemTalalhato` – új | `seo` (a `noindex` kódból fix), `cim`, `szoveg`, `linkek[{cim, szoveg, href}]` |

**Gyűjtemények – változások:**
- `tavak`: a Tavak-terv új mezői (`jelleg`, `viztercod`, `atlagMelyseg`, `maxMelyseg`, `kiemelesek[≤3]`, `terkepX` / `terkepY`, `fotok[].felirat`) + opcionális `seo`.
- `blog`: + opcionális `seo`; a `borito` a Keystatic-ben ma kötelező, a Zod-ban opcionális – egységesíteni kell (8. pont).
- `gyik`: a kategória-címkék a terv szerint („Jegyek és fizetés”, „Éjszaka és szállás”, „Szabályok”, „Megközelítés”, „Egyéb”).
- `szemelyek` – **új** (Egyesület kör): `pozicio`, `nev`, `telefon`, `email`, `portre`, `csoport` (vezetőség / halőr), `sorrend`, `hozzajarulas`.
- `oldalak` (menücím: „Szabályzatok”): + `lezaras` (opcionális), `seo` (a címke kódban – döntés 4).
- `arlista`, `telepitesek`, `versenyek`: nincs változás (a megosztási kép automatikus, ahol van oldaluk).

**Alternatíva (csak említve):** egy közös „Oldalak” singleton, oldalanként csoportosítva (`fields.object` oldalanként). Előnye: egy fájl, egy menüpont. Hátránya: egy nagyon hosszú űrlap, minden mentés az összes oldalt érinti, és a jogi szövegek Markdownja is oda kerülne. Norman javaslata a külön singleton – a vázlat így készült.

---

## 7. Számolt – ellenőrző lista (sosem kézzel)
Σ terület (ma „30 ha” a `TavakFo`-ban beégetve) · legmélyebb pont · tavak száma · „Ma nyitva” / aktuális szezon · napijegy-ár a navban és az info-sorban · legutóbbi telepítés, „N napja”, idei összesítő · következő verseny, „Még N nap” · szezon-összesítők · blog-darabszámok · „© 1977–ÉÉÉÉ” · „50 év 2027-ben” · lapszám a címben · szakaszszámok (01–07) · `og:url`, kanonikus URL, sitemap, robots.

## 8. Ellentmondások és talált hibák
1. **Cím-elválasztó:** a kódban ` | `, a véglegesítési doksiban ` · ` → döntés: ` · ` (9. pont).
2. **`og:locale` hiányzik; nincs JSON-LD**, és nincs `og:image` méret / `alt` – 3. kör.
3. **Megosztási kép:** középre vágás (`getImage` + sharp), az 51. javítás hibája itt is – 3. kör.
4. **„30 ha”** beégetve a `TavakFo`-ban (a Tavak körben számolt lesz) – már a doksiban.
5. **GYIK-kategóriák:** a Keystatic-ben „Jegyek”, „Szállás”; a terv „Jegyek és fizetés”, „Éjszaka és szállás” – a GYIK körben.
6. ~~**Blog `borito`:** a Keystatic-ben kötelező, a Zod-ban opcionális.~~ **Szándékos** (Norman, 11. 18.): a régi, borító nélküli bejegyzés szerkesztésekor kép kell hozzá. Marad.
7. **`_redirects` nincs;** a blog `regiUrl` mezőjét semmi nem olvassa.
8. **`HeroMain` képaláírás:** a komponens alapértéke („Kertalja-tó, hajnal”) és az `index.astro`-é („A horgásztavak madártávlatból”) eltér – a CMS-mező után az alapérték megszűnik.
9. **A `Szabalyzatok` és a `VersenynaptarFo`** a főoldalról kikerült (14. javítás), de a fájlok megvannak; a `VersenynaptarFo`-t a `/versenyek` használja, a `Szabalyzatok`-ot semmi. Javaslat: a `Szabalyzatok` törlése a Lumos-takarításnál (30–35.).
10. **A szabályzat-oldal „Tiszteld a vizeket.” kivétele** (az Alapszabálynál nincs) ma kódban van – az `oldalak.lezaras` mezővel megszűnik.

## 9. Döntések (Norman, 2026. 11. 18.)
1. **Cím-elválasztó: „ · ”** (pl. „Jegyek és árak · BCM Kovácshida”). A jel a kódban, a név a `webhely`-ből.
2. **Nav-szövegek: kódban** (szerkezet; az élő adatok számoltak). Nincs `navigacio` singleton.
3. **Tény-címkék** (Tavaink): felület, kódban. A `fooldal.tavak.tenyCimkek` mező kimarad.
4. **Szabályzat-címke** „Horgászat · Szabályzat”: felület, kódban. Az `oldalak.cimke` mező kimarad.
5. **Adatvédelem és Impresszum: külön singleton** mindkettő, az „Oldalak” csoportban. Az Adatvédelem: Markdown + módosítás dátuma + Nyomtatás, mint a szabályzatok.
6. **`_redirects`:** a blog `regiUrl`-jéből + kódbeli régi oldal-lista; külön kör a véglegesítés végén, **élesítés előtt kötelező**.
7. **`kulsosSor` → `arakOldal`:** igen.
8. **Megosztási kép:** a közös 40%-os fókusszal vágva (1200 × 630); fókuszpont-mező most nem kell.

**A 8. rész 6. pontja (blog `borito`) – marad:** a Keystatic-ben kötelező, a Zod-ban opcionális, **szándékosan**. Régi, borító nélküli bejegyzés szerkesztésekor kép kell hozzá; az oldal kép nélkül is helyesen jelenik meg (50. javítás). Nem hiba.

### Az eredeti kérdések (lezárva)
1. **Cím-elválasztó:** ` | ` (ma) vagy ` · ` (doksi)?
2. **Nav-szövegek:** a megamenü bevezetője, a menüpont-alcímek és az előnézeti feliratok maradjanak kódban (javaslat: igen, a nav szerkezet), vagy legyen egy `navigacio` singleton?
3. **Tény-címkék** (Tavaink: „óta horgászunk itt”, „vízfelület”…): CMS vagy felület? Javaslat: felület, mert a tény szerkezete kötött (az érték mind számolt vagy `webhely` / `beallitasok`).
4. **Szabályzat-címke** „Horgászat · Szabályzat”: CMS (`oldalak.cimke`) vagy felület? Javaslat: felület (a három oldalon egyforma).
5. **Adatvédelem és Impresszum:** a terv az `oldalak` gyűjteményt írta, a vázlat külön singletont javasol (az Impresszumnak strukturált adatsorai vannak, és a menüben az „Oldalak” alatt a helyük). Rendben?
6. **`_redirects`:** a blog `regiUrl`-jéből generálva + kódbeli oldal-lista, külön körben a véglegesítés végén?
7. **`kulsosSor`** átköltözzön a `beallitasok`-ból az `arakOldal`-ba (csak ott jelenik meg)?
8. **Megosztási kép vágása** (3. kör): kézi kivágás a közös 40%-os fókusszal, vagy előbb fókuszpont-mező a képekhez?
