import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { SITE_URL } from "@/consts.ts";
import { beallitasok } from "@/utils/bcm.ts";

export const getStaticPaths = (async () => {
  const versenyek = await getCollection("versenyek");
  return versenyek.map((verseny) => ({ params: { slug: verseny.id }, props: { verseny } }));
}) satisfies GetStaticPaths;

const escape = (text: string) =>
  text.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

const local = (value: string) => `${value.replace(/[-:]/g, "")}00`;

const utcStamp = () => new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/* RFC 5545 lines are folded at 75 octets. */
const fold = (line: string) => {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const parts: string[] = [];
  let current = "";
  for (const char of line) {
    if (new TextEncoder().encode(current + char).length > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts.join("\r\n ");
};

export const GET: APIRoute = async ({ props }) => {
  const { verseny } = props as { verseny: CollectionEntry<"versenyek"> };
  const to = await getEntry(verseny.data.to);
  const beall = await beallitasok();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BCM Kovácshida//Versenyek//HU",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    "TZID:Europe/Budapest",
    "BEGIN:DAYLIGHT",
    "TZOFFSETFROM:+0100",
    "TZOFFSETTO:+0200",
    "TZNAME:CEST",
    "DTSTART:19700329T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
    "END:DAYLIGHT",
    "BEGIN:STANDARD",
    "TZOFFSETFROM:+0200",
    "TZOFFSETTO:+0100",
    "TZNAME:CET",
    "DTSTART:19701025T030000",
    "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${verseny.id}@kovacshidaitavak.hu`,
    `DTSTAMP:${utcStamp()}`,
    `DTSTART;TZID=Europe/Budapest:${local(verseny.data.kezdes)}`,
    `DTEND;TZID=Europe/Budapest:${local(verseny.data.vege)}`,
    `SUMMARY:${escape(verseny.data.nev)}`,
    `LOCATION:${escape(`${to?.data.nev ?? ""}, ${beall.cim}`)}`,
    `DESCRIPTION:${escape(`Nevezés és információ: halőrház, ${beall.telefon}`)}`,
    `URL:${SITE_URL}/versenyek`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${verseny.id}.ics"`,
    },
  });
};
