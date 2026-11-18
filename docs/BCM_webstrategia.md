# BCM Kovácshida – Webstratégia és sitemap (v0.2.1, 2026. 11. 07.)

*v0.2: a jelenlegi sitemap az alap (Norman, 2026. 11. 07.) – a meglévő URL-ek maradnak, új oldal a Tavak, a Szállás, a Versenyek és a /jubileum; a Hírek és a Galéria egy Blogba olvad. A v0.1 Rólunk oldala elmaradt (Alapszabály + 50 év a láblécben).*

*A kickoff válaszai (Norman, 2026. 11. 07.) és a márkaplatform v2.0 alapján. Figma: BCM Kovácshida › „Web” oldal (728:203). Kapcsolódó: docs/BCM_atadas_webdesign.md.*

## Kickoff – döntések
| # | Kérdés | Válasz |
|---|---|---|
| 1 | Platform, frissítés | **Astro + GitHub + Cloudflare** + git-alapú CMS: **Keystatic Cloud** (döntés: Norman, 2026. 11. 13.; a 11. 09-i Sveltia-döntést váltja). Építi és frissíti: **Norman**. |
| 2 | Online funkciók | **Nincs.** Csak információ + telefon / e-mail. Nincs jegyvásárlás, foglalás, nevezési űrlap. |
| 3 | Árak, nyitvatartás, szabályzat | A jelenlegi kovacshidaitavak.hu-n van → Norman áthozza (a wireframe-ben jelölt helykitöltő). |
| 4 | Horgászhelyek, megközelítés | Egyelőre nem foglalkozunk vele → a tavak oldal szám nélkül készül, a mező később tölthető. |
| 5 | Vendégház | Foglalás: Excel-tábla, kézzel → a weben **érdeklődés telefonon / e-mailben**. |
| 6 | Sátor, lakókocsi, áram, büfé | Árak a jelenlegi oldalról (lásd 3). |
| 7 | Versenyek 2027 | Nincs még dátum → helykitöltő. Eredménylista igen; **külön Carpteam-oldal nem kell** (2026. 11. 07.). |
| 8–13 | – | Nincs válasz; feltevés: csak magyar, a domain és az e-mail marad, a jubileumi aloldal áprilisra, fotók helykitöltővel, siker = telefonhívás / e-mail. |
| 14 | Minták | Nincs jó minta. **A weboldal stílusát külön meg kell beszélni** (a UI-fázis előtt). |

## Az oldal szerepe
Tájékoztató és bizalomépítő oldal: a horgász 30 másodperc alatt megtudja, **mennyibe kerül, mikor lehet jönni, mik a szabályok, és hogyan ér el minket** – utána felhív vagy elindul. A weboldal a márkaígéretet bizonyítja: **Nagy halak. Rendezett part. Korrekt ár.**

## Célok (bevételi sorrendben)
1. Jegyek és engedélyek: árak, nyitvatartás, szabályzat – mindenhonnan 1 kattintásra.
2. Kiegészítők: lakókocsi-, kézikocsi-, csónakdíj, áram, sátrazás – az árlistán, nem eldugva.
3. Szállás: vendégház, sátrazás, lakókocsi → érdeklődés (telefon / e-mail).
4. Versenyek: naptár, kiírás, eredmények (Carpteam: a versenyoldalon és a blogban, külön aloldal nincs).
5. Közösség és jubileum: 50 év, hírek, tagság.

## Fő felhasználói utak
| Ki | Kérdése | Út | Cél-akció |
|---|---|---|---|
| Jegyet kereső horgász (mobil, gyakran útközben) | Mennyi, mikor nyitnak, mit szabad? | Főoldal → Jegyek és árak / Nyitvatartás → Kapcsolat | hívás, útvonal |
| Több napra érkező vendég | Hol alszom, van áram, büfé, zuhany? | Főoldal → Szállás → Jegyek és árak | hívás / e-mail (szállás) |
| Versenyző | Mikor, mennyi a nevezés, hol a kiírás? | Főoldal → Versenyek → kiírás | hívás / e-mail (nevezés) |
| Tag / pártoló | Mi van az egyesületben, jubileum? | Blog → Jubileum / Alapszabály | Facebook, rendezvény |

**Állandóan elérhető (mobilon is):** Hívás (fejléc) · Árak · Nyitvatartás · Útvonal (oldal alján „Gyors infó” blokk – B változat, 2026. 11. 07.).

## Mérés (online funkció nélkül)
- Oldalletöltés: Cloudflare Web Analytics (cookie nélkül, nem kell süti-banner).
- Konverzió = kattintás: `tel:`, `mailto:`, útvonal (Google Maps), Facebook. Ehhez eseménymérés kell → javaslat: Umami vagy Plausible (szintén cookie nélkül).
- Mérőszámok: hívás- és e-mail-kattintás / hét, Árak-oldal megtekintése, Szállás → hívás arány, versenyoldal a nevezési időszakban.

## SEO
- A jelenlegi H1 („Napijegyes horgásztavak és szállás Kovácshidán.”) **kulcsszó-funkciójú, megtartjuk H1-ként** (főoldal, kisebb címként); a vizuális display-sor a tagline: **„Komoly horgászat. Valódi vizek.”** (nem H1). *Javaslat – döntés: Norman.*
- Kulcsszójelöltek: napijegyes horgásztó, bojlis horgászat Baranya, pontyos horgásztó, horgásztó szállással, Kovácshida horgásztó. Minden fő oldalnak saját title és meta description.
- A régi URL-ekről 301-es átirányítás (Cloudflare `_redirects`) – a tartalomleltárnál listázni.
- Strukturált adat: LocalBusiness / SportsActivityLocation (cím, nyitvatartás, telefon), Event (versenyek).

## Jelenlegi oldal – tartalomleltár (sitemap.xml, 2026. 11. 07.)
- Oldalak: / · /arak · /kapcsolat · /hazirend · /horgaszrend · /alapszabaly · /telepitesek · /hirek · /galeria.
- 26 hír (/hirek/…; 3 számozott slug, 1 duplikátum: csónaktulajdonosok), 22 album (/galeria/…): ~12 egy hírhez tartozik, a többi önálló archívum (ponty I–II, amur, harcsa, telepítések, vegyes, honlapfotók).
- A domain most **www**-vel él → az új oldalon is a www legyen a kanonikus (vagy apex + 301; egyszer kell dönteni).

## Sitemap (v0.3, 2026. 11. 08.)
```
/                         Főoldal
— Horgászat (menücsoport, nincs saját oldala)
  /tavak                  Tavak: Szödönyi-tó · Kertalja-tó · Új-tó (ÚJ)
  /arak                   Jegyek és árak (+ kiegészítők)          marad
  /horgaszrend            Horgászrend                              marad
  /hazirend               Házirend                                 marad
  /telepitesek            Telepítések (+ telepítési galéria)       marad
/szallas                  Szállás: vendégház · sátrazás · lakókocsi és áram (ÚJ)
/versenyek                Versenyek: naptár, eredmények (ÚJ)
  /versenyek/[verseny]    versenyenkénti aloldal                   2. ÜTEM (később)
/blog                     Blog = Hírek + Galéria (/hirek, /galeria → 301)
  /blog/[bejegyzes]       szöveg + galéria
  /blog/kategoria/[k]     Verseny · Eredmény · Felhívás · Egyesület · Fogás · Galéria
/kapcsolat                Kapcsolat ▾: halőrház, szezonális nyitvatartás, megközelítés   marad
  /egyesulet              Egyesület: történet (1977 óta), vezetőség, halőr – portré, név, elérhetőség   ÚJ
  /gyik                   GYIK – az összes gyakori kérdés          ÚJ
/alapszabaly              Alapszabály                              marad (lábléc)
/jubileum                 Jubileum, 50 év                          2. ÜTEM (később)
/halallomany              Halállomány: bemutató oldal (Horgászat menü)  2. ÜTEM (később)
/adatvedelem · /impresszum · 404
```
- **Főmenü (5) – frissítve (Norman, 2026. 11. 09.):** **Horgászat +** (megamenü, v2 – Norman, 2026. 11. 16.: nagy sorokban Jegyek és árak · Telepítések · Tavak, alattuk kisebb sorban a szabályzatok: Horgászrend · Házirend · Alapszabály; mobilon ugyanez a sorrend) · **Szállás** és **Versenyek** egyszerű menüpont · **Blog +** (lenyíló: Összes bejegyzés `/blog` · kategóriák `/blog/kategoria/[k]` dinamikusan a CMS-ből) · **Kapcsolat +** (lenyíló: Kapcsolat `/kapcsolat` (döntés: Norman, 2026. 11. 10.) · Egyesület `/egyesulet` · GYIK `/gyik`). A lenyíló jele a „+” (a „▾” az Archivóban nincs). A 2-2 hasábos rács marad. Figma: Sitemap v0.3 (738:469) frissítve; a navokon „Blog +”, a mobil menüben a Blog jele „+”. **Még nincs megtervezve:** a Blog lenyíló nyitott állapota és a megamenübe az Alapszabály (6. pont).
- **A régi Kapcsolat oldal szétosztva (2026. 11. 08.):** halőrház elérhetősége, szezonális nyitvatartás (kevés infó, nem kap saját oldalt), megközelítés → `/kapcsolat` · egyesület létrejötte, vezetőség, halőr, portrék, elérhetőségek → `/egyesulet` · impresszum → `/impresszum` · jegyek → `/arak` (a Kapcsolaton csak egy kis link) · horgászrend, házirend, alapszabály → saját oldaluk (megamenü, lábléc).
- Portrék, nevek, elérhetőségek közlése: az érintettek hozzájárulásával (GDPR); a személyes telefonszám helyett lehetőleg egyesületi szám / e-mail.
- **Lábléc:** elsődleges lockup, cím, telefon, e-mail, nyitvatartás, Facebook / Instagram · Egyesület: Alapszabály (Jubileum: 2. ütem) · adatvédelem, impresszum.
- Astro: `trailingSlash: 'never'`, hogy a régi URL-ek pontosan egyezzenek.

## Blog = Hírek + Galéria
- Minden bejegyzésnek lehet galériája; a régi album a hozzá tartozó hír alá kerül. Az önálló albumokból azonos slugú **„Galéria” kategóriás bejegyzés** lesz (rövid bevezetővel).
- Lista: kategória-szűrő (chipek) + „csak galériás” jelölés a kártyán (képszám). Bejegyzés: cím, dátum, kategória, szöveg, galériarács (2 hasáb mobilon), lightbox, kapcsolódó bejegyzések.
- A telepítési album a /telepitesek oldalra kerül (a „Nagy halak” bizonyítéka).
- **Átirányítások:** `_redirects` (Cloudflare Pages, tervezet v0.2) – a számozott és duplikált slugok, a hírhez tartozó albumok egyenként, a többi `/hirek/*` és `/galeria/*` → `/blog/:splat`. 4 párosítás [?]-lel jelölve, élesítés előtt ellenőrizni.
- A nyitvatartás és az árak **egyetlen forrásból** (CMS) jönnek, és több helyen jelennek meg (főoldal, árak, kapcsolat, lábléc).

## Tartalommodell (Astro content collections + CMS)
| Gyűjtemény / beállítás | Mezők |
|---|---|
| `beallitasok` (egyszeri) | telefon, e-mail, cím, koordináta, adószám (1%), menetidő-szöveg, közösségi linkek, aktuális nyitvatartás (szezonok szerint), rövid közlemény (sáv) |
| `arlista` | csoport (napijegy, éjszakai, kiegészítő, szállás), tétel, egység, ár, megjegyzés, érvényesség |
| `tavak` | név, rövid leírás, terület / mélység / halfajok (opcionális), horgászhelyek száma (később), fotók, sorrend |
| `oldalak` (horgászrend, házirend, alapszabály, telepítések, egyesület – történet, impresszum) | cím, szöveg (Markdown), utolsó módosítás, galéria (telepítések) |
| `versenyek` | név, tó, kezdés (dátum + óra), vége (dátum + óra), kiírás (PDF, opcionális); a verseny után opcionálisan: győztes (szöveg), fogott kg összesen (szám), legnagyobb hal (kg), beszámoló (hivatkozás egy Verseny kategóriás blogbejegyzésre – szöveg + galéria). Minden más számolt (múlt / jövő / folyamatban, következő, .ics, versenynapok, szezonösszesítő). *A korábbi díj / helyek / határidő / állapot mezők elvetve (2026. 11. 08.); az „eredmény” szövegmező helyett a beszámoló-bejegyzés (2026. 11. 09.).* |
| `blog` | cím, slug, dátum, kategória, borítókép, kivonat, szöveg (Markdown), galéria (képek + képaláírás), régi URL (átirányításhoz) |
| `szemelyek` | név, szerep (elnök, titkár, halőr …), portré, telefon / e-mail (opcionális), rövid bemutatkozás, sorrend, megjelenítési hozzájárulás |
| `gyik` | kérdés, válasz (Markdown), kategória (jegyek, szállás, szabályok, megközelítés …), sorrend, „kiemelt” (a Gyors infó GYIK-sorába) |
| `telepitesek` | dátum, tó, tételek (halfaj, kg, átlagsúly kg), megjegyzés, fotó / kapcsolódó blogbejegyzés, következő telepítés (dátum vagy hónap) |
| `tortenetek` (2027) | sorszám (07 / 50), cím, év, szöveg, archív fotó, forrás |

## Vizuális irány – első döntések (Norman, 2026. 11. 07.)
- **Alap: világos** (tört fehér / fehér domináns felület).
- **Fotó: erősen fotóvezérelt** – ahol kép kell, helykitöltő áll, amíg nincs fotózás.
- **Syne: egyelőre sehol** a weben (csak a logóban / wordmarkban) → minden szöveg Archivo.
- **Hajnal és K4: egyelőre nem használjuk** a weben. **Kivétel (Norman, 2026. 11. 09.): K4 sávos sarok a láblécben** – tört fehér 6%-os tónusban, a jobb alsó sarokban, sugár = rövid oldal / φ.
- **Animáció (2026. 11. 07.): csak a gombok és linkek színváltása** (~200 ms); más animáció nincs (fejléc, szekciók statikusak); `prefers-reduced-motion` esetén ez sem.
- **Képkezelés:** kifutó és rácsba zárt is (szakaszonként). **Képarány:** tartalomfüggő, szakaszonként dől el.
- **Kiemelő szín:** főként erdőzöld; parti narancs csak jelzésként (lásd lent).
- **Sűrűség:** sok levegő, szekciónként egy gondolat (mint a brand bookban).
- **Stílus (2026. 11. 07.): svájci (Swiss) alap, minimalista visszafogottsággal, meleg fotókkal.** Rács és tipográfiai hierarchia (Archivo, méret + vastagság), aszimmetria, sok levegő, az információ a díszítés, a fotó a rács része. Elvetve: brutalista (elhanyagolt hatás), konstruktivista (harsány), flat (technika, nem stílus), minimalista önmagában (hideg / sznob kockázat). Csapda: hideg, „hivatalos” hatás – ellensúly: meleg fotó, tört fehér alap, tegező hangnem.
- **Rács (2026. 11. 07., B változat):** 12 hasáb, max. szélesség 1440, **margó 20 → 68**, **köz 16 → 26** (φ). Figma-rács: desktop 1440 / 12 hasáb · tablet 768 / 8 · mobil 375 / 4. **Lumos (javítva, 2026. 11. 09.): nincs töréspont-készlet** – a tokenek `-min` / `-max` értékpárból `clamp()`-pal skálázódnak a közös `--viewport-min` (alap 320) és `--viewport-max` (1440) között; nincs külön tablet-érték. Nálunk: a Figma Mobil mód = `-min`, a Desktop mód = `-max`; **döntés (Norman, 2026. 11. 09.): `--viewport-min: 375`** (a mobil terveink szélessége) – 375 alatt a tokenek a mobil értéken maradnak. **Legkisebb támogatott szélesség: 320 px; 320 alá nem tervezünk.** 320–375 között védelem: a nagy számok (Versenynaptár „12–16”, üres állapot „2028”, Telepítések szám) mérete `min(token, ~25vw)`; címeknél `lang="hu"` + `hyphens: auto`, végső védelemként `overflow-wrap: break-word`. Fejlesztéskor 320 px-en ellenőrizni. **Elrendezés-váltás:** a Lumos for Astro `Grid` komponense 30 / 48 / 64rem-nél vált (a projekt LUMOS.md-je szerint, lásd `BCM_atadas_fejlesztes.md`) – ezek elrendezési (hasábszám-) töréspontok, nem méret-töréspontok; a méretek és térközök fluidak.
- **Függőleges ritmus (2026. 11. 07., egyelőre jó):** minden távolság φ-lépés (4 · 6 · 10 · 13 · 16 · 20 · 26 · 33 · 42 · 53 · 68 · 110 · 177), mobil → desktop fluid. Szekciók között: kicsi 42 → 68 · közepes (alap) 68 → 110 · nagy 110 → 177. Szekción belül: 1: 4 → 6 · 2: 6 → 10 · 3: 10 → 16 · 4: 16 → 20 · 5: 20 → 26 · 6: 26 → 33 · 7: 33 → 42 · 8: 42 → 68. Szabály: a szekción belüli legnagyobb távolság legalább egy φ-lépéssel kisebb a szekciók közöttinél.
- **Tipográfiai szabályok (2026. 11. 07.):** sortáv: display 1,0 · h1–h3 1,1 · h4–h6 1,25 · bevezető 1,4 · szöveg 1,5. Sorhossz: szöveg ~65 karakter, bevezető ~45, cím ~20. Mindig balra zárt, jobbról szabad sorok; nincs sorkizárt, középre zárt csak egy-egy hangulati mondat. Súlyok: 600 cím · 500 címke, gomb, menü · 400 szöveg; kiemelés SemiBold, dőlt nincs. Címke: 13 px Medium verzál, +5% betűköz, **előtte nincs függőleges vonal** (a Lumos-jelölő elhagyva). Számok: árlistában, nyitvatartásban táblázatos számjegyek (ha az Archivo tudja – fejlesztéskor ellenőrizni); írásmód a hangnem szerint. Szekciónként legfeljebb 3 szint (címke, cím, szöveg). Linkek: aláhúzott, rámutatáskor erdőzöld aláhúzás.
- **Színek és felületek (2026. 11. 07.):** alap tört fehér; váltó felület tiszta fehér (csak finom elkülönítésre, pl. árlista); nincs doboz és árnyék – vonal és levegő választ el; erdőzöld felület: több szekció is lehet (az „oldalanként egy” szabály elengedve – Norman, 2026. 11. 09., különben egyhangú a főoldal); **lábléc erdőzöld**; elválasztó vonal 1 px, grafit 20%. Szöveg: grafit (13,7:1), másodlagos szöveg grafit 70% (5,5:1 – a Lumos 60%-a 4,05:1, kevés), kiemelés erdőzöld (8,8:1).
- **Gombok:** elsődleges erdőzöld kitöltés / tört fehér szöveg → hover grafit; másodlagos grafit keret → hover grafit kitöltés; szöveges: aláhúzás + nyíl → erdőzöld aláhúzás; sötét felületen tört fehér kitöltés / erdőzöld szöveg → hover fehér. Szögletes, Archivo Medium. Fókusz: 2 px erdőzöld keret (sötéten tört fehér).
- **Parti narancs:** csak jelzés (pl. „Nevezés nyitva” címke, „Ma nyitva” pötty) – nem gomb, nem keret, nem fókusz, nem szöveg tört fehéren (2,8:1).
- **Nyitva / zárva jelzés – NYITOTT (Norman, 2026. 11. 09.):** kipróbálva: örökségzöld négyzet „Nyitva · 07.00–18.00” / narancs „Zárva · 07.00–18.00” – a zárt forma félreérthető, visszaállítva az eredetire („Ma nyitva · 07.00–18.00”, narancs négyzet). A végén döntünk.
- **Fejléc (2026. 11. 07.):** desktop: bal oldalt harmadlagos kompakt (csak BCM), 88 px magas, védőtér a brand book szerint; jobbra menü (Archivo Medium 16) + kis elsődleges „Hívás” gomb; ragadós, tört fehér, alsó vonal (statikus, nincs animáció); Horgászat-almenü egyszerű lenyíló lista vonalakkal. Mobil: lásd Tervezés › Hero v0.2 (lebegő Hívás gomb jobb alul görgetés után).
- **Mobil gyorselérés: B változat** – nincs állandó alsó sáv; Árak és Útvonal minden oldal alján egy „Gyors infó” blokkban a lábléc előtt. Hívás: lebegő gomb a jobb alsó sarokban (2026. 11. 08.).
- **Lábléc (vázlat, a linkoszlopok nem véglegesek – Norman, 2026. 11. 08.):** erdőzöld; bal 4 hasáb: elsődleges lockup tört fehérben + halőrház telefon, e-mail, cím, nyitvatartás; jobbra három linkoszlop: Horgászat · Látogatás (Szállás, Versenyek, Blog, Kapcsolat) · Egyesület (Egyesület és vezetőség, Alapszabály, GYIK, Facebook, Instagram; Jubileum a 2. ütemben); alul vonal, © 2027 BCM Kovácshida Horgászegyesület, adatvédelem, impresszum, jobbra „Komoly horgászat. Valódi vizek.”
- **Képkezelés (2026. 11. 07.):** szöveg nem kerül a fotóra (mellette vagy alatta áll); képaláírás 13 px, grafit 70%; nincs keret, árnyék, lekerekítés.
- **Ikonok:** a 19 szögletes ikon csak információhordozóként (szolgáltatások, Gyors infó, Kapcsolat), díszítésre nem; 26 vagy 42 px.
- **Jubileum: 2. ütem.** Most csak az alapoldal épül; a /jubileum oldal, a főoldali jubileumi sáv és a jubileumi elemek (örökségbarna, „50” jel) később.
- **A vizuális irány megbeszélése lezárva (2026. 11. 07.).** Utána: tervezés desktoppal (lásd lent).

## Tervezés
- **Alapelv (Norman, 2026. 11. 08.):** csak olyan felületet és rendszert tervezünk, ami statikus Astro-oldalon a legegyszerűbb git-alapú CMS-sel (Keystatic) megépíthető, és nem kér kézi adminisztrációt. Ami számolható (eltelt napok, „még X nap”, múlt / jövő), az számolódik, nem mező.
- **Desktop először** (Norman, 2026. 11. 07.); minden szekciónál rögzítjük a mobil sorrendet és ami elmarad / rövidül.
- **Főoldal · Hero v0.1** (Figma: `02 · Desktop · Főoldal` 757:108, frame 757:109; jóváhagyásra vár):
  - Nav két sorban: erdőzöld info-sor (42) – ma nyitva (narancs négyzet), napijegy-ár, halőrház, Hívás; alatta rács-menü (88) – logó az 1–2. hasábban, 5 menüpont 2-2 hasábon, vékony függőleges vonallal és 01–05 sorszámmal („menetrend-tábla”). Ez felülírja a korábbi „fehér csík” fejléc-javaslatot.
  - Videó teljes szélességben (100svh − nav), szöveg nincs rajta; alatta képaláírás + „Videó megállítása”.
  - Szövegblokk: H1 (SEO) 13 px az 1–2. hasábban, tagline 110 px a 4–12. hasábban, bevezető 20 px + gombok, jobbra márkaígéret 13 px; 110 / 177 levegő.
- **Hero v0.2** (2026. 11. 08., Norman visszajelzése alapján; a v0.1 backupként: 770:108):
  - **Hírsáv** a videó alatt, a hajtás fölött (CMS, csak ha aktív): „Verseny folyamatban” (narancs címke-cella, grafit szöveg 4,9:1) és „Friss telepítés” (hajnalzöld cella, fehér szöveg 5,1:1); ha mindkettő él, egymás alatt. A jelenlegi oldal két felső sávját váltja.
  - Videó magassága = 100svh − nav − hírsáv − 42 → 1440 × 900-on a „Videó megállítása” sor a hajtás fölött van.
  - **Nav görgetve** (771:109): az info-sor marad, a sorszámok eltűnnek, menüsor 88 → 56, logó 33 → 26 (130 → 98 px).
  - **Megamenü · Horgászat** (771:142): aktív cella erdőzöld; panel: 1–2. hasáb bevezető, 3–8. öt nagy link (42 px) sorszámmal + segédsor, 9–12. kép + élő ár a rámutatott ponthoz, alul Ma nyitva + „Minden ár egy oldalon”; az oldal grafit 40%-kal sötétül.
  - **Mobil** (a desktop mellett, x = 1600): Hero + nav (778:108) – info-sor 32 (Ma nyitva + Hívás →), menüsor 56 (BCM + Menü), rövid hírsáv, videó = 100svh − 88 − hírsáv − 42; Görgetve (778:151) – csak a 56 px-es menüsor + **lebegő Hívás gomb a jobb alsó sarokban** (64 × 64; csak a hero alja után, hogy ne takarja a hírsávot / szünet gombot); Menü nyitva (778:167) – teljes képernyős lap, Horgászat kinyitva, alul Ma nyitva + halőrház + Hívás.
  - **Megamenübe később: Alapszabály** (6. pont; most nincs benne). Desktop: 742 → 826 px, 1440 × 900-on elfér, 1366 × 768-on nem → sormagasság 84 → 68 vagy két hasáb. Mobil: 76 px szabad hely, a 6. alpont (52 px) elfér.
  - Nyitott: a hírsáv és az info-sor helyének cseréje (desktopon is).
- **Gyors infó v0.1** (2026. 11. 08.; desktop 782:109, mobil 782:154): a mostani „gyorslinkek” utódja – főoldalon a hero alatt, a többi oldalon a lábléc előtt (ugyanaz a komponens). Négy rácscella (3-3 hasáb, sorszám, 42 px-es érték, segédsor, link): 01 Nyitvatartás (narancs jelzés) · 02 Napijegy + „Bankkártya · OTP SZÉP-kártya” + egyszínű kártyalogó-sor · 03 Útvonal · 04 Utolsó telepítés. Alatta GYIK-sor (4 kérdés + Összes kérdés). Mobil: 4 sor, 26 px-es érték + nyíl, alatta GYIK-lista. A GYIK-kérdések helykitöltők.
- **Kártyás fizetés / SZÉP-kártya** (a jelenlegi lebegő banner helyett, javaslat): desktop info-sor („Bankkártya · OTP SZÉP-kártya”), Jegyek és árak oldal (logókkal), megamenü segédsor, Gyors infó + lábléc. Nincs lebegő banner. Szöveg: „Fizess bankkártyával vagy OTP SZÉP-kártyával.” A kártyalogók szín- és méretszabályait a kibocsátók útmutatójából ellenőrizni.
- **Telepítések · főoldali szakasz v0.1** (2026. 11. 08.; desktop 795:168, mobil 796:2; a Gyors infó után, a Versenynaptár előtt – Norman: fontosabb, mint a versenyek): a szám a főszereplő. Fejléc: „Telepítések 2027” + „Legutóbbi telepítés” (H2) + „Összes telepítés →”. 1–4. hasáb: **800** (Szám XL) + kg, alatta dátum + „4 napja”; 5–8.: „Ponty → Új-tó” (H3), „2,5 kg-os átlagsúly, kb. 320 hal.” (Bevezető), megjegyzés, „A telepítés fotói →”; 9–12.: fotó (4:3) + képaláírás. Alatta két sor: **Következő telepítés** (dátum vagy csak hónap; ha nincs, a sor eltűnik) · **Idén eddig** (pl. 5 telepítés · 3 400 kg). Mobil: egymás alatt, szám 110. CMS `telepitesek`: dátum, tó, tételek (halfaj · kg · átlagsúly), megjegyzés, fotó / blogbejegyzés, következő (dátum / hónap / üres) – **nincs cím-mező**, a cím a halfajból és a tóból áll össze; számolt: összes kg, darab, eltelt idő, idei összesítő. A hírsáv „Friss telepítés” sávja ugyanebből jön (7 nap); a Gyors infó „04 Utolsó telepítés” cellája így duplikáció (nyitott).
- **Telepítések v0.2 · sötét** (2026. 11. 08.; desktop 797:2, mobil 797:26, x = 2680 / 4200 – az eredeti v0.1 a helyén): ugyanaz erdőzöld felületen (theme-brand), tört fehér szöveg, vonalak tört fehér 25%, fotó-helykitöltő tört fehér 12%. Cél: a szakaszok egyhangúságának megtörése, a főoldal csúcspontja.
- **Telepítések – módosítás (2026. 11. 08., Norman: a „hány napja” a legfontosabb; mind a 4 frame-en):** a Szám XL az eltelt napok száma („4” + „napja”; 0 → „Ma”, 1 → „Tegnap”), alatta a dátum a nap nevével; mellette „800 kg ponty” (H3) és „Az Új-tóba, 2,5 kg-os átlagsúllyal – kb. 320 hal.” A kg így a második szint.
- **Versenynaptár v0.2 (BACKUP, x = 2680 / 4200)** (2026. 11. 08.; desktop 798:2, mobil 798:171; Norman: visszaállás a v0.1-re): az egyhangúság miatt újratervezve. Nincs óriás szám (az a Telepítéseké), nincs fotó. Fejléc: „Versenyek 2027” (H2) balra, bevezető mondat a 7–12. hasábban, a link alul. **Szezonsáv:** a 12 hasáb = 12 hónap; minden verseny egy 68 px magas oszlop a dátumánál, szélessége a hossza; a következő narancs, a lezárt 30%-os; „Ma” függőleges jelölő; alatta hónapcímkék (a szezonon kívüliek halványak). Alatta 1–6. hasáb: a következő verseny (sorszám · „még 23 nap”, név H3, dátum · tó · időtartam, állapot, Nevezés: hívás + Kiírás (PDF)); 7–12. hasáb: „A szezon” lista (sorszám, dátum, név + tó, állapot vagy „Eredmények →”). Mobil: sáv 335 px-en betűs hónapokkal, utána a következő verseny, majd a lista. Az üres állapot (788:169) még a v0.1 nyelvén van – a v0.2 elfogadása után igazítani. **Módosítás (Norman, 2026. 11. 08.):** a szezonsáv (timeline) törölve – nincs sok értelme; a Kiírás (PDF) gomb kikerült, a helyén „+ Naptárba”. A szakasz most: fejléc (H2 + bevezető) → 1–6. hasáb következő verseny (név, dátum · tó · időtartam, Nevezés: hívás + „+ Naptárba”) · 7–12. hasáb „A szezon” lista → „Teljes versenynaptár és eredmények →”. **Fejléc (Norman, 2026. 11. 08., 1. ötlet):** nincs külön fejlécsor – a cím maga a következő verseny: címke „Versenyek 2027 · Következő · még 23 nap”, alatta a verseny neve H2-ben; „A szezon” lista ugyanazon a vonalon indul a 7–12. hasábban. Desktop 675, mobil 1012 px magas.
  - **Állapotok elvetve (Norman, 2026. 11. 08.):** nem lesz tervezett / nevezés nyitva / megtelt / eredmények állapotmező (túl sok adminisztráció). A címke helyén **„+ Naptárba”** link (.ics, az Astro építéskor generálja versenyenként). Múlt / jövő a dátumból; ha az opcionális „eredmény” szövegmező ki van töltve, „Eredmények →”. A narancs csak a következő versenyt jelöli (számolt).
  - **CMS `versenyek` (egyszerűsítve):** név · tó · kezdés (dátum + óra) · vége (dátum + óra) · kiírás PDF (opcionális) · eredmény (opcionális szöveg). A díj, helyek, határidő, állapot kikerül.
  - **Tólezárás-infó (Norman: plusz infó a nem versenyzőknek, egyelőre marad ötletként):** „Újra horgászható: máj. 16., 08.00-tól” a verseny végéből; „közben nyitva: Kertalja-tó, Új-tó” a tavak listájából.
- **Versenynaptár · főoldali szakasz v0.1 – AKTÍV, „így hagyjuk”** (2026. 11. 08.; desktop 787:169, mobil 787:251, a helyén; Norman: a v0.2 helyett vissza). **Módosítás:** a Kiírás (PDF) gomb helyén „+ Naptárba” link; az „Utána jön” sorokban az állapotcímke helyén „+ Naptárba” (desktop táblafejléc: „Naptár”; mobilon minden sorban). ~~A kiemelt verseny „Nevezés nyitva” címkéje és a díj / helyek / határidő sorok egyelőre maradtak~~ → **kivéve (Norman, 2026. 11. 09.):** a címke helyén a számolt „Még 23 nap”, az adatsorok: Tó · Időtartam (desktop 1160, mobil 1241 px). A kiírás PDF a CMS-ben opcionális mező marad (nem biztos, hogy lesz feltöltve; ha üres, nem jelenik meg semmi). Eredeti leírás: a régi 3 oszlopos, összes versenyt mutató lista helyett. Fejléc: címke + „Következő verseny” (53) + „Teljes versenynaptár →”. **Kiemelt következő verseny:** óriás napszám (177 px, 1–3. hasáb) + dátumtartomány; 4–8. hasáb: állapot-címke (Nevezés nyitva – narancs) + „Még 23 nap” (szöveg, nem animált), név (42), adatsorok (tó, időtartam órától–óráig, nevezési határidő, díj, szabad helyek), gombok: „Nevezés: hívás” + „Kiírás (PDF)”; 9–12. hasáb: előző évi fotó + képaláírás (pl. legnagyobb hal). **„Utána jön” indulási tábla:** 3–4 verseny – dátum (42 px nap + hónap), név, tó, időtartam, állapot-címke (Tervezett · Nevezés nyitva · Megtelt), nyíl; alatta link a teljes naptárra (`/versenyek`). Mobil: napszám 110, 3 adatsor, gombok egymás alatt, tábla 2 soros elemekkel. A régi „nap a négyzetben” helyett keret nélküli nagy szám (svájci). Dátumok és nevek helykitöltők.
  - Állapotok (CMS `versenyek.allapot`): tervezett · nevezés nyitva · megtelt · folyamatban (→ a hírsáv is jelzi) · lezárt (→ eredmény a /versenyek oldalon). Új mezők: szabad helyek, előző évi fotó + kiemelt eredmény. (Norman: az infó-gazdag változat egyelőre jó; nem biztos, hogy minden mező – díj, helyek, állapot – megmarad.)
- **Versenynaptár · üres állapot v0.1** (2026. 11. 08.; desktop 788:169, mobil 788:227): akkor jelenik meg, ha a CMS-ben nincs tervezett / nevezés nyitva / megtelt verseny (mind lezárt). Fejléc: „Versenynaptár 2027” + „A szezon véget ért” + „Eredmények 2027 →”. Bal oldalon óriás évszám (következő szezon, Szám XL) + „A következő szezon” címke; jobbra köszönő mondat (H5), „A 2028-as versenynaptár várhatóan [január]-ban jelenik meg. Addig is napijeggyel várunk a parton.”, gombok: Eredmények 2027 + Facebook. „A szezon számokban” 4 cella: versenyek, nevezők, legnagyobb hal, szezon bajnoka (a lezárt versenyek eredménymezőiből számolva vagy kézzel a beállításokban). „Legutóbbi eredmények”: utolsó 3 lezárt verseny – dátum, név, tó, győztes, Eredmények →. Új CMS-mezők: `versenyek.gyoztes`, `versenyek.legnagyobbHal`; `beallitasok.kovetkezoNaptarMegjelenes`.
  - **Vissza az eredeti v0.1 mintára (Norman, 2026. 11. 08.)**, a v0.1 versenynaptárhoz igazodva: fejlécsor (címke „Versenynaptár 2027” + H2 „A szezon véget ért” + „Eredmények 2027 →”), vonal, „2028” (Szám XL) + „A következő szezon”, jobbra köszönő mondat (H5) + naptár-megjelenés mondat + Eredmények 2027 / Facebook gomb; szezonszámok H3; fotó nincs. (Közben kipróbált és elvetett: v0.2-es fejléc, Display cím + kifutó fotó.) Desktop 1304, mobil 1185 px.
  - **Szezonszámok (Norman, 2026. 11. 09.):** 01 Versenyek (számolt) · 02 Versenynapok (számolt a dátumokból) · 03 Összes fogás (kg, a versenyenkénti „fogott kg” összege) · 04 Legnagyobb hal (a versenyenkénti maximum). A „Nevezők” és a „Szezon bajnoka” kikerült (nincs ilyen). Ha egy versenynél a kg-mező üres, kimarad az összegből; ha egyiknél sincs kitöltve, a cella eltűnik.
  - **Legutóbbi eredmények:** a sor linkje („Beszámoló →”, mobilon a sor nyila) a versenyhez kapcsolt **Verseny kategóriás blogbejegyzésre** mutat (szöveg + galéria); ha nincs bejegyzés, a link nem jelenik meg.
- **Tavaink v0.1** (2026. 11. 08.; desktop 809:2; mobil 850:2): a mostani bemutató + cikcakkos tavak helyett egy szakasz. Címke „Tavaink” + H1 állítás a 4. hasábtól („Baranya legnépszerűbb nagyhalas horgásztavai, 1977 óta.”) + bevezető; tények sora (1977 · 3 tó · 30 ha · 4 km Harkánytól); kifutó légifotó 1440 × 720 + képaláírás; három tó hasábja (sorszám, név H3, 2 soros jellemzés, „7,2 ha · 1976 óta”) – tavankénti link nincs (Norman); gomb: „Mindhárom tó részletesen” → `/tavak`. Adatok: Szödönyi 7,2 ha / 1976 · Kertalja 9,8 ha / 1984 · Új-tó 11,4 ha / 1995; a „30 ha” marad (Norman). A `/tavak` oldal kapja a hosszú szöveget (cikcakk, teljes adatsor, medertérkép, tavankénti telepítés / verseny). CMS `tavak`: + rövid leírás (főoldal) és hosszú leírás külön mező, jelleg, keletkezés, víztérkód.
- **Miért nálunk v0.1** (2026. 11. 09.; desktop 820:2, mobil 823:2): címke + H2 tagline 2 „Sporthorgászatra tervezve.”; a márkaígéret három sorban – 01 Nagy halak. · 02 Rendezett part. · 03 Korrekt ár. (H1 a 2. hasábtól, bizonyíték Bevezetőben + link a 8. hasábtól: Telepítések / Horgászrend / Jegyek és árak); „Ami a parton vár”: 6 cella ikonnal (Sátrazás, Áramvételezés, Zuhany + WC, Büfé, Vendégház, Halőrház), desktopon 42 px, mobilon 2 × 3 rács 33 px. Az autótilalom a nyugodt part okaként szerepel, nem hátrányként. Szövegek helykitöltők (áram helye, büfé nyitvatartása ellenőrizendő).
- **Új ikon: `ikon/sator`** (2026. 11. 09.; Graphics oldal, ikonkészlet 497:3, komponens 821:146): szögletes nyeregsátor – talajvonal, háromszög test, csúcsrúd, háromszög bejárat; 96 px rács, 6 px vonal, miter, erdőzöld (a kupolás első változat elvetve: nem szögletes).
- **CTA v0.1** (2026. 11. 09.; desktop 824:2; mobil még nincs): a főoldal vége, a lábléc előtt. H1 „Mikor jössz?” + bevezető (napijegy a halőrháznál, kérdéssel hívd a halőrházat) + „Ma nyitva · 07.00–18.00” (narancs jelzés, számolt). Három nagy akciócella (4-4 hasáb, 220 px): 01 Hívás – erdőzöld kitöltés, telefonszám H3 (`tel:`) · 02 Útvonal – Kovácshida, Google Térkép · 03 Jegyek és árak – „[ár] Ft-tól”, kártya / SZÉP; a másik kettő grafit keretes (nagy másodlagos gombként). Alatta „Fontos oldalak”: Szállás · Versenyek · Horgászrend · Házirend · GYIK · Kapcsolat. Eseménymérés: a három cella a fő konverzió.
- **Főoldal – új sorrend (Norman, 2026. 11. 09.; több kép, két szöveges szakasz ne álljon egymás után):** 1 Hero (videó) · 2 Gyors infó (+ GYIK-sor) · 3 Versenynaptár · 4 Telepítések (erdőzöld; csere: Norman, 2026. 11. 09.) · 5 Tavaink (kifutó légifotó) · 6 Miért nálunk (fotó nélkül) · 7 Szállás · 8 CTA (szezonok + megközelítés, erdőzöld) · 9 Blog · 10 Szabályzatok (csere: Norman, 2026. 11. 09.) · 11 Támogatás (1%) · lábléc. Elhagyva a régi főoldalról: külön Galéria-szakasz (a Blog része), külön GYIK (a Gyors infóban van), beágyazott Google-térkép. **Összerakva:** szekció „03 · Főoldal egyben” (853:224) – desktop 853:225, mobil 853:683 (klónok; a forrás-frame-ek a `02 · Desktop · Főoldal` szekcióban).
- **Miért nálunk – fotókkal (2026. 11. 09.): ELVETVE, vissza a v0.1-re (Norman, 2026. 11. 09.)** – fotó nélkül: sorszám 1. hasáb, állítás H1 a 2. hasábtól, bizonyíték + link a 8. hasábtól. Desktop 1256, mobil 1511 px.
- **Főoldal finomítás (Norman, 2026. 11. 09.; forrás-frame-eken és az összerakott oldalon is):**
  - Versenynaptár: az előző évi fotó + képaláírás kikerült (a 9–12. hasáb üres marad – svájci aszimmetria); a nagy napszám marad.
  - Szabályzatok: fotók ki – a kártyák helyén felső vonal + sorszám, H3, egy sor, „Módosítva”, link (desktop 624, mobil 861 px).
  - Gyors infó sorrend: 01 Nyitvatartás · 02 Utolsó telepítés · 03 Napijegy · 04 Útvonal.
  - Hero hírsáv (javítva, Norman, 2026. 11. 09.): a sáv tört fehér marad; csak a színes címke-cella („Verseny folyamatban” narancs, „Friss telepítés” hajnalzöld) fut ki balra a viewport széléig, a címke szövege a margón + padding (desktop 84, mobil 32 px) áll; az üzenet és a link grafit, alul 1 px vonal. (A teljes szélességű színes sáv túl sok volt.)
  - Versenynaptár felső része (Norman, 2026. 11. 09.): balról jobbra **szakaszcím → szám / dátum → leírás és adatok**. 1–3. hasáb: címke „Versenynaptár 2027” + H2 „Következő verseny” + „Teljes versenynaptár →”; 4–6. hasáb: Szám XL napszám + dátumtartomány; 7–12. hasáb: címke + visszaszámlálás, név, adatsorok (teljes 7–12. szélességben), Nevezés: hívás + „+ Naptárba”. A külön fejlécsor és vonal megszűnt. Desktop 1416 → 1292 px. Mobilon marad az egymás alatti sorrend.
  - **Módosítva (Norman, 2026. 11. 09.):** bal oldal (1–6. hasáb) egy oszlop: címke → H2 „Következő verseny” → alatta nagyban a **napintervallum „12–16”** (Szám XL; a kezdő nap teli grafit, a „–16” grafit 25% – a szám egyben mutatja a kezdést és a hosszt) → „Május · szerda–vasárnap” → „Teljes versenynaptár →”. Egynapos versenynél csak a kezdő nap. Jobbra (7–12.) a részletek változatlanok. **Mobilon is** (787:251): címke → H2 → „12–16” (297 px széles) → „Május · szerda–vasárnap” → Nevezés nyitva → név…; a fejléc alatti vonal kikerült; mobil 1278 px.
  - Lábléc felső sora kisebb: halőrház-telefon H2 → H4, alatta a Hívás gomb.
  - **Mobil lebegő Hívás gomb elvetve** (Norman): a CTA és a lábléc hívása elég; a 778:151 frame-en rejtve.
  - Az ismétlődő szakaszfejléc marad (a ritmusból felismerhető az új szakasz); a 13 px-es címkék maradnak.
  - Hossz: desktop 15 336 → 14 018, mobil 16 240 → 14 698 px.
- **Tavaink mobil** (850:2): cím, tények 2 × 2-es rácsban, kifutó légifotó 375 × 250, a tavak egymás alatt, teljes szélességű gomb. A címet Norman átírta: „50 éve Baranya legnépszerűbb nagyhalas horgásztava”.
- **Szállás v0.1** (2026. 11. 09.; desktop 833:2, mobil 835:2): címke + tagline 3 „Vízpart, amihez visszatérsz.” + bevezető; **kifutó fotószalag** – 5 álló kép (desktop 530 × 662, mobil 280 × 350, 4:5), az 1. hasábnál indul, jobbra kifut (CSS scroll-snap; desktopon „01 / 05” + lapozó nyilak); három típus ikonnal (Vendégház · Sátrazás · Lakókocsi + áram), „[ár] Ft / éj” az árlistából; „Érdeklődés: hívás” + „Szállás részletesen →”.
- **Új ikon: `ikon/lakokocsi`** (842:146): szögletes lakókocsi oldalnézetben – lapos tető, ferde eleje, ajtó, vonórúd, kör kerék; ablak nincs; az alsó vonal a keréknél megszakad. A Szállásban az áram-villám helyett.
- **CTA v0.4 – átalakított** (2026. 11. 09.; desktop 844:2, mobil 850:92; a v0.1 és a v0.3 megmaradt): „Mikor jössz?” + szezontáblázat + 3 akciócella + **Megközelítés** (cím, menetidő, széles statikus térképkép → Google Térkép, nincs beágyazás / süti-banner) + Fontos oldalak. A Szabályzatok linkcsoport kikerült. Az összerakott oldalon erdőzöld alapon.
- **Szabályzatok v0.1** (desktop 852:2, mobil 852:104): címke + tagline 4 „Tiszteld a vizeket.” + bevezető; három képes kártya (4:3 fotó, sorszám, H3, egy sor tartalom, „Módosítva: …” a CMS `oldalak` utolsó módosításából, „Elolvasom →”).
- **Blog v0.1** (desktop 852:178, mobil 852:288): „Blog · hírek és galéria” + H2 „Friss a parton.”; balra a legfrissebb bejegyzés nagy képpel (750 × 500, 3:2) + kategória · dátum + H2 cím + kivonat + „Tovább →”; jobbra 4 további bejegyzés bélyegképpel (110 × 110); „Minden bejegyzés →” + „Galéria →”.
- **Támogatás (1%) v0.1** (desktop 852:372, mobil 852:457): vékony sáv fehér váltó felületen a lábléc előtt; H3 „Adód 1%-ával a vizeket támogatod.” + egy mondat; jobbra adószám (beállítások) + „Adószám másolása” (pár soros script).
- **Lábléc v0.1** (2026. 11. 09.; desktop 862:2, mobil 863:2; az összerakott oldal végén is): erdőzöld. Felül címke „BCM Kovácshida Horgásztavak” + tagline 1 (H2); jobbra „Ma nyitva”, halőrház-telefon nagyban (+36 20 394 8516), tört fehér Hívás gomb. Öt hasáb: **Elérhetőségek** (halor@kovacshidaitavak.hu, 7847 Kovácshida, külterület 0112 hrsz, Útvonaltervezés, Facebook, Egyesület és vezetőség) · **Horgászat** (Tavak, Jegyek és árak, Telepítések, Versenyek) · **Látogatás** (Szállás, Blog, Galéria, Kapcsolat, GYIK) · **Információk** (Horgászrend, Házirend, Alapszabály; a Támogatás link 2026. 11. 10. kikerült) · **Nyitvatartás** (4 szezon). Jogi sor: „Copyright © BCM Kovácshida Horgászegyesület 1977–2027. Minden jog fenntartva.” (évszám automatikus) · Adatvédelem · Impresszum · a mostani oldal nyilatkozata („Az egyesület csak ezen honlapján közölt adatokért vállal felelősséget. Ez a weboldal nem gyűjt személyes információt.” – a felkiáltójel pontra cserélve). Zárás: teljes szélességű BCM felirat (harmadlagos kompakt, tört fehér) + K4 sávos sarok tónusosan. Adószám (19944544-1-02) a fölötte lévő Támogatás sávban. Mobil: egymás alatt, a linkek 2 × 2 hasábban.
- **Elnevezés:** a blog neve a weben **Blog** (nem „Napló”; Norman, 2026. 11. 09.).
- **Tipográfiai rendszer a Figmában** (2026. 11. 08.): 15 „Web/…” szövegstílus (Display, H1–H6, Bevezető, Szöveg, Felirat, Link, Kis szöveg, Címke, Címke link, Szám XL), a betűméret a „Web · Tipográfia” változókra kötve (Desktop / Mobil mód, Lumos-tokennevekkel). Minden web-frame szövege ezekre kötve; új szöveghez mindig ezek közül kell választani. Megfeleltetés a tokenekkel: `docs/BCM_atadas_fejlesztes.md`.
- **/versenyek aloldal – irány (2026. 11. 08., még nincs megtervezve):** a teljes szezon hónapokra bontva (a hónap címke, alatta menetrend-sorok); a kiemelt következő verseny ugyanaz a komponens, mint a főoldalon. A lezárt versenyek a listában maradnak, győztessel és súllyal. **Első körben lenyíló sor** (Norman): kinyitva kiírás (PDF), nevezés (hívás) és az eredmény szövegesen. Alul: a nevezés menete, versenyszabályzat-összefoglaló, halőrház. Szezonzáráskor felül sáv („A 2028-as naptár …”), alatta az eredmények maradnak – az aloldalon nincs üres állapot. Később: évváltó (előző szezonok), eredménytábla. **Versenyenkénti saját aloldal (`/versenyek/[verseny]`, Event strukturált adat, megosztható link): 2. ütem.**
- **GYIK modal (Norman, 2026. 11. 09.; desktop 874:280, mobil 874:411, a Gyors infó mellett x = 2680 / 4200):** csak a főoldalon. A Gyors infó kérdése alapból link a `/gyik#[slug]`-ra; a főoldali script ezt `<dialog>`-ban nyitja (a válaszok építéskor az oldalba kerülnek). Desktop: középen, 4–9. hasáb (639 px), tört fehér, szögletes, háttér grafit 40%; „Gyakori kérdés” címke + „Bezárás ✕” jobb felül, kérdés H4, válasz (Szöveg), vonal, „Összes kérdés →”. Mobil: alsó lap teljes szélességben. Bezárás: gomb, Esc, háttérre kattintás; animáció nincs; hosszú válasz az ablakon belül görget. Más oldalakon a kérdés a `/gyik`-re visz.
  - **Melyik 4 kérdés kerül a Gyors infóba – CMS:** a `gyik` gyűjteményben „Kiemelt a főoldalon” jelölő (igen / nem) + „sorrend”; építéskor az első 4 kiemelt jelenik meg sorrend szerint (ha 4-nél több van bejelölve, a többi nem látszik – a CMS mezőleírásában jelezni). A modal ugyanannak a bejegyzésnek a kérdés + válasz mezőjét mutatja; nincs külön szöveg.
- **GYIK:** saját aloldal, `/gyik` (döntés 2026. 11. 08.; a sitemapban a Kapcsolat alatt). A Gyors infó 4 kérdése maradhat; a jelenlegi GYIK-et Norman átadja, és bővítjük, hogy legyen elég tartalom.

## Figma – Web oldal (728:203), állapot 2026. 11. 08.
- `01 · Sitemap` (735:676) – **Sitemap v0.3** (738:469) + a v0.1 és v0.2 archívként (50% átlátszó) mellette (732:15, 784:110); komponens: `web/sitemap-csomopont` (Fő / Aloldal / Szakasz / Kiegészítő).
- `02 · Desktop · Főoldal` (757:108) – Hero v0.2 (757:109), Nav görgetve (771:109), Megamenü · Horgászat (771:142); mobil mellettük (778:108, 778:151, 778:167); Gyors infó v0.1 (782:109, mobil 782:154); Telepítések v0.1 (795:168, mobil 796:2) + v0.2 sötét (797:2, 797:26, x = 2680 / 4200); Versenynaptár v0.1 aktív (787:169, mobil 787:251) + v0.2 backup (798:2, 798:171, x = 2680 / 4200); Versenynaptár · üres állapot (788:169, mobil 788:227); Tavaink (809:2); Miért nálunk (820:2, mobil 823:2); CTA (824:2); jegyzetek x = 2080; v0.1 backup (770:108) x = 2680; 12 hasábos layout grid (margó 68, köz 26), mellette megjegyzések.

## MVP – a főoldalhoz szükséges oldalak és CMS (2026. 11. 09.)
A főoldal minden linkje élő oldalra mutasson induláskor.
| Oldal | Honnan linkelt | CMS / adat | MVP-ben |
|---|---|---|---|
| `/arak` Jegyek és árak | Gyors infó, CTA, Miért nálunk, megamenü | `arlista` | teljes |
| `/telepitesek` | Gyors infó, Telepítések, hírsáv, Miért nálunk | `telepitesek` + bevezető (`oldalak`) | teljes (lista + galéria) |
| `/versenyek` | Versenynaptár, nav | `versenyek` + .ics végpont versenyenként | teljes (lenyíló sorok) |
| `/tavak` | Tavaink, megamenü | `tavak` | egyszerű (3 tó, hosszú leírás, fotók) |
| `/szallas` | Szállás, nav | `arlista` (szállás) + statikus szöveg | egyszerű |
| `/horgaszrend` · `/hazirend` · `/alapszabaly` | Szabályzatok, megamenü, lábléc | `oldalak` | teljes (szöveges oldal-sablon) |
| `/blog` + `/blog/[bejegyzes]` + kategóriaszűrő | Blog, nav, Versenynaptár beszámoló, „Galéria →” | `blog` | teljes (a régi hírek / albumok átköltöztetésével + `_redirects`) |
| `/gyik` | Gyors infó, GYIK modal, Kapcsolat ▾ | `gyik` | teljes |
| `/kapcsolat` | nav, CTA, lábléc | `beallitasok` (+ szezon-komponens) | teljes |
| `/egyesulet` | Kapcsolat ▾, lábléc | `szemelyek` + `oldalak` | egyszerű (történet + vezetőség, hozzájárulással) |
| `/adatvedelem` · `/impresszum` | lábléc | `oldalak` | kötelező, szöveges |
| 404 | – | – | egyszerű |
| Közös (minden oldalon) | nav, megamenü, Gyors infó, lábléc | `beallitasok` (telefon, e-mail, cím, nyitvatartás, adószám, linkek) | – |
- **2. ütem:** `/versenyek/[verseny]`, `/jubileum`, `/halallomany` (bemutató oldal a halfajokról és az állományról; egy szakasza a telepítési adatokból számolt – Norman, 2026. 11. 18.).
- A lábléc „Támogatás (adó 1%)” linkje **kikerült** (Norman, 2026. 11. 10.: nem kell); a főoldali Támogatás sáv marad.

## Nyitott
- Árak, nyitvatartás, szabályzat szövege a jelenlegi oldalról (Norman).
- Vendégház kapacitása, felszereltsége; horgászhelyek tavanként (később).
- Versenynaptár 2027 (helykitöltő).
- ~~CMS kiválasztása~~ – **Keystatic Cloud** (Norman, 2026. 11. 13.; a 2026. 11. 09-i Sveltia-döntést váltja). **Indok:** egyszerű belépés nem hozzáértőknek – a titkárnak nem kell GitHub-fiók, Keystatic Cloud-fiókkal lép be (ingyenes csomag: csapatonként max. 3 felhasználó; Pro 10 $/hó-tól). Admin: `kovacshidaitavak.hu/keystatic`, a belépés a Keystatic Cloud oldalán történik. **Kötelező szabályok, hogy bármikor vissza lehessen állni (pl. Sveltiára) adatköltöztetés nélkül:**
  1. **Markdown** (`.md` + frontmatter) a hosszú szövegeknél, nem Markdoc (`.mdoc`); egyéb adat YAML / JSON.
  2. **A képek a repóban**, bejegyzésenként külön mappában; a Keystatic Cloud Images **nem** használjuk.
  3. A tartalomfájlok szerkezete egyezzen az Astro `content.config.ts` gyűjteményeivel.
  **Ár:** a belépés és a repó elérése a Keystatic Cloudon (Thinkmill) megy át – ez külső függés; a `/keystatic` útvonalhoz Cloudflare-adapter kell (a többi oldal statikus marad). **Nagy fotók:** feltöltéskori automatikus kicsinyítés GitHub Actionnel (max. 2400 px, ~80%); ha a repó mégis túl nagyra nő (> 1 GB), a galériaképek Cloudflare R2-be költöznek. Mérlegelve és elvetve: Sveltia (GitHub-fiók kell minden szerkesztőnek), Keystatic GitHub módban (ugyanígy), Pages CMS (külső hosztolt app írási joggal a repóhoz), Sanity (a tartalom külső felhőben, webhook, import), Stacki Studio hosztolva (Workers Paid + Containers) – a Stacki desktop / Studio helyi módban fejlesztői eszköznek marad.
- `_redirects`: 4 bizonytalan album–hír párosítás ellenőrzése; kanonikus domain (www vagy apex).
- ~~Kapcsolat ▾ a navokon~~ – átvezetve (2026. 11. 09.): desktopon „Kapcsolat +” (mint a „Horgászat +”), nyitott állapot: „Nav · Kapcsolat + lenyíló (nyitva)” (877:280; kis panel a 11–12. hasábban – Kapcsolat · Egyesület · GYIK, aktív cella erdőzöld; 2026. 11. 17. óta a háttér sötétül, mint a megamenünél); mobil menü „Kapcsolat kinyitva” (877:400). A mobil menüben a Szállás / Versenyek / Blog jele „+” helyett „→” (nincs almenüjük).
- A mobil „Menü (nyitva)” forrás-frame (778:167) 272 px széles, a 375 px-es tartalom le van vágva – ellenőrizni (Norman).
- Helykitöltő-adatok összehangolása a terveken (bemutatás előtt): mai nyitvatartás („Ma nyitva · 07.00–18.00”) vs. a szezontáblában novemberre jelölt Tél 07.00–16.00; telepítés: hírsáv / Gyors infó (nov. 5., 600 kg ponty + 200 kg amur, Kertalja) vs. Telepítések / Blog (nov. 4., 800 kg ponty, Új-tó). A halőrház-telefon és az adószám mindenhol a valós értékre cserélve (2026. 11. 09.).
- Mobil CTA hosszú (1736 px): a „Fontos oldalak” lista mobilon elhagyható (a lábléc ugyanezt adja).
- **Töréspontok / tablet:** a Lumos tokenjei 320–1440 között fluidak, tablet-értékkészlet nincs (lumosframework.com › Tokens › „Fluid, not breakpointed”) → **teljes tablet layout nem kell.** Elrendezés-váltás csak ott, ahol a tartalom kéri (container query / auto-fit rács), a Lumos `Grid` pontjait használjuk (30 / 48 / 64rem): nav → mobil menü 64rem alatt, többhasábos szakaszok → egy hasáb 48rem alatt. A kész főoldalt 768 és 1024 px-en egyszer ellenőrizni.
- ~~Gyors infó „Utolsó telepítés” cellája~~ – marad, 2. helyen (Norman, 2026. 11. 09.).
- ~~Apró (13 px) szövegek megritkítása~~ – maradnak (Norman, 2026. 11. 09.: a nagyobb méret zavaró lenne).
