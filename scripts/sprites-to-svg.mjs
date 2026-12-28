// Converts pixel-art sprite sheets to SVG, losslessly.
// Usage: node scripts/sprites-to-svg.mjs c1 [c2 ...] [preview/c1-preview ...]
// Reads public/sprites/<name>.png (or public/preview/...) and writes the .svg next to it,
// then re-renders the SVG and checks it against the PNG pixel by pixel.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const FRAME = 64;
const DIR = new URL("../public/sprites/", import.meta.url);
// Sheet order, as used by the background-position offsets in cN.css.
const ACTIONS = ["idle", "touch", "walk", "hit"];
const FRAMES_PER_ACTION = 6;

const rgba = (input, scale = 1, width, height) => {
  let img = sharp(input).ensureAlpha();
  if (scale !== 1)
    img = img.resize(width * scale, height * scale, { kernel: "nearest" });
  return img.raw().toBuffer({ resolveWithObject: true });
};

// Outlines a set of pixels as closed loops (use with fill-rule="evenodd").
function outline(pixels, width) {
  const has = (x, y) => x >= 0 && x < width && pixels.has(y * width + x);
  const edges = new Map(); // start point -> end points, clockwise
  const add = (x1, y1, x2, y2) => {
    const key = `${x1},${y1}`;
    if (!edges.has(key)) edges.set(key, []);
    edges.get(key).push([x2, y2]);
  };
  for (const p of pixels) {
    const x = p % width;
    const y = (p - x) / width;
    if (!has(x, y - 1)) add(x, y, x + 1, y);
    if (!has(x + 1, y)) add(x + 1, y, x + 1, y + 1);
    if (!has(x, y + 1)) add(x + 1, y + 1, x, y + 1);
    if (!has(x - 1, y)) add(x, y + 1, x, y);
  }

  let d = "";
  for (const [key, ends] of edges) {
    while (ends.length) {
      const start = key.split(",").map(Number);
      const points = [start];
      let at = ends.pop();
      while (at[0] !== start[0] || at[1] !== start[1]) {
        points.push(at);
        at = edges.get(at.join()).pop();
      }
      // Keep only the corners.
      const corners = points.filter((b, i) => {
        const a = points.at(i - 1);
        const c = points[(i + 1) % points.length];
        return !((a[0] === b[0] && b[0] === c[0]) || (a[1] === b[1] && b[1] === c[1]));
      });
      d += `M${corners[0].join(" ")}`;
      for (let i = 1; i < corners.length; i++) {
        const dx = corners[i][0] - corners[i - 1][0];
        const dy = corners[i][1] - corners[i - 1][1];
        d += dx ? `h${dx}` : `v${dy}`;
      }
      d += "z";
    }
  }
  return d;
}

function toSvg({ data, info: { width, height } }) {
  const groups = [];
  for (let f = 0; f * FRAME < width; f++) {
    const byColor = new Map();
    for (let y = 0; y < height; y++) {
      for (let x = f * FRAME; x < (f + 1) * FRAME; x++) {
        const p = y * width + x;
        if (!data[p * 4 + 3]) continue;
        const color = data.toString("hex", p * 4, p * 4 + 4);
        if (!byColor.has(color)) byColor.set(color, new Set());
        byColor.get(color).add(p);
      }
    }
    const paths = [...byColor].map(([color, pixels]) => {
      const alpha = parseInt(color.slice(6), 16);
      const opacity = alpha < 255 ? ` fill-opacity="${+(alpha / 255).toFixed(4)}"` : "";
      return `    <path fill="#${color.slice(0, 6)}"${opacity} d="${outline(pixels, width)}"/>`;
    });
    const single = width === FRAME; // a preview image, not a sheet
    const action = ACTIONS[Math.floor(f / FRAMES_PER_ACTION)] ?? "extra";
    groups.push(`  <g id="${single ? "preview" : `${action}-${(f % FRAMES_PER_ACTION) + 1}`}">\n${paths.join("\n")}\n  </g>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill-rule="evenodd" shape-rendering="crispEdges">\n${groups.join("\n")}\n</svg>\n`;
}

async function countDifferences(png, svg, { width, height }, scale) {
  const a = (await rgba(png, scale, width, height)).data;
  const b = (await rgba(Buffer.from(svg.replace(
    `width="${width}" height="${height}"`,
    `width="${width * scale}" height="${height * scale}"`,
  )))).data;
  if (a.length !== b.length) throw new Error("Rendered size does not match");
  let different = 0;
  for (let i = 0; i < a.length; i += 4) {
    if (!a[i + 3] && !b[i + 3]) continue;
    if (a.readUInt32BE(i) === b.readUInt32BE(i)) continue;
    // Opaque pixels must match exactly. Semi-transparent ones get rounded by the
    // SVG renderer, so allow a difference of 2/255 in what is actually visible.
    const rounded =
      a[i + 3] < 255 &&
      Math.abs(a[i + 3] - b[i + 3]) <= 2 &&
      [0, 1, 2].every((k) => Math.abs(a[i + k] * a[i + 3] - b[i + k] * b[i + 3]) <= 2 * 255);
    if (!rounded) different++;
  }
  return different;
}

const names = process.argv.slice(2);
if (!names.length) {
  console.error("Usage: node scripts/sprites-to-svg.mjs c1 [c2 ...]");
  process.exit(1);
}
for (const name of names) {
  const base = name.startsWith("preview/") ? `../${name}` : name;
  const png = await readFile(new URL(`${base}.png`, DIR));
  const sheet = await rgba(png);
  const svg = toSvg(sheet);
  const diff1 = await countDifferences(png, svg, sheet.info, 1);
  const diff4 = await countDifferences(png, svg, sheet.info, 4);
  await writeFile(new URL(`${base}.svg`, DIR), svg);
  console.log(`${name}: ${(svg.length / 1024).toFixed(1)} KB, different pixels: ${diff1} at 1x, ${diff4} at 4x`);
  if (diff1 || diff4) process.exitCode = 1;
}
