// Draws the Knight sprite sheet to public/sprites/c38.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, ellipse, sparkle, body, setFrame, save } = createSheet("c38", {
  stone: "9aa0ab", stoneDark: "666c78", dragon: "5aa84a", dragonDark: "2f6a33", belly: "d8e08a", horse: "c08a52", mane: "5a3418", hot: "ff6a3d",
});
// Sword from the hilt at (x, y) pointing along (dx, dy).
const sword = (x, y, dx, dy, len) => {
  line(x, y, x + dx * len, y + dy * len, "steelDark", 3, 3); line(x, y, x + dx * len, y + dy * len, "steel", 2, 2); line(x, y, x + dx * (len - 1), y + dy * (len - 1), "white");
  line(x - dy * 4, y + dx * 4, x + dy * 4, y - dx * 4, "gold", 2, 2); line(x - dx * 4, y - dy * 4, x - dx, y - dy, "redDark", 2, 2);
};

// idle: sharpening its sword on a grindstone
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const slide = [0, 2, 4, 4, 2, 0][i];
  line(46, 63, 52, 52, "wood", 3); line(58, 63, 53, 52, "woodDark", 3);
  ellipse(53, 51, 8, 8, "stone", "stoneDark");
  for (let k = 0; k < 3; k++) { const a = ((i / 6 + k) * 2 * Math.PI) / 3; line(53 + 3 * Math.cos(a), 51 + 3 * Math.sin(a), 53 + 6 * Math.cos(a), 51 + 6 * Math.sin(a), "stoneDark"); }
  rect(52, 50, 3, 3, "iron");
  body({ dx: -13, dy: i % 2, legs: Array(4).fill(6 - (i % 2)), look: 1, eye: i === 5 ? "blink" : "focused", arms: [0, null] });
  sword(38 + slide, 41, 1, 0, 19); rect(33, 40, 5 + slide, 4, "skin");
  [[60, 38], [62, 34], [58, 35], [63, 40], [61, 31], [57, 32]].forEach(([x, y], k) => { if ((k + i) % 3) px(x - (i % 2), y + ((i * 2 + k) % 4), k % 2 ? "yellow" : "orange"); });
}
// touch: pulling the sword from the stone
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  blob([[49, 60, 5], [56, 57, 7], [61, 61, 4]], "stone", "stoneDark"); line(52, 55, 56, 59, "stoneDark"); rect(54, 50, 5, 1, "ironDark");
  const up = [0, 1, 6, 24, 24, 8][i];
  if (i === 3 || i === 4) {
    body({ dx: -9, dy: i === 3 ? -4 : -2, eye: "happy", arms: [-6, null], legs: i === 3 ? [5, 6, 5, 6] : [6, 6, 6, 6] });
    rect(39, 22, 5, 14, "skin"); sword(41, 18, 0, -1, 15);
    (i === 3 ? [[30, 6], [52, 6], [34, 14], [50, 14]] : [[27, 10], [55, 10], [41, 1], [51, 20]]).forEach(([x, y]) => sparkle(x, y));
  } else {
    line(56, 48 - up, 56, 51, "steelDark", 2); line(56, 48 - up, 56, 51, "steel"); rect(52, 47 - up, 10, 2, "gold"); rect(56, 41 - up, 2, 6, "redDark"); rect(55, 40 - up, 4, 2, "gold");
    const pull = [0, 1, 2, 0, 0, 0][i];
    body({ dx: -12 + (i === 1 ? 1 : 0), dy: pull, legs: Array(4).fill(6 - pull), look: 1, eye: ["open", "hurt", "hurt", "", "", "wide"][i], arms: [0, null] });
    line(36, 46 + pull, 53, 42 - up, "skin", 3, 4);
    if (i === 1 || i === 2) dots([[8, 28], [6, 30], [30, 28], [32, 26]], "blue");
  }
}
// walk: galloping on a hobby horse
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -3, -6, -5, -2, 0][i], nod = [0, -1, -1, 0, 1, 1][i];
  line(4, 60 + dy / 2, 50, 40 + dy, "wood", 2);
  body({ dx: -7, dy, look: 1, arms: [[-2, -4, -7, -6, -3, -1][i], null], eye: i === 2 || i === 3 ? "happy" : "open", legs: [[6, 6, 6, 6], [4, 6, 6, 4], [3, 5, 6, 4], [4, 6, 5, 3], [6, 5, 4, 6], [6, 6, 6, 6]][i] });
  line(10, 58 + dy / 2, 20, 53 + dy, "wood", 2);
  shape((x, y) => { const v = y - dy - nod; return (x >= 47 && x <= 54 && v >= 24 && v <= 43) || (x >= 50 && x <= 62 && v >= 24 + (x - 50) * 0.35 && v <= 33); }, "horse", "mane");
  [24, 28, 32, 36, 40].forEach((y, k) => rect(44 + (k % 2), y + dy + nod, 4, 3, "mane")); dots([[49, 22], [49, 23], [52, 22], [52, 23], [50, 23]], "mane", 0, dy + nod);
  rect(54, 27 + dy + nod, 2, 2, "black"); px(60, 31 + dy + nod, "black"); rect(56, 25 + dy + nod, 1, 9, "red"); line(56, 33 + dy + nod, 44, 45 + dy, "red"); rect(40, 43 + dy, 6, 4, "skin");
  if (i === 0 || i === 5) blob([[6, 61, 2], [12, 62, 1]], "smoke", "smokeDark");
}
// hit: hiding behind a shield from dragon fire
const dragon = (x, open) => {
  shape((a, b) => (a >= x && a <= x + 13 && b >= 30 && b <= 42) || (a >= x + 8 && b >= 32 && b < 64), "dragon", "dragonDark");
  if (open) rect(x, 38, 9, 4, "redDark"); else rect(x, 39, 10, 1, "dragonDark");
  rect(x + 1, 41, 9, 3, "dragon"); rect(x + 1, 43, 9, 1, "dragonDark"); dots([[x + 1, 38], [x + 4, 38], [x + 7, 38]], "white");
  rect(x + 7, 32, 3, 3, "yellow"); px(x + 7, 33, "black"); px(x + 1, 33, "black"); [[x + 9, 27], [x + 13, 26]].forEach(([a, b]) => rect(a, b, 2, 4, "cream")); for (let y = 45; y < 63; y += 4) rect(x + 9, y, 4, 2, "belly");
};
const shield = (x, y, c, d) => { shape((a, b) => b >= y && b <= y + 26 && Math.abs(a - x) <= (b < y + 13 ? 10 : 10 - (b - y - 13) * 0.75), c, d); rect(x - 1, y + 3, 3, 18, "gold"); rect(x - 7, y + 8, 15, 3, "gold"); };
const fire = (i, x0) => {
  shape((x, y) => x >= x0 && x <= 50 && Math.abs(y - 39 + 2 * Math.sin((x + i * 5) / 4)) <= 3 + (50 - x) * 0.45, "orange", "red");
  shape((x, y) => x >= x0 && x <= 49 && Math.abs(y - 39 + 2 * Math.sin((x + i * 5) / 4)) <= 1 + (50 - x) * 0.2, "yellow");
  [[x0 - 2, 22], [x0 - 7, 17], [x0 - 14, 14], [x0 - 3, 56], [x0 - 9, 59]].forEach(([x, y], k) => blob([[x, y + ((i + k) % 2), 3 - (k % 3)]], "orange", "red"));
};
setFrame(18); dragon(51, false); body({ dx: -13, eye: "wide", look: 1, arms: [-4, -4] });
setFrame(19); body({ dx: -15, dy: 2, legs: [4, 4, 4, 4], eye: "wide", arms: [0, null] }); fire(0, 33); dragon(50, true); shield(29, 29, "steel", "steelDark");
setFrame(20); body({ dx: -16, dy: 3, legs: [3, 3, 3, 3], eye: "blink", arms: [0, null] }); fire(1, 32); dragon(50, true); shield(28, 29, "orange", "redDark");
setFrame(21); body({ dx: -15, dy: 2, legs: [4, 4, 4, 4], eye: "wide", arms: [0, null] }); dragon(53, false); shield(29, 29, "hot", "red"); blob([[46, 34, 2], [42, 28, 2]], "smoke", "smokeDark"); [[24, 24], [30, 21], [35, 25]].forEach(([x, y]) => rect(x, y, 1, 3, "smokeDark"));
setFrame(22); body({ dx: -13, dy: -4, eye: "hurt", arms: [-8, -8], legs: [6, 5, 5, 6] }); shape((x, y) => ((x - 48) / 13) ** 2 + ((y - 60) / 3.5) ** 2 <= 1, "hot", "red"); rect(42, 59, 12, 2, "gold"); [[44, 50], [50, 48], [55, 51]].forEach(([x, y]) => rect(x, y, 1, 4, "smokeDark"));
setFrame(23); body({ dx: -13, eye: "happy", arms: [0, 0] }); ellipse(50, 61, 11, 2.5, "steel", "steelDark"); rect(45, 60, 10, 1, "gold");
await save();
