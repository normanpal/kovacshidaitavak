# BCM Kovácshida – Blog (`/blog`, `/blog/[bejegyzes]`, `/blog/kategoria/[k]`) – v0.1, 2026. 11. 17.

*Figma: „Web” oldal, `09 · Blog (lista, bejegyzés, kategória, lenyíló)` szekció (`972:306`). Minden frame-hez csak a saját node-ot olvasd be:*

| Frame | Node |
|---|---|
| Lista · desktop | `972:307` |
| Lista · mobil | `973:306` |
| Bejegyzés · desktop (galériával) | `974:306` |
| Bejegyzés · mobil (galériával) | `975:306` |
| Bejegyzés · mobil (borító és galéria nélkül) | `975:426` |
| Lightbox · desktop / mobil | `976:306` / `976:313` |
| Nav · Blog + lenyíló (nyitva) | `976:320` |
| Mobilmenü · Blog kinyitva | `976:403` |
| Kategóriaoldal · desktop | `976:491` |
| Megjegyzések | `977:306` |

## Döntések (Norman, 2026. 11. 17.)
- A kategória-szűrő a Telepítések tó-szűrőjének mintája (chip: grafit kitöltés = aktív, keretes = többi). A „Fotók →” archívumsor stílusa és az évenkénti csoportosítás is onnan jön.
- A bejegyzés galéria szakasza **csak akkor látszik, ha a `galeria` mezőben van legalább 1 fotó**; a borítókép ebbe nem számít.
- Svájci, szögletes; a narancs itt nem kell. Erdőzöld csak a lábléc.
- **Borítókép kötelező (Norman, 2026. 11. 17.):** a Keystatic-ben `isRequired`, új bejegyzés borító nélkül nem menthető. A Zod-séma `optional` marad, hogy a régi, átköltöztetett bejegyzések borító nélkül is buildeljenek. Ha mégsincs borító: 1. a galéria első fotója, 2. ha az sincs, kép nélküli elrendezés (kiemeltnél a szöveg az 1–8. hasábon, a listában bélyegkép nélkül, a bejegyzésen a borító-szakasz elmarad). Szürke helykitöltő élesben nincs.
- **Új kategória: „Egyéb”** (`egyeb`), mindig az utolsó. A Keystatic-ben a kategória kötelező választómező; **az alapértéke az „Egyesület”** (Norman, 2026. 11. 17.).

## Lista (`/blog`)
| Rész | Tartalom |
|---|---|
| Nav | „Blog” aktív |
| Fejléc | Címke „Blog”, H1 „Friss a parton.”, bevezető; alatta kategória-chipek: Mind · Verseny · Eredmény · Telepítés · Fogás · Felhívás · Egyesület · Galéria · Egyéb |
| Legfrissebb (csak az 1. oldalon) | borító 3:2 a 1–8. hasábon; a 9–12. hasábon: „Legfrissebb”, kategória · dátum, cím (H3), kivonat (bevezető), képszám („14 fotó”, ha van galéria), „Tovább →” |
| Index évenként | évszám (H3) + „N bejegyzés” (számolt); oszlopfejléc: Dátum · Kategória · Bejegyzés; sor: nap (H3) + hónap · kategória (link) + képszám · cím (H4, link) + kivonat · bélyegkép 3:2 a 11–12. hasábon. Borító nélkül nincs bélyegkép, a cím szélesebb. |
| Lapozás | 20 bejegyzés / oldal (`/blog/2` …): „1 / 6. oldal” + „Régebbi bejegyzések →”; a 2. oldaltól „← Újabb bejegyzések” is, kiemelt nélkül |
| Lábléc | a meglévő |

- A chip link (`/blog/kategoria/[k]`), JS nélkül is működik; mobilon a chipsor vízszintesen görgethető (a 27. javítás vágási szabályával).
- Csak az a kategória jelenik meg (chip, lenyíló), amelyikben van bejegyzés; üres kategóriának nincs oldala (nincs üres állapot).
- Mobil: a kiemelt egymás alatt (kép, címke, H3, kivonat, képszám, Tovább →); a sorok: „12. OKT. · EREDMÉNY” címke, cím (H5), képszám, jobbra 96 × 64-es bélyegkép.

## Kategóriaoldal (`/blog/kategoria/[k]`)
Ugyanaz a lista: a kategória chipje aktív, címke „Blog · Kategória”, H1 = a kategória neve, alatta egy mondatos leírás. A leírás a kategórialistával együtt a kódban van (a kategória enum is ott). Kiemelt nincs, lapozás ugyanígy (`/blog/kategoria/[k]/2`).

## Bejegyzés (`/blog/[bejegyzes]`)
| Rész | Tartalom |
|---|---|
| Fejléc | „← Blog”, kategória (link) · dátum, H1 (1–9. hasáb), kivonat bevezetőként (1–6. hasáb) |
| Borító | 16:9, a teljes tartalomszélességben; ha nincs, a szakasz elmarad |
| Szöveg | desktopon balra (1–3. hasáb) adatok vonalas sorokban: Kategória · Dátum · Galéria („14 fotó” → `#galeria`, csak ha van); a szöveg az 5–10. hasábon. Markdown: bekezdés, H4 alcím, felsorolás szögletes jellel, kép + képaláírás. Mobilon az adatok a szöveg után. |
| Galéria (`#galeria`) | csak ha van fotó: címke „Galéria”, H2, „N fotó · kattints a nagyításhoz”; rács desktopon 4, mobilon 2 hasáb, 3:2 kivágás, minden fotó látszik |
| További bejegyzések | 3 db (desktop: kártyák 4 hasábon, kép 3:2 + kategória · dátum + H4; mobil: sorok bélyegképpel), elsőként azonos kategóriából, a legfrissebbek; ha kevés, bármelyikből. „Minden bejegyzés →” |
| Lábléc | a meglévő |

## Lightbox
Lumos `Modal` + `Slider`, a `FotoLightbox` komponensben (újrahasznosítható; a Szállás a 40. javítással áll át rá). A `Modal` ehhez új `lightbox` variánst kapott (teljes képernyő, beépített bezárógomb nélkül). Grafit háttér; felül „3 / 14” (aria-live) és „Bezárás ×”; a fotó a képernyőhöz igazítva (nem vágott); alul képaláírás (ha van) és „← Előző / Következő →”. ←/→ billentyű, mobilon húzás, Esc zár, a fókusz visszatér a megnyitó képre. JS nélkül a rácskép a nagy fájlra linkel.

## Nav · Blog + lenyíló
Panel a Blog cella szélességében (a gutterrel együtt, a 20. javítás szabálya); a nyitott cella erdőzöld, a „+” 45°-ban „×”. Sorok: Összes bejegyzés + a kategóriák, jobbra darabszám (számolt, Címke, 70%). Mobilon a menülapon behúzott sorokban, ugyanígy, nyíl nélkül.

## Adat
- `blog` gyűjtemény: a `kategoria` enum új értéke `egyeb` (címke „Egyéb”, a lista végén, a Keystatic alapértéke `defaultValue: "egyesulet"`); a többi mező változatlan: cím, slug, dátum, kategória, kivonat, borító (a Keystatic-ben kötelező, a sémában opcionális), szöveg, galéria (kép + felirat, opcionális), régi URL.
- Számolt: képszám, darabszám kategóriánként, évcsoport, kapcsolódók, lapozás.
- Régi URL-ek: a `_redirects` tervezete (`docs/BCM_webstrategia.md` › „Blog = Hírek + Galéria”).

## Megépítés (Claude Code) – körök
1. **Lista és kategóriaoldal:** `src/pages/blog/[...oldal].astro` vagy `paginate()`-tel `/blog`, `/blog/[n]`, `/blog/kategoria/[k]`, `/blog/kategoria/[k]/[n]`; a chipsor a Telepítések szűrőjének stílusából (közös minta, ne másolat); évenkénti index az `EvesArchivum` mintájából, ha illeszkedik.
2. **Bejegyzés:** borító, adatok, Markdown-szöveg (a meglévő `.szabalyzat-tartalom`-hoz hasonló, de blogra szabott tárolóban, hosszú szöveg → 1,5-ös sorköz), galéria csak fotóval, lightbox a Szállás megoldásával, kapcsolódók.
3. **Nav:** Blog + lenyíló darabszámmal, desktop és mobil; a lenyíló tartalma ugyanabból az adatból, mint a chipek.
4. Ellenőrzés 375 és 1440 px-en, billentyűzettel (lightbox ←/→, Esc), JS nélkül; galériás és galéria nélküli bejegyzés; a sitemapben a lista-, kategória- és bejegyzésoldalak.
