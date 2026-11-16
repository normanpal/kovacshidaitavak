# Szállás · 3. kör – a `/szallas` oldal

## Kontextus
Az 1. kör (foglaltsági adat, Keystatic) és a 2. kör (`Foglaltsag` naptár) commitolva van, push nélkül. Most maga az oldal készül el a Figma szerint:
- desktop `955:281`, mobil `957:305`, az új ágyikon `959:487`;
- a meglévő mintákból: `OldalFejlec`, `FotoSav`, vonalas sorok, `Icon`, `Button`, `Section`, Lumos `Modal` és `Slider`.

**Norman döntései:**
- **Lightbox:** Lumos `Modal` (`full-screen`) és `Slider`, új komponens nélkül.
- **Árak:** a mostani adatból, adathoz nem nyúlok.
  - Az áttekintő kártyák a `szallas` kategóriából jönnek. A `vendeghaz` és a `lakokocsi-aram` ára jelenleg üres, ezért „[ár] Ft” jelenik meg, amíg a CMS-ben ki nem töltöd.
  - A Lakókocsi szakasz sorai a `kiegeszito` kategória `lakokocsi` (1 000 Ft / nap) és `lakokocsi-behajtasi-dij` (35 000 Ft / év) tételéből jönnek.

**Szöveghez nem nyúlok:** a vendégház szövegei a Figmából (a mostani oldalról, tömörítve), a Sátrazás és a Lakókocsi helykitöltői (`[ár]`, `[Helykitöltő: …]`) változatlanok. A Bérleti díj szövegében az ár is az arlistából jön, ugyanúgy, mint a kártyákon.

## Új és módosuló fájlok
1. **`src/assets/icons/ikon-agy.svg`**
   - A Figma `ikon/agy` (`959:487`) exportja, a meglévő ikonok formájára hozva: `viewBox="0 0 96 96"`, 6-os vonal, `currentColor`.
   - Az ikonok arányosan méreteződnek, a vonal is (az `Icon` komponens viewBoxos SVG-je): 42 px-en kb. 2,6 px, 33 px-en kb. 2 px a vonal.
2. **`OldalFejlec.astro`:** új, nem kötelező `ugrok` prop (`{ href, szoveg }[]`).
   - Az ugrólinkek a bevezető alatt, vékony vonal fölött jelennek meg, sorszám és nyíl nélkül, ugyanúgy, mint az Árakon (eyebrow, aláhúzás hoverre).
   - A Telepítések és a Versenyek oldal nem adja meg, így náluk nem változik semmi.
3. **`SzallasAttekintes.astro`:** a három lehetőség, desktopon 3 × 4 hasáb vonalakkal elválasztva.
   - Kártyánként: név (H3) + ikon jobbra (42 px), sorszám nélkül. Alatta az arlista `megjegyzes`, majd az ár (H3) és az egység.
   - Mobilon soros lista: név és ár egy sorban, alatta a megjegyzés.
   - Ikonok: `vendeghaz`, `sator`, `lakokocsi`; a hozzárendelés ugyanaz, mint a főoldali `SzallasFo`-ban.
4. **`SzallasVendeghaz.astro`** (`#vendeghaz`):
   - **Fejrész:** H2 „Vendégház, saját horgászhellyel” + bevezető.
   - **Galéria:** desktopon 1 nagy kép (8 hasáb) és 2 kicsi (4 hasáb), alatta „Mind a 12 fotó →”. Mobilon Lumos `Slider` a 12 helykitöltővel, „1 / 12” számlálóval. A fotók helyén szürke helykitöltő.
   - **Lightbox:** a link Lumos `Modal`-t nyit (`variant="full-screen"`), benne Lumos `Slider` a 12 fotóval (nyilak, húzás, Esc). JS nélkül a link a galéria horgonyára visz.
   - **4 jellemző ikonnal (33 px):** vendégház, horgászhely, új ágy, áram.
   - **3 hasábos szabályok:** Bérleti díj · Érkezés és távozás · Fenntartott horgászhely.
   - **„Fontos” sor narancs négyzettel:** „A vendégházba állatot bevinni tilos.”
5. **`Foglaltsag.astro`** (a 2. körből) a `#foglaltsag` horgonnyal, alatta az oldal saját sora: „Foglalni telefonon tudsz vagy a halőrháznál.” + `Button` „Hívás: +36 …” (`tel:`, CMS). A gomb mobilon teljes szélességű.
6. **`SzallasSatorLakokocsi.astro`:** két hasáb, `#satrazas` és `#lakokocsi` horgonnyal, középen függőleges vonal.
   - Hasábonként: H2 + ikon (42 px), bevezető, vonalas ársorok, feltételek.
   - Mobilon a két hasáb egymás alatt.
7. **`SzallasFoglalas.astro`:** a Foglalás szakasz.
   - Világos szakasz, erős felső vonallal, mert a lábléc előtt nem lehet még egy erdőzöld szakasz.
   - Tartalom: címke, H2 „Hívd a halőrházat, megnézzük együtt, mikor jöhetsz.”, jobbra a telefon (`tel:`) és „Nyitvatartási időben, minden nap.”
8. **`src/pages/szallas.astro`:**
   - `OldalFejlec` (címke „Szállás”, H1 „Vízpart, amihez visszatérsz.”, bevezető, ugrólinkek: Vendégház · Foglaltság · Sátrazás · Lakókocsi és áram);
   - `FotoSav` (a vendégház a parton);
   - `SzallasAttekintes`, `SzallasVendeghaz`, `Foglaltsag` + hívássor;
   - `FotoSav` (sátor és lakókocsi);
   - `SzallasSatorLakokocsi`, `SzallasFoglalas`.
9. **Linkek:**
   - A navban a „Szállás” a meglévő `isCurrent` szabállyal lesz aktív.
   - Az Árak oldal utalása már a `/szallas`-ra mutat.
   - A főoldali `SzallasFo` „→” linkjét megnézem; ha nem a `/szallas`-ra mutat, átírom.

Csak meglévő tokeneket és text-style-okat használok; minden szögletes.

## Norman változtatásai (a fentiek helyett / mellett)
1. **Tartalom a CMS-ből, nem a komponensekben** – ez egy körbe belefér.
   - **Új gyűjtemény + Keystatic-singleton `szallas`:** `src/content/szallas/index.yaml` (a singleton mappás formája, hogy a fotók mellé kerüljenek, ahogy a `tavak`-nál), Astro-gyűjtemény `glob("index.yaml")`, magyar címkékkel.
   - **`vendeghaz` csoport:**
     - `bevezeto`;
     - `jellemzok` (4 elem: `ikon` választó – vendéghaz / horgászhely / ágy / áram / sátor / lakókocsi – és `cim` + `szoveg`);
     - `szabalyok` (3 elem: `cim` + `szoveg`);
     - `fontos`;
     - `fotok` (képlista, `image` + `felirat`, mint a `tavak.fotok`).
   - **`satrazas` és `lakokocsi`:** `bevezeto`, `feltetelek` (szövegek listája).
   - **A kezdő szövegek** a Figmából és a helykitöltőkből jönnek, változatlanul, csak a fájlba kerülnek.
   - **Fotók:** a `fotok` most üres. Amíg üres, a galéria 12 szürke helykitöltőt mutat (a Figma „Mind a 12 fotó” szerint); ha vannak fotók, a valódi darabszám és a feltöltött képek látszanak.
   - **Árak:** továbbra is az arlistából.
   - **Kódban marad:** a szakaszcímek, ugyanúgy, ahogy az Árak oldalon.
2. **Közös ugrólinkek:** új kis komponens, `UgroLinkek.astro` (lista + CSS egy helyen). Az `ArakFejlec` és az `OldalFejlec` is ezt használja; az `ArakFejlec` saját `.arak-fejlec_jump` CSS-e kikerül. Az Árak fejléc képe nem változhat: 375 és 1440 px-en előtte és utána összevetem.
3. **Mobil galéria:** ahol a Slider mind a 12 fotót mutatja, a „Mind a 12 fotó →” link nem jelenik meg (a Figma `957:305` mobilnézete is csak „1 / 12” számlálót mutat).
4. **Lightbox:**
   - `aria-label="Vendégház fotói"`;
   - a számláló („3 / 12”) egy `aria-live="polite"` régióban, így a képernyőolvasó felolvassa;
   - a fókusz a modalon belül marad (a Lumos `Modal` `<dialog>`-ja modálisan nyílik; ezt ellenőrzöm, és ha kell, kiegészítem).
5. **Telefonszám:** mindkét Hívás-gomb (a naptár alatt és a Foglalás szakaszban) ugyanabból a CMS-mezőből veszi a számot: `beallitasok.telefon`.

## Ellenőrzés
- **Képernyőképek:** teljes oldal 375 és 1440 px-en, összevetve a Figmával (`955:281`, `957:305`).
- **Ugrólinkek:** mind a 4 a saját szakaszára ugrik, a cím a nav alatt látszik.
- **Lightbox:**
  - nyílik, lapozható, Esc-re zárul, a fókusz visszatér;
  - JS nélkül a link a galériához visz.
- **Mobil galéria:** húzással lapozható.
- **Billentyűzet:** Tab-sorrend; a lightbox és a naptár gombjai elérhetők.
- **JS nélkül:** a naptár 3 hónapja látszik, minden tartalom elérhető.
- **Nav:** a „Szállás” aktív. A főoldal és az Árak linkje a `/szallas`-ra visz.
- **Általános:**
  - nincs vízszintes görgetés és nincs konzolhiba;
  - `astro check` 0 hiba, a build hibátlan;
  - a `/szallas` szerepel a sitemapben.
- **Lezárás:** állapotdoksi (3. kör kész, és hogy az ár a CMS-ben kitöltendő), commit-javaslat. Commitolni nem fogok.
