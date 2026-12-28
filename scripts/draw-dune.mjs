// Draws the Dune sprite sheet to public/sprites/c24.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, body, setFrame, save } = createSheet("c24", {
  sand: "e8bd6d", sandLight: "f7dc9c", sandDark: "c08f45", spice: "ff8a1f", blue: "1f7bff",
  worm: "b08a68", wormDark: "7a5a42", mouth: "4a1f24", tooth: "fff3d6", steel: "5d6470", steelLight: "a5adba",
});
const TAU = 2 * Math.PI;

// Sand from height(x) down to the bottom, with a light crest.
const sand = (height) => {
  for (let x = 0; x < 64; x++) {
    const top = Math.round(height(x));
    rect(x, top, 1, 64 - top, "sand");
    px(x, top, "sandLight");
    if ((x * 7 + top * 3) % 11 === 0) px(x, top + 3, "sandDark");
  }
};
const grains = (list) => list.forEach(([x, y], i) => rect(x, y, 2, i % 2 ? 1 : 2, i % 3 ? "sand" : "sandDark"));

// A worm standing up out of the sand; open shows the maw.
function worm(cx, top, half, open) {
  shape((x, y) => {
    if (y < top || y > 63) return false;
    const round = open ? 5 : 14;
    const k = Math.min(1, (y - top + 1) / round);
    return Math.abs(x - cx) <= half * Math.sqrt(1 - (1 - k) ** 2);
  }, "worm", "wormDark");
  for (let y = top + (open ? 9 : 12); y < 64; y += 6) line(cx - half + 1, y, cx + half - 1, y, "wormDark");
  if (open) {
    shape((x, y) => ((x - cx) / (half - 1)) ** 2 + ((y - top - 3) / 5) ** 2 <= 1, "mouth", "wormDark");
    for (let x = cx - half + 5; x <= cx + half - 6; x += 5) {
      rect(x, top + 5, 2, 2, "tooth");
      rect(x + 1, top - 1, 2, 2, "tooth");
    }
  }
}

// idle: wind blows sand past, spice glitters
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const bob = [0, 0, 1, 1, 1, 0][i];
  body({ dy: bob - 2, eyeColor: "blue", eye: i === 3 ? "blink" : "open", look: [0, 0, 0, 0, 1, 1][i], arms: [bob, bob] });
  for (let k = 0; k < 7; k++) { // streaks travel one full lap per loop
    const x = ((k * 27 + i * 12) % 72) - 4;
    const y = 12 + k * 7;
    if (y < 34 || x < 9 || x > 53) rect(x, y, 3 + (k % 3), 1, k % 2 ? "sand" : "sandDark");
  }
  sand((x) => 60 + 1.4 * Math.sin((x / 32 - i / 6) * TAU));
  [[6, 0], [27, 2], [35, 4], [57, 1], [51, 5]].forEach(([x, start]) => { // spice rises
    const t = (i + start) % 6;
    if (t < 5) rect(x, 58 - t * 3, t < 2 ? 2 : 1, t < 2 ? 2 : 1, "spice");
  });
}

// touch: a thumper pounds the sand
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const beat = i % 3; // lift, top, slam
  const up = [4, 8, 0][beat];
  const left = i < 3;
  body({ dx: -11, dy: beat === 2 ? -6 : -2, eyeColor: "blue", eye: beat === 2 ? "happy" : "open", look: 1,
    arms: beat === 2 ? [-7, -7] : [0, -up / 2], legs: beat === 2 ? [5, 6, 5, 6] : left ? [6, 5, 6, 5] : [5, 6, 5, 6] });
  sand((x) => { // ripples run outwards from the thumper
    const d = Math.abs(x - 54) - [14, 24, 5][beat];
    return 60 - (Math.abs(d) < 4 ? Math.round((4 - Math.abs(d)) * 0.9) : 0);
  });
  line(54, 40, 48, 62, "steel", 2);
  line(54, 40, 60, 62, "steel", 2);
  rect(52, 36, 6, 8, "steelLight"); // casing
  rect(52, 36, 1, 8, "steel");
  rect(52, 43, 6, 1, "steel");
  rect(54, 31 - up, 2, 6 + up, "steel"); // piston
  rect(51, 28 - up, 8, 4, "steelLight");
  rect(51, 31 - up, 8, 1, "steel");
  rect(54, 44, 2, beat === 2 ? 17 : 12, "steelLight");
  if (beat === 2) {
    dots([[47, 54], [45, 51], [61, 54], [63, 51]], "sandDark");
    dots([[48, 27], [47, 25], [61, 27], [62, 25]], "spice");
  }
}

// walk: riding a sandworm
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const wave = (x) => 1.8 * Math.sin((x / 40 - i / 6) * TAU);
  const ride = Math.round(wave(26));
  body({ dx: -6, dy: -13 + ride, eyeColor: "blue", eye: i === 4 ? "happy" : "open", look: 1, arms: [[-1, 0, 1, 1, 0, -1][i], -2], legs: [5, 6, 6, 5] });
  for (let x = 0; x < 54; x++) {
    const c = 55 + Math.round(wave(x));
    rect(x, c - 6, 1, 14, "worm");
    px(x, c - 6, "wormDark");
    rect(x, c + 5, 1, 3, "wormDark");
    if ((x + 60 - i) % 6 === 0) rect(x, c - 5, 1, 11, "wormDark");
  }
  const h = 54 + Math.round(wave(54)); // head
  shape((x, y) => ((x - 54) / 7) ** 2 + ((y - h) / 9) ** 2 <= 1, "worm", "wormDark");
  shape((x, y) => ((x - 57) / 4) ** 2 + ((y - h) / 7) ** 2 <= 1, "mouth", "wormDark");
  dots([[56, -5], [59, -3], [60, 0], [59, 3], [56, 5], [54, -2], [54, 2]], "tooth", 0, h);
  line(46, 32 + ride, 52, h - 8, "steel"); // reins
  sand((x) => 61 + Math.sin((x / 16 + i / 6) * TAU));
  grains([[(8 + i * 11) % 60, 57 - (i % 3)], [(40 + i * 11) % 60, 58 - ((i + 1) % 3)]]);
}

// hit: swallowed by a sandworm and spat out again
setFrame(18);
body({ dy: -5, eye: "wide", eyeColor: "blue", arms: [-5, -5] });
sand((x) => 60 - Math.max(0, Math.round(5 - Math.abs(x - 32) / 4)) + ((x >> 1) % 2));
grains([[6, 52], [10, 47], [55, 52], [50, 48]]);
setFrame(19);
worm(32, 40, 25, true);
body({ dy: -9, eye: "wide", eyeColor: "blue", arms: [-9, -9], legs: [0, 0, 0, 0] });
rect(8, 49, 49, 15, "worm"); // near lip, in front of the body
rect(8, 49, 1, 15, "wormDark"); rect(56, 49, 1, 15, "wormDark");
rect(8, 48, 49, 1, "wormDark"); rect(9, 56, 47, 1, "wormDark");
for (let x = 11; x < 54; x += 6) { rect(x, 45, 3, 3, "tooth"); px(x + 1, 44, "tooth"); }
sand((x) => 60 + ((x >> 2) % 2));
grains([[3, 46], [2, 38], [59, 45], [61, 37], [5, 30], [57, 30]]);
setFrame(20);
worm(32, 16, 22, false);
dots([[24, 20], [25, 21], [26, 21], [27, 20], [37, 20], [38, 21], [39, 21], [40, 20]], "wormDark");
sand((x) => 60 + ((x >> 2) % 2));
grains([[4, 50], [57, 52], [6, 40], [58, 42]]);
setFrame(21);
worm(32, 41, 20, false);
sand((x) => 60 - Math.max(0, Math.round(4 - Math.abs(Math.abs(x - 32) - 22) / 2)));
grains([[6, 48], [55, 47], [9, 41], [52, 40]]);
setFrame(22);
worm(32, 50, 16, true);
body({ dy: -21, eye: "hurt", eyeColor: "blue", arms: [-6, -6], legs: [6, 5, 5, 6] });
sand((x) => 60 + ((x >> 2) % 2));
grains([[8, 36], [54, 35], [12, 46], [50, 47], [5, 26], [58, 25]]);
setFrame(23);
body({ dy: -2, eye: "happy", eyeColor: "blue" });
[[24, 33, 16], [26, 32, 12], [29, 31, 6]].forEach(([x, y, w]) => rect(x, y - 2, w, 1, "sand")); // sand on its head
rect(30, 28, 4, 1, "sandLight");
sand((x) => 60 + 1.4 * Math.sin((x / 32 - 5 / 6) * TAU));

await save();
