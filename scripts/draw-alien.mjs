// Draws the Alien sprite sheet to public/sprites/c48.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, ellipse, sparkle, body, shiftRow, setFrame, save } = createSheet("c48", { beam: "c9f7a8", beamDark: "8fdc6a", hull: "9aa6bd", hullDark: "5b6680", dome: "bfeaf7", domeDark: "6fb4cf", goo: "7ddc5a", gooDark: "3f9a34" });
const antennae = (dx = 0, dy = 0, wag = 0) => [[24, -1], [39, 1]].forEach(([x, s]) => { line(x + dx, 33 + dy, x + dx + s * 3 + wag, 27 + dy, "gooDark"); ellipse(x + dx + s * 3 + wag, 25 + dy, 2, 2, "goo", "gooDark"); });
const saucer = (x, y, i, w = 13) => { ellipse(x, y - 3, w * 0.5, 5, "dome", "domeDark"); ellipse(x, y, w, 3.6, "hull", "hullDark"); [-0.65, -0.2, 0.25, 0.7].forEach((o, k) => rect(x + o * w, y, 2, 1, (k + i) % 2 ? "yellow" : "red")); };
const cow = (x, y, up) => { rect(x, y, 13, 7, "white"); rect(x, y + 6, 13, 1, "smokeDark"); rect(x + 2, y, 4, 4, "black"); rect(x + 8, y + 2, 3, 3, "black"); rect(x - 5, y - 2, 6, 6, "white"); rect(x - 5, y + 2, 6, 2, "pink"); px(x - 3, y, "black"); dots([[-5, -3], [0, -3]], "creamDark", x, y); [0, 3, 8, 11].forEach((o, k) => rect(x + o + (up && k % 2 ? 1 : 0), y + 7, 2, up ? 3 : 4, "smokeDark")); line(x + 13, y + 1, x + 15, up ? y - 3 : y + 4, "smokeDark"); };

// idle: stargazing through a telescope
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const tilt = [0, 0, -1, -2, -2, -1][i];
  line(46, 48, 41, 63, "woodDark", 2); line(47, 48, 53, 63, "woodDark", 2); line(47, 48, 47, 63, "wood");
  body({ dx: -14, legs: [6, 6, 6, 6], dy: 0, look: 1, eye: i === 3 ? "wide" : i === 5 ? "blink" : "open", arms: [[0, 0, -3, -5, -3, 0][i], -2] }); antennae(-14, 0, [0, 1, 1, 0, -1, -1][i]);
  line(36, 48, 55, 33 + tilt, "blue", 4, 5); line(36, 52, 55, 37 + tilt, "blueDark", 4, 1); line(54, 31 + tilt, 57, 29 + tilt, "gold", 4, 7);
  ellipse(52, 10, 5, 5, "orange", "goldDark"); line(44, 12, 60, 8, "creamDark"); rect(49, 9, 7, 1, "goldDark");
  [[8, 6], [24, 12], [36, 4], [62, 20], [14, 20]].forEach(([x, y], k) => ((i + k) % 3 ? px(x, y, "gold") : sparkle(x, y, "gold")));
  if (i > 0 && i < 5) line(6 + i * 8, 4 + i * 3, i * 8, 2 + i * 3, "purple");
}
// touch: a flying saucer borrows a cow
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const y = [53, 48, 38, 28, 36, 47][i], sx = 48 + [0, 0, 1, 0, -1, 0][i];
  if (i > 0) shape((a, b) => b >= 14 && b < 64 && Math.abs(a - sx) <= 4 + (b - 14) * 0.22, "beam", "beamDark");
  if (i > 0) for (let b = 18 + (i % 2) * 3; b < 63; b += 6) rect(sx - 3 - (b - 14) * 0.15, b, 7 + (b - 14) * 0.3, 1, "beamDark");
  cow(sx - 5, y, i > 0); saucer(sx, 11, i);
  body({ dx: -15, dy: [0, 0, -3, -5, -2, 0][i], legs: i > 1 && i < 5 ? [5, 6, 5, 6] : [6, 6, 6, 6], look: 1, eye: i < 2 ? "open" : i < 4 ? "happy" : "open", arms: [[0, -2, -6, -8, -5, -1][i], null] }); antennae(-15, [0, 0, -3, -5, -2, 0][i], i % 2);
}
// walk: flying its own saucer
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -3, -3, -2, 0][i], tilt = [0, 1, 1, 0, -1, -1][i];
  body({ dy: -13 + dy, look: 1, legs: [0, 0, 0, 0], arms: [null, null], eye: i === 3 ? "happy" : i === 5 ? "blink" : "open" }); antennae(0, -13 + dy, -tilt);
  for (let d = 180; d <= 360; d += 1) { const a = (d * Math.PI) / 180; px(32 + 23 * Math.cos(a), 45 + dy + 41 * Math.sin(a) * 1, d > 300 && d < 325 ? "white" : "domeDark"); }
  shape((x, y) => { const v = y - dy - ((x - 32) * tilt) / 24; return ((x - 32) / 31) ** 2 + ((v - 47) / 7.5) ** 2 <= 1; }, "hull", "hullDark");
  for (let k = 0; k < 6; k++) { const x = 7 + k * 10; ellipse(x, 47 + dy + ((x - 32) * tilt) / 24, 1.6, 1.6, (k + i) % 3 ? "goldDark" : "yellow", "hullDark"); }
  rect(24, 54 + dy, 16, 2, "hullDark"); for (let k = 0; k < 3; k++) rect(27 - k * 2 + (i % 2), 57 + dy + k * 2, 10 + k * 4 - (i % 2) * 2, 1, "beamDark");
}
// hit: beamed up, and it comes back a bit greener
const beam = (i) => { shape((a, b) => b < 64 && Math.abs(a - 32) <= 16 + b * 0.18, "beam", "beamDark"); for (let b = (i * 3) % 7; b < 64; b += 7) rect(16 - b * 0.15, b, 32 + b * 0.3, 1, "beamDark"); };
setFrame(18); beam(0); body({ eye: "wide", arms: [-3, -3] }); antennae(0, 0, 0);
setFrame(19); beam(1); body({ dy: -10, eye: "wide", arms: [-6, -6], legs: [5, 6, 6, 5] }); antennae(0, -10, 1);
setFrame(20); beam(2); body({ dy: -20, eye: "hurt", arms: [-6, -6] }); for (let y = 8; y < 46; y += 3) { shiftRow(y, y % 2 ? 6 : -6); rect(10, y + 1, 44, 1, "beam"); }
setFrame(21); beam(3); [[24, 12], [38, 20], [28, 30], [42, 38], [20, 44], [33, 52]].forEach(([x, y], k) => { rect(x, y, 3, 3, k % 2 ? "skin" : "shade"); sparkle(x + 5, y - 4, "white"); });
setFrame(22); body({ dy: -4, fill: "goo", edge: "gooDark", eye: "wide", arms: [-7, -7], legs: [5, 6, 6, 5] }); antennae(0, -4, 0); [[8, 24], [55, 24], [6, 50], [57, 50]].forEach(([x, y]) => sparkle(x, y, "gooDark"));
setFrame(23); body({ dx: -8, eye: "happy" }); antennae(-8, 0, 0); rect(8, 34, 32, 3, "goo"); [10, 18, 27, 34].forEach((x, k) => rect(x, 37, 3, 1 + (k % 2) * 2, "goo"));
await save();
