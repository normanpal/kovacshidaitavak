# BCM Kovácshida – Kapcsolat, Egyesület, GYIK – v0.1, 2026. 11. 18.

*Figma: „Web” oldal, `11 · Kapcsolat, Egyesület, GYIK` szekció (`990:308`). Mindig csak az adott körhöz szükséges node-ot olvasd be.*

| Frame | Node |
|---|---|
| Kapcsolat · desktop / mobil | `990:309` / `990:475` |
| Egyesület · desktop / mobil | `991:308` / `991:507` |
| GYIK · desktop / mobil | `992:308` / `992:476` |
| Megjegyzések | `993:308` |

Mindhárom oldalon a navban a **Kapcsolat** aktív (a lenyíló alatt vannak). Erdőzöld szakasz oldalanként legfeljebb egy, és nem a lábléc mellett.

## Kapcsolat (`/kapcsolat`)
| Szakasz | Tartalom |
|---|---|
| Fejléc | címke „Kapcsolat”, H1 „Hívd a halőrházat.”, bevezető |
| Elérhetőségek (**erdőzöld**) | 3 hasáb vonalakkal: **Halőrház** – telefon nagyban (H2), narancs négyzet + „Ma nyitva · 07.00–16.00” (számolt), tört fehér Hívás gomb · **E-mail** – cím (H4), egy mondat, „Írj e-mailt →” · **Cím** – cím (H4), megközelítés-szöveg, „Útvonaltervezés →”. Alatta vonal + „Facebookon is megtalálsz →”. |
| Nyitvatartás (`#nyitvatartas`) | balra címke, H2 „Minden nap nyitva.”, egy mondat, „Éjszakai horgászat →” (`/arak#horgaszido`); jobbra a szezontábla teljes változata (szezon H4, időszak, nyitvatartás H3 jobbra igazítva; az aktuális szezon narancs négyzettel és „Most”, számolt) |
| Megközelítés (`#megkozelites`) | H2 „Így találsz ide.”, mellette 3 adatsor (Harkánytól 4 km · Pécs felől kb. 40 perc · Parkolás a bejáratnál); széles statikus térképkép a halőrház jelölőjével → Google Térkép (nincs beágyazás, nincs süti); képaláírás + „Útvonaltervezés →” |
| Gyakori kérdések | H2 „Mielőtt hívnál.”, a 4 kiemelt GYIK-kérdés linkként (`/gyik#slug`), „Minden kérdés →”, „Egyesület és vezetőség →” |
| Lábléc | a meglévő |

Ugyanazok az adatok, mint a főoldali CTA-ban és a láblécben (egy forrás: `beallitasok`). A szezontábla a CTA szezon-komponensének teljes változata.

## Egyesület (`/egyesulet`)
| Szakasz | Tartalom |
|---|---|
| Fejléc | címke „Kapcsolat · Egyesület”, H1 „1977 óta horgászunk itt.”, bevezető (a név eredete: Beremendi Cementművek) |
| Számok | 1977 alapítás · 3 tó (Σ ha, számolt) · tagok száma (ha a CMS-ben meg van adva; különben a cella elmarad) · 50 év 2027-ben (számolt) |
| Történet | H2 „Ötven év a parton.”; a történet Markdown (bevezető méret, 6–11. hasáb); archív fotó kifutva + képaláírás; **mérföldkövek** idővonala (év H3 + egy mondat, 6 elem, CMS-lista) |
| Tagság (**erdőzöld**) | „Legyél BCM-tag.” + bevezető; jobbra „Új tagfelvételi díj” + összeg (H1, a beállításokból), „Tagság és árak →” (`/arak#tagsag`), „Alapszabály →” |
| Vezetőség | H2 „Akik a vizet gondozzák.”; 4 kártya 3 hasábon (Elnök, Alelnök, Titkár, Ifjúsági- és versenyfelelős): portré 4:5, pozíció (címke), név H4, telefon, e-mail – bemutatkozás nincs (Norman, 11. 18.). **Csak hozzájárulással** jelenik meg (GDPR); személyes telefon helyett egyesületi e-mail vagy a halőrház. Mobilon sorok kis portréval. |
| Halőr | külön szakasz a vezetőség után (Figma `1000:316` / `1000:337`): „A parton ő a gazda.”, portré a vezetőségével azonos méretben, az adatok a képtől jobbra (pozíció, név, telefon, e-mail), alattuk egy mondat és „Halőr hívása” gomb |
| Dokumentumok és adatok | vonalas sorok: Alapszabály · Horgászrend · Házirend · Adód 1%-a (adószám + „Adószám másolása”, a meglévő szkript) · Impresszum |
| Lábléc | a meglévő |

## GYIK (`/gyik`)
| Szakasz | Tartalom |
|---|---|
| Fejléc | címke „Kapcsolat · GYIK”, H1 „Kérdésed van?”, bevezető |
| Kérdések | desktopon balra (1–3. hasáb) **ragadós kategórialista** darabszámmal; az aktív kategória erdőzöld csíkkal (a görgetéssel követi, mint a szabályzat-tartalomjegyzék). Jobbra (5–12.) kategóriánként H3, alatta harmonika: `<details>` – kérdés (H4) + „+”, nyitva „×” (45°), válasz (Markdown) + link a releváns oldalra. Minden kérdés saját horgonya `/gyik#slug` (a főoldali GYIK modal és a Kapcsolat ide linkel; horgonyra érkezve az a kérdés nyitva). Mobilon a kategóriák chip-sora (oldalra görgethető, a közös chip-minta), alatta ugyanaz. |
| Kérdésed maradt? | H2 „Hívd a halőrházat.”, telefon (H2), „Ma nyitva”, Hívás gomb, e-mail link |
| Lábléc | a meglévő |

Kategóriacímkék (a `gyik.kategoria` enumhoz): Jegyek és fizetés (`jegyek`) · Éjszaka és szállás (`szallas`) · Szabályok (`szabalyok`) · Megközelítés (`megkozelites`) · Egyéb (`egyeb`). Üres kategória nem jelenik meg.

## Adat (Keystatic + Zod)
- `beallitasok` + `tagokSzama` (szám, opcionális) · `megkozelitesSorok` (lista: címke + érték) · `terkepKep` (kép, opcionális).
- **Új gyűjtemény `szemelyek`:** név, szerep, portré, elérhetőség (szöveg), bemutatkozás, sorrend, `hozzajarulas` (igen / nem – csak az „igen” jelenik meg).
- `oldalak` › `egyesulet`: törzs (történet), archív fotó + felirat, `merfoldkovek` (lista: év + szöveg).
- `gyik`: a meglévő mezők (kérdés, válasz, kategória, sorrend, kiemelt).

## Megépítés (Claude Code) – körök
1. **Kapcsolat:** adatmezők, oldal; a szezontábla és a „Ma nyitva” a meglévő számolásból.
2. **GYIK:** oldal, harmonika horgonyokkal (a főoldali modal linkjei ide mutatnak), ragadós kategórialista, mobil chip-sor.
3. **Egyesület:** `szemelyek` gyűjtemény + `oldalak › egyesulet` mezői, oldal.
4. Ellenőrzés 375, 768 és 1440 px-en, billentyűzettel (harmonika, horgonyok), JS nélkül; térköz-ellenőrző hibátlan; sitemap.


> **Kiegészítések (Norman, 2026. 11. 18.):** lásd `docs/BCM_veglegesites.md` 4. pont – vezetőség mezői, Halőr szakasz, mérföldkövek CMS-lista és tördelés, GYIK teljes CMS, Kapcsolat kiemelt kérdései = a Gyors infó kiemeltjei.
