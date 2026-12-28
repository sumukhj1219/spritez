// Makes images for reviewing a sprite sheet by eye.
// Usage: node scripts/preview-sprite.mjs c22 <output folder>
// Writes <name>-frames.png (one row per action) and <name>-preview.gif.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const [name, out] = process.argv.slice(2);
if (!name || !out) {
  console.error("Usage: node scripts/preview-sprite.mjs c22 <output folder>");
  process.exit(1);
}
const CELL = 256;
const background = "#dcdce8"; // tinted, so that white pixels show up
const png = await readFile(new URL(`../public/sprites/${name}.png`, import.meta.url));
const big = await sharp(png).resize(CELL * 24, CELL, { kernel: "nearest" }).png().toBuffer();
const crop = (left, width) => sharp(big).extract({ left, top: 0, width, height: CELL }).toBuffer();
const canvas = (width, height) => sharp({ create: { width, height, channels: 4, background } });

const rows = await Promise.all([0, 1, 2, 3].map(async (row) =>
  ({ input: await crop(row * 6 * CELL, 6 * CELL), left: 0, top: row * CELL })));
await canvas(6 * CELL, 4 * CELL).composite(rows).png().toFile(join(out, `${name}-frames.png`));

const frames = await Promise.all([0, 1, 2, 3, 4, 5].map(async (f) => {
  const cells = await Promise.all([0, 1, 2, 3].map(async (a) =>
    ({ input: await crop((a * 6 + f) * CELL, CELL), left: (a % 2) * CELL, top: (a >> 1) * CELL })));
  return canvas(2 * CELL, 2 * CELL).composite(cells).png().toBuffer();
}));
await sharp(frames, { join: { animated: true } })
  .gif({ delay: Array(6).fill(150), loop: 0 }).toFile(join(out, `${name}-preview.gif`));
