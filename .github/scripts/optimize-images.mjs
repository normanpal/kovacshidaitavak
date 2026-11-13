// Resizes/re-encodes the given image files in place: longest edge capped at
// MAX_EDGE px, ~QUALITY% JPEG/WebP quality. PNG keeps its exact pixels (lossless,
// just max zlib compression) – a lossy palette reduction would risk visible
// banding on photos and wasn't asked for. EXIF orientation is applied before
// resizing, so sideways photos end up upright. Files are overwritten only when
// the result is actually smaller; otherwise the original stays untouched.
//
// Usage: node optimize-images.mjs <file> [file...]
import { readFile, writeFile, stat } from "node:fs/promises";
import sharp from "sharp";

const MAX_EDGE = 2400;
const QUALITY = 80;

const files = process.argv.slice(2);
if (files.length === 0) {
  console.log("Nincs feldolgozandó kép.");
  process.exit(0);
}

const extOf = (file) => file.slice(file.lastIndexOf(".") + 1).toLowerCase();

let changed = 0;
for (const file of files) {
  const ext = extOf(file);
  const before = await readFile(file);
  const beforeSize = before.length;

  let pipeline = sharp(before).rotate();
  const meta = await sharp(before).metadata();
  const longestEdge = Math.max(meta.width ?? 0, meta.height ?? 0);
  if (longestEdge > MAX_EDGE) {
    pipeline = pipeline.resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  if (ext === "jpg" || ext === "jpeg") {
    pipeline = pipeline.jpeg({ quality: QUALITY, mozjpeg: true });
  } else if (ext === "webp") {
    pipeline = pipeline.webp({ quality: QUALITY });
  } else if (ext === "png") {
    pipeline = pipeline.png({ compressionLevel: 9 });
  } else {
    console.log(`Kihagyva (ismeretlen kiterjesztés): ${file}`);
    continue;
  }

  const after = await pipeline.toBuffer();
  if (after.length < beforeSize) {
    await writeFile(file, after);
    changed++;
    console.log(
      `${file}: ${(beforeSize / 1024).toFixed(0)} KB → ${(after.length / 1024).toFixed(0)} KB` +
        (longestEdge > MAX_EDGE ? ` (${meta.width}×${meta.height} → max ${MAX_EDGE}px)` : ""),
    );
  } else {
    console.log(`${file}: már kisebb/egyenlő a tömörítés után, változatlan marad.`);
  }
}

// GITHUB_OUTPUT: did anything actually change, for the workflow's commit step.
if (process.env.GITHUB_OUTPUT) {
  await writeFile(process.env.GITHUB_OUTPUT, `changed=${changed > 0}\n`, { flag: "a" });
}
