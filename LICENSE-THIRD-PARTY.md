# Harmadik fél összetevői

A weboldal az alábbi nyílt forrású összetevőkre épül. Ezekre a saját licencük vonatkozik, nem a repó `LICENSE` fájlja.

## Lumos for Astro

A `src/` mappa komponenseinek és stílusainak alapja (1.0.2, 2026. 11. 07.), a BCM igényeire módosítva.
https://lumosframework.com

```
MIT License

Copyright (c) 2026 Timothy Ricks

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Betűtípusok (`src/assets/fonts/`)

| Betűtípus | Licenc |
|---|---|
| Archivo (Omnibus-Type) | SIL Open Font License 1.1 |
| Syne (a weben nem használt, csak a logóban) | SIL Open Font License 1.1 |

A licenc szövege a fontfájlok mellett van: `src/assets/fonts/OFL.txt` – az OFL előírja, hogy a fontfájlokkal együtt terjesszük. A szöveg a https://openfontlicense.org/documents/OFL.txt hivatalos változata, az elején a két betűtípus copyright-sorával (a fontfájlok saját metaadataiból). A Lumos alapértelmezett Inter fontja törölve, a weben nem használtuk.

## npm-csomagok

Az Astro és a többi függőség a `node_modules`-ba települ, nem része a repónak; licencük a `package-lock.json`-ban felsorolt csomagoknál található.
