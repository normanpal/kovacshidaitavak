/**
 * Share images (Open Graph / Twitter): /megosztas/<kulcs>.jpg, 1200 × 630, built at
 * build time. The crop keeps the full width (or height) and sits 40% down a tall photo,
 * the same focus as the site's landscape crops (`--image-focus: 50% 40%`, javítás 51),
 * so a portrait photo keeps the heads. The Astro image service can only crop centred,
 * hence sharp directly (Norman, 2026. 11. 18.).
 */
import type { APIRoute, GetStaticPaths } from "astro";
import sharp from "sharp";
import { megosztasiKepek } from "@/utils/meta.ts";

export const prerender = true;

const SZELESSEG = 1200;
const MAGASSAG = 630;
/** Vertical focus of a crop: the share of the cut-off height that goes above it. */
const FOKUSZ_Y = 0.4;

export const getStaticPaths = (async () =>
  [...(await megosztasiKepek())].map(([kulcs, kep]) => ({
    params: { kulcs },
    // The source file's path: a non-enumerable property of Astro's image metadata.
    props: { fajl: (kep as ImageMetadata & { fsPath?: string }).fsPath },
  }))) satisfies GetStaticPaths;

async function megosztasiKep(fajl: string) {
  // EXIF orientation first, so the crop is measured on the photo as it is seen.
  const forgatott = await sharp(fajl).rotate().toBuffer();
  const { width: w = 0, height: h = 0 } = await sharp(forgatott).metadata();
  const arany = SZELESSEG / MAGASSAG;
  const terulet =
    w / h > arany
      ? { width: Math.round(h * arany), height: h, left: Math.round((w - h * arany) / 2), top: 0 }
      : { width: w, height: Math.round(w / arany), left: 0, top: Math.round((h - w / arany) * FOKUSZ_Y) };
  return sharp(forgatott)
    .extract(terulet)
    .resize(SZELESSEG, MAGASSAG)
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
}

export const GET: APIRoute = async ({ props }) => {
  const { fajl } = props as { fajl?: string };
  if (!fajl) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(await megosztasiKep(fajl)), {
    headers: { "Content-Type": "image/jpeg" },
  });
};
