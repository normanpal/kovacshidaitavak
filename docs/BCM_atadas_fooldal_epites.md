# BCM Kovácshida – Átadás: a főoldal felépítése Astróban – 2026. 11. 10.

*Ezzel kezdd a Claude Code-munkamenetet. Részletek: `docs/BCM_atadas_fejlesztes.md` (stack, tokenek, Lumos-szabályok, dinamikus adatok), `docs/BCM_webstrategia.md` (sitemap, tartalommodell, szakaszdöntések). Ha a dokumentum és a Figma eltér, a Figma az érvényes.*

## Cél
A kovacshidaitavak.hu főoldalának megépítése Astro + Lumos alapon, a Figma `03 · Főoldal egyben` szekció alapján (desktop 1440 és mobil 375), CMS-kompatibilis (Keystatic) tartalomfájlokkal. A CMS (Keystatic) bekötése **nem** része ennek a körnek – csak a gyűjtemények fájlformátuma legyen kész rá.

## Munkamód (Norman kérése)
- Magyarul, tömören, tegezve. Szövegben mindig „BCM”. „Recepció” helyett „halőrház”. Minden szögletes.
- Méretek Figma-px-ben beszélgetésben; a kódban `rem` / `ch` / `em` (Lumos-szabály).
- Norman javításait ne írd felül; átírás előtt nézd meg a fájl aktuális állapotát.
- Megbeszélés közben ne építs, csak ha kéri. Lépésenként haladj, minden lépés végén ellenőrzés (böngésző, 375 és 1440 px; egyszer 768 és 1024 px).
- Csak olyat, ami a legegyszerűbb git-alapú CMS-sel megy: nincs admin állapotmező, ami dátumból számolható, az számolódik.
- Fotók helyén szürke helykitöltő, régi fotó nem kerül be.
- 320 px alá nem tervezünk.

## Hol fut az építés
- **Claude Code-ban, VS Code-ból, a `G:\code\kovacshidaitavak` mappában.** A projekt Lumos skilljei (`.claude/skills/`) ott automatikusan elérhetők – ezekkel dolgozz: `lumos-import-figma` (tokenek és oldal a Figmából), `lumos-audit-props` (prop-sorrend), `lumos-scaling-graphic` (egyben skálázódó grafika, pl. K4 sarok), `lumos-upgrade-version`, és ami még a mappában van.
- Konvenciók: `LUMOS.md` és `AGENTS.md` a projekt gyökerében.
- Ez az átadó, a `BCM_atadas_fejlesztes.md` és a `BCM_webstrategia.md` a repóban a `docs/` mappában van (a claude.ai projektből másolva).

## Hol van minden
- **Projektmappa:** `G:\code\kovacshidaitavak` (Lumos-scaffold; `LUMOS.md`, `AGENTS.md`, skillek `.claude/skills/`). Rácsteszt: `src/pages/test.astro`.
- **Figma:** fájl `rMqW5oaSrmkCaHpuE7Trb2`, „Web” oldal (`728:203`).
  - `03 · Főoldal egyben` `853:224` → desktop `853:225` (13 886 px), mobil `853:683` (14 713 px)
  - GYIK modal: desktop `874:280`, mobil alsó lap `874:411`
  - Nav Kapcsolat lenyíló nyitva `877:280`; mobil menü nyitva `877:400`
  - Versenynaptár üres állapot: `788:169` / `788:227`
  - Sitemap v0.3: `738:469`
  - Szövegstílusok ↔ tokenek: „Web · Tipográfia” változógyűjtemény (táblázat az átadás-fejlesztés doksiban)
- **SVG-k:** `BCM_web_svg.zip` (2026. 11. 10.) → `src/assets/svg/` (vagy `src/icons/`). Benne: `logo/bcm-felirat.svg`, `logo/bcm-jel-favicon.svg`, `grafika/k4-savos-sarok.svg`, 21 ikon (`ikon-*`, `nyil-*`, `tiltas-*`). Mind `currentColor` (kivétel: tiltótábla narancs kör/áthúzás, favicon grafit) → inline kell beemelni. README a zipben.

## A főoldal szakaszai (sorrend, Figma ID desktop / mobil)
| # | Szakasz | Desktop | Mobil | Megjegyzés |
|---|---|---|---|---|
| 1 | Nav + Hero | 853:226 | 853:684 | Nav: BCM felirat-logó, Horgászat + megamenü, Szállás, Versenyek, Blog +, Kapcsolat +, Hívás. Hírsáv: a sáv tört fehér, csak a címkecella színes (narancs „Verseny folyamatban” / olajzöld „Friss telepítés”), a cella a viewport bal széléig kifut, a szöveg a rácson (+ padding); alatta 1 px vonal. A hírsáv tartalma dátumból (script). |
| 2 | Gyors infó | 853:292 | 853:725 | Sorrend: Nyitvatartás, Utolsó telepítés, Napijegy, Útvonal. GYIK-kérdések → natív `<dialog>` modal, csak a főoldalon; fallback link `/gyik#slug`. A `gyik` gyűjteményből a „Kiemelt a főoldalon” + `sorrend` szerinti első 4. |
| 3 | Versenynaptár | 853:361 | 853:785 | Bal 6 hasáb: címke, H2 „Következő verseny”, nagy „12–16” (`number-xl`, a „–16” grafit 25%), „Május · szerda–vasárnap”, „Teljes versenynaptár →”. Jobb 6 hasáb: részletek. „Még 23 nap” narancs címkén (scriptből). Üres állapot (nincs következő verseny): 4 statisztika (Versenyek, Versenynapok, Összes fogás kg, Legnagyobb hal kg) + „Beszámoló →” linkek a blog verseny-kategóriás bejegyzéseire. + Naptárba: `.ics` versenyenként. |
| 4 | Telepítések | 860:624 | 860:648 | `.theme-brand` (erdőzöld). Összesítők építéskor számolva, eltelt napok scriptből. |
| 5 | Tavaink | 853:438 | 853:838 | `tavak` gyűjtemény. |
| 6 | Miért nálunk | 853:475 | 853:876 | Fotó nélkül. Sor: szám 1. hasáb, H1 a 2.-tól, bizonyíték + link a 8.-tól. Ikonok 42 / 33 px. |
| 7 | Szállás | 853:526 | 853:927 | Vendégház, sátor, lakókocsi + áram ikonok. |
| 8 | CTA (szezonok + megközelítés) | 853:567 | 853:967 | Statikus térképkép → Google Térkép link (nincs beágyazás). Kártyalogók még helykitöltők. |
| 9 | Blog | 853:642 | 853:1037 | Legutóbbi bejegyzések a `blog` gyűjteményből. |
| 10 | Szabályzatok | 853:617 | 853:1015 | Fotó nélkül, felső vonalakkal. Horgászrend, Házirend, Alapszabály. |
| 11 | Támogatás (1%) | 853:675 | 853:1069 | Adószám 19944544-1-02. (A láblécben már nincs Támogatás link.) |
| 12 | Lábléc | 863:100 | 863:155 | `.theme-brand`. Telefon H4 (+36 20 394 8516), alatta gomb; K4 sávos sarok (tört fehér, `opacity: .06`, a lábléc vágja); nagy BCM felirat lezárásként. Oszlopok és linkek a Figma szerint; az Információk oszlop: Horgászrend, Házirend, Alapszabály. Nincs mobil lebegő gomb. |

## Megépítendő elemek (javasolt sorrend)
1. **Alapok** a `test.astro` tanulságai szerint: `base.css` tokenek (+ `--viewport-min: 375`, `number-xl`), Archivo, `lang="hu"`, `hyphens: auto`, `overflow-wrap: break-word`, nagy számok `min(token, ~25vw)`; gomb sarka 0; hasábfoglaló utility osztályok (`col-span-*`, `col-start-*` töréspontonként); `consts.ts`.
2. **Tartalomgyűjtemények** (`src/content.config.ts`) CMS-barát formában (Markdown + frontmatter / JSON): `beallitasok` (nyitvatartás szezonokkal, telefon, adószám), `arlista`, `telepitesek`, `tavak`, `versenyek`, `blog` (kategóriával), `gyik` (kiemelt + sorrend). Helykitöltő tartalom, amíg nincs valódi.
3. **Nav + mobil menü + lábléc** (`BaseLayout`), lenyílók: Horgászat megamenü, Blog +, Kapcsolat + (`/kapcsolat`, `/egyesulet`, `/gyik`). Az Archivóban nincs „▾”, ezért „+” jelöli a lenyílót.
4. **Szakaszok** fentről lefelé, mindegyik után ellenőrzés 375 / 1440 px-en.
5. **Dátumscript** (`data-` ISO dátumok → „ma nyitva”, „még N nap”, „N napja”, hírsáv, verseny állapota) + `.ics` végpont.
6. **GYIK `<dialog>`** a Gyors infóban.
7. Végellenőrzés: 320 / 375 / 768 / 1024 / 1440 px, nincs vízszintes görgetés, nincs konzolhiba, billentyűzetes navigáció és fókusz, `prefers-reduced-motion`.

## Hiányzik / nyitott (ne akadjon el rajta, helykitöltővel menjen)
- Valódi tartalom: árak, telepítések, GYIK, blogbejegyzések, tavak szövegei, versenyek. A Figma helykitöltő adatai nem mindenhol egyeznek (mai nyitvatartás vs. Tél szezon sora; telepítési dátumok és mennyiségek szakaszonként) – a kódban egy forrásból jöjjenek.
- Kártyalogók (bankkártya, OTP SZÉP-kártya) – hivatalos forrásból.
- Térképkép – OSM-alapú statikus kép javasolt (licenc: © OpenStreetMap).
- Nincs még megtervezve: a Blog lenyíló nyitott állapota; a megamenü 6. eleme (Alapszabály).
- A `778:167` mobil menü forrásframe 272 px széles és vág – Norman nézi meg.
- Eseménymérés eszköze (Umami / Plausible) – később.
- Keystatic (Cloud mód) bekötése – a főoldal után (lásd docs/BCM_webstrategia.md, CMS).
