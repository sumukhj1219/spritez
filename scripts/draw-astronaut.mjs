// Draws the Astronaut sprite sheet (24 frames of 64x64) to public/sprites/c21.png.
// Usage: node scripts/draw-astronaut.mjs && node scripts/sprites-to-svg.mjs c21
import sharp from "sharp";

const F = 64;
const W = F * 24;
const buf = Buffer.alloc(W * F * 4);
const C = {
  skin: "d97757", shade: "c96a4b", black: "000000", white: "ffffff",
  suit: "f1f1f1", suitShade: "cbdbfc", glass: "5fcde4", steel: "595652",
  red: "f40e0e", orange: "ff8a00", yellow: "fff300", smoke: "d5d5d5",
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

function star(x, y, size, c = "yellow") {
  px(x, y, size ? "white" : c);
  for (let r = 1; r <= size; r++) dots([[x - r, y], [x + r, y], [x, y - r], [x, y + r]], c);
}

function eyes(kind, dy) {
  for (const x of [21, 38]) {
    if (kind === "open") {
      rect(x - 1, 38 + dy, 5, 7, "shade");
      rect(x, 39 + dy, 3, 5, "black");
    } else if (kind === "blink") {
      rect(x - 1, 39 + dy, 5, 4, "shade");
      dots([[x - 1, 42], [x, 43], [x + 1, 43], [x + 2, 43], [x + 3, 42]], "black", 0, dy);
    } else if (kind === "happy") {
      dots([[x - 1, 42], [x, 41], [x + 1, 40], [x + 2, 41], [x + 3, 42]], "black", 0, dy);
    } else {
      const m = x === 21 ? [0, 1, 2, 1, 0] : [2, 1, 0, 1, 2]; // > <
      m.forEach((o, i) => px(x + o, 39 + i + dy, "black"));
    }
  }
}

function helmet(dy, color = "glass") {
  const half = (y) => Math.round(21 * Math.sqrt(Math.max(0, 1 - ((y - 41) / 18) ** 2)));
  for (let y = 24; y <= 50; y++) {
    const w = half(y);
    // Reach the neighbouring row's edge so that the outline has no gaps.
    const inner = y <= 41 ? (y === 24 ? 0 : half(y - 1)) : half(y + 1);
    for (let x = Math.min(inner, w - 1); x < w; x++) {
      px(31 - x, y + dy, color);
      px(32 + x, y + dy, color);
    }
  }
  // Glass reflection, top right.
  dots([[43, 29], [44, 30], [45, 31], [46, 32], [40, 27], [41, 28]], "white", 0, dy);
}

// arms: vertical offsets [left, right]; legs: lengths of the 4 legs.
function astronaut({ dy = 0, eye = "open", arms = [0, 0], legs = [6, 6, 6, 6], light = "red", glass }) {
  rect(10, 48 + dy, 6, 9, "steel"); // jetpack, behind the body
  rect(48, 48 + dy, 6, 9, "steel");
  rect(16, 33 + dy, 32, 18, "skin"); // head
  rect(16, 33 + dy, 1, 18, "shade");
  rect(16, 33 + dy, 14, 1, "shade");
  eyes(eye, dy);
  rect(16, 51 + dy, 32, 7, "suit"); // suit
  rect(16, 53 + dy, 2, 5, "suitShade");
  rect(16, 57 + dy, 32, 1, "suitShade");
  helmet(dy, glass);
  rect(14, 50 + dy, 36, 2, "suitShade"); // collar
  rect(26, 53 + dy, 12, 4, "steel"); // chest panel
  rect(28, 54 + dy, 2, 2, light);
  rect(31, 54 + dy, 2, 2, "yellow");
  rect(34, 54 + dy, 2, 2, "glass");
  [[9, arms[0]], [48, arms[1]]].forEach(([x, a]) => { // sleeves and hands
    rect(x, 52 + a + dy, 7, 4, "suit");
    rect(x, 55 + a + dy, 7, 1, "suitShade");
    rect(x === 9 ? 7 : 55, 52 + a + dy, 2, 4, "skin");
  });
  [18, 22, 39, 43].forEach((x, i) => { // legs and boots
    rect(x, 58 + dy, 3, legs[i], i % 2 ? "suit" : "suitShade");
    rect(x, 58 + dy + legs[i] - 2, 3, 2, "steel");
  });
}

function flame(x, y, length) {
  for (let i = 0; i < length; i++) {
    const w = i < length * 0.4 ? 4 : i < length * 0.75 ? 2 : 1;
    const left = x + Math.floor((4 - w) / 2);
    rect(left, y + i, w, 1, i < 2 ? "yellow" : i < length * 0.6 ? "orange" : "red");
  }
}

// idle: floating among twinkling stars
[0, -1, -2, -3, -2, -1].forEach((bob, i) => {
  frame = i;
  star(6, 14, [0, 1, 2, 1, 0, 0][i]);
  star(56, 9, [2, 1, 0, 0, 1, 2][i]);
  star(29, 6, [0, 0, 1, 2, 1, 0][i], "glass");
  const s = [0, 1, 1, 0, -1, -1][i];
  astronaut({ dy: bob - 1, eye: i === 3 ? "blink" : "open", arms: [s, -s], light: i < 3 ? "red" : "steel" });
});

// touch: jetpack boost
[0, -4, -9, -13, -10, -5].forEach((dy, i) => {
  frame = 6 + i;
  const length = [3, 7, 11, 13, 9, 6][i];
  const drop = [0, 3, 7, 12, 17, 22][i]; // stars rush past
  star(4, 4 + drop, 1);
  star(59, 16 + drop, 1, "glass");
  flame(11, 57 + dy, length);
  flame(49, 57 + dy, length);
  if (i < 4) {
    const r = 2 + i * 2; // ground smoke
    rect(8 - r, 62, 4, 2, "smoke");
    rect(52 + r, 62, 4, 2, "smoke");
    rect(9 - r, 61, 2, 1, "smoke");
    rect(53 + r, 61, 2, 1, "smoke");
  }
  astronaut({ dy, eye: i === 0 ? "blink" : "happy", arms: i === 0 ? [0, 0] : [-3, -3], legs: [5, 6, 6, 5] });
});

// walk: slow low-gravity hop
[0, -3, -5, -5, -3, 0].forEach((dy, i) => {
  frame = 12 + i;
  const legs = [[6, 5, 6, 5], [6, 4, 6, 4], [5, 4, 5, 4], [4, 5, 4, 5], [4, 6, 4, 6], [5, 6, 5, 6]][i];
  astronaut({ dy, arms: i < 3 ? [-1, 1] : [1, -1], legs });
  if (i === 0 || i === 5) dots([[12, 63], [14, 62], [50, 63], [52, 62]], "smoke");
  if (i === 1) dots([[9, 62], [12, 61], [52, 61], [55, 62]], "smoke");
});

// hit: helmet cracks and the alarm goes off
[0, 1, 2, 3, 4, 5].forEach((i) => {
  frame = 18 + i;
  const alarm = i % 2 === 0;
  astronaut({
    dy: alarm ? 0 : -1, eye: "hurt", arms: alarm ? [-3, -1] : [-1, -3],
    light: alarm ? "red" : "steel", glass: alarm ? "red" : "glass",
  });
  const crack = [[36, 24], [36, 25], [35, 26], [35, 27], [36, 28], [37, 29], [37, 30], [36, 31], [35, 32],
    [34, 28], [33, 29], [32, 30], [38, 31], [39, 32], [40, 33], [35, 33], [35, 34], [34, 35], [41, 33], [31, 30]];
  dots(crack.slice(0, 6 + i * 3), "black", 0, alarm ? 0 : -1);
  const out = i * 2; // glass shards fly off
  dots([[38 + out, 20 - i], [39 + out, 20 - i], [32 - out, 19 - i], [35, 18 - out], [35, 17 - out]], "glass");
  if (alarm) {
    rect(4, 26, 5, 2, "red"); rect(55, 26, 5, 2, "red");
    dots([[8, 17], [9, 18], [10, 19], [11, 20], [55, 17], [54, 18], [53, 19], [52, 20]], "red");
  }
});

await sharp(buf, { raw: { width: W, height: F, channels: 4 } }).png()
  .toFile(new URL("../public/sprites/c21.png", import.meta.url).pathname);
