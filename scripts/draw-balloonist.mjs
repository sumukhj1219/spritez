// Draws the Balloonist sprite sheet to public/sprites/c42.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, ellipse, shape, sparkle, body, block, setFrame, save } = createSheet("c42", { basket: "b9824a", basketDark: "7a4f24" });

// idle: pumping up a balloon
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const press = i % 2, r = [4, 6, 8, 10, 11, 12][i];
  rect(43, 52, 5, 12, "blue"); rect(43, 52, 1, 12, "blueDark"); rect(41, 62, 9, 2, "iron"); rect(45, 44 + press * 5, 1, 9 - press * 5, "steelDark"); rect(41, 42 + press * 5, 9, 2, "iron");
  line(48, 61, 55, 61, "iron"); line(55, 61, 55, 40, "iron");
  ellipse(53, 38 - r, Math.min(r, 10), r, "red", "redDark"); dots([[52, 39], [53, 39], [54, 39], [53, 38]], "redDark"); rect(53 - Math.floor(r / 2), 38 - Math.round(r * 1.4), 2, Math.ceil(r / 3), "white");
  body({ dx: -14, dy: press * 2, legs: Array(4).fill(6 - press * 2), look: 1, arms: [0, null], eye: i === 5 ? "wide" : press ? "blink" : "open" });
  rect(33, 44 + press * 3, 11, 4, "skin"); if (press) dots([[57, 47], [58, 50], [52, 47]], "smokeDark");
}
// touch: twisting a balloon dog
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const c = "purple", d = "purpleDark", hop = i >= 4 ? (i === 4 ? -4 : 0) : 0;
  body({ dx: -13, dy: i === 4 ? -3 : 0, legs: i === 4 ? [5, 6, 5, 6] : [6, 6, 6, 6], look: 1, arms: [i > 3 ? -6 : 0, [0, -1, 0, -1, -7, -3][i]], eye: i > 3 ? "happy" : i % 2 ? "focused" : "open" });
  const balls = [
    [[42, 46, 3], [46, 44, 3], [50, 42, 3], [54, 40, 3], [58, 38, 3]],
    [[43, 47, 3], [47, 44, 2], [49, 41, 2], [53, 43, 3], [58, 41, 3]],
    [[44, 48, 3], [48, 45, 2], [47, 41, 2], [52, 42, 2], [54, 47, 3], [59, 44, 3]],
    [[45, 58, 2], [45, 53, 2], [49, 51, 3], [54, 51, 3], [57, 57, 2], [58, 46, 3]],
  ][Math.min(i, 3)];
  if (i < 4) blob(balls, c, d);
  else { [[45, 56], [48, 57], [54, 57], [57, 56]].forEach(([x, y]) => ellipse(x, y + hop + 2, 1.7, 4, c, d)); ellipse(51, 51 + hop, 7, 3, c, d); ellipse(57, 45 + hop, 3, 4, c, d); ellipse(60, 43 + hop, 3, 2.4, c, d); ellipse(55, 40 + hop, 1.7, 3.5, c, d); ellipse(44, 46 + hop, 1.6, 4, c, d); px(60, 42 + hop, "white"); if (i === 5) { line(62, 36, 63, 34, "black"); line(59, 36, 59, 33, "black"); } else [[44, 32], [62, 30], [52, 28]].forEach(([x, y]) => sparkle(x, y)); }
}
// walk: riding in a hot-air balloon
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -1, 0, 1, 1][i], sway = [0, 1, 1, 0, -1, -1][i];
  shape((x, y) => ((x - 32 - sway) / 27) ** 2 + ((y - 13 - dy) / 11.5) ** 2 <= 1, "red", "redDark");
  shape((x, y) => ((x - 32 - sway) / 17) ** 2 + ((y - 13 - dy) / 11.5) ** 2 <= 1, "yellow", "goldDark"); shape((x, y) => ((x - 32 - sway) / 7) ** 2 + ((y - 13 - dy) / 11.5) ** 2 <= 1, "red", "redDark");
  [[14, 20, 13], [49, 20, 50]].forEach(([x, y, b]) => line(x + sway, y + dy, b, 48 + dy, "basketDark")); 
  body({ dx: 0, dy: -5 + dy, look: 1, arms: [null, i % 3 === 1 ? -8 : -5], legs: [0, 0, 0, 0], eye: i === 4 ? "happy" : i === 2 ? "blink" : "open" });
  if (i % 2) { rect(30 + sway, 25 + dy, 4, 3, "orange"); rect(31 + sway, 24 + dy, 2, 2, "yellow"); }
  rect(11, 47 + dy, 42, 14, "basket"); rect(10, 46 + dy, 44, 2, "basketDark"); rect(11, 60 + dy, 42, 1, "basketDark"); for (let y = 0; y < 4; y++) for (let x = 0; x < 7; x++) rect(13 + x * 6 + (y % 2) * 3, 49 + y * 3 + dy, 3, 1, "basketDark");
  [[4, 40], [58, 36]].forEach(([x, y], k) => { const cx = ((x - i * 4 * (k + 1) + 128) % 64); if (cx < 6 || cx > 54) rect(cx, y, 6, 2, "white"); });
}
// hit: gets inflated, then deflates across the screen
const round = (cx, cy, rx, ry, eye) => { [-0.5, -0.25, 0.25, 0.5].forEach((o, k) => rect(Math.round(cx + rx * o * 1.2) - 1, Math.round(cy + ry) - 3, 3, 6, k === 3 ? "skin" : "shade")); rect(Math.round(cx - rx) - 3, cy - 2, 4, 4, "shade"); rect(Math.round(cx + rx), cy - 2, 4, 4, "skin"); ellipse(cx, cy, rx, ry, "skin", "shade"); [-1, 1].forEach((s) => rect(Math.round(cx + s * rx * 0.42) - 1, cy - 8, 3, eye, "black")); rect(Math.round(cx - rx * 0.55), Math.round(cy - ry * 0.75), 4, 2, "white"); };
setFrame(18); body({ dx: -5, eye: "wide", arms: [-2, -2] }); rect(52, 50, 6, 13, "blue"); rect(54, 42, 2, 8, "steelDark"); rect(50, 41, 10, 2, "iron"); rect(49, 62, 12, 2, "iron"); line(43, 56, 52, 60, "iron", 2);
setFrame(19); round(28, 43, 21, 17, 6); rect(54, 50, 6, 13, "blue"); rect(56, 47, 2, 3, "steelDark"); rect(52, 46, 10, 2, "iron"); rect(51, 62, 12, 2, "iron"); line(46, 53, 54, 60, "iron", 2);
setFrame(20); round(32, 34, 27, 25, 9); rect(26, 46, 12, 2, "shade"); [[2, 10, 5, 13], [61, 10, 58, 13]].forEach((l) => line(...l, "red"));
setFrame(21); ellipse(44, 14, 14, 10, "skin", "shade"); rect(39, 9, 3, 5, "black"); rect(49, 9, 3, 5, "black"); rect(28, 20, 5, 4, "shade"); for (let k = 0; k < 26; k++) { const x = 28 - k, y = Math.round(28 + k * 0.9 + 6 * Math.sin(k / 3)); if (k % 4 < 2) rect(x, y, 2, 1, "smokeDark"); }
setFrame(22); block(8, 57, 44, 7); rect(18, 58, 5, 1, "black"); rect(36, 58, 5, 1, "black"); line(12, 60, 20, 62, "shade"); line(30, 61, 46, 60, "shade"); rect(4, 61, 4, 3, "shade"); rect(52, 61, 4, 3, "skin"); dots([[10, 52], [12, 50], [48, 52], [46, 50]], "smokeDark");
setFrame(23); body({ dx: -12, eye: "happy" }); 
await save();
