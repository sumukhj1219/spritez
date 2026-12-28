// Draws the Sparky sprite sheet to public/sprites/c50.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, ellipse, sparkle, body, setFrame, save } = createSheet("c50", { box: "4b6fe0", boxDark: "2c469c", spring: "aeb7c8" });
const COLORS = ["red", "orange", "yellow", "green", "blue", "purple"];
const burst = (x, y, r, c, d, n = 10) => { for (let k = 0; k < n; k++) { const a = (k / n) * 2 * Math.PI; line(x + r * 0.45 * Math.cos(a), y + r * 0.45 * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), k % 2 ? c : d); if (r > 7) px(x + (r + 2) * Math.cos(a), y + (r + 2) * Math.sin(a), c); } };

// idle: waving a sparkler
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const a = [-2.0, -1.6, -1.1, -0.6, -1.1, -1.6][i];
  const hx = 45, hy = 38, tx = Math.round(hx + 14 * Math.cos(a)), ty = Math.round(hy + 14 * Math.sin(a));
  body({ dx: -8, dy: i % 2, legs: Array(4).fill(6 - (i % 2)), look: [0, 1, 1, 2, 1, 0][i], arms: [i % 2, null], eye: i === 3 ? "happy" : i === 5 ? "blink" : "open" });
  line(39, 45 + (i % 2), hx - 1, hy, "skin", 4, 4); line(hx + 1, hy, tx, ty, "iron");
  burst(tx, ty, 6 + (i % 2), "yellow", "orange", 9); rect(tx - 1, ty - 1, 3, 3, "white");
  [1, 2, 3].forEach((k) => { const b = a + (i < 3 ? -0.3 : 0.3) * k; rect(hx + 15 * Math.cos(b), hy + 15 * Math.sin(b) + k * 2, 1, 1, "orange"); }); dots([[tx - 4, ty + 9], [tx + 3, ty + 11], [tx + 6, ty + 8]], "gold", 0, i % 3);
}
// touch: fireworks bloom overhead
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  body({ dx: [0, 1, 1, 0, -1, -1][i], dy: i === 2 || i === 4 ? -3 : 0, legs: i === 2 || i === 4 ? [5, 6, 6, 5] : [6, 6, 6, 6], arms: [[0, -3, -8, -4, -8, -3][i], [0, -3, -8, -4, -8, -3][i]], eye: i === 0 ? "wide" : i % 2 ? "open" : "happy", look: [0, -1, -1, 0, 1, 1][i] });
  [[14, 15, 0, "red", "yellow"], [48, 13, 2, "blue", "green"], [31, 11, 4, "purple", "pink"]].forEach(([x, y, s, c, d]) => {
    const t = (i + s) % 6;
    if (t === 0) { rect(x, y + 14, 1, 4, "yellow"); px(x, y + 19, "orange"); } else if (t < 4) burst(x, y, [0, 4, 8, 11][t], c, d, 12); else if (t === 4) for (let k = 0; k < 10; k++) { const a = (k / 10) * 2 * Math.PI; px(x + 13 * Math.cos(a), y + 12 * Math.sin(a) + 3, k % 2 ? c : d); }
  });
}
// walk: riding a firework rocket
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -2, -2, -1, 0][i], f = [7, 10, 8, 11, 7, 9][i];
  body({ dx: 0, dy: -13 + dy, look: 1, legs: [4, 4, 4, 4], arms: [[-5, -6, -8, -8, -6, -5][i], -2], eye: i % 3 === 1 ? "happy" : "open" });
  rect(13, 49 + dy, 36, 10, "red"); [18, 27, 36, 45].forEach((x) => { for (let r = 0; r < 10; r++) rect(x + Math.floor(r / 2) - 2, 49 + dy + r, 4, 1, "white"); }); rect(13, 49 + dy, 36, 1, "redDark"); rect(13, 58 + dy, 36, 1, "redDark");
  shape((x, y) => x >= 49 && x <= 60 && Math.abs(y - 53.5 - dy) <= 6.5 - (x - 49) * 0.6, "blue", "blueDark"); rect(13, 46 + dy, 4, 16, "blueDark"); line(13, 61 + dy, 1, 63 + dy, "wood");
  shape((x, y) => x < 13 && x > 13 - f && Math.abs(y - 53.5 - dy) <= (x - 13 + f) * 0.55, "orange", "red"); shape((x, y) => x < 13 && x > 13 - f * 0.6 && Math.abs(y - 53.5 - dy) <= (x - 13 + f * 0.6) * 0.5, "yellow");
  for (let k = 0; k < 5; k++) { const x = (k * 13 + 60 - i * 9 + 60) % 64; if (x < 12) sparkle(x, 38 + (k * 7) % 24, COLORS[(k + i) % 6]); else px(x, 4 + (k * 5) % 14, "gold"); }
}
// hit: a jack-in-the-box springs a surprise
const box = (open) => { rect(41, 46, 21, 18, "box"); rect(41, 46, 21, 1, "boxDark"); rect(41, 63, 21, 1, "boxDark"); rect(41, 46, 1, 18, "boxDark"); rect(61, 46, 1, 18, "boxDark"); dots([[0, -4], [-1, -3], [0, -3], [1, -3], [-3, -1], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [3, -1], [-1, 0], [0, 0], [1, 0], [-2, 1], [2, 1], [-1, -2], [0, -2], [1, -2], [-2, 0], [2, 0]], "yellow", 51, 56); if (!open) { rect(40, 43, 23, 4, "red"); rect(40, 46, 23, 1, "redDark"); } else line(62, 46, 63, 36, "red", 1, 3); };
const jack = (x, y) => { for (let r = y + 8; r < 46; r += 3) { line(x - 4, r, x + 4, r + 1, "spring"); line(x + 4, r + 1, x - 4, r + 3, "steelDark"); } ellipse(x, y, 7, 7, "cream", "creamDark"); rect(x - 4, y - 2, 2, 3, "black"); rect(x + 2, y - 2, 2, 3, "black"); ellipse(x, y + 1, 1.5, 1.5, "red"); rect(x - 3, y + 4, 7, 1, "redDark"); for (let r = 0; r < 7; r++) rect(x - r, y - 14 + r, r * 2 + 1, 1, r % 2 ? "purple" : "yellow"); };
setFrame(18); body({ dx: -14, eye: "open", look: 1, arms: [0, -1] }); box(false); dots([[44, 39], [51, 37], [58, 39]], "smokeDark");
setFrame(19); body({ dx: -15, dy: -9, eye: "wide", look: 1, arms: [-8, -8], legs: [4, 6, 6, 4] }); jack(50, 20); box(true); [[38, 14], [62, 10], [61, 28]].forEach(([x, y], k) => sparkle(x, y, COLORS[k * 2]));
setFrame(20); body({ dx: -15, dy: 0, eye: "hurt", arms: [-5, -5] }); jack(42, 24); box(true); for (let k = 0; k < 12; k++) rect((k * 19) % 60, 3 + ((k * 11) % 26), 2, 2, COLORS[k % 6]);
setFrame(21); body({ dx: -14, dy: 2, legs: [4, 4, 4, 4], eye: "wide", arms: [2, 2] }); jack(55, 27); box(true); for (let k = 0; k < 12; k++) rect((k * 19 + 3) % 60, 14 + ((k * 13) % 24), 2, 1, COLORS[k % 6]);
setFrame(22); body({ dx: -14, dy: -4, eye: "happy", arms: [-7, -7], legs: [5, 6, 5, 6] }); jack(50, 34); box(true); for (let k = 0; k < 10; k++) rect((k * 23) % 40, 50 + ((k * 7) % 13), 1, 2, COLORS[k % 6]);
setFrame(23); body({ dx: -10, eye: "happy" }); box(false); for (let k = 0; k < 10; k++) rect((k * 9 + 2) % 40, 62 + (k % 2), 2, 1, COLORS[k % 6]);
await save();
