# BCM Kovácshida – Adatvédelem, Impresszum, 404 – v0.1, 2026. 11. 18.

*Figma: „Web” oldal, `12 · Adatvédelem, Impresszum, 404` szekció (`995:308`).*

| Frame | Node |
|---|---|
| Adatvédelem · desktop / mobil | `995:309` / `996:308` |
| Impresszum · desktop / mobil | `995:426` / `996:390` |
| 404 · desktop / mobil | `995:552` / `996:479` |
| Megjegyzések | `996:556` |

## Adatvédelem (`/adatvedelem`) és Impresszum (`/impresszum`)
- A szabályzat-sablon egyszerű változata, tartalomjegyzék nélkül: fejléc (címke „Információk · …”, H1, bevezető), vonal alatt a módosítás dátuma + Nyomtatás, a szöveg az 5–10. hasábon H4 szakaszcímekkel.
- Az Impresszum adatai vonalas adatsorokban (címke + érték): az egyesület (név, székhely, nyilvántartási szám, adószám, képviselő), elérhetőség, **szolgáltatók** (MediaCenter – e-mail-tárhely, domain · Cloudflare, Inc. – tárhely, közzététel · GitHub, Inc. – forráskód, fejlesztés; Norman, 11. 18.), felelősség, fotók és szövegek. Minden a CMS-ből.
- Tartalom: `oldalak` gyűjtemény (Markdown); az adószám, a telefon, az e-mail és a cím a `beallitasok`-ból.
- **A jogi szövegek helykitöltők** (narancs): élesítés előtt jogi átnézés kell – adatkezelő, tárhelynapló (Cloudflare), telefonos / e-mailes megkeresés, szállásfoglalás adatai, megőrzési idő, jogok és panasz (NAIH). Az alapállítás: a weboldal nem használ követő sütit, analitikát, hirdetési kódot és űrlapot; a térkép statikus kép, a Google Térkép csak kattintásra nyílik meg.
- A nav nem jelöl aktív menüpontot (a lábléc Információk oszlopából érhetők el).

## 404
- Nagy „404” (Szám XL), H1 „Ez a part üres.”, egy mondat a régi weboldalról érkezőknek, alatta 4 fő oldal linkként (Főoldal, Jegyek és árak, Tavak, Blog – egy-egy mondattal), végül a halőrház száma. A meglévő `404.astro` erre cserélendő.
- A régi URL-eket a `_redirects` kezeli; ami mégis ide fut, innen továbbjut.

## Megépítés
Egy kör: az Adatvédelem és az Impresszum az `oldalak` gyűjteményből a közös sablonnal, a 404 a meglévő oldal helyén. Ellenőrzés 375, 768, 1440 px-en, nyomtatási nézet, térköz-ellenőrző.
