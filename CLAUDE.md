# BCM – kovacshidaitavak.hu

@AGENTS.md

## Kötelező
- **Lumos for Astro** projekt: kövesd a `LUMOS.md`-t és az `AGENTS.md`-t, és használd a Lumos skilleket (`.claude/skills/` → `.agents/skills/`).
- Csak a meglévő Lumos komponensekből és tokenekből dolgozz. **Tilos** új CSS-keretrendszert, UI-könyvtárat vagy npm-csomagot behozni (Tailwind, Bootstrap, shadcn stb.) Norman jóváhagyása nélkül. Új komponens csak akkor, ha a Lumosban nincs megfelelő; előtte kérdezz.

## Doksik (`docs/`)
- **Aktuális feladat és állapot:** `docs/BCM_fooldal_epites_allapot.md` – kezdd ezzel.
- Átadó: `docs/BCM_atadas_fooldal_epites.md`. Háttér: `docs/BCM_atadas_fejlesztes.md` (stack, tokenek, Lumos-szabályok), `docs/BCM_webstrategia.md` (sitemap, tartalom, döntések).
- A tervezés a claude.ai „BCM Brand refresh” projektben folyik; onnan is írnak a `docs/` mappába. Munka előtt `git pull`.
- Egy lépés végén frissítsd az állapotdoksit (kész / hátra), és commitold a kóddal együtt.

## Munkamód
- Magyarul, tömören, tegezve. Szövegben mindig „BCM”; „recepció” helyett „halőrház”; minden szögletes.
- **Egyszerre csak egy lépés.** Előtte röviden írd le, mit fogsz csinálni, és várd meg a jóváhagyást. A lépés végén állj meg.
- Norman javításait ne írd felül; átírás előtt nézd meg a fájl aktuális állapotát.
- Minden lépés után ellenőrzés 375 és 1440 px-en, utána javasolj commitot.
- Figmából csak az adott lépéshez szükséges node-ot olvasd be, ne az egész oldalt.
