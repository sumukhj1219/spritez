// Draws the Ninja sprite sheet (24 frames of 64x64) to public/sprites/c22.png.
// Usage: node scripts/draw-ninja.mjs && node scripts/sprites-to-svg.mjs c22
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const F = 64;
const W = F * 24;
const buf = Buffer.alloc(W * F * 4);
const C = {
  skin: "d97757", shade: "c96a4b", black: "000000", white: "ffffff",
  cloth: "3b3f63", clothDark: "2a2d49", clothLight: "565b87",
  red: "e0313f", redDark: "a81f2d", gold: "f2b632", steel: "c3cad6", steelDark: "6b7386",
  wood: "9a6237", woodDark: "6f4424", woodLight: "d9a066", petal: "f59ab5",
  leaf: "4f9d45", leafDark: "2f6b34", leafLight: "7cc65b", smoke: "f1f1f1", smokeEdge: "a3a7ba",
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

// Union of circles [x, y, radius] with a one pixel outline.
function blob(circles, fill, edge) {
  const inside = (x, y) => circles.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r + 1);
  for (let y = 0; y < F; y++) for (let x = 0; x < F; x++) {
    if (!inside(x, y)) continue;
    const solid = inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1);
    px(x, y, solid ? fill : edge);
  }
}

function eyes(kind, dx, dy) {
  for (const x0 of [21, 38]) {
    const x = x0 + dx;
    const left = x0 === 21;
    if (kind === "open") rect(x, 41 + dy, 3, 5, "black");
    else if (kind === "blink") rect(x - 1, 44 + dy, 5, 1, "black");
    else if (kind === "happy") dots([[-1, 44], [0, 43], [1, 42], [2, 43], [3, 44]], "black", x, dy);
    else if (kind === "wide") {
      rect(x - 1, 40 + dy, 5, 7, "white");
      rect(x + 1, 42 + dy, 1, 3, "black");
    } else { // focused: lids slant towards the middle
      rect(x, 42 + dy, 3, 4, "black");
      dots(left ? [[-1, 40], [0, 40], [1, 41], [2, 41], [3, 41]] : [[3, 40], [2, 40], [1, 41], [0, 41], [-1, 41]], "cloth", x, dy);
    }
  }
}

// Headband tails stream to the left from the knot; phase 0-5 makes a loop.
function tails(x, y, length, phase) {
  for (const [row, spread] of [[0, -0.15], [3, 0.35]]) { // the two ends drift apart
    for (let i = 0; i < length; i++) {
      const wave = Math.min(1, i / 4) * 1.3 * Math.sin((i / 12 - phase / 6) * 2 * Math.PI);
      const top = y + Math.round(row + wave + i * spread);
      px(x - i, top, "red");
      px(x - i, top + 1, row ? "redDark" : "red");
    }
  }
  rect(x, y, 3, 4, "redDark");
}

function katana(dx, dy) {
  for (let i = 0; i < 9; i++) { // handle, over the right shoulder
    rect(44 + i + dx, 33 - i + dy, 3, 2, i % 3 === 1 ? "steelDark" : "clothDark");
  }
  dots([[43, 29], [44, 30], [45, 31], [46, 32], [47, 33], [48, 34]], "gold", dx, dy);
  dots([[44, 29], [45, 30], [46, 31], [47, 32], [48, 33]], "gold", dx, dy);
}

function head(dx, dy, eye, look = 0) {
  rect(16 + dx, 34 + dy, 32, 24, "cloth");
  rect(16 + dx, 34 + dy, 1, 24, "clothDark");
  rect(16 + dx, 34 + dy, 14, 1, "clothDark");
  rect(16 + dx, 36 + dy, 32, 3, "red"); // headband with a metal plate
  rect(16 + dx, 38 + dy, 32, 1, "redDark");
  rect(27 + dx, 35 + dy, 10, 4, "steel");
  rect(27 + dx, 38 + dy, 10, 1, "steelDark");
  rect(31 + dx, 36 + dy, 2, 1, "steelDark");
  rect(17 + dx, 40 + dy, 31, 7, "skin"); // eye slit
  rect(17 + dx, 46 + dy, 31, 1, "shade");
  eyes(eye, dx + look, dy);
}

function ninja({ dx = 0, dy = 0, eye = "open", look, arms = "folded", tail = 13, phase = 0, legs = [6, 6, 6, 6] }) {
  katana(dx, dy);
  tails(13 + dx, 36 + dy, tail, phase);
  head(dx, dy, eye, look);
  rect(16 + dx, 54 + dy, 32, 2, "red"); // belt
  rect(16 + dx, 57 + dy, 32, 1, "clothDark");
  [18, 22, 39, 43].forEach((x, i) => {
    rect(x + dx, 58 + dy, 3, legs[i], i % 2 ? "cloth" : "clothDark");
    rect(x + dx, 58 + dy + legs[i] - 2, 3, 1, "clothLight");
  });
  if (arms === "folded") {
    rect(12 + dx, 48 + dy, 4, 4, "cloth");
    rect(48 + dx, 48 + dy, 4, 4, "cloth");
    rect(21 + dx, 49 + dy, 22, 3, "clothLight");
    rect(21 + dx, 52 + dy, 22, 1, "clothDark");
    rect(21 + dx, 49 + dy, 3, 3, "skin");
    rect(40 + dx, 49 + dy, 3, 3, "skin");
  } else {
    rect(12 + dx, 48 + dy, 4, 4, "cloth");
    rect(10 + dx, 48 + dy, 2, 4, "skin");
    if (arms === "back") { // wound up, hand above the shoulder
      rect(46 + dx, 44 + dy, 4, 6, "clothLight");
      rect(46 + dx, 41 + dy, 4, 3, "skin");
    } else if (arms === "throw") {
      rect(46 + dx, 47 + dy, 6, 3, "clothLight");
      rect(52 + dx, 47 + dy, 2, 3, "skin");
    } else {
      rect(48 + dx, 48 + dy, 4, 4, "cloth");
      rect(52 + dx, 48 + dy, 2, 4, "skin");
    }
  }
}

function shuriken(x, y, turned) {
  const arms = turned
    ? [[-2, -2], [2, -2], [-2, 2], [2, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]]
    : [[0, -3], [0, 3], [-3, 0], [3, 0], [0, -2], [0, 2], [-2, 0], [2, 0], [-1, -1], [1, 1], [1, -1], [-1, 1]];
  dots(arms, "steelDark", x, y);
  dots([[0, -1], [0, 1], [-1, 0], [1, 0]], "steel", x, y);
  px(x, y, "black");
}

const petal = (x, y, flat) => dots(flat ? [[0, 0], [1, 0], [1, 1], [2, 1]] : [[0, 0], [0, 1], [1, 1], [1, 2]], "petal", x, y);

function log(dx, dy) {
  rect(22 + dx, 38 + dy, 20, 26, "wood");
  rect(22 + dx, 38 + dy, 2, 26, "woodDark");
  rect(40 + dx, 38 + dy, 2, 26, "woodDark");
  [[27, 48, 7], [33, 51, 9], [37, 46, 5], [29, 58, 4], [36, 62, 2]].forEach(([x, y, h]) => rect(x + dx, y + dy, 1, h, "woodDark"));
  rect(23 + dx, 34 + dy, 18, 6, "woodLight"); // cut end with rings
  rect(22 + dx, 35 + dy, 20, 4, "woodLight");
  rect(27 + dx, 36 + dy, 10, 1, "wood");
  rect(27 + dx, 38 + dy, 10, 1, "wood");
  rect(26 + dx, 37 + dy, 1, 1, "wood");
  rect(37 + dx, 37 + dy, 1, 1, "wood");
  rect(42 + dx, 52 + dy, 5, 3, "wood"); // stub of a branch
  rect(46 + dx, 50 + dy, 2, 4, "leaf");
  rect(22 + dx, 42 + dy, 20, 3, "red");
  rect(28 + dx, 41 + dy, 8, 4, "steel");
  rect(28 + dx, 44 + dy, 8, 1, "steelDark");
}

// idle: arms folded, tails fluttering, cherry petals drifting past
for (let i = 0; i < 6; i++) {
  frame = i;
  ninja({ dy: [0, 0, 1, 1, 1, 0][i], legs: Array(4).fill([6, 6, 5, 5, 5, 6][i]), phase: i, eye: i === 4 ? "blink" : "open", look: [0, 0, 0, 1, 0, 0][i] });
  petal(52 - i * 4, 3 + i * 4, i % 2);
  petal(22 - ((i + 3) % 6) * 3, 6 + ((i + 3) % 6) * 4, i % 2 === 0);
  petal(61 - ((i + 2) % 6), 24 + ((i + 2) % 6) * 6, i % 2);
}

// touch: two shuriken into a wooden post
for (let i = 0; i < 6; i++) {
  frame = 6 + i;
  const step = i % 3; // wind up, throw, impact
  const second = i >= 3;
  const shake = step === 2 ? 1 : 0;
  rect(57 + shake, 26, 6, 38, "wood");
  rect(57 + shake, 26, 1, 38, "woodDark");
  rect(57 + shake, 26, 6, 2, "woodLight");
  dots([[60, 33], [60, 34], [59, 52], [59, 53], [61, 57], [60, 60]], "woodDark", shake);
  if (i >= 2) shuriken(56 + shake, 38, false);
  if (i === 5) shuriken(56 + shake, 48, true);
  ninja({
    dx: [-8, -6, -6][step], phase: i * 2, tail: 8, eye: "focused",
    arms: ["back", "throw", "throw"][step], legs: step === 0 ? [6, 6, 6, 4] : [6, 5, 6, 6],
  });
  const y = second ? 48 : 38;
  if (step === 0) shuriken(41, 37, i === 0);
  if (step === 1) {
    shuriken(second ? 52 : 50, y, second);
    if (!second) { // speed lines
      rect(43, y - 2, 3, 1, "steelDark");
      rect(42, y + 2, 3, 1, "steelDark");
    }
  }
  if (step === 2) dots([[52, y - 5], [50, y - 3], [53, y + 5], [51, y + 7], [55, y - 7]], "woodLight");
}

// walk: tiptoeing behind a bush
for (let i = 0; i < 6; i++) {
  frame = 12 + i;
  const up = [0, -1, -2, 0, -1, -2][i];
  const rustle = [0, 1, 0, 0, -1, 0][i];
  katana(0, up - 1);
  tails(13, 35 + up, 11, i);
  head(0, up - 1, i === 5 ? "blink" : "open", [2, 2, 2, -2, -2, 0][i]);
  const legs = [[4, 2, 4, 2], [4, 1, 4, 1], [4, 3, 4, 3], [2, 4, 2, 4], [1, 4, 1, 4], [3, 4, 3, 4]][i];
  [18, 22, 39, 43].forEach((x, k) => rect(x, 60, 3, legs[k], k % 2 ? "cloth" : "clothDark"));
  blob([[14 + rustle, 54 + up, 6], [22, 52 + up, 5], [31 + rustle, 54 + up, 6], [40, 52 + up, 5], [49 + rustle, 54 + up, 6],
    [20, 57 + up, 4], [36, 57 + up, 4], [44, 57 + up, 4], [27, 57 + up, 4]], "leaf", "leafDark");
  dots([[12, 51], [13, 50], [21, 50], [22, 49], [30, 51], [31, 50], [39, 50], [40, 49], [48, 51], [49, 50], [26, 55], [35, 56], [45, 55], [17, 56]], "leafLight", rustle, up);
  dots([[18, 53], [27, 53], [36, 53], [44, 53], [23, 57], [40, 57]], "leafDark", rustle, up);
  rect(19 + rustle, 54 + up, 2, 2, "red"); // berries
  rect(42 + rustle, 55 + up, 2, 2, "red");
  if (i !== 0 && i !== 3) rect(i < 3 ? 6 - i : 58 + i - 3, 50 + (i % 3) * 5, 2, 1, "leaf");
}

// hit: substitution, leaves a log behind and pops back
frame = 18;
ninja({ dy: -3, eye: "wide", arms: "side", phase: 0, legs: [5, 6, 6, 5] });
blob([[12, 60, 3], [20, 61, 2]], "smoke", "smokeEdge");
blob([[51, 60, 3], [43, 61, 2]], "smoke", "smokeEdge");
frame = 19;
blob([[32, 40, 15], [17, 48, 10], [47, 48, 10], [22, 31, 9], [43, 30, 9], [32, 54, 9], [12, 57, 5], [52, 57, 5]], "smoke", "smokeEdge");
dots([[24, 37], [25, 36], [26, 36], [27, 37], [38, 44], [39, 45], [40, 45], [41, 44], [18, 47], [19, 46], [20, 46], [45, 34], [46, 35], [47, 35], [30, 52], [31, 53], [32, 53]], "smokeEdge");
frame = 20;
log(0, -5);
blob([[10, 46, 5], [15, 58, 5], [7, 56, 3]], "smoke", "smokeEdge");
blob([[54, 46, 5], [50, 58, 5], [57, 56, 3]], "smoke", "smokeEdge");
blob([[22, 18, 4], [28, 16, 3]], "smoke", "smokeEdge");
frame = 21;
log(0, 0);
blob([[6, 40, 3], [9, 58, 3]], "smoke", "smokeEdge");
blob([[57, 40, 3], [55, 59, 3]], "smoke", "smokeEdge");
rect(49, 20, 3, 1, "leaf"); rect(50, 21, 3, 1, "leafDark");
frame = 22;
blob([[32, 46, 13], [19, 53, 8], [45, 53, 8], [25, 36, 7], [40, 37, 7]], "smoke", "smokeEdge");
dots([[27, 43], [28, 42], [29, 42], [30, 43], [38, 49], [39, 50], [40, 50], [20, 52], [21, 51], [22, 51]], "smokeEdge");
frame = 23;
ninja({ eye: "happy", phase: 5 });
blob([[7, 58, 3]], "smoke", "smokeEdge");
blob([[57, 58, 3]], "smoke", "smokeEdge");

await sharp(buf, { raw: { width: W, height: F, channels: 4 } }).png()
  .toFile(fileURLToPath(new URL("../public/sprites/c22.png", import.meta.url)));
