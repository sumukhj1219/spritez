// Draws the Farmer sprite sheet to public/sprites/c49.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, ellipse, sparkle, body, setFrame, save } = createSheet("c49", { hen: "fbf6ec", henDark: "c4b494", egg: "f6e3c4", eggDark: "c2a273", chick: "ffe04a", chickDark: "d1a01e", tractor: "3f9a45", tractorDark: "245f2b", tyre: "2b2e38", hay: "e3bf57", hayDark: "a9842b", wind: "c3cad8", windDark: "8a94a8" });
const hen = (x, y, peck) => { ellipse(x, y, 6, 5, "hen", "henDark"); dots([[6, -4], [7, -5], [7, -4], [7, -3], [8, -5]], "henDark", x, y); line(x - 1, y + 5, x - 1, y + 8, "orange"); line(x + 2, y + 5, x + 2, y + 8, "orange"); const [hx, hy] = peck ? [x - 8, y + 4] : [x - 5, y - 7]; line(x - 4, y - 1, hx + 1, hy + 1, "hen", 3, 3); ellipse(hx, hy, 2.6, 2.6, "hen", "henDark"); rect(hx - 1, hy - 4, 3, 2, "red"); px(hx - 1, hy, "black"); rect(hx - 4, hy + (peck ? 1 : 0), 2, 1, "orange"); px(hx - 2, hy + 3, "red"); line(x, y, x + 3, y + 1, "henDark"); };
const chick = (x, y, up) => { ellipse(x, y, 4, 4, "chick", "chickDark"); ellipse(x - 1, y - 5, 3, 3, "chick", "chickDark"); px(x - 2, y - 6, "black"); rect(x - 5, y - 5, 2, 1, "orange"); if (up) dots([[4, -3], [5, -4], [6, -5]], "chickDark", x, y); rect(x - 2, y + 4, 1, 2, "orange"); rect(x + 1, y + 4, 1, 2, "orange"); };

// idle: feeding a hen
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const peck = i === 2 || i === 4;
  body({ dx: -14, dy: i === 3 ? 1 : 0, legs: Array(4).fill(i === 3 ? 5 : 6), look: 1, eye: i === 5 ? "blink" : i === 0 ? "happy" : "open", arms: [0, [-5, -2, 0, 0, 0, -3][i]] });
  hen(55, 55, peck);
  [[39, 44], [42, 48], [44, 53], [45, 58], [43, 61], [47, 62]].forEach(([x, y], k) => { if ((k + i) % 6 < 4) rect(x + ((i + k) % 2), y, 1, 1, "hayDark"); }); dots([[41, 63], [44, 63], [48, 63]], "gold");
  if (i === 3) dots([[45, 40], [43, 38], [46, 37]], "black");
}
// touch: an egg hatches
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const wob = [0, -1, 1, 0, 0, 0][i];
  body({ dx: -14, dy: [0, 0, 1, -3, -5, 0][i], legs: [6, 6, 5, 6, 6, 6], look: 1, arms: [i === 3 || i === 4 ? -7 : 0, i === 3 || i === 4 ? -7 : -1], eye: i === 2 ? "wide" : i > 2 ? "happy" : "open" });
  for (let k = 0; k < 9; k++) line(41 + k * 2, 63 - (k % 3), 46 + k * 2, 61 + (k % 2) * 2, k % 2 ? "hay" : "hayDark");
  if (i < 3) { shape((x, y) => ((x - 52 - wob) / 7) ** 2 + ((y - 52) / (y < 52 ? 11 : 8)) ** 2 <= 1, "egg", "eggDark"); if (i > 0) { line(46 + wob, 50, 50 + wob, 47, "eggDark"); line(50 + wob, 47, 53 + wob, 51, "eggDark"); } if (i > 1) line(53 + wob, 51, 58 + wob, 47, "eggDark"); }
  else { chick(52, [50, 45, 47][i - 3], i === 4); shape((x, y) => y >= 52 + (x % 4 < 2 ? 0 : 2) && ((x - 52) / 7) ** 2 + ((y - 52) / 8) ** 2 <= 1, "egg", "eggDark"); if (i < 5) { const y = i === 3 ? 34 : 24; shape((a, b) => b <= y + (a % 4 < 2 ? 2 : 0) && ((a - 54) / 6) ** 2 + ((b - y) / 8) ** 2 <= 1, "egg", "eggDark"); } if (i === 4) { sparkle(42, 34); sparkle(62, 38); } }
}
// walk: driving a tractor
const wheel = (x, y, r, a) => { ellipse(x, y, r, r, "tyre", "black"); ellipse(x, y, r * 0.5, r * 0.5, "gold", "goldDark"); for (let k = 0; k < 8; k++) { const t = a + (k * Math.PI) / 4; px(x + (r - 1) * Math.cos(t), y + (r - 1) * Math.sin(t), "windDark"); } };
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const j = [0, -1, -1, 0, 0, -1][i], a = (i / 6) * (Math.PI / 4) * 2;
  body({ dx: -11, dy: -20 + j, look: 1, legs: [0, 0, 0, 0], arms: [[-1, -2, -3, -2, -1, 0][i], null], eye: i === 4 ? "happy" : i === 1 ? "blink" : "open" });
  rect(37, 28 + j, 6, 4, "skin"); line(43, 28 + j, 46, 38 + j, "ironDark", 2);
  rect(3, 38 + j, 38, 12, "tractor"); rect(34, 38 + j, 27, 14, "tractor"); rect(3, 38 + j, 58, 1, "tractorDark"); rect(34, 51 + j, 27, 1, "tractorDark"); rect(60, 39 + j, 2, 12, "steelDark"); for (let k = 0; k < 3; k++) rect(45 + k * 5, 42 + j, 3, 6, "tractorDark"); rect(58, 40 + j, 2, 3, "yellow");
  rect(53, 26 + j, 3, 12, "iron"); rect(52, 25 + j, 5, 2, "ironDark"); if (i % 3 < 2) ellipse(53 - (i % 3) * 4, 21 - (i % 3) * 6, 2 + (i % 3), 2 + (i % 3), "smoke", "smokeDark");
  wheel(15, 51, 12, a); wheel(52, 57, 6, a);
  for (let x = 0; x < 64; x++) if ((x + i * 4) % 8 < 3) px(x, 63, "hayDark");
}
// hit: whirled around by a tornado
const tornado = (cx, i) => { for (let y = 2; y < 64; y++) { const w = 3 + (63 - y) * 0.42, o = Math.sin(y / 6 + i * 1.3) * 3; if ((y + i) % 4 < 3) { rect(cx + o - w, y, w * 2, 1, (y + i) % 4 === 0 ? "windDark" : "wind"); } px(cx + o - w, y, "windDark"); px(cx + o + w, y, "windDark"); } };
const debris = (i) => [[6, 20], [57, 30], [10, 46], [54, 12], [50, 52]].forEach(([x, y], k) => rect(x + ((i * 7 + k * 5) % 9) - 4, y - ((i + k) % 3) * 3, 3, 2, k % 2 ? "hay" : "green"));
setFrame(18); tornado(58, 0); body({ dx: -14, eye: "wide", look: 1, arms: [-2, -6] }); debris(0);
setFrame(19); tornado(32, 1); body({ dy: -12, eye: "wide", arms: [-7, -7], legs: [6, 4, 6, 4] }); [40, 44, 48].forEach((y) => line(16, y - 12, 47, y - 10, "wind")); debris(1);
setFrame(20); tornado(33, 2); rect(26, 10, 14, 24, "skin"); rect(26, 10, 1, 24, "shade"); rect(26, 33, 12, 1, "shade"); rect(27, 34, 3, 6, "shade"); rect(35, 34, 3, 6, "skin"); rect(36, 17, 3, 6, "black"); rect(30, 21, 4, 5, "shade"); [14, 25, 30].forEach((y) => line(22, y, 44, y + 2, "wind")); debris(2);
setFrame(21); tornado(31, 3); rect(16, 6, 32, 24, "skin"); rect(47, 6, 1, 24, "shade"); rect(20, 29, 28, 1, "shade"); [18, 22, 39, 43].forEach((x, k) => rect(x, 30, 3, 5 + (k % 2), k === 0 ? "skin" : "shade")); [12, 20, 26].forEach((y) => line(13, y, 50, y + 2, "wind")); debris(3);
setFrame(22); tornado(4, 4); body({ dx: 2, dy: 3, legs: [3, 3, 3, 3], eye: "hurt", arms: [2, 2] }); [0, 1, 2].forEach((k) => sparkle(24 + k * 11, 28 - (k % 2) * 3));
setFrame(23); body({ dx: -10, eye: "happy" }); hen(24, 26, false); 
await save();
