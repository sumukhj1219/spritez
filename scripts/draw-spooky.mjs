// Draws the Spooky sprite sheet to public/sprites/c35.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, ellipse, body, setFrame, save } = createSheet("c35", {
  pumpkin: "f28a24", pumpkinDark: "b85a12", glow: "ffe96b", ghost: "f1f4ff", ghostDark: "9aa3cf", bat: "4b3f78", batDark: "2c2450", bone: "fff8e7", night: "1d1a33",
});

// idle: a flickering pumpkin lantern
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const lit = [1, 1, 0, 1, 1, 0][i], bob = [0, 0, 1, 1, 0, 0][i];
  body({ dx: -12, dy: bob, legs: Array(4).fill(6 - bob), look: i > 3 ? -1 : 1, eye: i === 2 ? "blink" : "open", arms: [bob, -bob] });
  blob([[46, 55, 6], [51, 55, 7], [56, 55, 6]], "pumpkin", "pumpkinDark");
  line(48, 50, 48, 61, "pumpkinDark"); line(54, 50, 54, 61, "pumpkinDark");
  rect(50, 44, 3, 4, "greenDark"); rect(52, 43, 3, 2, "greenDark");
  const c = lit ? "glow" : "orange";
  dots([[45, 54], [46, 53], [46, 54], [47, 54], [44, 54], [55, 54], [56, 53], [56, 54], [57, 54], [58, 54]], c);
  rect(45, 58, 13, 2, c); rect(47, 58, 2, 1, "pumpkinDark"); rect(53, 59, 2, 1, "pumpkinDark");
  if (lit) [[40, 40], [51, 37], [61, 41]].forEach(([x, y], k) => { if ((i + k) % 2) rect(x, y - (i % 3), 1, 3, "yellow"); });
  const bx = 6 + i * 10, by = 12 + (i % 2) * 3; // a bat crosses the sky
  dots(i % 2 ? [[-3, -2], [-2, -1], [2, -1], [3, -2], [-1, 0], [1, 0], [0, 0], [0, 1]] : [[-3, 2], [-2, 1], [-1, 0], [0, 0], [1, 0], [2, 1], [3, 2], [0, 1]], "batDark", bx, by);
}
// touch: a ghost pops up to say boo
const ghost = (x, y, h, mouth) => {
  shape((a, b) => b < Math.min(64, y + h - ((a >> 1) % 2 ? 2 : 0)) && (b >= y + 9 ? Math.abs(a - x) <= 9 : (a - x) ** 2 + (b - y - 9) ** 2 <= 86), "ghost", "ghostDark");
  rect(x - 5, y + 6, 3, 5, "black"); rect(x + 3, y + 6, 3, 5, "black"); if (mouth) ellipse(x + 0.5, y + 15, 2.5, mouth, "black");
};
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const y = [52, 38, 20, 16, 22, 40][i];
  ghost(51, y, i === 0 ? 12 : 27, [0, 0, 3, 4, 3, 0][i]);
  if (i >= 2 && i <= 4) { rect(38, y + 11, 5, 3, "ghost"); rect(60, y + 11, 4, 3, "ghost"); }
  const jump = [0, 0, -9, -11, -4, 0][i];
  body({ dx: -13, dy: jump, eye: i < 2 ? "open" : i < 5 ? "wide" : "happy", look: i ? 1 : -1, arms: jump < -3 ? [-8, -8] : [0, 0], legs: jump ? [4, 6, 6, 4] : [6, 6, 6, 6] });
  if (i === 2 || i === 3) dots([[4, 14], [3, 12], [18, 12], [18, 9], [33, 14], [34, 12]], "black", 0, 3);
}
// walk: riding a giant bat
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const flap = [-10, -4, 5, 9, 4, -5][i], dy = [2, 0, -2, -3, -1, 1][i];
  const wing = (s) => { for (let k = 0; k < 24; k++) { const y = 50 + dy + Math.round((flap * k) / 23); const drop = 9 - Math.floor(k / 4) - (k % 8 === 7 ? 3 : 0); rect(32 + s * (8 + k), y, 1, Math.max(2, drop), "bat"); px(32 + s * (8 + k), y, "batDark"); } };
  wing(-1); wing(1);
  body({ dy: -13 + dy, look: 1, legs: [4, 4, 4, 4], arms: [[-6, -4, -2, 0, -2, -4][i], [-6, -4, -2, 0, -2, -4][i]], eye: i === 3 ? "happy" : "open" });
  ellipse(32, 54 + dy, 13, 7, "bat", "batDark"); dots([[23, 46], [23, 47], [24, 47], [41, 46], [41, 47], [40, 47]], "batDark", 0, dy);
  rect(27, 52 + dy, 3, 3, "yellow"); rect(35, 52 + dy, 3, 3, "yellow"); px(28, 53 + dy, "black"); px(36, 53 + dy, "black"); rect(29, 57 + dy, 7, 1, "black"); px(30, 58 + dy, "white"); px(34, 58 + dy, "white");
}
// hit: an x-ray fright, then the bones fall apart
const skeleton = (dx) => {
  body({ dx, fill: "night", edge: "batDark", arms: [-6, -6] });
  rect(22 + dx, 36, 20, 10, "bone"); rect(25 + dx, 46, 14, 3, "bone"); [26, 29, 32, 35, 38].forEach((x) => px(x + dx, 47, "night"));
  rect(24 + dx, 39, 5, 5, "night"); rect(35 + dx, 39, 5, 5, "night"); rect(31 + dx, 43, 2, 2, "night");
  rect(31 + dx, 49, 2, 8, "bone"); [50, 53].forEach((y) => rect(25 + dx, y, 14, 1, "bone")); rect(12 + dx, 41, 4, 2, "bone"); rect(48 + dx, 41, 4, 2, "bone"); [19, 23, 40, 44].forEach((x) => rect(x + dx, 58, 1, 5, "bone"));
};
const bone = (x, y, flat) => { if (flat) { rect(x, y, 8, 2, "bone"); [[0, -1], [0, 2], [7, -1], [7, 2]].forEach(([a, b]) => px(x + a, y + b, "bone")); rect(x + 1, y + 2, 6, 1, "smokeDark"); } else { rect(x, y, 2, 8, "bone"); [[-1, 0], [2, 0], [-1, 7], [2, 7]].forEach(([a, b]) => px(x + a, y + b, "bone")); rect(x + 2, y + 1, 1, 6, "smokeDark"); } };
setFrame(18); body({ dy: -3, eye: "wide", arms: [-6, -6] }); dots([[6, 24], [8, 27], [57, 24], [55, 27], [32, 22], [32, 25]], "purple");
setFrame(19); skeleton(-1); [[4, 32, 8, 36], [59, 32, 55, 36], [6, 54, 9, 52], [57, 54, 54, 52]].forEach((l) => line(...l, "purple"));
setFrame(20); body({ dx: 1, eye: "hurt", arms: [-6, -6] }); dots([[6, 24], [57, 24], [10, 28], [53, 28]], "purple");
setFrame(21); skeleton(1); [[3, 40, 8, 40], [60, 40, 55, 40], [20, 26, 22, 30], [44, 26, 42, 30]].forEach((l) => line(...l, "purple"));
setFrame(22); rect(21, 46, 22, 12, "bone"); rect(21, 57, 22, 1, "smokeDark"); rect(25, 58, 14, 3, "bone"); [27, 30, 33, 36].forEach((x) => px(x, 59, "night")); rect(24, 49, 5, 5, "night"); rect(35, 49, 5, 5, "night"); rect(31, 53, 2, 2, "night"); bone(5, 60, true); bone(50, 60, true); bone(9, 48); bone(53, 47); bone(18, 35, true); bone(38, 32); bone(27, 24, true);
setFrame(23); body({ dx: -6, eye: "happy" }); bone(50, 60, true);
await save();
