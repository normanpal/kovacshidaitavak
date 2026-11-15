# BCM Kovácshida – Szabályzat-oldalak (`/horgaszrend`, `/hazirend`, `/alapszabaly`) – v0.1, 2026. 11. 15.

*Mindhárom oldal **ugyanabból a sablonból** készül. Figma: „Web” oldal, `05 · Szabályzat-sablon (Horgászrend, Házirend, Alapszabály)` szekció (`933:280`) – desktop `933:281`, mobil `933:441`, mobil tartalomjegyzék nyitva `933:560`. A minta a Horgászrend, a mostani élő oldal (https://www.kovacshidaitavak.hu/horgaszrend) szerkezete alapján.*

## Döntések (Norman, 2026. 11. 15.)
- Egy sablon a három szabályzatra; a többi szöveges oldal (Egyesület, Kapcsolat, adatvédelem, impresszum) **nem** ezt használja, azok külön tervet kapnak.
- Ragadós (sticky) tartalomjegyzék desktopon; mobilon összecsukható „Tartalom +” sáv.
- „Hatályos: [dátum]” a fejlécben, a CMS-ből.
- Nyomtatható nézet (nyomtatási stíluslap), külön PDF nincs.
- **A tartalom egyelőre nem változik:** a Figma szövege rövidített minta. A végleges szöveg a projekt végén, a titkárral közösen átnézve kerül be (lásd docs/BCM_tisztazando.md). Az építéskor a mostani élő oldalak szövege kerüljön a CMS-be változatlanul.

## Felépítés
| Rész | Desktop | Mobil |
|---|---|---|
| Nav | „Horgászat” aktív (a meglévő aktív-menüpont szabály szerint) | ugyanaz |
| Fejléc | Címke „Horgászat · Szabályzat” · H1 = `cim` · bevezető = `leiras` (max. ~45ch) · vonal · balra „Hatályos: [modositva]” (`Web/Felirat`), jobbra „Nyomtatás” link (`window.print()`) | egymás alatt, a „Nyomtatás” jobbra a dátum sorában |
| Tartalomjegyzék | 1–3. hasáb, `position: sticky` (top = nav + `--space-8`); felül erős vonal, tételek között vékony; az épp olvasott fejezet erdőzöld + 3 px erdőzöld vonal a bal szélén (IntersectionObserver; JS nélkül sima linklista) | a fejléc alatt összecsukható „Tartalom +” sáv (`<details>`); nyitva a „+” „×”-re fordul (a meglévő 200 ms-os animáció); fejezetre kattintva bezárul és odagörget; görgetés közben a sáv a nav alá tapad |
| Szöveg | 5–12. hasáb, a bekezdések max. 6 hasáb (~65ch); fejezetenként: kis címke (fejezetszám) + H3 cím; a fejezetek között vékony vonal, `--space-8` térköz | teljes szélesség |
| Táblázat | vonalas tábla (fejléc `Web/Címke`, első oszlop `Web/H6`, sorok között vékony vonal), max. 6 hasáb | 3 oszlopban elfér; ha szélesebb, vízszintesen görgethető tartóban |
| „Fontos” megjegyzés | narancs 10 px-es négyzet + `Web/Felirat` szöveg | ugyanaz |
| Lezárás | erős vonal, H3 „Tiszteld a vizeket.”, „Kapcsolódó” linkek (a másik két szabályzat, Jegyek és árak, Gyakori kérdések) | linkek egymás alatt |
| Lábléc | a meglévő | a meglévő |

Az Alapszabálynál a lezáró „Tiszteld a vizeket.” helyett nincs tagline (hivatalos dokumentum), a hangnem személytelen (docs/BCM_hangnem.md).

## Tartalom és CMS (`oldalak` gyűjtemény, meglévő)
Mezők: `cim`, `leiras`, `modositva` (→ „Hatályos”), törzs: Markdown (a Keystatic szövegszerkesztője, a titkárnak nem kell Markdownt tudnia).

A Markdown-elemek megjelenése (a szerkesztőben gombokkal állítható):
- `##` (Heading 2) → **fejezet**: H3 megjelenés, horgony (`id`), tétel a tartalomjegyzékben. Ha a cím római számmal kezdődik („III. Különleges előírások”), a szám a kis címkébe kerül, a cím mellé nem.
- `###` (Heading 3) → alfejezet (pl. „Méretkorlátozások”): `Web/H5`, nem kerül a tartalomjegyzékbe.
- bekezdés → `Web/Szöveg`, bekezdések között `--space-4`.
- számozott pont → a sorszám a **forrás saját száma** (pl. „2.”, „7.1.”, „4.4.10.”), fejezet-előtag nélkül, külön hasábban, táblázatos számjeggyel (Norman, 2026. 11. 15.). A fájlban számmal + nem törő szóközzel kezdődő bekezdés (`2.&nbsp;Szöveg`), nem Markdown-lista: a Keystatic mentéskor minden számozott listát 1-től újraszámoz, ami a jogi szöveg számait elrontaná. A szerkesztő „Számozott lista” gombja új, 1-től számozott listát ad – ugyanígy jelenik meg (natív listajel, külön hasáb). Számozatlan lista: sima felsorolás.
- táblázat → vonalas tábla (fent).
- idézet (`>`) → „Fontos” megjegyzés narancs négyzettel.
- félkövér, link: a szöveg mintái szerint (`.link`).

A Keystatic markdoc-mezőjén a táblázat legyen engedélyezve; ellenőrizni, hogy `.md`-be menti. **Ellenőrizve (2026. 11. 15.):** `.md`-be ment, a szöveg sorról sorra változatlan, de a táblázatot Markdoc-szintaxissal (`{% table %}`) írja – ezt az `src/utils/markdoc-tabla.mjs` (Sätteri-plugin az `astro.config.mjs`-ben, új csomag nélkül) alakítja vissza Markdown-táblává.

## Nyomtatás (`@media print`)
- Rejtve: nav, info-sor, tartalomjegyzék, „Nyomtatás” link, kapcsolódó linkek, lábléc.
- Fekete szöveg fehér alapon, a narancs négyzet szürke; a táblázat vonalai megmaradnak; a fejezetek ne törjenek közvetlenül a cím után (`break-after: avoid`).
- A végére: „BCM Kovácshida Horgászegyesület · [cím] · Hatályos: [dátum] · kovacshidaitavak.hu/[slug]”.

## Megépítés (Claude Code)
1. `src/pages/[slug].astro` vagy három külön oldal egy közös `SzabalyzatOldal` elrendezéssel; a három `oldalak`-bejegyzésből (`horgaszrend`, `hazirend`, `alapszabaly`), a meglévő Lumos-komponensekből és -mintákból.
2. A mostani élő oldalak szövegének átvétele változtatás nélkül a CMS-fájlokba (a helykitöltők helyére), a „Hatályos” dátum az élő oldal szerint (Horgászrend: 2023. január 1.).
3. A Markdown-elemek stílusa egy helyen (szabályzat-tartalom osztály), nem oldalanként.
4. Ellenőrzés 375 és 1440 px-en, a tartalomjegyzék görgetéskor, billentyűzettel és JS nélkül, nyomtatási előnézetben.
