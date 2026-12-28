// Draws the Painter sprite sheet to public/sprites/c28.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, body, setFrame, save } = createSheet("c28", {
  wood: "b9824a", woodDark: "7d5227", paper: "fffaf0", edge: "c9bfae", bristle: "f0d9a8",
  red: "ef4056", orange: "ff9a2e", yellow: "ffd93b", green: "4fbf5b", blue: "3f8fe8", purple: "8e5fe0",
  teal: "1fb5a5", tealDark: "12857a", tin: "b4bccb", tinDark: "737d90",
});
const RAINBOW = ["red", "orange", "yellow", "green", "blue", "purple"];

// idle: painting a landscape, one part at a time
for (let i = 0; i < 6; i++) {
  setFrame(i);
  line(47, 48, 44, 63, "woodDark", 2); line(60, 48, 62, 63, "woodDark", 2); // easel
  rect(53, 24, 2, 5, "woodDark");
  rect(43, 28, 21, 21, "edge"); rect(44, 29, 19, 19, "paper"); rect(42, 49, 22, 2, "wood");
  if (i >= 1) rect(44, 29, 19, 9, "blue");
  if (i >= 2) { blob([[57, 33, 2]], "yellow", "yellow"); }
  if (i >= 3) { for (let x = 0; x < 19; x++) { const h = Math.round(4 * Math.sin((x / 18) * Math.PI)); rect(44 + x, 41 - h, 1, 7 + h, "green"); } }
  if (i >= 4) { rect(49, 38, 6, 5, "skin"); px(50, 40, "black"); px(53, 40, "black"); px(49, 43, "skin"); px(54, 43, "skin"); }
  if (i === 5) dots([[40, 24], [40, 26], [39, 25], [41, 25], [62, 22], [62, 24], [61, 23], [63, 23]], "yellow");
  const [bx, by] = [[45, 34], [48, 33], [55, 35], [50, 44], [50, 43], [40, 41]][i];
  const bob = i % 3 === 1 ? 1 : 0;
  body({ dx: -14, dy: bob, legs: Array(4).fill(6 - bob), arms: [0, null], look: 1, eye: i === 5 ? "happy" : i === 3 ? "blink" : "open" });
  rect(34, 47 + bob, 4, 4, "skin");
  line(36, 47 + bob, bx, by, "woodDark");
  rect(bx - 1, by - 1, 2, 2, ["blue", "blue", "yellow", "green", "red", "red"][i]);
}

// touch: painting a rainbow overhead
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const end = [150, 115, 75, 40, 5, 0][i];
  for (let y = 0; y < 48; y++) for (let x = 0; x < 64; x++) {
    const ax = x - 31.5, ay = 41 - y;
    const r = Math.hypot(ax, ay);
    const angle = (Math.atan2(ay, ax) * 180) / Math.PI;
    const band = Math.floor((31 - r) / 1.7);
    if (ay >= 0 && angle >= end && band >= 0 && band < 6) px(x, y, RAINBOW[band]);
  }
  const a = (end * Math.PI) / 180;
  const jump = [0, -1, -2, -1, 0, 0][i];
  body({ dy: jump, legs: [6, 6, 6, 6].map((l) => l - (jump < -1 ? 1 : jump)), look: [-1, -1, 0, 1, 1, 0][i], eye: i === 5 ? "happy" : "open", arms: [i < 2 ? -8 : 0, i > 2 ? [0, 0, 0, -6, 0, -3][i] : i === 2 ? -10 : 0] });
  if (i < 5) { // brush at the end of the arc
    const x = Math.round(31.5 + 26 * Math.cos(a)), y = Math.round(41 - 26 * Math.sin(a));
    const hand = [[13, 38], [13, 37], [49, 33], [50, 40], [50, 46]][i];
    line(hand[0], hand[1], x, y, "woodDark", 2);
    rect(x - 2, y - 2, 5, 5, "bristle"); rect(x - 1, y - 1, 3, 3, RAINBOW[i]);
  } else dots([[4, 6], [4, 8], [3, 7], [5, 7], [59, 5], [59, 7], [58, 6], [60, 6], [32, 4], [32, 6], [31, 5], [33, 5]], "yellow");
}

// walk: dragging a giant brush that leaves a rainbow trail
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -1, 0, -1, -1][i];
  const legs = [[6, 4, 6, 4], [7, 5, 7, 5], [6, 7, 6, 7], [4, 6, 4, 6], [5, 7, 5, 7], [7, 6, 7, 6]][i];
  for (let x = 0; x < 14; x++) rect(x, 61 + ((x + i) % 5 === 0 ? 1 : 0), 1, 3, RAINBOW[Math.floor((x + i * 4) / 4) % 6]);
  body({ dx: 9, dy, legs, arms: [null, [0, 1, 1, 0, -1, -1][i]], look: 1, eye: i === 2 ? "blink" : "open" });
  line(47, 26 + dy, 17, 48, "wood", 3); // handle over the shoulder
  line(47, 28 + dy, 17, 50, "woodDark");
  line(17, 47, 13, 51, "tin", 4, 3);
  for (let k = 0; k < 10; k++) rect(14 - k, 51 + k, 8 - Math.floor(k / 4), 2, k > 5 ? RAINBOW[(i + 2) % 6] : "bristle");
  rect(28, 36 + dy, 5, 5, "skin"); rect(28, 40 + dy, 5, 1, "shade"); // hand on the handle
}

// hit: a paint bucket lands on its head
const bucket = (y, tilt = 0) => { // upside down
  for (let r = 0; r < 13; r++) { const inset = 4 - Math.floor(r / 3); rect(15 + inset + Math.round(tilt * r / 6), y + r, 34 - inset * 2, 1, r === 0 || r === 9 ? "tinDark" : "tin"); }
  rect(14 + Math.round(tilt * 2), y + 12, 36, 2, "tinDark");
};
const drips = (y, lengths) => lengths.forEach((h, k) => { rect(16 + k * 4, y, 4, h, "teal"); rect(17 + k * 4, y + h, 2, 2, "teal"); px(16 + k * 4, y + h - 1, "tealDark"); });
setFrame(18); body({ eye: "wide", arms: [-4, -4] }); bucket(6); rect(18, 20, 28, 3, "teal"); dots([[22, 24], [23, 25], [34, 24], [41, 25]], "teal");
setFrame(19); body({ dy: 2, legs: [4, 4, 4, 4], arms: [-6, -6] }); bucket(27); drips(41, [2, 4, 2, 3, 5, 2, 3, 2]);
blob([[7, 40, 2], [3, 32, 1], [56, 39, 2], [60, 31, 1], [10, 27, 1], [54, 26, 1]], "teal", "tealDark");
setFrame(20); body({ arms: [0, 0] }); bucket(25); drips(39, [6, 10, 5, 8, 12, 6, 9, 4]); rect(12, 62, 40, 2, "teal");
blob([[4, 52, 1], [59, 50, 1]], "teal", "tealDark");
setFrame(21); body({ arms: [-8, -8], eye: "wide" }); drips(34, [5, 5, 4, 4, 4, 4, 5, 5]); bucket(14, 1); rect(10, 61, 44, 3, "teal");
rect(12, 30, 4, 8, "skin"); rect(48, 30, 4, 8, "skin");
setFrame(22); body({ dx: -2, eye: "hurt", arms: [-3, -3] }); drips(34, [2, 3, 2, 1, 1, 2, 3, 2]); rect(10, 61, 44, 3, "teal");
blob([[6, 30, 2], [57, 30, 2], [10, 20, 1], [53, 19, 1], [32, 22, 2], [4, 44, 1], [60, 44, 1]], "teal", "tealDark");
setFrame(23); body({ dx: -8, eye: "happy" }); rect(8, 34, 14, 2, "teal"); rect(10, 36, 3, 2, "teal"); rect(17, 36, 2, 3, "teal"); rect(34, 50, 3, 3, "teal"); rect(20, 52, 2, 2, "teal"); rect(8, 62, 38, 2, "teal");

await save();
