// Draws the Barista sprite sheet to public/sprites/c37.png.
import { createSheet, STRIDE } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, ellipse, body, setFrame, save } = createSheet("c37", {
  cup: "f7f3ec", cupDark: "b9ad9c", coffee: "6b3f22", coffeeDark: "452612", latte: "c9935f", teal: "2fa39a",
});
const mug = (x, y, w, h, band = "teal") => { rect(x, y, w, h, "cup"); rect(x, y + h - 1, w, 1, "cupDark"); rect(x, y, 1, h, "cupDark"); rect(x + 1, y + Math.floor(h / 2), w - 1, 2, band); rect(x + 1, y, w - 2, 1, "coffee"); dots([[0, 1], [1, 1], [2, 2], [2, 3], [1, 4], [0, 4]], "cupDark", x + w, y); };
const steam = (x, y, i) => [0, 1, 2].forEach((k) => { for (let r = 0; r < 6; r++) px(x + k * 4 + Math.round(Math.sin((r + i + k) * 1.05)), y - r - (k % 2) * 2, "smokeDark"); });

// idle: sipping hot coffee
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const sip = i === 2 || i === 3;
  const bob = sip ? -1 : 0;
  body({ dx: -8, dy: bob, legs: Array(4).fill(6 - bob), look: 1, eye: sip ? "blink" : i === 4 ? "happy" : "open", arms: [[0, 0, 1, 1, 0, 0][i], null] });
  const [x, y] = sip ? [36, 43] : i === 1 || i === 4 ? [41, 44] : [45, 46];
  rect(x - 5, y + 4, 6, 4, "skin"); rect(x - 5, y + 7, 6, 1, "shade");
  mug(x, y, 12, 11); if (!sip) steam(x + 2, y - 2, i);
  if (sip) steam(50, 38, i);
}
// touch: pouring latte art from way up high
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const h = [34, 26, 18, 12, 18, 28][i];
  const dy = [0, -1, -3, -5, -3, 0][i];
  body({ dx: -13, dy, legs: Array(4).fill(6 - Math.max(dy, -1)), look: 1, eye: i === 3 ? "happy" : "focused", arms: [0, null] });
  line(35, 46 + dy, 41, h + 6, "skin", 4, 4);
  rect(42, h, 10, 9, "steel"); rect(42, h, 1, 9, "steelDark"); rect(42, h + 8, 10, 1, "steelDark"); dots([[52, 1], [53, 1], [53, 2], [52, 2], [54, 2]], "steel", 0, h);
  rect(54, h + 3, 2, 48 - h, "cream"); px(56, h + 10 + (i * 3) % 12, "cream");
  mug(45, 51, 17, 12, "red"); ellipse(53, 51, 8, 2, "latte", "coffee"); rect(52 - Math.min(i, 3), 51, 2 + Math.min(i, 3) * 2, 1, "cream");
  if (i % 2) dots([[46, 47], [60, 47], [48, 45], [62, 45]], "cream");
}
// walk: balancing a tower of cups on its head
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const { legs, dy } = STRIDE[i];
  const lean = [0, 1, 2, 0, -1, -2][i];
  body({ dy, legs, look: 1, eye: i === 2 || i === 5 ? "wide" : "open", arms: [[-7, -5, -3, -7, -8, -9][i], [-7, -8, -9, -7, -5, -3][i]] });
  [0, 1, 2, 3, 4].forEach((k) => mug(26 + Math.round((lean * k) / 2), 27 + dy - k * 6, 11, 7, ["teal", "red", "gold", "purple", "blue"][k]));
  if (i === 2 || i === 5) dots([[40 + lean * 2, 2], [42 + lean * 2, 5], [22 + lean * 2, 3]], "coffee");
}
// hit: falls into a giant cup of coffee
const giant = () => { rect(6, 42, 46, 20, "cup"); rect(6, 42, 2, 20, "cupDark"); rect(8, 62, 42, 2, "cupDark"); rect(6, 50, 46, 4, "teal"); rect(52, 45, 8, 3, "cup"); rect(58, 45, 3, 13, "cup"); rect(52, 55, 8, 3, "cup"); rect(52, 57, 9, 1, "cupDark"); rect(60, 45, 1, 13, "cupDark"); };
const surface = (y = 42) => { rect(7, y - 2, 44, 3, "coffee"); rect(7, y - 2, 44, 1, "latte"); };
setFrame(18); body({ dx: -3, dy: -23, eye: "wide", arms: [-7, -7], legs: [5, 6, 6, 5] }); surface(); giant();
setFrame(19); body({ dx: -3, dy: -2, eye: "blink", arms: [null, null] }); surface(); giant(); blob([[8, 32, 3], [50, 32, 3], [4, 24, 2], [55, 23, 2], [16, 26, 2], [42, 26, 2]], "coffee", "coffeeDark"); rect(6, 38, 4, 5, "coffee"); rect(48, 38, 4, 5, "coffee");
setFrame(20); surface(); giant(); blob([[24, 38, 2], [31, 36, 3], [37, 38, 1]], "latte", "coffee"); blob([[14, 28, 1], [44, 27, 1]], "coffee", "coffeeDark");
setFrame(21); body({ dx: -3, dy: -4, fill: "latte", edge: "coffee", eye: "wide", arms: [null, null] }); surface(); giant(); rect(9, 38, 6, 5, "latte"); rect(43, 38, 6, 5, "latte"); steam(22, 27, 0);
setFrame(22); body({ dx: -2, dy: -24, eye: "wide", arms: [-9, -9], legs: [6, 4, 6, 4] }); surface(); giant(); [[8, 14, 5, 12], [54, 14, 57, 12], [8, 24, 4, 24], [54, 24, 58, 24]].forEach((l) => line(...l, "yellow")); rect(20, 34, 2, 5, "coffee"); rect(40, 34, 2, 5, "coffee");
setFrame(23); body({ dx: -8, eye: "happy" }); [8, 15, 24, 34].forEach((x, k) => rect(x, 34, 4, 2 + (k % 2) * 2, "coffee")); rect(6, 62, 38, 2, "coffee"); mug(48, 52, 11, 11);
await save();
