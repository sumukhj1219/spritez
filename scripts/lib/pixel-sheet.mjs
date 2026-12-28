// Shared drawing helpers for the scripts/draw-*.mjs sprite sheets.
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const F = 64;
const W = F * 24;
const BASE = {
  skin: "d97757", shade: "c96a4b", black: "000000", white: "ffffff",
  red: "e8394a", redDark: "a81f35", orange: "ff8f1f", yellow: "ffd93b", gold: "f2b632", goldDark: "b57f1c",
  green: "4fae4b", greenDark: "2b6d36", blue: "3f8fe8", blueDark: "2763ad", purple: "8e5fe0", purpleDark: "5f3aa8",
  pink: "f27a9b", wood: "a8713d", woodDark: "6b4320", steel: "b4bccb", steelDark: "6b7386", iron: "4a5060", ironDark: "2c303c",
  cream: "fff4dc", creamDark: "d9bf8c", smoke: "eceff4", smokeDark: "a3a7ba",
  sea: "4aa3df", seaDark: "2f77b5", foam: "d8f1fb", sand: "efcf8a", sandDark: "c9a052",
};

// Leg lengths and height of a normal walk cycle, for frames 0-5.
export const STRIDE = [
  { legs: [6, 4, 6, 4], dy: 0 }, { legs: [7, 5, 7, 5], dy: -1 }, { legs: [6, 7, 6, 7], dy: -1 },
  { legs: [4, 6, 4, 6], dy: 0 }, { legs: [5, 7, 5, 7], dy: -1 }, { legs: [7, 6, 7, 6], dy: -1 },
];

export function createSheet(name, colors = {}) {
  const C = { ...BASE, ...colors };
  const buf = Buffer.alloc(W * F * 4);
  let frame = 0;

  const px = (x, y, c) => {
    if (x < 0 || x >= F || y < 0 || y >= F) return;
    if (!C[c]) throw new Error(`Unknown colour "${c}"`);
    Buffer.from(C[c] + "ff", "hex").copy(buf, (Math.round(y) * W + frame * F + Math.round(x)) * 4);
  };
  const rect = (x, y, w, h, c) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c);
  };
  const dots = (list, c, dx = 0, dy = 0) => list.forEach(([x, y]) => px(x + dx, y + dy, c));
  const line = (x1, y1, x2, y2, c, w = 1, h = 1) => {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
    for (let i = 0; i <= n; i++) rect(Math.round(x1 + ((x2 - x1) * i) / n), Math.round(y1 + ((y2 - y1) * i) / n), w, h, c);
  };
  // Fills every pixel where inside(x, y) is true, with a one pixel outline.
  const shape = (inside, fill, edge = fill) => {
    for (let y = 0; y < F; y++) for (let x = 0; x < F; x++) {
      if (!inside(x, y)) continue;
      const solid = inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1);
      px(x, y, solid ? fill : edge);
    }
  };
  const blob = (circles, fill, edge) =>
    shape((x, y) => circles.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r + 1), fill, edge);

  const ellipse = (cx, cy, rx, ry, fill, edge) =>
    shape((x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, fill, edge);
  const sparkle = (x, y, c = "yellow") => dots([[0, -1], [-1, 0], [1, 0], [0, 1]], c, x, y);
  // Waves that travel one full length per six frames.
  const water = (i, level, c = "sea", crest = "foam") => {
    for (let x = 0; x < F; x++) {
      const y = level + Math.round(1.3 * Math.sin((x / 16 + i / 6) * 2 * Math.PI));
      rect(x, y, 1, F - y, c);
      px(x, y, crest);
    }
  };
  // Moves one row of the current frame sideways.
  const shiftRow = (y, dx) => {
    const start = (y * W + frame * F) * 4;
    const row = Buffer.from(buf.subarray(start, start + F * 4));
    buf.fill(0, start, start + F * 4);
    for (let x = 0; x < F; x++) if (x + dx >= 0 && x + dx < F) row.copy(buf, start + (x + dx) * 4, x * 4, x * 4 + 4);
  };

  // Eyes for a body whose top left corner is at (left, top).
  const eyes = (kind, left, top, color = "black", lid = "shade") => {
    for (const side of [0, 1]) {
      const x = left + 6 + side * 17;
      const y = top + 7;
      if (kind === "happy") dots([[-1, 3], [0, 2], [1, 1], [2, 2], [3, 3]], color, x, y);
      else if (kind === "blink") {
        rect(x - 1, y, 5, 4, lid);
        dots([[-1, 3], [0, 4], [1, 4], [2, 4], [3, 3]], "black", x, y);
      } else if (kind === "hurt") {
        (side ? [2, 1, 0, 1, 2] : [0, 1, 2, 1, 0]).forEach((o, i) => px(x + o, y + i, "black"));
      } else if (kind === "focused") {
        rect(x - 1, y, 5, 6, lid);
        rect(x, y + 1, 3, 4, color);
        dots(side ? [[3, -1], [2, -1], [1, 0], [0, 0], [-1, 1]] : [[-1, -1], [0, -1], [1, 0], [2, 0], [3, 1]], "black", x, y);
      } else {
        const tall = kind === "wide" ? 2 : 0;
        rect(x - 1, y - 1 - tall, 5, 7 + tall, lid);
        rect(x, y - tall, 3, 5 + tall, color);
      }
    }
  };

  // Standing bare body, same proportions as mascot 1. dx/dy move it from its
  // normal place (left edge 16, feet on the bottom row). null hides an arm.
  const body = ({ dx = 0, dy = 0, eye = "open", look = 0, arms = [0, 0], legs = [6, 6, 6, 6], eyeColor, fill = "skin", edge = "shade" }) => {
    [18, 22, 39, 43].forEach((x, i) => rect(x + dx, 58 + dy, 3, legs[i], i === 3 ? fill : edge));
    rect(16 + dx, 34 + dy, 32, 24, fill);
    rect(16 + dx, 34 + dy, 1, 24, edge);
    rect(16 + dx, 34 + dy, 14, 1, edge);
    rect(16 + dx, 57 + dy, 28, 1, edge);
    rect(18 + dx, 55 + dy, 3, 2, edge);
    if (arms[0] !== null) {
      rect(12 + dx, 46 + arms[0] + dy, 4, 5, fill);
      rect(12 + dx, 46 + arms[0] + dy, 1, 5, edge);
      rect(12 + dx, 50 + arms[0] + dy, 4, 1, edge);
    }
    if (arms[1] !== null) rect(48 + dx, 46 + arms[1] + dy, 4, 5, fill);
    eyes(eye, 16 + dx + look, 34 + dy, eyeColor, edge);
  };

  // Tiny copy of the mascot, 14 px wide and 13 px tall, feet at y.
  const mini = (x, y, eye = "open", step = 0) => {
    rect(x, y - 12, 14, 10, "skin"); rect(x, y - 12, 1, 10, "shade"); rect(x, y - 3, 12, 1, "shade");
    rect(x - 2, y - 8, 2, 2, "shade"); rect(x + 14, y - 8, 2, 2, "skin");
    [1, 4, 8, 11].forEach((o, k) => rect(x + o, y - 2, 2, 2 - ((k + step) % 2), k === 3 ? "skin" : "shade"));
    for (const o of [3, 9]) {
      if (eye === "happy") dots([[o, -8], [o + 1, -9], [o + 2, -8]], "black", x, y);
      else rect(x + o, y - 9, 2, 3, "black");
    }
  };

  // Plain body block for lying or tilted poses.
  const block = (x, y, w, h) => {
    rect(x, y, w, h, "skin");
    rect(x, y, 1, h, "shade");
    rect(x, y + h - 1, w - 4, 1, "shade");
  };

  return {
    px, rect, dots, line, shape, blob, ellipse, sparkle, water, shiftRow, eyes, body, mini, block,
    setFrame: (n) => { frame = n; },
    save: () => sharp(buf, { raw: { width: W, height: F, channels: 4 } }).png()
      .toFile(fileURLToPath(new URL(`../../public/sprites/${name}.png`, import.meta.url))),
  };
}
