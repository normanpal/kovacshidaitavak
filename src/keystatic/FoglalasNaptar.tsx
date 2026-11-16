/*
 * Kattintós foglalásnaptár a Keystatic-ben (Szállás · 4. kör, D változat, Figma 957:540).
 * Első kattintás = érkezés, második = távozás; a kettő közti éjszakák foglaltak.
 * Az érték és a fájl formátuma ugyanaz, mint a dátumpáros űrlapé (A változat):
 *   foglalasok: [{ erkezes: 2026-11-20, tavozas: 2026-11-23 }, ...]
 *
 * Dátumok: mindig „ÉÉÉÉ-HH-NN” string, számolás csak UTC-ben (Date.UTC), soha nem
 * helyi éjfélként – különben Budapesten a toISOString az előző napot adná, és az
 * óraátállításnál elcsúszna az éjszakák száma.
 *
 * Az @keystar/ui a Keystatic saját UI-ja; a verziója a Keystaticéhez igazodik
 * (frissítési teendő: docs/BCM_fooldal_epites_allapot.md).
 */
import { useState, type KeyboardEvent } from "react";
import type { BasicFormField, FormFieldStoredValue } from "@keystatic/core";
import { ActionButton } from "@keystar/ui/button";
import { Notice } from "@keystar/ui/notice";
import { Heading, Text } from "@keystar/ui/typography";
import { css } from "@keystar/ui/style";

export type Foglalas = { erkezes: string; tavozas: string };

// --- Dátumok (UTC) ---------------------------------------------------------------

const NAP_MS = 86_400_000;
const ISO_MINTA = /^\d{4}-\d{2}-\d{2}$/;

const HONAP = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
const HONAP_ROVID = ["jan.", "febr.", "márc.", "ápr.", "máj.", "jún.", "júl.", "aug.", "szept.", "okt.", "nov.", "dec."];
const NAPOK = ["H", "K", "Sze", "Cs", "P", "Szo", "V"];

const bont = (d: string) => d.split("-").map(Number) as [number, number, number];
/** UTC éjfél ezredmásodpercben. */
const utc = (d: string) => {
  const [y, m, n] = bont(d);
  return Date.UTC(y, m - 1, n);
};
const isoUtc = (ms: number) => {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
};
const iso = (y: number, m0: number, n: number) => isoUtc(Date.UTC(y, m0, n));
/** Éjszakák száma, napokban (UTC-ben nincs óraátállítás). */
export const ejszakak = (f: Foglalas) => Math.round((utc(f.tavozas) - utc(f.erkezes)) / NAP_MS);
/** A mai nap a szerkesztő gépén, „ÉÉÉÉ-HH-NN”. */
const ma = () => {
  const d = new Date();
  return iso(d.getFullYear(), d.getMonth(), d.getDate());
};

/** Foglalás címkéje: „2026. nov. 20. – nov. 23.”; más évre eső távozásnál annak is
 *  van éve: „2026. dec. 27. – 2027. jan. 2.”. Az A változat itemLabel-je is ezt használja. */
export function foglalasCimke(erkezes: string | null, tavozas: string | null) {
  if (!erkezes) return "Új foglalás";
  const [ey, em, ed] = bont(erkezes);
  const tol = `${ey}. ${HONAP_ROVID[em - 1]} ${ed}.`;
  if (!tavozas) return `${tol} –`;
  const [ty, tm, td] = bont(tavozas);
  return `${tol} – ${ty !== ey ? `${ty}. ` : ""}${HONAP_ROVID[tm - 1]} ${td}.`;
}
const napNev = (d: string) => {
  const [y, m, n] = bont(d);
  return `${y}. ${HONAP[m - 1]} ${n}.`;
};

/** Az i. foglalás indexe, amelyiknek a d éjszakája foglalt (érkezés ≤ d < távozás); a `kiveve` kimarad. */
const ejszakaFoglalas = (lista: readonly Foglalas[], d: string, kiveve: number | null = null) =>
  lista.findIndex((f, i) => i !== kiveve && f.erkezes <= d && d < f.tavozas);

/** Az új [erkezes, tavozas) sávval ütköző első foglalás indexe, vagy -1. */
const utkozik = (lista: readonly Foglalas[], uj: Foglalas, kiveve: number | null) =>
  lista.findIndex((f, i) => i !== kiveve && f.erkezes < uj.tavozas && uj.erkezes < f.tavozas);

const rendez = (lista: readonly Foglalas[]) =>
  [...lista].sort((a, b) => (a.erkezes < b.erkezes ? -1 : a.erkezes > b.erkezes ? 1 : 0));

/** YAML Date vagy string → „ÉÉÉÉ-HH-NN”, ahogy a fields.date. */
const datumOlvas = (v: unknown): string => {
  if (v instanceof Date) return isoUtc(v.getTime());
  if (typeof v === "string") return v;
  throw new Error("A dátum ÉÉÉÉ-HH-NN alakú legyen.");
};
/** Ahogy a fields.date: Date, de a string a kimenete – így a YAML-ben idézőjel nélkül áll. */
const datumIr = (v: string) => {
  const d = new Date(v);
  d.toISOString = () => v;
  d.toString = () => v;
  return d;
};

// --- Stílus (Keystatic-tokenek, világos és sötét témában is) ---------------------

const s = {
  // A saját elemek a Keystatic betűjével (a <button> és a <p> nem örökli magától).
  mezo: css({ fontFamily: "var(--kui-typography-font-family-base)", "& button, & p": { fontFamily: "inherit" } }),
  fej: css({ display: "flex", alignItems: "center", gap: 8, marginBlock: 12 }),
  racs: css({ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 4 }),
  napnev: css({
    fontSize: 12,
    textTransform: "uppercase",
    color: "var(--kui-color-foreground-neutral-secondary)",
    paddingBlock: 4,
  }),
  cella: css({
    all: "unset",
    boxSizing: "border-box",
    minHeight: 48,
    padding: "6px 8px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    fontSize: 14,
    cursor: "pointer",
    background: "var(--kui-color-background-surface-secondary)",
    color: "var(--kui-color-foreground-neutral-emphasis)",
    "&:hover": { outline: "2px solid var(--kui-color-border-emphasis)", outlineOffset: -2 },
    "&:focus-visible": { outline: "2px solid var(--kui-color-alias-focus-ring)", outlineOffset: 2 },
    '&[data-allapot="foglalt"]': {
      background: "var(--kui-color-background-inverse)",
      color: "var(--kui-color-foreground-inverse)",
    },
    '&[data-allapot="kijelolt"]': {
      background: "var(--kui-color-background-positive-emphasis)",
      color: "var(--kui-color-foreground-on-emphasis)",
    },
    "&[data-aktiv]": { outline: "3px solid var(--kui-color-border-accent)", outlineOffset: -3 },
    "&[data-mult]": { opacity: 0.55 },
  }),
  cellaMegj: css({ fontSize: 11 }),
  lista: css({ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--kui-color-border-emphasis)" }),
  sor: css({
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: 12,
    "& > :first-child": { flex: "1 1 12rem" },
    paddingBlock: 6,
    borderBottom: "1px solid var(--kui-color-border-muted)",
    "&[data-aktiv]": { background: "var(--kui-color-background-accent)" },
    "&[data-mult]": { opacity: 0.55 },
  }),
  gombok: css({ display: "flex", gap: 4 }),
  figyelem: css({ color: "var(--kui-color-foreground-caution)", fontSize: 13, marginTop: 12 }),
};

// --- A mező ----------------------------------------------------------------------

function NaptarInput(props: { value: Foglalas[]; onChange(v: Foglalas[]): void; forceValidation: boolean; label: string; description?: string }) {
  const { value, onChange } = props;
  const mai = ma();
  const [mai_y, mai_m] = bont(mai);
  const [ev, setEv] = useState(mai_y);
  const [ho, setHo] = useState(mai_m - 1); // 0-tól
  const [kezdo, setKezdo] = useState<string | null>(null); // folyamatban lévő érkezés
  const [kijelolt, setKijelolt] = useState<number | null>(null); // kiemelt foglalás
  const [modositott, setModositott] = useState<number | null>(null); // éppen módosított foglalás
  const [hover, setHover] = useState<string | null>(null);
  const [uzenet, setUzenet] = useState<string | null>(null);

  const alaphelyzet = () => {
    setKezdo(null);
    setModositott(null);
    setUzenet(null);
  };
  const lapoz = (d: number) => {
    const t = new Date(Date.UTC(ev, ho + d, 1));
    setEv(t.getUTCFullYear());
    setHo(t.getUTCMonth());
  };

  const kattint = (d: string) => {
    setUzenet(null);
    if (kezdo === null) {
      // Foglalt éjszakára: a foglalás kijelölése (Módosítás / Törlés).
      const i = ejszakaFoglalas(value, d, modositott);
      if (i >= 0) {
        setKijelolt(i);
        return;
      }
      setKijelolt(null);
      setKezdo(d);
      return;
    }
    if (d <= kezdo) {
      // Korábbi vagy ugyanaz a nap: új érkezés, ha az éjszakája szabad.
      const i = ejszakaFoglalas(value, d, modositott);
      if (i >= 0) {
        setUzenet(`Ütközik: ${foglalasCimke(value[i].erkezes, value[i].tavozas)}`);
        return;
      }
      setKezdo(d);
      return;
    }
    // Távozás – foglalt napra is lehet (pl. egy másik foglalás érkezési napja).
    const uj = { erkezes: kezdo, tavozas: d };
    const u = utkozik(value, uj, modositott);
    if (u >= 0) {
      setUzenet(`Ütközik: ${foglalasCimke(value[u].erkezes, value[u].tavozas)}`);
      return;
    }
    const lista = modositott === null ? [...value, uj] : value.map((f, i) => (i === modositott ? uj : f));
    const rendezett = rendez(lista);
    onChange(rendezett);
    setKijelolt(rendezett.indexOf(uj));
    setKezdo(null);
    setModositott(null);
  };

  const torol = (i: number) => {
    onChange(value.filter((_, j) => j !== i));
    setKijelolt(null);
    alaphelyzet();
  };

  const billentyu = (e: KeyboardEvent) => {
    if (e.key === "Escape" && (kezdo !== null || modositott !== null)) {
      e.stopPropagation();
      alaphelyzet();
    }
  };

  // A hónap cellái, hétfővel kezdve.
  const elso = (new Date(Date.UTC(ev, ho, 1)).getUTCDay() + 6) % 7;
  const napokSzama = new Date(Date.UTC(ev, ho + 1, 0)).getUTCDate();
  const vege = kezdo !== null && hover !== null && hover > kezdo ? hover : null;

  // Átfedő foglalások a fájlban (kézi szerkesztésből): figyelmeztetés, a mentés nem áll le.
  const atfedesek: string[] = [];
  value.forEach((a, i) =>
    value.forEach((b, j) => {
      if (j > i && a.erkezes < b.tavozas && b.erkezes < a.tavozas)
        atfedesek.push(`${foglalasCimke(a.erkezes, a.tavozas)} és ${foglalasCimke(b.erkezes, b.tavozas)}`);
    }),
  );
  let hiba: string | null = null;
  if (props.forceValidation) {
    try {
      validal(value);
    } catch (e) {
      hiba = (e as Error).message;
    }
  }

  return (
    <div className={s.mezo} onKeyDown={billentyu}>
      <Heading size="small" elementType="h3" marginBottom="regular">{props.label}</Heading>
      <Text elementType="p" color="neutralSecondary">
        Kattints az érkezés napjára, majd a távozás napjára. A kijelölt sáv foglalt lesz. Egy foglalásra kattintva
        törölheted vagy módosíthatod.
      </Text>

      <div className={s.fej}>
        <ActionButton prominence="low" aria-label="Előző hónap" onPress={() => lapoz(-1)}>‹</ActionButton>
        <Heading size="small" elementType="h4" aria-live="polite">{`${ev}. ${HONAP[ho]}`}</Heading>
        <ActionButton prominence="low" aria-label="Következő hónap" onPress={() => lapoz(1)}>›</ActionButton>
      </div>

      <div className={s.racs} role="group" aria-label={`${ev}. ${HONAP[ho]}`}>
        {NAPOK.map((n) => (
          <div key={n} className={s.napnev} aria-hidden="true">{n}</div>
        ))}
        {Array.from({ length: elso }, (_, i) => <div key={`u${i}`} />)}
        {Array.from({ length: napokSzama }, (_, i) => {
          const d = iso(ev, ho, i + 1);
          const fi = ejszakaFoglalas(value, d);
          const sajatModositas = fi >= 0 && fi === modositott;
          const savban = kezdo !== null && (d === kezdo || (vege !== null && d > kezdo && d < vege));
          const allapot = savban ? "kijelolt" : fi >= 0 && !sajatModositas ? "foglalt" : "szabad";
          const megj = d === kezdo ? "érkezés" : vege !== null && d === vege ? "távozás?" : null;
          const cimke =
            `${napNev(d)}, ` +
            (d === kezdo
              ? "érkezés kijelölve"
              : allapot === "foglalt"
                ? `foglalt: ${foglalasCimke(value[fi].erkezes, value[fi].tavozas)}`
                : "szabad") +
            (d === mai ? ", ma" : "");
          return (
            <button
              key={d}
              type="button"
              className={s.cella}
              data-allapot={allapot}
              data-aktiv={fi >= 0 && (fi === kijelolt || sajatModositas) ? "" : undefined}
              data-mult={d < mai ? "" : undefined}
              aria-label={cimke}
              aria-current={d === mai ? "date" : undefined}
              onClick={() => kattint(d)}
              onMouseEnter={() => setHover(d)}
              onFocus={() => setHover(d)}
            >
              <span>{i + 1}</span>
              {megj && <span className={s.cellaMegj} aria-hidden="true">{megj}</span>}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {uzenet && <Notice tone="caution" marginTop="regular">{uzenet}</Notice>}
        {modositott !== null && kezdo === null && (
          <Text elementType="p" marginTop="regular">
            Módosítás: kattints az új érkezés napjára. (Esc: mégse)
          </Text>
        )}
      </div>

      <Heading size="small" elementType="h4" marginTop="large" marginBottom="small">Foglalások</Heading>
      <ul className={s.lista}>
        {value.map((f, i) => (
          <li
            key={`${f.erkezes}_${f.tavozas}_${i}`}
            className={s.sor}
            data-aktiv={i === kijelolt || i === modositott ? "" : undefined}
            data-mult={f.tavozas < mai ? "" : undefined}
          >
            <Text>{foglalasCimke(f.erkezes, f.tavozas)}</Text>
            <Text size="small" color="neutralSecondary">{ejszakak(f)} éjszaka</Text>
            <span className={s.gombok}>
              <ActionButton
                prominence="low"
                aria-label={`Módosítás: ${foglalasCimke(f.erkezes, f.tavozas)}`}
                onPress={() => {
                  setKijelolt(i);
                  setModositott(i);
                  setKezdo(null);
                  setUzenet(null);
                  const [y, m] = bont(f.erkezes);
                  setEv(y);
                  setHo(m - 1);
                }}
              >
                Módosítás
              </ActionButton>
              <ActionButton prominence="low" aria-label={`Törlés: ${foglalasCimke(f.erkezes, f.tavozas)}`} onPress={() => torol(i)}>
                Törlés
              </ActionButton>
            </span>
          </li>
        ))}
        {kezdo !== null && (
          <li className={s.sor} data-aktiv="">
            <Text>{`${foglalasCimke(kezdo, null)} … (kijelölés folyamatban)`}</Text>
            <span />
            <ActionButton prominence="low" onPress={alaphelyzet}>Mégse</ActionButton>
          </li>
        )}
        {value.length === 0 && kezdo === null && (
          <li className={s.sor}><Text color="neutralSecondary">Nincs foglalás.</Text></li>
        )}
      </ul>

      {atfedesek.length > 0 && (
        <Notice tone="caution" marginTop="regular">
          {`Átfedő foglalás: ${atfedesek.join("; ")} – javítsd, mert a naptár így nem egyértelmű.`}
        </Notice>
      )}
      {hiba && <Notice tone="critical" marginTop="regular">{hiba}</Notice>}

      <p className={s.figyelem}>Mentés után a weboldal néhány percen belül frissül. Nevet, telefonszámot ide ne írj – a naptár nyilvános.</p>
      {props.description && (
        <Text elementType="p" size="small" color="neutralTertiary" marginTop="small">{props.description}</Text>
      )}
    </div>
  );
}

function validal(value: readonly Foglalas[]) {
  for (const f of value) {
    if (!ISO_MINTA.test(f.erkezes) || !ISO_MINTA.test(f.tavozas))
      throw new Error(`Hibás dátum: ${f.erkezes} – ${f.tavozas}`);
    if (f.tavozas <= f.erkezes)
      throw new Error(`A távozás az érkezés utáni nap legyen: ${foglalasCimke(f.erkezes, f.tavozas)}`);
  }
  return value;
}

function parseLista(v: FormFieldStoredValue): Foglalas[] {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new Error("A foglalások listája hiányzik.");
  return v.map((x) => {
    const o = (x ?? {}) as Record<string, unknown>;
    return { erkezes: datumOlvas(o.erkezes), tavozas: datumOlvas(o.tavozas) };
  });
}

/** A Keystatic-mező. Tartalék (A változat): keystatic.config.tsx, `foglalasokUrlap`. */
export function foglalasNaptar({ label, description }: { label: string; description?: string }): BasicFormField<Foglalas[]> {
  return {
    kind: "form",
    label,
    Input: (props) => <NaptarInput {...props} label={label} description={description} />,
    defaultValue: () => [],
    parse: parseLista,
    serialize: (value) => ({
      value: rendez(value).map((f) => ({ erkezes: datumIr(f.erkezes), tavozas: datumIr(f.tavozas) })),
    }),
    validate: (value) => validal(value) as Foglalas[],
    reader: { parse: (v) => validal(parseLista(v)) as Foglalas[] },
  };
}
