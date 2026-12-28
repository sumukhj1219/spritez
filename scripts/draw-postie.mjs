// Draws the Postie sprite sheet to public/sprites/c39.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, sparkle, body, setFrame, save } = createSheet("c39", { paper: "fffaf0", paperDark: "c3b79f", ink: "3a62b5" });
const letter = (x, y, w = 13, h = 9, seal = "red") => { rect(x, y, w, h, "paper"); rect(x, y, w, 1, "paperDark"); rect(x, y + h - 1, w, 1, "paperDark"); rect(x, y, 1, h, "paperDark"); rect(x + w - 1, y, 1, h, "paperDark"); const m = Math.floor(w / 2); line(x + 1, y + 1, x + m, y + Math.floor(h / 2), "paperDark"); line(x + w - 2, y + 1, x + m, y + Math.floor(h / 2), "paperDark"); rect(x + m - 1, y + Math.floor(h / 2), 2, 2, seal); };
const plane = (x, y, tilt = 0) => { for (let k = 0; k < 10; k++) { const yy = y + Math.round((k * tilt) / 5); rect(x - k, yy - Math.floor(k / 3), 1, 1 + Math.floor(k / 3), "paper"); px(x - k, yy + 1, "paperDark"); if (k > 3) px(x - k, yy + 2, "paper"); px(x - k, yy - Math.floor(k / 3) - 1, "paperDark"); } };

// idle: stamping letters
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const down = i % 3 === 2, h = [28, 22, 38][i % 3];
  rect(42, 53, 21, 11, "wood"); rect(42, 53, 21, 1, "woodDark"); rect(42, 58, 21, 1, "woodDark"); rect(42, 53, 1, 11, "woodDark"); rect(62, 53, 1, 11, "woodDark");
  for (let k = 0; k < 3; k++) { rect(45, 51 - k * 2, 15, 2, "paper"); rect(45, 52 - k * 2, 15, 1, "paperDark"); }
  if (i % 3 === 0) { rect(50, 45, 5, 1, "ink"); rect(51, 44, 3, 1, "ink"); }
  body({ dx: -14, dy: down ? 1 : 0, legs: Array(4).fill(down ? 5 : 6), look: 1, arms: [0, null], eye: down ? "blink" : i === 1 ? "focused" : "open" });
  line(34, 44, 49, h + 2, "skin", 3, 4);
  rect(50, h, 5, 5, "wood"); rect(48, h + 5, 9, 3, "iron"); rect(48, h + 8, 9, 1, "ink");
  if (down) { line(43, 45, 40, 43, "smokeDark"); line(61, 45, 63, 43, "smokeDark"); }
  if (i >= 3) letter(46 + (i - 3) * 6, 12 - (i - 3) * 5 + 4, 11, 8);
}
// touch: a squadron of paper planes loops around
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  body({ dx: [-6, -5, -4, -4, -5, -6][i], dy: i === 2 || i === 3 ? -3 : 0, eye: i === 5 ? "open" : "happy", arms: [[0, -4, -7, -8, -5, -2][i], [-8, -9, -5, -2, -4, -7][i]], legs: i === 2 || i === 3 ? [5, 6, 5, 6] : [6, 6, 6, 6] });
  [0, 2, 4].forEach((s, k) => {
    const a = ((i + s) / 6) * 2 * Math.PI, x = Math.round(33 + 25 * Math.cos(a)), y = Math.round(16 + 11 * Math.sin(a));
    plane(Math.min(62, x + 4), y, [2, -2, 0][k] * Math.cos(a));
    [1, 2, 3].forEach((t) => { const b = a - 0.32 * t - 0.35; const tx = Math.round(33 + 25 * Math.cos(b)), ty = Math.round(16 + 11 * Math.sin(b)); if (ty < 31) px(tx, ty, "ink"); });
  });
}
// walk: flying on a giant paper plane
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -3, -3, -2, 0][i];
  shape((x, y) => x >= 3 && x <= 61 && y >= 49 + dy - (61 - x) * 0.16 && y <= 50 + dy + (61 - x) * 0.04, "paper", "paperDark");
  body({ dx: -7, dy: -15 + dy, look: 1, arms: [[-3, -5, -7, -7, -5, -3][i], -2], legs: [5, 5, 6, 6], eye: i === 2 || i === 3 ? "happy" : "open" });
  shape((x, y) => x >= 1 && x <= 62 && y >= 49 + dy + (62 - x) * 0.02 && y <= 50 + dy + (62 - x) * 0.17 && y >= 50 + dy, "paper", "paperDark");
  line(6, 57 + dy, 60, 50 + dy, "paperDark"); rect(12, 53 + dy, 8, 2, "ink"); rect(23, 52 + dy, 5, 2, "red");
  [[8, 8], [34, 4], [56, 12], [48, 60], [14, 63]].forEach(([x, y], k) => { const cx = (x - i * 11 + k * 7 + 128) % 70 - 6; rect(cx, y, 7, 1, k % 2 ? "smokeDark" : "white"); });
}
// hit: buried in an avalanche of letters
const pile = (h) => { for (let r = 0; r < h; r++) { const y = 56 - r * 6, half = 27 - r * 5; for (let x = 32 - half; x < 32 + half - 8; x += 10) letter(x + ((r * 3) % 5), y + ((x >> 2) % 3), 13, 9, ["red", "blue", "green", "gold"][(x + r) % 4]); } };
const falling = (list) => list.forEach(([x, y], k) => letter(x, y, 11, 8, ["red", "blue", "gold"][k % 3]));
setFrame(18); body({ dx: -6, eye: "wide", arms: [-3, -3] }); falling([[8, 6], [26, 14], [44, 4]]); [[13, 1], [31, 8], [49, 0]].forEach(([x, y]) => rect(x, y, 1, 4, "smokeDark"));
setFrame(19); body({ dx: -3, dy: 1, legs: [5, 5, 5, 5], eye: "hurt", arms: [-7, -7] }); pile(1); falling([[4, 24], [18, 28], [36, 26], [50, 20], [27, 4], [46, 8], [8, 6]]);
setFrame(20); pile(5); falling([[10, 10], [42, 6]]);
setFrame(21); pile(4); rect(30, 20, 5, 18, "skin"); rect(30, 20, 1, 18, "shade"); letter(26, 13, 13, 9); dots([[20, 16], [18, 14], [45, 16], [47, 14]], "smokeDark");
setFrame(22); body({ dx: -2, dy: 1, legs: [0, 0, 0, 0], eye: "open", arms: [-9, -9] }); pile(2); falling([[4, 22], [50, 18], [26, 25]]);
setFrame(23); body({ dx: -10, eye: "happy", arms: [0, null] }); rect(38, 46, 6, 4, "skin"); letter(43, 40, 17, 12); sparkle(42, 34, "red"); sparkle(61, 36, "red"); rect(8, 62, 14, 2, "paper"); rect(30, 62, 12, 2, "paper"); rect(48, 62, 13, 2, "paper");
await save();
