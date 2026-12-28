// Draws the Snowy sprite sheet to public/sprites/c30.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, body, setFrame, save } = createSheet("c30", {
  snow: "f4f9ff", snowDark: "9fbede", ice: "cfe3f7", tongue: "f27a9b", carrot: "ff8a1f",
  wood: "a8713d", woodDark: "6b4320", red: "e0313f", redDark: "a81f2d",
});
const ground = (top) => { for (let x = 0; x < 64; x++) { const y = Math.round(top(x)); rect(x, y, 1, 64 - y, "snow"); px(x, y, "snowDark"); } };
const flake = (x, y, big) => { dots(big ? [[0, -1], [0, 1], [-1, 0], [1, 0], [0, 0]] : [[0, 0], [1, 0], [0, 1], [1, 1]], "snow", x, y); if (big) dots([[-1, -1], [1, 1], [1, -1], [-1, 1]], "snowDark", x, y); else px(x + 1, y + 1, "snowDark"); };
const falling = (i, skip) => [[5, 0], [14, 4], [25, 2], [41, 1], [52, 5], [59, 3]].forEach(([x, s], k) => {
  const y = ((i + s) % 6) * 10 + 2;
  if (!skip || x < 10 || x > 54 || y < 30) flake(x + ((i + s) % 2), y, k % 2 === 0);
});
const cap = (dx, dy, h) => { for (let r = 0; r < h; r++) rect(17 + r * 2 + dx, 33 - r + dy, 30 - r * 4, 1, "snow"); rect(17 + dx, 34 + dy, 30, 1, "snowDark"); };

// idle: shivering and catching snowflakes on its tongue
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const shiver = i % 2;
  ground((x) => 61 + Math.sin(x / 7));
  body({ dx: shiver, dy: -1, arms: [2, 2], eye: i === 5 ? "happy" : i === 4 ? "blink" : "open" });
  cap(shiver, -1, 2);
  falling(i, true);
  if (i < 4) { rect(29 + shiver, 48, 6, 1, "black"); rect(30 + shiver, 49, 4, 3, "tongue"); }
  if (i < 4) flake(32, [20, 28, 38, 46][i] - (i === 3 ? 0 : 0), i < 3);
  if (i >= 4) rect(30 + shiver, 49, 4, 1, "black");
  dots([[9, 44], [8, 46], [9, 48], [55, 44], [56, 46], [55, 48]], "snowDark", shiver ? 0 : 1);
}

// touch: building a snowman
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  ground((x) => 61 + Math.sin(x / 7));
  if (i >= 0) blob([[52, 55, 8]], "snow", "snowDark");
  if (i >= 1) blob([[52, 43, 6]], "snow", "snowDark");
  if (i >= 2) blob([[52, 33, 5]], "snow", "snowDark");
  if (i >= 3) { rect(50, 32, 1, 2, "black"); rect(54, 32, 1, 2, "black"); rect(52, 34, 5, 1, "carrot"); dots([[52, 41], [52, 45], [52, 53], [52, 57]], "black"); }
  if (i >= 4) { line(46, 42, 42, i === 5 ? 36 : 39, "woodDark"); line(58, 42, 62, i === 5 ? 36 : 45, "woodDark"); rect(47, 37, 11, 2, "red"); rect(55, 38, 2, 5, "redDark"); }
  const dy = [0, 0, -2, -1, 0, -4][i];
  body({ dx: -12, dy: dy - 1, look: 1, arms: [[0, -2, -5, 0, 0, -7][i], [1, -3, -8, -6, -2, -7][i]], eye: i === 5 ? "happy" : i === 3 ? "blink" : "open", legs: dy < -1 ? [5, 6, 5, 6] : [6, 6, 6, 6] });
  if (i === 0) blob([[42, 47, 3]], "snow", "snowDark");
  if (i === 1) blob([[42, 38, 3]], "snow", "snowDark");
  falling(i, true);
}

// walk: sledding
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const bump = [0, -1, -3, -2, 0, 1][i];
  ground((x) => 61 + 1.2 * Math.sin((x / 32 + i / 6) * 2 * Math.PI));
  body({ dx: -1, dy: -9 + bump, arms: [[-3, -5, -8, -8, -5, -3][i], null], look: 1, eye: i >= 2 && i <= 3 ? "happy" : "open", legs: [3, 3, 3, 3] });
  rect(8, 52 + bump, 47, 3, "wood"); rect(8, 54 + bump, 47, 1, "woodDark");
  [14, 30, 46].forEach((x) => rect(x, 55 + bump, 2, 4, "woodDark"));
  rect(6, 59 + bump, 50, 2, "red"); rect(6, 60 + bump, 50, 1, "redDark");
  dots([[56, 58], [57, 58], [58, 57], [59, 56], [60, 55], [60, 54], [59, 53], [58, 52], [57, 59], [58, 58], [59, 57]], "red", 0, bump);
  line(47, 40 + bump, 57, 53 + bump, "woodDark"); rect(45, 37 + bump, 5, 5, "skin"); // rope and hand
  blob([[4 - (i % 2), 58, 2], [2, 52 + (i % 3), 1], [7, 61, 2]], "snow", "snowDark");
  [[10, 0], [34, 2], [55, 4]].forEach(([x, s]) => { const t = (i + s) % 6; const fx = x - t * 4 + 8; if (fx > 0 && 8 + t * 3 < 24) { rect(fx, 8 + t * 3, 3, 1, "snow"); rect(fx, 9 + t * 3, 3, 1, "snowDark"); } });
}

// hit: rolled up in a giant snowball
const ball = (cx, cy, r) => { blob([[cx, cy, r]], "snow", "snowDark"); };
const swirl = (cx, cy, turn) => [0, 90, 180, 270].forEach((a) => { for (let k = 0; k < 7; k++) { const t = ((a + turn + k * 7) * Math.PI) / 180; px(cx + Math.round((17 + (k % 2) * 0.4) * Math.cos(t)), cy + Math.round(17 * Math.sin(t)), "snowDark"); } });
setFrame(18); ground(() => 62); body({ dx: 8, dy: -2, eye: "wide", arms: [-3, -3] }); ball(8, 48, 13); swirl(8, 48, 0); dots([[2, 30], [4, 28], [0, 34]], "snowDark");
setFrame(19); ground(() => 62); ball(32, 38, 24); // upright
rect(16, 28, 32, 16, "skin"); rect(16, 28, 1, 16, "shade"); rect(16, 28, 14, 1, "shade"); [22, 39].forEach((x) => { rect(x - 1, 31, 5, 9, "shade"); rect(x, 32, 3, 7, "black"); });
rect(2, 36, 7, 4, "skin"); rect(55, 36, 7, 4, "skin"); [22, 39].forEach((x) => rect(x, 59, 3, 5, "shade")); swirl(32, 38, 20);
setFrame(20); ground(() => 62); [[4, 24], [4, 41]].forEach(([x, y]) => rect(x, y, 7, 3, "shade")); rect(30, 9, 4, 7, "skin"); ball(32, 38, 24); // on its side
rect(24, 22, 16, 32, "skin"); rect(24, 53, 16, 1, "shade"); rect(24, 40, 1, 14, "shade"); [28, 45].forEach((y) => { rect(27, y - 1, 9, 5, "shade"); rect(28, y, 7, 3, "black"); }); swirl(32, 38, 65);
setFrame(21); ground(() => 62); [22, 39].forEach((x) => rect(x, 10, 3, 7, "shade")); rect(4, 36, 6, 4, "skin"); rect(54, 36, 6, 4, "skin"); ball(32, 38, 24); // upside down
rect(16, 33, 32, 16, "skin"); rect(16, 33, 32, 1, "shade"); rect(47, 33, 1, 16, "shade"); [22, 39].forEach((x) => { rect(x - 1, 37, 5, 9, "shade"); rect(x, 38, 3, 7, "black"); }); swirl(32, 38, 110);
setFrame(22); ground(() => 62); body({ dy: -6, eye: "hurt", arms: [-8, -8], legs: [5, 6, 6, 5] }); // bursts out
blob([[8, 30, 5], [55, 28, 5], [14, 14, 4], [48, 12, 4], [31, 18, 3], [4, 50, 4], [59, 50, 4]], "snow", "snowDark"); cap(0, -6, 3);
setFrame(23); ground((x) => 61 + Math.sin(x / 7)); body({ dy: -1, eye: "happy", arms: [1, 1] }); cap(0, -1, 5); blob([[8, 60, 3], [56, 60, 3]], "snow", "snowDark");

await save();
