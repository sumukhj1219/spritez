// Draws the Racer sprite sheet to public/sprites/c46.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, ellipse, blob, sparkle, eyes, body, setFrame, save } = createSheet("c46", { tyre: "2b2e38", tyreLight: "4d5261", kart: "e8394a", kartDark: "9c1f30", banana: "ffdc3d", bananaDark: "c79a1c", bottle: "2f7a4a", bottleDark: "1c4d2e" });
const TAU = 2 * Math.PI;
const wheel = (x, y, r, a) => { ellipse(x, y, r, r, "tyre", "black"); ellipse(x, y, r * 0.55, r * 0.55, "steel", "steelDark"); for (let k = 0; k < 3; k++) px(x + r * 0.35 * Math.cos(a + (k * TAU) / 3), y + r * 0.35 * Math.sin(a + (k * TAU) / 3), "ironDark"); px(x + (r - 1) * Math.cos(a), y + (r - 1) * Math.sin(a), "tyreLight"); };

// idle: tightening a wheel
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const a = [-2.4, -2.0, -1.5, -1.5, -1.9, -2.2][i];
  wheel(52, 52, 11, i * 0.15);
  const hx = 52 + 15 * Math.cos(a), hy = 52 + 15 * Math.sin(a);
  body({ dx: -14, dy: i === 2 ? 1 : 0, legs: Array(4).fill(i === 2 ? 5 : 6), look: 1, arms: [[0, 0, -2, 0, 0, 0][i], null], eye: i === 2 ? "blink" : i === 4 ? "open" : "focused" });
  line(52, 52, hx, hy, "steelDark", 2, 2); rect(50, 50, 5, 5, "steel"); rect(52, 52, 1, 1, "ironDark");
  line(34, 45, hx - 1, hy - 1, "skin", 4, 4);
  if (i === 2) [[60, 36], [63, 41], [44, 34]].forEach(([x, y]) => sparkle(x, y));
}
// touch: spraying a bottle beside the trophy
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const s = i % 2, dy = [-1, -4, -1, -5, -2, -4][i];
  rect(48, 59, 14, 5, "iron"); rect(51, 55, 8, 4, "goldDark"); rect(54, 50, 2, 6, "gold"); shape((x, y) => y >= 34 && y <= 51 && Math.abs(x - 55) <= (y < 42 ? 7 : 7 - (y - 42) * 0.7), "gold", "goldDark"); dots([[46, 36], [45, 37], [45, 38], [45, 39], [46, 40], [47, 41], [63, 37], [63, 38], [63, 39]], "goldDark"); rect(51, 37, 1, 5, "yellow"); rect(54, 39, 3, 3, "yellow");
  body({ dx: -13, dy, legs: dy < -3 ? [5, 6, 5, 6] : Array(4).fill(6 - Math.max(dy, -2)), eye: "happy", arms: [s ? -8 : -4, null] });
  rect(34, 26 + dy, 5, 14, "skin");
  rect(33 + s, 14 + dy, 6, 13, "bottle"); rect(33 + s, 14 + dy, 1, 13, "bottleDark"); rect(35 + s, 9 + dy, 2, 5, "bottle"); rect(34 + s, 19 + dy, 5, 4, "cream");
  for (let k = 0; k < 14; k++) { const t = (k + i * 0.5) / 2, x = 36 + (k % 2 ? 1 : -1) * t * (2.2 + (k % 3)), y = Math.max(1, 8 + dy) - Math.sin(t / 7 * Math.PI) * 5 + t * t * 0.35; if (y > 0 && y < 33) rect(x, y, k % 3 ? 1 : 2, k % 3 ? 1 : 2, k % 3 === 1 ? "gold" : "white"); }
}
// walk: driving a go-kart
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const j = [0, -1, 0, 0, -1, -1][i], a = (i / 6) * TAU;
  body({ dx: -8, dy: -10 + j, look: 1, legs: [0, 0, 0, 0], arms: [[-1, -2, -1, 0, -1, -2][i], null], eye: i === 3 ? "happy" : "open" });
  line(44, 44 + j, 48, 50 + j, "ironDark", 2); line(42, 40 + j, 47, 46 + j, "iron", 3, 2); rect(39, 38 + j, 5, 5, "skin");
  shape((x, y) => y - j >= 47 && y - j <= 59 && x >= 2 && x <= 62 && (x < 8 || y - j >= 48 + (x > 46 ? (x - 46) * 0.45 : 0)), "kart", "kartDark");
  rect(1, 40 + j, 4, 10, "kartDark"); rect(18, 50 + j, 11, 8, "white"); rect(22, 51 + j, 3, 6, "black"); rect(21, 52 + j, 1, 1, "black"); rect(57, 56 + j, 5, 1, "yellow");
  wheel(12, 57, 6, a); wheel(51, 57, 6, a);
  if (i % 3 < 2) blob([[1, 54 - (i % 3) * 4, 1 + (i % 3)]], "smoke", "smokeDark"); [[4, 14], [2, 19]].forEach(([x, y], k) => rect(x + ((i * 3 + k * 5) % 9), y, 7, 1, "smokeDark"));
}
// hit: slips on a banana peel
const peel = (x, y) => { // three flaps hanging from a stem
  [[-7, 1], [7, 1], [0, 2]].forEach(([a, b]) => { line(x, y - 4, x + a * 0.6, y - 2, "banana", 3, 2); line(x + a * 0.6, y - 2, x + a, y + b, a ? "banana" : "cream", 3, 2); px(x + a + 1, y + b + 1, "bananaDark"); });
  rect(x, y - 7, 2, 3, "bananaDark"); rect(x - 1, y - 5, 5, 3, "banana"); rect(x + 2, y - 5, 1, 3, "bananaDark");
};
const sideways = (x, y, eye) => { rect(x, y, 24, 32, "skin"); rect(x, y, 1, 32, "shade"); rect(x + 23, y, 1, 32, "shade"); rect(x, y + 31, 24, 1, "shade"); [2, 6, 23, 27].forEach((o, k) => rect(x + 24, y + o, 7, 3, k === 0 ? "skin" : "shade")); rect(x + 9, y - 4, 5, 4, "skin"); rect(x + 9, y + 32, 5, 3, "shade"); [6, 22].forEach((o) => { rect(x + 6, y + o - 1, 7, 5, "shade"); rect(x + 7, y + o, eye ? 5 : 2, 3, "black"); }); };
setFrame(18); body({ dx: -5, dy: -1, eye: "wide", look: 1, legs: [6, 4, 6, 6], arms: [-4, -6] }); peel(37, 61); 
setFrame(19); sideways(14, 18, true); peel(54, 50); [[46, 58, 52, 62], [40, 60, 44, 63]].forEach((l) => line(...l, "smokeDark"));
setFrame(20); [18, 22, 39, 43].forEach((x, k) => rect(x, 8, 3, 7, k === 0 ? "skin" : "shade")); rect(16, 15, 32, 24, "skin"); rect(47, 15, 1, 24, "shade"); rect(20, 15, 28, 1, "shade"); rect(12, 24, 4, 5, "shade"); rect(48, 24, 4, 5, "skin"); [22, 39].forEach((x) => { rect(x - 1, 25, 5, 8, "shade"); rect(x, 26, 3, 6, "black"); }); peel(56, 18); [[20, 50], [32, 54], [44, 50]].forEach(([x, y]) => rect(x, y, 1, 6, "smokeDark"));
setFrame(21); rect(12, 46, 40, 18, "skin"); rect(12, 46, 1, 18, "shade"); rect(12, 63, 36, 1, "shade"); eyes("hurt", 16, 43); [14, 20, 41, 47].forEach((x, k) => rect(x, 40, 3, 6, k === 3 ? "skin" : "shade")); [[4, 56, 1, 52], [59, 56, 62, 52], [6, 62, 2, 62], [57, 62, 61, 62]].forEach((l) => line(...l, "yellow")); peel(33, 14);
setFrame(22); body({ dx: -6, dy: 3, legs: [3, 3, 3, 3], eye: "blink" }); peel(26, 34); [0, 1, 2].forEach((k) => sparkle(14 + k * 12, 26 - (k % 2) * 3));
setFrame(23); body({ dx: -13, eye: "happy", arms: [-2, 0] }); peel(19, 31);
await save();
