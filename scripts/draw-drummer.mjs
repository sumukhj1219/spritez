// Draws the Drummer sprite sheet to public/sprites/c40.png.
import { createSheet, STRIDE } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, ellipse, sparkle, body, block, eyes, setFrame, save } = createSheet("c40", { head: "f8f4e8", headDark: "c9c0a8", shell: "c93a55", shellDark: "85213a" });
const drum = (cx, y, w, h) => { rect(cx - w, y + 2, w * 2 + 1, h, "shell"); rect(cx - w, y + 2, 1, h, "shellDark"); for (let x = -w; x < w; x += 5) line(cx + x, y + 4, cx + x + 2, y + h, "gold"); rect(cx - w, y + h, w * 2 + 1, 2, "steel"); ellipse(cx, y + 2, w, 2.5, "head", "steel"); };
const stick = (x1, y1, x2, y2) => { line(x1, y1, x2, y2, "wood", 1, 2); rect(x2 - 1, y2 - 1, 3, 3, "cream"); };

// idle: tapping a snare
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const beat = i % 2;
  line(46, 63, 52, 54, "steelDark", 2); line(60, 63, 54, 54, "steelDark", 2); drum(53, 43, 9, 9);
  body({ dx: -14, dy: beat, legs: [6, 6, 6, 6].map((l, k) => l - beat - (k === 3 && beat ? 1 : 0)), look: 1, arms: [null, null], eye: i === 3 ? "happy" : i === 5 ? "blink" : "open" });
  rect(31, 47 + beat, 5, 4, "skin"); rect(25, 50 + beat, 5, 4, "shade");
  stick(35, 48 + beat, 51, beat ? 34 : 43); stick(29, 51 + beat, 47, beat ? 44 : 36);
  if (beat) dots([[43, 39], [41, 37]], "yellow"); else dots([[57, 39], [59, 37]], "yellow");
}
// touch: a solo on the full kit
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const l = i % 2, crash = i === 2 || i === 5;
  line(6, 63, 6, 26, "steelDark"); line(57, 63, 57, 26, "steelDark");
  body({ dy: -13 + (crash ? -2 : l), arms: [null, null], legs: [0, 0, 0, 0], look: l ? 1 : -1, eye: crash ? "happy" : "focused" });
  for (let k = -7; k <= 7; k++) { px(6 + k, 25 + Math.round((k * (l ? 2 : -1)) / 7), "gold"); px(6 + k, 26 + Math.round((k * (l ? 2 : -1)) / 7), "goldDark"); px(57 + Math.min(k, 6), 25 + Math.round((k * (l ? 1 : -2)) / 7), "gold"); px(57 + Math.min(k, 6), 26 + Math.round((k * (l ? 1 : -2)) / 7), "goldDark"); }
  drum(16, 41, 8, 8); drum(47, 41, 8, 8);
  ellipse(31.5, 54, 13, 9.6, "head", "shellDark"); ellipse(31.5, 54, 10 - l, 7.5 - l, "head", "headDark"); rect(29, 53, 6, 2, "shell");
  rect(12, 32 - (l ? 6 : 0), 4, 5, "shade"); rect(48, 32 - (l ? 0 : 6), 4, 5, "skin");
  stick(13, 32 - (l ? 6 : 0), l ? 6 : 15, l ? 14 : 41); stick(50, 32 - (l ? 0 : 6), l ? 47 : 57, l ? 41 : 14);
  if (crash) [[3, 16], [60, 16], [14, 10], [49, 10], [32, 8]].forEach(([x, y]) => sparkle(x, y));
}
// walk: marching with a bass drum
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const { dy } = STRIDE[i];
  const hitNow = i % 3 === 0;
  body({ dx: -13, dy, look: 0, arms: [0, null], legs: [[6, 2, 6, 6], [7, 3, 7, 5], [7, 6, 7, 3], [6, 6, 2, 6], [7, 5, 3, 7], [7, 3, 6, 7]][i], eye: i === 4 ? "blink" : "open" });
  rect(33, 34 + dy, 2, 22, "white");
  ellipse(48, 47 + dy, 13, 13, "shell", "shellDark"); ellipse(46, 47 + dy, 11 - (hitNow ? 1 : 0), 11, "head", "gold"); [0, 1, 2, 3, 4].forEach((k) => { const a = (k * 72 - 90) * (Math.PI / 180); line(46, 47 + dy, 46 + 5 * Math.cos(a), 47 + dy + 5 * Math.sin(a), "shell", 2, 2); });
  const m = hitNow ? [43, 44] : i % 3 === 1 ? [37, 22] : [38, 30];
  line(33, 50 + dy, m[0], m[1] + dy, "wood", 2); ellipse(m[0] + 1, m[1] + dy, 3, 3, "cream", "creamDark"); rect(30, 49 + dy, 5, 5, "skin");
  if (hitNow) [[59, 30], [62, 34], [36, 32]].forEach(([x, y]) => sparkle(x, y, "orange"));
}
// hit: bounces on a giant drum and falls through it
const big = (dip, torn) => {
  rect(4, 48, 56, 14, "shell"); rect(4, 48, 1, 14, "shellDark"); rect(59, 48, 1, 14, "shellDark"); for (let x = 6; x < 58; x += 9) { line(x, 50, x + 4, 61, "gold"); line(x + 8, 50, x + 4, 61, "gold"); } rect(3, 61, 58, 3, "steel"); rect(3, 63, 58, 1, "steelDark");
  rect(3, 46, 58, 3, "steel"); rect(3, 48, 58, 1, "steelDark");
  if (!torn) for (let x = 5; x < 59; x++) rect(x, 44 + Math.round(dip * Math.sin(((x - 5) / 53) * Math.PI)), 1, 2, "head");
};
setFrame(18); big(0); body({ dy: -21, eye: "wide", arms: [-6, -6], legs: [6, 5, 5, 6] });
setFrame(19); big(4); block(13, 31, 38, 14); eyes("hurt", 16, 30); rect(9, 36, 4, 4, "shade"); rect(51, 36, 4, 4, "skin"); [[4, 36, 1, 32], [59, 36, 62, 32]].forEach((l) => line(...l, "yellow"));
setFrame(20); big(-3); body({ dy: -34, eye: "happy", arms: [-2, -2], legs: [5, 6, 6, 5] }); [[14, 32], [50, 32], [22, 38], [42, 38]].forEach(([x, y]) => rect(x, y, 1, 4, "smokeDark"));
setFrame(21); body({ dy: 1, eye: "wide", arms: [-9, -9], legs: [0, 0, 0, 0] }); big(0, true); for (let x = 5; x < 59; x += 6) { const e = x < 14 || x > 48; line(x, 45, x + 3, e ? 43 : 39, "head", 2); } [[8, 32], [54, 31], [20, 26], [44, 25]].forEach(([x, y]) => rect(x, y, 3, 2, "head"));
setFrame(22); body({ dy: 6, eye: "blink", arms: [null, null], legs: [0, 0, 0, 0] }); big(0, true); for (let x = 5; x < 59; x += 6) line(x, 45, x + 3, 42, "head", 2); [0, 1, 2].forEach((k) => sparkle(20 + k * 12, 34 - (k % 2) * 3));
setFrame(23); body({ dx: -6, eye: "happy" }); rect(6, 50, 39, 6, "shell"); rect(6, 49, 39, 1, "steel"); rect(6, 56, 39, 2, "steel"); for (let x = 8; x < 44; x += 6) line(x, 51, x + 3, 55, "gold");
await save();
