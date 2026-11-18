# BCM Kovácshida – Tisztázandó tartalmi kérdések

*Gyűjtőlista: a projekt végén Norman és a titkár közösen átnézi. Addig a weboldal tartalmán nem változtatunk ezek miatt (Norman, 2026. 11. 15.). Kapcsolódó: docs/BCM_gyik_gyujtes.md.*

## Ellentmondások a mostani horgászrend és más források között
Forrás: a mostani oldal, https://www.kovacshidaitavak.hu/horgaszrend (hatályos: 2023. január 1., a 2023-as horgászévre).

1. **A horgászrend elavult?** A 2023-as horgászévre szól. Van-e azóta újabb? Melyik a hatályos dátum az új oldalon?
2. **Etetőhajó.** A horgászrend szerint a Szödönyi-tavon használható (sporthorgászatnál, hal megtartása nélkül). A tiltó táblák (`tiltas/etetohajo`) és a hangnem-doksi mintaszövege („Etetőhajót használni tilos.”) szerint tilos. Melyik érvényes?
3. **Éjszakai horgászat csónakból.** A horgászrend szerint rendes tagoknak mindhárom tavon szabad. A régi Árak oldal (és így az új Árak oldal „Éjszaka, tavanként” táblája) szerint a Szödönyi- és a Kertalja-tavon csónakból csak ragadozó halra.
4. **Pergetés.** A horgászrend szerint csak az Új-tavon és a Kertalja-tavon, sporthorgászként; a Szödönyin tilos. Az Árak oldalon a pergető sportjegy tó megjelölése nélkül szerepel – kell-e mellé egy félmondat?

## Egyéb nyitott tartalmi kérdések
5. ~~**Terület:** a főoldal kiemelt száma 30 ha, a három tó összege 28,4 ha.~~ **Eldöntve (Norman, 2026. 11. 18.):** mindenhol a tavak területéből számolt összeg (ma 28,4 ha) látszik.
6. **I. és II. területi engedély:** mi a különbség? (Az Árak oldalon narancs helykitöltő.)
7. **„Külsős” sor** az Árak oldalon: pontos megfogalmazás.
8. **Tagsági mondat** (Árak oldal, 05 Tagság): „Tagként éves területi engedéllyel horgászol, és részt veszel az egyesület életében.” – fedi-e a valóságot?
9. **Horgászrend, Házirend, Alapszabály szövege:** a Figma-sablonban rövidített, tegező mintaszöveg van; a végleges, hivatalos szöveget az egyesületnek kell átnéznie (az Alapszabály személytelen hangnemben).
10. **GYIK:** a javasolt kérdések és válaszok jóváhagyása (docs/BCM_gyik_gyujtes.md).
11. **Házirend hatályos dátuma:** a mostani oldalon nincs dátum. Az új oldal fejlécében (és a főoldal „Szabályzatok” blokkjában) narancs „[dátum pontosítandó]” áll; a dátum a Keystatic „Hatályos” mezőjébe kerül.
12. **Alapszabály – sortörések, amelyekről nem dönthető el, hogy új bekezdés-e** (a PDF-ből másolt szöveg sortörései; a mondat közbeni, kisbetűvel folytatódó 52 sortörés szóköz lett, ez a 7 sortörésként maradt, a „⏎” helyén):
    1. I. Általános rendelkezések, 12. pont: „…valamint a Horgász ⏎ Egyesületek Baranya Megyei Szövetségének…”
    2. I. Általános rendelkezések, 12. pont: „…elismeri, hogy a tagjai egyarán tagjai a ⏎ Magyar Országos Horgász Szövetségnek is.”
    3. V. Az egyesület tagsága: „…mely tevékenységet az ⏎ Egyesület a tagjainak nyújt. (Horgásztatás…”
    4. V. Az egyesület tagsága: „5. Az Egyesületi tagság megszűnése: ⏎ 5.1. A rendes tagság megszűnik:”
    5. VI. Tag kizárása: „…írásban értesíti az érintett tagoz. Az ⏎ Elnökség kötelezettsége a tagot értesíteni…”
    6. VI. Tag kizárása: „…köteles írásban indokolni. A kizárásról az ⏎ Elnökség 15 napon belül írásban értesíti…”
    7. VII. Az egyesület szervezete: „…lehet az elnökséghez írásban benyújtani. ⏎ Az ezen időpontot követően benyújtott indítványokat…”
13. **Horgászrend – félkövér bekezdések:** az „Általános szabályozási előírások” fejezetben szinte minden bekezdés félkövér, mert az élő oldalon is az. Maradjon így, vagy csak a kulcsszavak legyenek kiemelve?
14. **Alapszabály – elírás a forrásban:** VI. Tag kizárása: „…írásban értesíti az érintett tagoz.” (helyesen: „tagot”). Javítható-e, vagy a hivatalos szöveg így szerepel?
15. **Telepítések – dátum „a tegnapi nap során”:** három régi bejegyzés szövege szerint a telepítés a megjelenés előtti napon volt (2023. november 3. → nov. 2.; 2023. augusztus 14. → aug. 13.; 2023. július 13. → júl. 12.). Az új oldalon az élő oldal dátuma áll; javítsuk a tényleges napra?
16. **Telepítések – 2022. november 9.:** „2–3 kg közötti egyedsúllyal” – az új oldal átlagsúly-tartományként mutatja („á. 2–3 kg”). Rendben így?
17. **Telepítések – 2022. március 11. és 2021. október 26.:** a szöveg nem nevezi meg a tavat („tavaiba”, „tavainkba”), az új oldal „Tavaink”-ot ír. Ismert-e a tavankénti megosztás?
18. **Vendégház – érkezés és távozás időpontja:** a foglaltsági naptár és a Keystatic súgója szerint érkezés napján 14.00-tól, távozás napján 11.00-ig foglalt. A titkárral egyeztetendő, és egyezzen a Szállás oldal „Érkezés és távozás” szabályával.
19. **Blog – a kategóriák egymondatos leírása** (a kategóriaoldal bevezetője; a kódban, `src/utils/bcm.ts` › `BLOG_KATEGORIAK`). A titkárral átnézendő:
    - Verseny: „Versenykiírások, nevezési tudnivalók és beszámolók. Az eredmények külön kategóriában.”
    - Eredmény: „Versenyeredmények, helyezések és mérlegelések, évről évre.”
    - Telepítés: „A telepítések képei és részletei. A teljes lista a Telepítések oldalon.”
    - Fogás: „Szép fogások a tavainkról: hal, súly, hely, csali.”
    - Felhívás: „Fontos tudnivalók: munkanapok, lezárások, változások a tavakon.”
    - Egyesület: „A BCM hírei: fejlesztések, közgyűlés, tagság.”
    - Galéria: „Képek a partról: évszakok, tavak, horgásznapok.”
    - Egyéb: „Ami máshová nem fér: hírek a BCM-ről és a tavakról.”

20. **Tavak – mélységadatok:** a **Kertalja-tó átlagmélysége** hiányzik (a mostani oldalon nincs adat; a Szödönyi 1,8 m, az Új-tó 3–3,5 m, helyenként 5–6 m). Hiányzik a **Szödönyi- és a Kertalja-tó legmélyebb pontja** is (a Keystatic-ben `maxMelyseg`; ma csak az Új-tónál van: 6 m). A `/tavak` összevetése ezt mutatja: a mélység-sávoknál a világos „legmélyebb pont” sáv ezért csak az Új-tónál látszik, a Kertalja átlag-sávja helyén helykitöltő áll.
21. **Tavak – Kertalja-tó, 1984:** a mostani szöveg szerint ekkor „került az egyesület tulajdonába”; a főoldal és a `/tavak` keletkezésként mutatja. Melyik a helyes, és van-e külön keletkezési év?
22. **Tavak – „Szuezi-csatorna”:** a név írásmódja (idézőjel, kötőjel) és a méret (kb. 1 km hosszú, 8 m széles árok) pontos-e.
23. **Tavak – Új-tó:** hány parti horgászhely van ma (a szöveg: „a meglévő három parti horgászhely 2013. év tavaszán további helyekkel és 15 csónakkikötő hellyel bővült”), és maradhat-e a „rekordméretű halak” állítás (van-e mögötte rekord, pl. a legnagyobb fogás).
24. **Tavak – jelleg:** mindhárom tó „tőzegbánya-tó” – helyes-e mindháromra?

25. **Egyesület – alapítás:** a BCM-et 1977-ben a Beremendi Cementművek dolgozói alapították, a név innen ered; az egyesület és a gyár ma különálló (a brandprojekt összefoglalója szerint, tényellenőrzés kell). Mi kerüljön az `/egyesulet` történet-szövegébe, és van-e archív fotó (alapítók, korai versenyek)?
26. **Egyesület – tagok száma:** közölhető-e, és mi a mai szám? (Ha nem, a számcella elmarad.)
27. **Egyesület – vezetőség:** kik és milyen szerepben (elnök, titkár, halőr, pénztáros …), van-e portré, és ki járul hozzá a név / fotó / elérhetőség megjelenéséhez? Egyesületi e-mail-címek a személyes telefon helyett.
28. **Egyesület – mérföldkövek:** a terv: 1976 Szödönyi-tó · 1977 a BCM megalakul · 1984 a Kertalja-tó az egyesülethez kerül · 1995 az Új-tó telepítése elkezdődik · 2013 15 csónakkikötő az Új-tónál · 2027 50 éves a BCM. Helyesek-e, és mi hiányzik (első verseny, Carpteam, fejlesztések)?
29. **GYIK – válaszok:** a mostani GYIK-et Norman átadja; a terv kérdései: napijegy helye és ára, fizetés, állami jegy, éjszakázás, áram, sátrazás, vendégház-foglalás, kutya, hazavihető hal, etetőhajó, megközelítés, parkoló. Melyik maradjon, mi hiányzik, és melyik 4 legyen kiemelt?
    - **Állapot (GYIK G1, 2026. 11. 18.):** mind a 13 kérdés bent van (Figma). A CMS-ből jövő válaszok jelölővel készültek (napijegy ára, fizetés, éjszaka tavanként, sátrazás, áram, vendégház-foglalás, megközelítés, parkoló) – ezeket csak az adatnál kell javítani. **Narancs „[Helykitöltő válasz.]” – Normantól kell a válasz:** Kell állami jegy? · Hozhatok kutyát? · Hány halat vihetek haza? · Használhatok etetőhajót? (Az első kettőnél a régi, ellenőrizetlen mondat utána áll.) **Kiemelt most:** Kell állami jegy?, Lehet éjszakázni?, Van áramvételezés?, Hozhatok kutyát? – a Figma Kapcsolat-terve a „Hol veszek napijegyet?”-et mutatja az áram helyett; döntsd el.
30. **Kapcsolat – menetidő és e-mail:** „Pécs felől kb. 40 perc” pontos-e; az e-mailre adható-e válaszidő-ígéret (a terv most nem ígér).

31. **Impresszum – az egyesület hivatalos adatai:** pontos név, székhely, nyilvántartási szám, képviselő (név, tisztség).
32. **Adatvédelem – jogi szöveg:** az adatkezelési tájékoztatót élesítés előtt jogász nézze át (adatkezelő, tárhelynapló, telefonos / e-mailes megkeresés, szállásfoglalás adatai, megőrzési idő, jogorvoslat).
33. **Tavak – fotók:** a `/tavak` kész a fotókra, de ma egyik tónak sincs fotója és légifotó sincs (Oldalak → Tavak → Légifotó; Tartalom → Tavak → Fotók, képenként felirattal). Kép nélkül a blokkok elmaradnak (légifotó jelölőkkel, a főoldali drónfotó, a tavak fotóoszlopa). Kell: 1 drónfelvétel a három tóról, tavanként legalább 4 fotó (az első a nagy kép).
34. ~~**Tavak – keresési cím és leírás:** a `/tavak` SEO-ja javaslat (T4).~~ **Eldöntve (Norman, 2026. 11. 18.):** cím „Tavak”; leírás (rövidebb, a keresők ~155 karakternél vágnak): „Három tőzegbánya-tó Kovácshidán: a Szödönyi-, a Kertalja- és az Új-tó területe, mélysége, éjszakai szabályai és legutóbbi telepítése egy helyen.”
35. **Kapcsolat – térképkép forrása, licence:** a Kapcsolat oldal és a főoldali CTA statikus térképe (Elérhetőség és nyitvatartás → Térképkép) még nincs feltöltve. Google Térkép-képernyőkép nem tehető ki szabadon; javasolt OpenStreetMap-alapú kép (forrás a képaláírásban: „© OpenStreetMap-közreműködők”, Elérhetőség → Térkép forrása) vagy saját rajz. Ki készíti, és melyik legyen? A halőrház jelölőjét a kód rajzolja rá (hely %-ban, ma a Figma szerinti 46 / 45).
36. **Egyesület – adatok:** (a) a történet szövege (ma két narancs helykitöltő bekezdés; Oldalak → Egyesület → Történet – szöveg) és archív fotó az alapítókról, képaláírással (ha van); (b) a vezetőség 4 tagja és a halőr: név, telefon, e-mail, portré (4:5), és mindegyiküktől a hozzájárulás a megjelenéshez – a pozíciók valódiak, a többi ma helykitöltő (Tartalom → Személyek); (c) a tagok száma (Beállítások → Tagok száma; üresen a cella elmarad); (d) a mérföldkövek a Figmából: pontosak-e az évek és a mondatok (1976 Szödönyi-tó, 1977 alapítás, 1984 Kertalja-tó, 1995 Új-tó telepítése, 2013 csónakkikötő, 2027 jubileum).
37. **Szállás – a vendégház ára hiányzik az Árlistából:** a build figyelmeztet: „{ár}” üres (Szállás · Szabályok · Bérleti díj), így a mondatból kimarad az ár. Kell: a vendégház ára (Árak és szállás → Árlista, a vendégház tétele); utána a figyelmeztetés eltűnik.

## Titkári útmutatóba (Keystatic)
- **Számozott pontok a szabályzatokban:** a pontok „szám + nem törő szóköz + szöveg” bekezdések, nem számozott listák. Új pontnál a számot kézzel kell beírni, és ne a „Számozott lista” gombot használd, mert az 1-től újraszámozza a pontokat. (Később érdemes kényelmesebb megoldást keresni.)
- **Fejezetcím:** csak „Heading 2” formátummal kerül a tartalomjegyzékbe; a félkövér sor nem fejezet.
- **Sorrend mező** (pl. árak): ez határozza meg a helyet a listában.
- **„Frissítve” dátum** az árakhoz: kézzel kell átírni, ha árat módosítasz.
- **Foglaltság – vendégház:** foglalásonként érkezés és távozás dátuma; nevet, telefonszámot ne írj bele (nyilvános). Mentés előtt a „Frissítve” dátumot állítsd a mai napra – az oldalon ez jelenik meg.
- **Mentés és az „Unsaved” jelzés:** az „Unsaved” (lila) jelzés csak a megnyitott bejegyzésben látszik; a listában nincs jelölés, ezért szerkesztés után mindig nyomd meg a Save gombot, mielőtt továbblépsz. A mentetlen változás csak ezen a gépen és ebben a böngészőben marad meg, és csak mentés után kerül fel a honlapra. *(Megjegyzés: a 36-os (magyar nyelv) után a gombnevet igazítani (Save → Mentés).)*
