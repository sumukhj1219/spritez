// Draws the Beachy sprite sheet to public/sprites/c33.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, ellipse, sparkle, body, setFrame, save } = createSheet("c33", {
  cone: "d9a05a", mint: "8fe0c0", mintDark: "56b394", coco: "7d5230", cocoDark: "4d2f18", husk: "a67445", board: "ffe27a", crab: "ef4b3c", crabDark: "a82a22",
});
const beach = () => { for (let x = 0; x < 64; x++) { const y = 61 + Math.round(Math.sin(x / 9)); rect(x, y, 1, 64 - y, "sand"); if (x % 9 === 4) px(x, 63, "sandDark"); } };

// idle: licking an ice cream in the sun
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const lick = i === 1 || i === 2;
  blob([[7, 8, 5]], "yellow", "orange");
  for (let k = 0; k < 8; k++) { const a = ((k + (i % 2) / 2) * Math.PI) / 4; const r = 8 + (i % 2); rect(Math.round(7 + r * Math.cos(a)), Math.round(8 + r * Math.sin(a)), 2, 2, "orange"); }
  beach();
  body({ dx: -7 + (lick ? 2 : 0), dy: -1, look: 1, eye: lick ? "happy" : i === 5 ? "blink" : "open", arms: [[1, 0, 0, 1, 1, 1][i], null] });
  const x = lick ? 47 : 50;
  rect(41, 49, x - 40, 4, "skin");
  for (let r = 0; r < 9; r++) rect(x - 2 + Math.floor(r / 2), 43 + r, 8 - Math.floor(r / 2) * 2, 1, r % 3 === 2 ? "goldDark" : "cone");
  blob([[x + 1, 40, 4]], "mint", "mintDark"); blob([[x + 1, 34, 3]], "pink", "redDark"); px(x + 1, 30, "red");
  if (lick) { rect(43, 47, 4, 2, "red"); }
  const d = [0, 2, 4, 7, 11, 15][i]; rect(x + 5, 43 + d, 1, 2, "mintDark");
}
// touch: dancing with a crab
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const s = i % 2, side = i < 3 ? -1 : 1;
  beach();
  body({ dx: -12 + side * 2, dy: s ? -5 : -1, eye: "happy", arms: s ? [-8, 0] : [0, -8], legs: s ? [6, 4, 6, 4] : [4, 6, 6, 6] });
  const cx = 52 - side * 2, cy = 53 - (s ? 0 : 4);
  [[-9, 6], [-6, 7], [6, 7], [9, 6]].forEach(([a, b], k) => line(cx + a / 2, cy + 3, cx + a, cy + b + ((k + i) % 2), "crabDark"));
  ellipse(cx, cy, 8, 5, "crab", "crabDark");
  [[-3, 0], [2, 0]].forEach(([a]) => { rect(cx + a, cy - 8, 1, 4, "crabDark"); rect(cx + a - 1, cy - 10, 3, 3, "white"); px(cx + a, cy - 9, "black"); });
  [[-8, s ? -9 : -4], [8, s ? -4 : -9]].forEach(([a, b]) => { line(cx + a * 0.8, cy, cx + a, cy + b, "crab"); blob([[cx + a, cy + b, 2]], "crab", "crabDark"); px(cx + a, cy + b - 2, "white"); });
  rect(cx - 2, cy + 1, 4, 1, "black");
  if (s) { sparkle(45, 20, "red"); sparkle(24, 14, "blue"); } else { sparkle(39, 12, "purple"); sparkle(10, 17, "orange"); }
}
// walk: surfing
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const t = [0, -1, -2, -2, -1, 0][i];
  shape((x, y) => y >= 58 - 36 * Math.exp(-(((x - 3) / 15) ** 2)) + 1.2 * Math.sin(((x + i * 4) / 12) * Math.PI), "sea", "foam");
  for (let k = 0; k < 6; k++) { const y = 26 + ((k * 7 + i * 7) % 42); line(1 + (k % 3), y, 5 + (k % 3) * 2, y + 3, "seaDark"); }
  blob([[10 + (i % 2), 23, 3], [15, 26 + (i % 2), 3], [18, 31, 2], [5, 21, 2]], "foam", "sea");
  body({ dx: 4, dy: -9 + t, look: 1, arms: [[-6, -4, -2, 0, -2, -4][i], [0, -2, -4, -6, -4, -2][i]], legs: [5, 5, 4, 4], eye: i === 3 ? "happy" : "open" });
  for (let x = 0; x < 48; x++) { const y = 54 + t - Math.round(x > 38 ? (x - 38) / 3 : x < 4 ? 0 : 1); rect(13 + x, y, 1, 3, x % 16 < 3 ? "red" : "board"); px(13 + x, y + 2, "goldDark"); }
  for (let x = 14; x < 64; x++) { const y = 58 + Math.round(1.3 * Math.sin(((x + i * 4) / 12) * Math.PI)); rect(x, y, 1, 64 - y, "sea"); px(x, y, "foam"); }
  dots([[12, 52], [9, 49], [11, 46], [14, 49]], "foam", i % 2);
}
// hit: a coconut drops on its head
const coconut = (x, y) => { blob([[x, y, 4]], "coco", "cocoDark"); dots([[-1, -1], [1, -1], [0, 1]], "black", x, y); };
const palm = (sway) => {
  for (let y = 12; y < 62; y++) rect(57 - Math.round(((y - 12) / 50) ** 2 * -3) + (y < 24 ? sway : 0), y, 3, 1, y % 5 === 0 ? "woodDark" : "wood");
  [[-1, -5], [-1, 0], [-1, 6], [0.5, -4], [0.5, 4]].forEach(([dir, drop]) => { for (let k = 0; k < 22; k++) { const x = 58 + sway + Math.sign(dir) * k * Math.abs(dir); const y = 11 + drop * (k / 16) + (k / 9) ** 2; rect(Math.round(x), Math.round(y), 1, 3 - (k > 16 ? 2 : k > 9 ? 1 : 0), k % 3 ? "green" : "greenDark"); } });
};
const dizzy = (turn, y) => [0, 1, 2].forEach((k) => { const a = ((k * 2 + turn) / 6) * 2 * Math.PI; sparkle(Math.round(28 + 13 * Math.cos(a)), Math.round(y + 3 * Math.sin(a)), k === 1 ? "white" : "yellow"); });
setFrame(18); beach(); palm(0); body({ dx: -4, dy: -1, eye: "open", look: 0 }); coconut(30, 20); rect(26, 9, 1, 5, "smokeDark"); rect(33, 9, 1, 5, "smokeDark");
setFrame(19); beach(); palm(1); body({ dx: -4, dy: 2, legs: [3, 3, 3, 3], eye: "hurt", arms: [-3, -3] }); coconut(30, 32); [[14, 28, 9, 24], [46, 28, 51, 25], [22, 24, 20, 19], [38, 24, 41, 19]].forEach((l) => line(...l, "yellow"));
setFrame(20); beach(); palm(0); body({ dx: -5, dy: 0, legs: [5, 5, 5, 5], eye: "blink", arms: [2, 2] }); coconut(47, 40); dizzy(0, 27);
setFrame(21); beach(); palm(0); body({ dx: -2, dy: 0, legs: [5, 5, 5, 5], eye: "blink", arms: [2, 2] }); coconut(49, 57); dizzy(1, 27);
setFrame(22); beach(); palm(0); body({ dx: -4, dy: -1, eye: "wide", look: 1 }); shape((x, y) => y >= 52 && y < 60 && (x - 43) ** 2 + (y - 53) ** 2 <= 26, "coco", "cocoDark"); ellipse(43, 52, 5, 1.5, "white", "husk"); shape((x, y) => y >= 54 && (x - 53) ** 2 + (y - 55) ** 2 <= 26 && y < 61, "coco", "cocoDark"); ellipse(53, 54, 5, 1.5, "white", "husk"); sparkle(48, 44, "yellow");
setFrame(23); beach(); palm(0); body({ dx: -6, dy: -1, eye: "happy", arms: [0, null] }); rect(42, 47, 6, 4, "skin"); shape((x, y) => y >= 44 && y < 52 && (x - 50) ** 2 + (y - 45) ** 2 <= 30, "coco", "cocoDark"); ellipse(50, 44, 5, 1.5, "white", "husk"); line(50, 43, 46, 37, "red"); line(46, 37, 41, 48, "red");
await save();
