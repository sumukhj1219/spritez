// Draws the Gamer sprite sheet to public/sprites/c36.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, sparkle, shiftRow, body, setFrame, save } = createSheet("c36", {
  cab: "5b4bc4", cabDark: "3a2e8a", screen: "14182b", neon: "3df5c4", block: "f0a830", blockDark: "a8661a", ground: "b9603a", groundDark: "7a3a20", grass: "58c04a",
});
const FONT = { G: ["111", "100", "101", "101", "111"], A: ["111", "101", "111", "101", "101"], M: ["101", "111", "111", "101", "101"], E: ["111", "100", "110", "100", "111"], O: ["111", "101", "101", "101", "111"], V: ["101", "101", "101", "101", "010"], R: ["110", "101", "110", "101", "101"] };
const text = (word, x, y, c, s) => [...word].forEach((l, n) => FONT[l].forEach((row, j) => [...row].forEach((b, i) => { if (b === "1") rect(x + n * 4 * s + i * s, y + j * s, s, s, c); })));

// idle: playing an arcade machine
for (let i = 0; i < 6; i++) {
  setFrame(i);
  rect(43, 18, 20, 46, "cab"); rect(43, 18, 1, 46, "cabDark"); rect(62, 18, 1, 46, "cabDark"); rect(43, 63, 20, 1, "cabDark");
  rect(44, 19, 18, 5, "red"); rect(47, 21, 12, 1, i % 2 ? "yellow" : "white");
  rect(45, 26, 16, 15, "screen");
  const bx = [47, 50, 53, 56, 53, 50][i], by = [36, 31, 28, 32, 36, 32][i]; // a tiny ball game
  rect(bx, by, 2, 2, "yellow"); rect(Math.min(56, Math.max(46, bx - 1)), 39, 5, 1, "neon");
  for (let k = 0; k < 4; k++) if ((i + k) % 5) rect(46 + k * 4, 27, 3, 1, ["red", "orange", "neon", "pink"][k]);
  rect(41, 44, 22, 4, "cabDark"); rect(45 + [0, -1, 0, 1, 1, 0][i], 40, 2, 4, "steel"); blob([[46 + [0, -1, 0, 1, 1, 0][i], 40, 1]], "red", "redDark"); rect(52, 43, 3, 1, i % 2 ? "yellow" : "goldDark"); rect(57, 43, 3, 1, i % 2 ? "goldDark" : "yellow");
  rect(48, 53, 10, 6, "cabDark"); rect(52, 55, 1, 2, "yellow");
  body({ dx: -14 + (i % 2), dy: [0, 0, -1, 0, 1, 0][i], look: 1, eye: i === 2 ? "wide" : i === 4 ? "focused" : "open", arms: [0, [-3, -4, -3, -2, -3, -4][i]], legs: [6, 6, 6, [6, 4, 6, 6, 4, 6][i]] });
}
// touch: headbutting a prize block
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const dy = [3, -8, -17, -14, -6, 0][i], up = i === 2 ? -3 : 0;
  const prize = [null, null, -1, -7, -3, null][i];
  if (prize !== null) { const y = 6 + prize; dots([[0, -3], [-1, -2], [0, -2], [1, -2], [-3, -1], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [3, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [1, 2], [2, 2]], "yellow", 32, Math.max(3, y)); }
  if (i !== 3) { rect(26, 6 + up, 12, 11, i > 2 && i < 5 ? "ground" : "block"); rect(26, 6 + up, 12, 1, "blockDark"); rect(26, 16 + up, 12, 1, "blockDark"); rect(26, 6 + up, 1, 11, "blockDark"); rect(37, 6 + up, 1, 11, "blockDark"); if (i < 3 || i === 5) dots([[31, 8], [32, 8], [33, 9], [32, 10], [31, 11], [31, 12], [31, 14]], "white", 0, up); }
  else { rect(26, 7, 12, 10, "ground"); rect(26, 16, 12, 1, "groundDark"); }
  body({ dy, legs: i === 0 ? [3, 3, 3, 3] : i === 5 ? [6, 6, 6, 6] : [4, 6, 6, 4], arms: i > 0 && i < 4 ? [-8, -8] : [2, 2], eye: i === 2 ? "blink" : i > 2 ? "happy" : "open" });
  if (i === 2) [[20, 14, 16, 11], [44, 14, 48, 11]].forEach((l) => line(...l, "white"));
  if (i === 1 || i === 2) dots([[14, 62], [12, 60], [49, 62], [51, 60]], "smokeDark");
}
// walk: jumping over gaps in a platform level
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const off = Math.round((i * 32) / 6);
  for (let x = 0; x < 64; x++) { const u = (x + off) % 32; if (u >= 22) continue; rect(x, 57, 1, 2, "grass"); rect(x, 59, 1, 5, "ground"); if (u % 8 === 7 || u === 0 || u === 21) rect(x, 59, 1, 5, "groundDark"); }
  [16, 48].forEach((c) => { const x = ((c + 11 - off + 64) % 64); rect(x - 1, 38, 3, 4, "gold"); px(x, 39, "yellow"); px(x, 40, "yellow"); });
  const dy = [-7, -13, -16, -15, -11, -7][i];
  body({ dx: -2, dy, look: 1, arms: [dy < -10 ? -7 : -2, dy < -10 ? -7 : 0], legs: [[6, 4, 6, 4], [4, 6, 4, 6], [3, 5, 5, 3], [3, 5, 5, 3], [4, 6, 6, 4], [4, 6, 4, 6]][i], eye: i === 2 || i === 3 ? "happy" : "open" });
  [[50, 6], [14, 10]].forEach(([x, y], k) => { const cx = ((x - i * 2 * (k + 1) + 64) % 64); rect(cx, y, 9, 3, "white"); rect(cx + 2, y - 2, 5, 2, "white"); rect(cx, y + 3, 9, 1, "smokeDark"); });
}
// hit: glitches, game over, respawns
setFrame(18); body({ eye: "wide" }); [36, 37, 38, 47, 48, 53].forEach((y) => shiftRow(y, 3)); [42, 43, 44, 60, 61].forEach((y) => shiftRow(y, -4)); rect(6, 40, 8, 1, "neon"); rect(50, 47, 9, 1, "pink");
setFrame(19); body({ eye: "hurt" }); for (let y = 30; y < 64; y++) shiftRow(y, [6, 6, -5, -5, -5, 0, 9, 9, -8, 2, 2][y % 11]); [[4, 36, 10, "neon"], [48, 41, 12, "pink"], [8, 52, 9, "blue"], [44, 57, 14, "neon"]].forEach(([x, y, w, c]) => rect(x, y, w, 2, c));
setFrame(20); for (let k = 0; k < 40; k++) { const x = 6 + ((k * 23) % 50), y = 20 + ((k * 17) % 42); rect(x, y, 3, 3, ["skin", "shade", "skin", "black", "neon", "skin", "pink"][k % 7]); }
setFrame(21); rect(4, 24, 56, 34, "screen"); rect(4, 24, 56, 1, "neon"); rect(4, 57, 56, 1, "neon"); rect(4, 24, 1, 34, "neon"); rect(59, 24, 1, 34, "neon"); text("GAME", 17, 29, "red", 2); text("OVER", 17, 43, "yellow", 2);
setFrame(22); body({ dy: -6, fill: "white", edge: "neon", eye: "open" }); [[8, 30], [56, 30], [10, 58], [54, 58], [32, 24]].forEach(([x, y]) => sparkle(x, y, "neon"));
setFrame(23); body({ dx: -8, eye: "happy" }); dots([[-2, -1], [-1, -2], [1, -2], [2, -1], [-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1], [0, 2]], "red", 24, 26);
await save();
