/*
 * Date-relative texts on a static page. Dates sit in data- attributes as Budapest wall-clock
 * values (ISO); this script only compares them with today and swaps text. Without JS the
 * build-time text stays.
 */
import { idovonalHely, idovonalVege } from "@/utils/idovonal.ts";
import { jubileum } from "@/utils/jubileum.ts";

const TIME_ZONE = "Europe/Budapest";

type Ymd = [number, number, number];

const now = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return {
    date: [+get("year"), +get("month"), +get("day")] as Ymd,
    stamp: `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`,
  };
};

/** Today in Budapest as "YYYY-MM-DD". */
export const maIso = () => now().stamp.slice(0, 10);

const parse = (value: string): Ymd => value.slice(0, 10).split("-").map(Number) as Ymd;
const dayNumber = ([y, m, d]: Ymd) => Date.UTC(y, m - 1, d) / 86_400_000;
const diff = (from: Ymd, to: Ymd) => Math.round(dayNumber(to) - dayNumber(from));
const ido = (hhmm: string) => hhmm.replace(":", ".");

const md = (value: string) => {
  const [m, d] = value.split("-").map(Number);
  return m * 100 + d;
};

export function frissitDatumok() {
  const { date: today, stamp } = now();
  const todayMd = today[1] * 100 + today[2];

  document.querySelectorAll<HTMLElement>("[data-nyitva]").forEach((el) => {
    const seasons = JSON.parse(el.dataset.nyitva ?? "[]") as string[][];
    const season = seasons.find(([start, end]) =>
      md(start) <= md(end)
        ? todayMd >= md(start) && todayMd <= md(end)
        : todayMd >= md(start) || todayMd <= md(end),
    );
    if (season) el.textContent = `Ma nyitva · ${ido(season[2])}–${ido(season[3])}`;
  });

  const seasonFor = (seasons: string[][], dayMd: number) =>
    seasons.find(([start, end]) =>
      md(start) <= md(end)
        ? dayMd >= md(start) && dayMd <= md(end)
        : dayMd >= md(start) || dayMd <= md(end),
    );
  const tomorrow = new Date(Date.UTC(today[0], today[1] - 1, today[2] + 1));
  const tomorrowMd = (tomorrow.getUTCMonth() + 1) * 100 + tomorrow.getUTCDate();
  const MONTHS = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];

  document.querySelectorAll<HTMLElement>("[data-nyitva-ido]").forEach((el) => {
    const season = seasonFor(JSON.parse(el.dataset.nyitvaIdo ?? "[]"), todayMd);
    el.textContent = season ? `${ido(season[2])}–${ido(season[3])}` : "Zárva";
  });

  document.querySelectorAll<HTMLElement>("[data-nyitva-ma]").forEach((el) => {
    const seasons = JSON.parse(el.dataset.nyitvaMa ?? "[]") as string[][];
    const next = seasonFor(seasons, tomorrowMd);
    el.textContent = `Ma, ${MONTHS[today[1] - 1]} ${today[2]}.${next ? ` · holnap ${ido(next[2])}–${ido(next[3])}` : ""}`;
  });

  document.querySelectorAll<HTMLElement>("[data-szezon]").forEach((el) => {
    const [start, end] = (el.dataset.szezon ?? "").split("/");
    const active =
      md(start) <= md(end)
        ? todayMd >= md(start) && todayMd <= md(end)
        : todayMd >= md(start) || todayMd <= md(end);
    el.toggleAttribute("data-aktiv", active);
  });

  document.querySelectorAll<HTMLElement>("[data-napja]").forEach((el) => {
    const days = diff(parse(el.dataset.napja ?? ""), today);
    const number = el.querySelector<HTMLElement>("[data-napja-szam]");
    const unit = el.querySelector<HTMLElement>("[data-napja-egyseg]");
    if (number && unit) {
      if (days <= 0) {
        number.textContent = "Ma";
        unit.textContent = "";
      } else if (days === 1) {
        number.textContent = "Tegnap";
        unit.textContent = "";
      } else {
        number.textContent = String(days);
        unit.textContent = "napja";
      }
    } else {
      el.textContent = days <= 0 ? "ma" : days === 1 ? "tegnap" : `${days} napja`;
    }
  });

  document.querySelectorAll<HTMLElement>("[data-meg-nap]").forEach((el) => {
    const days = diff(today, parse(el.dataset.megNap ?? ""));
    el.textContent = days <= 0 ? "Ma kezdődik" : days === 1 ? "Holnap" : `Még ${days} nap`;
  });

  document.querySelectorAll<HTMLElement>("[data-latszik-tol]").forEach((el) => {
    const from = el.dataset.latszikTol ?? "";
    const until = el.dataset.latszikIg ?? "";
    el.hidden = !(stamp >= from && stamp <= until);
  });

  document.querySelectorAll<HTMLElement>("[data-ev]").forEach((el) => {
    el.textContent = String(today[0]);
  });

  // Egyesület: „50 · év 2027-ben”, from the anniversary year „[years] · éve”.
  document.querySelectorAll<HTMLElement>("[data-jubileum]").forEach((el) => {
    const { ertek, cim } = jubileum(Number(el.dataset.jubileum), today[0]);
    const e = el.querySelector<HTMLElement>("[data-jubileum-ertek]");
    const c = el.querySelector<HTMLElement>("[data-jubileum-cim]");
    if (e) e.textContent = ertek;
    if (c) c.textContent = cim;
  });

  // /tavak timeline: the axis ends at the decade after this year, so the year moves every
  // point, „Ma” and the decade ticks (one spare tick is drawn hidden).
  const ig = idovonalVege(today[0]);
  document.querySelectorAll<HTMLElement>("[data-idovonal]").forEach((el) => {
    const tol = Number(el.dataset.idovonal);
    el.querySelectorAll<HTMLElement>("[data-idovonal-ev]").forEach((p) => {
      const ev = p.dataset.idovonalEv === "ma" ? today[0] : Number(p.dataset.idovonalEv);
      p.style.setProperty("--_x", `${idovonalHely(ev, tol, ig)}%`);
      if (p.hasAttribute("data-idovonal-evtized")) p.hidden = ev > ig;
    });
  });
  document.querySelectorAll<HTMLElement>("[data-idovonal-ig]").forEach((el) => {
    el.textContent = String(ig);
  });

  // Occupancy calendar: today's cell gets data-ma (and its hidden ", ma"), earlier days
  // data-elmult (dimmed). The build marks them for the build day; this keeps them current.
  const todayIso = stamp.slice(0, 10);
  document.querySelectorAll<HTMLElement>("[data-naptar-nap]").forEach((el) => {
    const day = el.dataset.naptarNap ?? "";
    el.toggleAttribute("data-ma", day === todayIso);
    el.toggleAttribute("data-elmult", day < todayIso);
    const ma = el.querySelector<HTMLElement>("[data-naptar-ma]");
    if (ma) ma.hidden = day !== todayIso;
  });
}

frissitDatumok();
