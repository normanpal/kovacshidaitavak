# BCM Kovácshida – kovacshidaitavak.hu

A BCM Kovácshida Horgászegyesület horgásztavainak weboldala: napijegyek és árak, tavak, telepítések, versenyek, szállás és blog.

**Komoly horgászat. Valódi vizek.**

| | |
|---|---|
| Éles oldal | https://www.kovacshidaitavak.hu *(még a régi oldal)* |
| Előnézet | https://kovacshidaitavak.norman-pal0320.workers.dev |
| Fejlesztő | Norman |

## Technika

- **[Astro](https://astro.build)** – statikus oldal, előre renderelve
- **[Lumos for Astro](https://lumosframework.com)** – komponensek és stílusrendszer (plain CSS, custom propertyk)
- **Keystatic** (Cloud mód) – szerkesztőfelület a tartalomhoz, a `/keystatic` útvonalon *(beépítés alatt)*
- **GitHub + Cloudflare** – a `main` ágra küldött minden változás automatikusan élesedik
- Betűtípus: Archivo, helyi fájlokból

## Helyi fejlesztés

Node.js 22 vagy újabb kell.

```sh
npm install
npm run dev
```

| Parancs | Mit csinál |
|---|---|
| `npm run dev` | Fejlesztői szerver: http://localhost:4321 |
| `npm run build` | Éles build a `dist/` mappába |
| `npm run preview` | A buildelt oldal helyi megtekintése |
| `npm run check` | Típusellenőrzés |
| `npm run format` | Formázás (Prettier) |

## Felépítés

```
src/
  components/   szakaszok, tartalomblokkok, nav, lábléc (Lumos-konvenciók szerint)
  content/      tartalom: beállítások, árlista, tavak, telepítések, versenyek, blog, GYIK, oldalak
  pages/        útvonalak (főoldal, aloldalak, .ics versenynaptár)
  scripts/      dátumfüggő kijelzések (nyitvatartás, visszaszámlálás, hírsáv)
  styles/       tokenek és segédosztályok
public/         favicon, ikonok, hero videó
docs/           tervezési és fejlesztési dokumentáció
```

A tartalom fájlként a repóban van (Markdown, JSON). Az árakat, a nyitvatartást, a telepítéseket és a blogot a szerkesztők a Keystatic felületén írják át; a változás commitként kerül a repóba, és a következő build után megjelenik.

## Dokumentáció

| Fájl | Miről szól |
|---|---|
| [`docs/BCM_fooldal_epites_allapot.md`](docs/BCM_fooldal_epites_allapot.md) | Aktuális állapot és nyitott javítások – **innen indulj** |
| [`docs/BCM_atadas_fejlesztes.md`](docs/BCM_atadas_fejlesztes.md) | Stack, tokenek, Lumos-szabályok, dinamikus adatok, Keystatic beépítése |
| [`docs/BCM_webstrategia.md`](docs/BCM_webstrategia.md) | Sitemap, tartalommodell, tervezési döntések |
| [`docs/BCM_arak_oldal.md`](docs/BCM_arak_oldal.md) | Az Árak oldal felépítése és tartalommodellje |
| [`docs/BCM_szabalyzat_oldalak.md`](docs/BCM_szabalyzat_oldalak.md) | Horgászrend, Házirend, Alapszabály – közös sablon |
| [`docs/BCM_telepitesek_versenyek_oldal.md`](docs/BCM_telepitesek_versenyek_oldal.md) | Telepítések és Versenyek oldal |
| [`docs/BCM_szallas_oldal.md`](docs/BCM_szallas_oldal.md) | Szállás oldal és foglaltsági naptár |
| [`docs/BCM_gyik_gyujtes.md`](docs/BCM_gyik_gyujtes.md) | Gyűjtőlista a GYIK oldalhoz |
| [`docs/BCM_tisztazando.md`](docs/BCM_tisztazando.md) | Tisztázandó tartalmi kérdések (a projekt végén) |
| [`LUMOS.md`](LUMOS.md), [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md) | Kódkonvenciók és munkaszabályok |

A tervek a Figmában vannak, a dizájnt és a döntéseket a claude.ai „BCM Brand refresh” projektjében vezetjük; a fejlesztés Claude Code-dal megy ebben a repóban.

## Licenc

© 2026 BCM Kovácshida Horgászegyesület. Minden jog fenntartva – részletek: [`LICENSE`](LICENSE).

A felhasznált nyílt forrású összetevők (Lumos for Astro – MIT; Archivo betűtípus – SIL Open Font License) a saját licencük alatt állnak: [`LICENSE-THIRD-PARTY.md`](LICENSE-THIRD-PARTY.md).
