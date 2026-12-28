// Draws the Builder sprite sheet to public/sprites/c43.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, line, shape, ellipse, sparkle, body, block, setFrame, save } = createSheet("c43", { digger: "ffc21f", diggerDark: "c08a0c", concrete: "a9adb5", concreteDark: "72777f", dirt: "8a5a35", dirtDark: "5b381d" });

// idle: hammering in a nail
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const p = i % 3, depth = i < 3 ? [0, 0, 3][p] : [3, 3, 6][p];
  rect(42, 54, 21, 10, "wood"); rect(42, 54, 21, 1, "woodDark"); rect(42, 63, 21, 1, "woodDark"); line(44, 59, 60, 58, "woodDark"); ellipse(56, 60, 2, 1.5, "woodDark");
  rect(52, 46 + depth, 2, 8 - depth, "steelDark"); rect(50, 45 + depth, 6, 2, "steel");
  body({ dx: -14, dy: p === 2 ? 1 : 0, legs: Array(4).fill(p === 2 ? 5 : 6), look: 1, arms: [0, null], eye: p === 2 ? "blink" : i === 3 ? "open" : "focused" });
  const [hx, hy, tx, ty] = [[37, 34, 42, 22], [36, 30, 34, 15], [40, 43, 50, 41 + depth]][p]; // swing
  line(34, 45, hx, hy, "skin", 4, 4); line(hx + 2, hy, tx + 1, ty + 2, "wood", 2);
  if (p === 2) { rect(48, ty - 2, 9, 5, "iron"); rect(48, ty + 2, 9, 1, "ironDark"); [[44, 40], [60, 40], [62, 45]].forEach(([x, y]) => sparkle(x, y)); } else { rect(tx - 2, ty - 2, 5, 9 - p * 2, "iron"); rect(tx - 2, ty - 2, 1, 9 - p * 2, "ironDark"); }
}
// touch: shaking along with a jackhammer
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const s = i % 2, jx = [0, 1, 0, -1, 0, 1][i];
  rect(0, 60, 64, 4, "concrete"); rect(0, 60, 64, 1, "concreteDark"); line(48, 60, 44, 63, "ironDark"); line(52, 60, 57, 63, "ironDark"); line(45, 62, 41, 61, "ironDark");
  body({ dx: -12 + jx, dy: -4 + s * 2, legs: Array(4).fill(6 - s), look: 1, arms: [s ? -2 : 1, null], eye: i === 4 ? "happy" : s ? "wide" : "open" });
  const y = s * 2; rect(43 + jx, 28 + y, 15, 3, "iron"); rect(47 + jx, 31 + y, 7, 16, "digger"); rect(47 + jx, 31 + y, 1, 16, "diggerDark"); rect(47 + jx, 38 + y, 7, 2, "diggerDark"); rect(48 + jx, 47 + y, 5, 4, "steelDark"); rect(50 + jx, 51 + y, 2, 10 - y, "steel");
  line(36 + jx, 42 + y, 44 + jx, 29 + y, "skin", 4, 4);
  [[42, 0], [46, 2], [56, 1], [60, 3], [38, 4], [62, 5]].forEach(([x, t], k) => { const u = (i + t) % 3; rect(x + (x < 50 ? -u : u) * 2, 56 - u * 6 + u * u * 2, k % 2 ? 2 : 3, 2, k % 2 ? "concreteDark" : "concrete"); });
  line(38, 24 + y, 41, 27 + y, "smokeDark"); line(62, 24 + y, 60, 27 + y, "smokeDark");
}
// walk: driving a digger
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = i % 2 ? -1 : 0, arm = [0, -2, -4, -5, -3, -1][i];
  body({ dx: -10, dy: -19 + dy, look: 1, arms: [[-2, -3, -4, -3, -2, -1][i], 0], legs: [0, 0, 0, 0], eye: i === 2 ? "happy" : "open" });
  rect(3, 37 + dy, 39, 13, "digger"); rect(3, 37 + dy, 39, 1, "diggerDark"); rect(3, 49 + dy, 39, 1, "diggerDark"); rect(3, 43 + dy, 39, 2, "ironDark"); rect(3, 30 + dy, 3, 8, "iron"); if (i % 3 < 2) rect(3, 25 - (i % 3) * 5 + dy, 3, 3, "smokeDark");
  line(40, 40 + dy, 50, 28 + arm, "digger", 4, 4); line(50, 28 + arm, 55, 42 + arm, "diggerDark", 3, 3);
  shape((x, y) => x >= 50 && x <= 62 && y >= 42 + arm && y <= 52 + arm && (x - 50) >= (y - 42 - arm) * 0.35, "iron", "ironDark"); [52, 56, 60].forEach((x) => rect(x, 40 + arm, 2, 2, "steel")); ellipse(57, 41 + arm, 4, 2, "dirt", "dirtDark");
  shape((x, y) => { const u = Math.max(7, Math.min(38, x)); return (x - u) ** 2 + (y - 57) ** 2 <= 38; }, "ironDark", "black");
  for (let k = 0; k < 6; k++) { const x = 4 + ((k * 7 + i * 2) % 40); rect(x, 51, 3, 1, "steelDark"); rect(43 - x + 2, 63, 3, 1, "steelDark"); } [8, 18, 28, 38].forEach((x) => { ellipse(x, 57, 3, 3, "steelDark", "iron"); px(x + [0, 1, 1, 0, -1, -1][i], 57 + [-1, -1, 1, 1, 1, -1][i], "white"); });
}
// hit: flattened by an anvil, springs back
const anvil = (y) => { rect(16, y, 34, 7, "iron"); rect(16, y, 34, 1, "steelDark"); for (let k = 0; k < 7; k++) rect(9 + k, y + Math.floor(k / 2) , 1, 4, "iron"); rect(25, y + 7, 16, 5, "ironDark"); rect(20, y + 12, 26, 5, "iron"); rect(20, y + 16, 26, 1, "ironDark"); };
const flat = (y) => { rect(5, y, 54, 64 - y, "skin"); rect(5, 63, 50, 1, "shade"); rect(5, y, 1, 64 - y, "shade"); rect(1, 61, 4, 3, "shade"); rect(59, 61, 4, 3, "skin"); };
setFrame(18); body({ dx: -4, eye: "wide" }); anvil(4); [[22, 0], [32, 0], [42, 0]].forEach(([x, y]) => rect(x, y, 1, 3, "smokeDark")); 
setFrame(19); flat(58); rect(12, 59, 4, 3, "black"); rect(48, 59, 4, 3, "black"); anvil(41); [[4, 52, 1, 48], [60, 52, 63, 48], [12, 36, 9, 32], [52, 36, 55, 32]].forEach((l) => line(...l, "yellow"));
setFrame(20); flat(58); rect(18, 59, 5, 1, "black"); rect(41, 59, 5, 1, "black"); [[10, 52], [32, 48], [54, 52]].forEach(([x, y]) => sparkle(x, y));
setFrame(21); for (let r = 0; r < 5; r++) { const w = r % 2 ? 40 : 46; rect(32 - w / 2, 44 + r * 4, w, 4, "skin"); rect(32 - w / 2, 47 + r * 4, w, 1, "shade"); } rect(20, 49, 3, 5, "black"); rect(41, 49, 3, 5, "black");
setFrame(22); block(22, 12, 20, 44); [[23, 7], [27, 7], [34, 7], [38, 7]].forEach(([x, h], k) => rect(x, 56, 3, h, k === 3 ? "skin" : "shade")); rect(18, 32, 4, 5, "shade"); rect(42, 32, 4, 5, "skin"); rect(25, 20, 3, 9, "black"); rect(36, 20, 3, 9, "black"); [[16, 16], [47, 16], [16, 50], [47, 50]].forEach(([x, y]) => rect(x, y, 1, 6, "smokeDark"));
setFrame(23); body({ dx: -12, eye: "happy" }); 
await save();
