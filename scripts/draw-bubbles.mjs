// Draws the Bubbles sprite sheet to public/sprites/c47.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, ellipse, water, body, setFrame, save } = createSheet("c47", { tub: "fafcff", tubDark: "a9b8cc", duck: "ffd93b", duckDark: "c99a1a", soap: "9fd8f2", soapDark: "5fb0d6", wand: "e0559a" });
const bubble = (x, y, r) => { for (let d = 0; d < 360; d += 2) { const a = (d * Math.PI) / 180; px(x + r * Math.cos(a), y + r * Math.sin(a), d > 200 && d < 290 ? "white" : d < 90 ? "soapDark" : "soap"); } if (r > 3) { const o = r > 20 ? 0.68 : 0.55; rect(x - r * o, y - r * o, r > 6 ? 3 : 2, r > 6 ? 2 : 1, "white"); } };
const duck = (x, y) => { ellipse(x, y, 5, 3, "duck", "duckDark"); ellipse(x + 3, y - 5, 3, 3, "duck", "duckDark"); px(x + 4, y - 6, "black"); rect(x + 6, y - 5, 2, 1, "orange"); };

// idle: having a bath
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const scrub = [0, 3, 6, 6, 3, 0][i];
  body({ dx: -4, dy: -7, arms: [null, null], legs: [0, 0, 0, 0], eye: i === 2 || i === 3 ? "happy" : i === 5 ? "blink" : "open" });
  blob([[18, 27, 3], [24, 25, 4], [30, 26, 3]], "tub", "tubDark"); // foam on its head
  rect(39 + 0, 22 + scrub / 2, 5, 9, "skin"); rect(33 + scrub, 22 - (i % 2), 9, 3, "wand"); rect(33 + scrub, 25 - (i % 2), 9, 2, "cream");
  blob([[9, 46, 4], [17, 45, 4], [26, 46, 4], [35, 45, 4], [44, 47, 3]], "tub", "tubDark"); duck(50, 43 + [0, 0, 1, 1, 1, 0][i]);
  rect(3, 47, 58, 3, "tub"); rect(3, 49, 58, 1, "tubDark"); for (let r = 0; r < 10; r++) rect(5 + Math.floor((r * r) / 20), 50 + r, 54 - Math.floor((r * r) / 20) * 2, 1, r > 7 ? "tubDark" : "tub"); rect(11, 60, 4, 4, "gold"); rect(49, 60, 4, 4, "gold"); rect(5, 50, 1, 6, "tubDark"); 
  [[7, 0, 2], [55, 2, 3], [48, 4, 2]].forEach(([x, s, r]) => { const y = 38 - ((i + s) % 6) * 6; if (y > 3) bubble(x + ((i + s) % 2), y, r); });
}
// touch: blowing an enormous bubble
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const r = [2, 5, 9, 13, 0, 0][i];
  body({ dx: -14, dy: i === 2 ? 1 : i === 4 ? -4 : 0, legs: i === 4 ? [5, 6, 5, 6] : Array(4).fill(i === 2 ? 5 : 6), look: 1, arms: [i > 3 ? -7 : 0, null], eye: i === 4 ? "happy" : i === 3 ? "wide" : i < 3 && i > 0 ? "blink" : "open" });
  if (i < 4) { rect(30, 48, 3, 3, "black"); rect(33, 52, 6, 4, "skin"); line(38, 55, 38, 47, "wand"); bubble(38, 46, 2); if (r) bubble(Math.min(50, 38 + r), 46 - r * 0.7, r); }
  else { rect(34, 45, 6, 4, "skin"); line(39, 47, 39, 38, "wand"); bubble(39, 36, 2); }
  if (i === 4) [[50, 20, 4], [58, 28, 3], [46, 32, 2], [57, 14, 2], [44, 12, 3], [61, 40, 2], [51, 40, 3]].forEach((b) => bubble(...b));
  if (i === 5) [[52, 10, 4], [60, 20, 2], [46, 22, 2], [56, 6, 2], [43, 6, 2], [60, 32, 2]].forEach((b) => bubble(...b));
}
// walk: riding a giant rubber duck
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, 1, 1, 0, -1, -1][i];
  body({ dx: -9, dy: -14 + dy, look: 1, legs: [5, 5, 5, 5], arms: [[-2, -4, -6, -5, -3, -1][i], null], eye: i === 2 ? "happy" : i === 5 ? "blink" : "open" });
  ellipse(28, 54 + dy, 25, 9, "duck", "duckDark"); dots([[3, 47], [2, 46], [3, 46], [4, 47], [2, 45], [4, 48]], "duckDark", 0, dy);
  ellipse(51, 38 + dy, 10, 10, "duck", "duckDark"); rect(46, 46 + dy, 7, 6, "duck"); rect(53, 34 + dy, 3, 4, "black"); px(54, 34 + dy, "white"); rect(58, 39 + dy, 6, 2, "orange"); rect(58, 41 + dy, 5, 2, "redDark");
  line(16, 52 + dy, 30, 57 + dy, "duckDark"); line(30, 57 + dy, 36, 51 + dy, "duckDark"); rect(38, 35 + dy, 6, 4, "skin");
  water(i, 59);
}
// hit: trapped in a bubble that floats off and pops
setFrame(18); body({ dx: -6, eye: "wide", look: 1, arms: [-3, -3] }); bubble(53, 45, 8);
setFrame(19); body({ dy: -9, eye: "wide", arms: [2, 2] }); bubble(32, 38, 25);
setFrame(20); body({ dy: -15, dx: 1, eye: "open", arms: [-6, -6], legs: [6, 5, 6, 5] }); bubble(33, 32, 25.5); [[6, 58], [10, 61], [56, 60]].forEach(([x, y]) => bubble(x, y, 2));
setFrame(21); body({ dy: -20, dx: -1, eye: "happy", arms: [-2, -7], legs: [5, 6, 5, 6] }); bubble(31, 27, 26); rect(58, 6, 1, 1, "ironDark"); [[54, 60], [48, 62]].forEach(([x, y]) => bubble(x, y, 1));
setFrame(22); body({ dy: -13, eye: "wide", arms: [-9, -9], legs: [6, 4, 4, 6] }); for (let k = 0; k < 14; k++) { const a = (k / 14) * 2 * Math.PI; line(32 + 26 * Math.cos(a), 33 + 26 * Math.sin(a), 32 + 30 * Math.cos(a), 33 + 30 * Math.sin(a), k % 2 ? "soap" : "soapDark"); }
setFrame(23); body({ dx: -5, eye: "happy" }); blob([[17, 33, 3], [23, 31, 3], [29, 32, 3]], "tub", "tubDark"); dots([[42, 63], [46, 62], [6, 63]], "soap");
await save();
