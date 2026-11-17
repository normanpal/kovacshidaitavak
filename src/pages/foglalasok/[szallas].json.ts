/*
 * The bookings as they are on the website (25.): /foglalasok/<szallas>.json, built
 * from the same collection as the calendar. The Keystatic field compares its value
 * with this to mark what is not on the website yet. Not for search engines:
 * robots.txt disallows it, public/_headers sends noindex and no-cache.
 */
import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { foglalasok } from "@/utils/bcm.ts";

export const getStaticPaths = (async () => {
  const lista = await getCollection("foglalasok");
  return lista.map((entry) => ({ params: { szallas: entry.id } }));
}) satisfies GetStaticPaths;

/** "ÉÉÉÉ-HH-NN", whether the schema gives a Date or a string. */
const ymd = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d));

export const GET: APIRoute = async ({ params }) => {
  const { frissitve, lista } = await foglalasok(params.szallas as string);
  const body = {
    frissitve: frissitve ? ymd(frissitve) : null,
    foglalasok: lista.map((f) => ({ erkezes: ymd(f.erkezes), tavozas: ymd(f.tavozas) })),
  };
  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
