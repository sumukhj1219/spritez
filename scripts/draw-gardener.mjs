// Draws the Gardener sprite sheet (24 frames of 64x64) to public/sprites/c23.png.
// Usage: node scripts/draw-gardener.mjs && node scripts/sprites-to-svg.mjs c23
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const F = 64;
const W = F * 24;
const buf = Buffer.alloc(W * F * 4);
const C = {
  skin: "d97757", shade: "c96a4b", black: "000000", white: "ffffff",
  can: "5b8fd9", canDark: "3f6bb0", water: "5fcde4",
  leaf: "5fae4b", leafDark: "2f6b34", soil: "7a4a2b", soilDark: "553019",
  pink: "f0609a", pinkDark: "c23f77", yellow: "ffd23f", purple: "8e6be0",
  barrow: "4f9d45", barrowDark: "2f6b34", wood: "b9824a", steel: "595652",
};
let frame = 0;
const px = (x, y, c) => {
  if (x < 0 || x >= F || y < 0 || y >= F) return;
  Buffer.from(C[c] + "ff", "hex").copy(buf, (y * W + frame * F + x) * 4);
};
const rect = (x, y, w, h, c) => {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c);
};
const dots = (list, c, dx = 0, dy = 0) => list.forEach(([x, y]) => px(x + dx, y + dy, c));

function eyes(kind, dx, dy) {
  for (const x0 of [22, 39]) {
    const x = x0 + dx;
    if (kind === "happy") dots([[-1, 44], [0, 43], [1, 42], [2, 43], [3, 44]], "black", x, dy);
    else if (kind === "blink") {
      rect(x - 1, 41 + dy, 5, 4, "shade");
      dots([[-1, 44], [0, 45], [1, 45], [2, 45], [3, 44]], "black", x, dy);
    } else {
      const tall = kind === "wide" ? 2 : 0;
      rect(x - 1, 40 - tall + dy, 5, 7 + tall, "shade");
      rect(x, 41 - tall + dy, 3, 5 + tall, "black");
    }
  }
}

// Bare body, same proportions as mascot 1. Arms are [left, right] offsets, null hides one.
function body({ dx = 0, dy = 0, eye = "open", look = 0, arms = [0, 0], legs = [6, 6, 6, 6] }) {
  [18, 22, 39, 43].forEach((x, i) => rect(x + dx, 58 + dy, 3, legs[i], i === 3 ? "skin" : "shade"));
  rect(16 + dx, 34 + dy, 32, 24, "skin");
  rect(16 + dx, 34 + dy, 1, 24, "shade");
  rect(16 + dx, 34 + dy, 14, 1, "shade");
  rect(16 + dx, 57 + dy, 28, 1, "shade");
  rect(18 + dx, 55 + dy, 3, 2, "shade");
  if (arms[0] !== null) {
    rect(12 + dx, 46 + arms[0] + dy, 4, 5, "skin");
    rect(12 + dx, 46 + arms[0] + dy, 1, 5, "shade");
    rect(12 + dx, 50 + arms[0] + dy, 4, 1, "shade");
  }
  if (arms[1] !== null) rect(48 + dx, 46 + arms[1] + dy, 4, 5, "skin");
  eyes(eye, dx + look, dy);
}

const mound = (x, w) => {
  rect(x + 1, 61, w - 2, 1, "soil");
  rect(x, 62, w, 2, "soil");
  dots([[x + 2, 62], [x + w - 3, 63], [x + 4, 63]], "soilDark");
};

// Flower with its head centred on (x + lean, base - height). bloom: 0 bud, 1 half, 2 open.
function flower(x, base, height, bloom, lean = 0, color = "pink") {
  for (let i = 0; i < height; i++) px(x + Math.round(lean * (i / height) ** 2), base - i, "leafDark");
  if (height > 6) {
    const y = base - Math.floor(height * 0.4);
    dots([[1, 0], [2, -1], [3, -1], [2, 0], [-1, 1], [-2, 0], [-3, 0], [-2, 1]], "leaf", x, y);
  }
  const cx = x + lean;
  const cy = base - height;
  const edge = color === "pink" ? "pinkDark" : color;
  if (bloom === 0) {
    rect(cx - 1, cy - 1, 3, 3, color);
    px(cx, cy - 2, color);
    rect(cx - 1, cy + 1, 3, 1, "leaf");
  } else if (bloom === 1) {
    rect(cx - 1, cy - 2, 3, 5, color);
    rect(cx - 2, cy - 1, 5, 3, color);
    rect(cx, cy, 1, 1, "yellow");
  } else {
    [[-3, -3], [1, -3], [-3, 1], [1, 1]].forEach(([a, b]) => rect(cx + a, cy + b, 3, 3, color));
    dots([[-3, 3], [3, 3], [-3, -3], [3, -3]], edge, cx, cy);
    rect(cx - 1, cy - 1, 3, 3, "yellow");
  }
}

// Tilted watering can, held at its left side.
function wateringCan(x, y) {
  rect(x + 2, y, 8, 8, "can");
  rect(x + 2, y + 7, 8, 1, "canDark");
  rect(x + 2, y, 1, 8, "canDark");
  dots([[3, -1], [4, -2], [5, -3], [6, -3], [7, -3], [8, -2], [9, -1]], "canDark", x, y); // handle
  dots([[10, 5], [11, 4], [12, 4], [13, 3], [10, 6], [11, 5], [12, 5], [13, 4]], "can", x, y); // spout
  rect(x + 14, y + 1, 1, 4, "canDark");
}

function butterfly(x, y, open) {
  if (open) dots([[-2, -2], [-1, -1], [-2, -1], [-3, -2], [-2, 1], [-1, 1], [2, -2], [1, -1], [2, -1], [3, -2], [2, 1], [1, 1]], "purple", x, y);
  else dots([[-1, -2], [-1, -1], [1, -2], [1, -1], [-1, 1], [1, 1]], "purple", x, y);
  rect(x, y - 1, 1, 3, "black");
}

// idle: watering a small plant
for (let i = 0; i < 6; i++) {
  frame = i;
  const bob = [0, 0, 1, 1, 1, 0][i];
  const lift = [0, 1, 1, 0, -1, -1][i];
  mound(52, 11);
  flower(58, 60, [7, 7, 8, 9, 9, 8][i], 0, [0, 1, 1, 0, -1, -1][i]);
  body({ dx: -11, dy: bob, legs: Array(4).fill(6 - bob), arms: [0, -4 + lift], eye: i === 3 ? "blink" : "open", look: 1 });
  wateringCan(39, 38 + bob + lift);
  for (let k = 0; k < 4; k++) { // drops fall in a steady stream
    const t = (i * 2 + k * 3) % 12;
    const y = 43 + bob + lift + t;
    if (y < 60) rect(55 + (k % 2) * 3 + (t > 5 ? 1 : 0), y, 1, 2, "water");
  }
}

// touch: the flower shoots up and blooms, a butterfly visits
for (let i = 0; i < 6; i++) {
  frame = 6 + i;
  mound(50, 13);
  flower(56, 60, [12, 21, 30, 32, 29, 19][i], [0, 1, 2, 2, 2, 1][i], [0, -1, 0, 1, 0, 1][i]);
  const dy = [0, -2, -4, -3, -1, 0][i];
  body({ dx: -11, dy, eye: i === 0 ? "wide" : "happy", arms: [[0, 0], [-4, -4], [-9, -9], [-7, -7], [-4, -4], [0, 0]][i], legs: dy < -1 ? [5, 6, 5, 6] : [6, 6, 6, 6].map((l) => l - dy) });
  const [bx, by] = [[20, 20], [27, 14], [36, 11], [43, 14], [36, 20], [27, 24]][i];
  butterfly(bx, by, i % 2 === 0);
  if (i === 2 || i === 3) dots([[48, 24 - i], [62, 22], [50, 34 + i], [63, 36]], "yellow");
}

// walk: pushing a wheelbarrow
for (let i = 0; i < 6; i++) {
  frame = 12 + i;
  const dy = [0, -1, -1, 0, -1, -1][i];
  const jolt = [0, 0, -1, 0, -1, 0][i];
  const legs = [[6, 4, 6, 4], [7, 5, 7, 5], [6, 7, 6, 7], [4, 6, 4, 6], [5, 7, 5, 7], [7, 6, 7, 6]][i];
  const sway = [0, -1, -1, 0, 1, 1][i];
  flower(45, 46 + jolt, 9, 2, sway, "pink");
  flower(59, 46 + jolt, 8, 2, sway, "purple");
  flower(52, 46 + jolt, 15, 2, sway, "yellow");
  rect(52 + sway - 1, 30 + jolt, 3, 3, "soil"); // the yellow flower needs a dark centre
  body({ dx: -11, dy, legs, arms: [0, 2], eye: i === 4 ? "blink" : "open", look: 1 });
  rect(39, 50 + jolt, 5, 2, "wood"); // handle
  rect(43, 46 + jolt, 19, 2, "soil");
  dots([[46, 46], [51, 47], [56, 46], [60, 47]], "soilDark", 0, jolt);
  for (let k = 0; k < 8; k++) rect(42 + Math.floor(k / 2), 48 + k + jolt, 21 - Math.floor(k / 2) * 2, 1, k === 0 || k === 7 ? "barrowDark" : "barrow");
  rect(45, 56 + jolt, 2, 5, "steel"); // stand
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { // wheel
    const d = x * x + y * y;
    if (d <= 18) px(56 + x, 59 + y, d > 8 ? "black" : "steel");
  }
  dots([[[0, -2], [0, 2]], [[1, -2], [-1, 2]], [[2, -1], [-2, 1]], [[2, 0], [-2, 0]], [[2, 1], [-2, -1]], [[1, 2], [-1, -2]]][i], "white", 56, 59);
}

// hit: dives into the soil and pops up with a sprout on its head
const crumbs = (list) => list.forEach(([x, y], i) => rect(x, y, 2, 2, i % 3 ? "soil" : "soilDark"));
const heap = (x, w, h) => {
  for (let k = 0; k < h; k++) rect(x + k, 63 - k, w - k * 2, 1, k % 3 === 1 ? "soilDark" : "soil");
  for (let k = 0; k < w - 8; k += 5) px(x + 4 + k, 62, "soilDark");
};
const sprout = (x, y) => {
  rect(x, y - 4, 1, 4, "leafDark");
  dots([[-1, -5], [-2, -6], [-3, -6], [-2, -5], [1, -5], [2, -6], [3, -6], [2, -5], [-3, -7], [3, -7]], "leaf", x, y);
};
frame = 18;
body({ dx: -9, dy: -8, eye: "wide", arms: [-6, -6], legs: [5, 6, 6, 5] });
frame = 19; // head first, legs in the air
rect(16, 40, 32, 24, "skin");
rect(16, 40, 1, 24, "shade");
rect(16, 40, 28, 1, "shade");
[[18, 33, 7], [22, 35, 5], [39, 35, 5], [43, 32, 8]].forEach(([x, y, h], i) => rect(x, y, 3, h, i === 3 ? "skin" : "shade"));
heap(6, 52, 6);
crumbs([[8, 50], [4, 44], [12, 42], [52, 49], [57, 43], [50, 41]]);
frame = 20; // only the feet are left
[[22, 49, 10], [27, 52, 7], [36, 51, 8], [41, 48, 11]].forEach(([x, y, h], i) => rect(x, y, 3, h, i === 3 ? "skin" : "shade"));
heap(8, 48, 8);
crumbs([[14, 40], [8, 33], [20, 28], [31, 34], [44, 27], [50, 35], [56, 42], [4, 47]]);
frame = 21; // peeking out
body({ dy: 9, eye: "open", arms: [null, null] });
heap(5, 54, 8);
sprout(32, 43);
crumbs([[6, 50], [57, 51]]);
frame = 22; // pops out
body({ dx: -5, dy: -10, eye: "happy", arms: [-8, -8], legs: [6, 5, 5, 6] });
sprout(27, 24);
heap(12, 40, 4);
crumbs([[8, 48], [4, 38], [54, 47], [58, 37], [14, 56], [48, 56]]);
frame = 23;
body({ dx: -11, eye: "happy" });
sprout(21, 34);
crumbs([[44, 62], [50, 62], [47, 61], [56, 62]]);

await sharp(buf, { raw: { width: W, height: F, channels: 4 } }).png()
  .toFile(fileURLToPath(new URL("../public/sprites/c23.png", import.meta.url)));
