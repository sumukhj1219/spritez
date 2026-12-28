// Draws the Monk sprite sheet to public/sprites/c25.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, body, setFrame, save } = createSheet("c25", {
  bead: "7b3f1d", beadLight: "b5622e", wood: "a8713d", woodDark: "704722", straw: "e2bb62", strawDark: "b88d3b",
  leafA: "e0752d", leafB: "d9a51f", leafC: "b93a2b", bronze: "c99a3a", bronzeDark: "8a6420", bronzeLight: "efcb70",
  water: "5fcde4", brick: "b5483a", brickDark: "84302a", brickLight: "d4695a", dust: "cdbfae",
});

// The one accessory: a loop of prayer beads hanging from the left hand.
function monk(o) {
  body(o);
  const { dx = 0, dy = 0, arms = [0, 0] } = o;
  if (arms[0] === null) return;
  const y = 50 + arms[0] + dy;
  [[13, 0], [11, 2], [11, 4], [12, 6], [14, 6], [15, 4], [15, 2]].forEach(([a, b], k) => {
    rect(a + dx, y + b, 2, 2, k % 2 ? "beadLight" : "bead");
  });
  rect(13 + dx, y + 8, 2, 2, "leafC"); // tassel
}
const leaf = (x, y, c, flip) => dots(flip ? [[0, 0], [1, 0], [1, 1], [2, 1]] : [[1, 0], [2, 0], [0, 1], [1, 1]], c, x, y);

// idle: sweeping leaves
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const sweep = [0, 3, 7, 7, 4, 1][i];
  const bob = [0, 0, 1, 1, 0, 0][i];
  const handX = 40 + Math.floor(sweep / 3);
  monk({ dx: -9, dy: bob, legs: Array(4).fill(6 - bob), arms: [0, null], eye: i === 4 ? "blink" : "open", look: sweep > 5 ? 1 : 0 });
  line(handX + 3, 31, 45 + sweep, 55, "wood", 2); // broom
  shape((x, y) => y >= 55 && y <= 63 && Math.abs(x - 46 - sweep - (y - 55) * 0.2) <= 1.5 + (y - 55) * 0.4, "straw", "strawDark");
  rect(44 + sweep, 55, 5, 1, "leafC");
  rect(39, 44 + bob, handX - 34, 5, "skin"); // arm in front of the broom
  [[52, 61, "leafA"], [55, 59, "leafB"], [57, 61, "leafC"], [54, 62, "leafB"]]
    .forEach(([x, y, c], k) => leaf(x + Math.round(sweep * 0.6), y - (i === 2 ? k % 2 * 3 : 0), c, (i + k) % 2));
  leaf(50 + [0, 2, 1, -1, 0, 2][i], 4 + i * 8, "leafA", i % 2);
  leaf(12 + [0, -2, -1, 1, 2, 0][i], 2 + ((i + 3) % 6) * 5, "leafB", i % 2 === 0);
}

// touch: ringing a temple bell
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const pull = [-3, -6, 4, 2, 0, -1][i]; // the log swings back, then strikes
  const ring = [0, 0, 2, 1, -1, 0][i];
  const struck = i >= 2 && i <= 4;
  rect(42, 17, 22, 3, "leafC"); // beam
  rect(42, 19, 22, 1, "brickDark");
  rect(53 + (ring > 0 ? 1 : 0), 20, 2, 8, "woodDark");
  shape((x, y) => { // bell
    if (y < 28 || y > 50) return false;
    const c = 54 + Math.round((ring * (y - 23)) / 27);
    const half = y < 31 ? 3 + (y - 28) : y < 47 ? 6 : 7;
    return Math.abs(x - c) <= half;
  }, "bronze", "bronzeDark");
  line(50 + ring / 2, 32, 50 + ring, 44, "bronzeLight");
  [34, 41].forEach((y) => line(49 + Math.round(ring / 2), y, 59 + Math.round(ring / 2), y, "bronzeDark"));
  monk({ dx: -12 + (i === 1 ? -2 : i === 2 ? 1 : 0), eye: struck ? "happy" : "focused", arms: [0, null], look: 1, legs: i === 2 ? [6, 5, 6, 6] : [6, 6, 6, 6] });
  rect(28 + pull, 47, 15, 5, "wood"); // striking log
  rect(28 + pull, 51, 15, 1, "woodDark");
  rect(42 + pull, 47, 1, 5, "straw");
  rect(28 + pull, 47, 1, 5, "woodDark");
  rect(32 + pull, 49, 5, 5, "skin");
  rect(32 + pull, 53, 5, 1, "shade");
  if (struck) { // sound rings grow and break up
    const r = [11, 15, 19][i - 2];
    for (let a = 0; a < 360; a += 3) {
      if (a % 60 > 38 - (i - 2) * 8) continue;
      const x = Math.round(54 + r * Math.cos((a * Math.PI) / 180));
      const y = Math.round(40 + r * Math.sin((a * Math.PI) / 180));
      if (x > 42 && x < 64 && y > 20) px(x, y, "bronzeLight");
    }
    if (i < 4) dots([[44, 28], [43, 26], [45, 56], [44, 58], [55, 55], [55, 58]], "bronze");
  }
}

// walk: carrying water on a shoulder pole
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -1, 0, -1, -1][i];
  const bend = [1, 0, -1, 1, 0, -1][i];
  const swing = [0, 1, 1, 0, -1, -1][i];
  const legs = [[6, 4, 6, 4], [7, 5, 7, 5], [6, 7, 6, 7], [4, 6, 4, 6], [5, 7, 5, 7], [7, 6, 7, 6]][i];
  monk({ dy, legs, arms: [null, null], eye: i === 1 ? "blink" : "open", look: 1 });
  for (let x = 4; x <= 59; x++) { // pole bends under the weight
    const y = 32 + dy + Math.round(((x - 31.5) / 27) ** 2 * (1.5 + bend));
    rect(x, y, 1, 2, x % 9 === 0 ? "woodDark" : "wood");
  }
  rect(13, 34 + dy, 3, 9, "skin"); rect(13, 34 + dy, 1, 9, "shade"); // raised arms
  rect(48, 34 + dy, 3, 9, "skin");
  [5, 58].forEach((x, k) => {
    const top = 46 + dy + bend;
    const bx = x - 4 + swing;
    line(x, 35 + dy + bend, bx, top, "straw");
    line(x, 35 + dy + bend, bx + 8, top, "straw");
    for (let r = 0; r < 9; r++) rect(bx + (r > 5 ? 1 : 0), top + r, 9 - (r > 5 ? 2 : 0), 1, r === 2 || r === 6 ? "woodDark" : "wood");
    rect(bx + 1, top, 7, 1, "water");
    if (i % 3 === 1) dots([[2, -2], [6, -3]], "water", bx, top);
    if (i % 3 === 2) dots([[k ? 9 : -1, 1], [k ? 10 : -1, 4]], "water", bx, top);
  });
}

// hit: chopping a stack of bricks
const slab = (x, y, w) => {
  rect(x, y, w, 4, "brick");
  rect(x, y, w, 1, "brickLight");
  rect(x, y + 3, w, 1, "brickDark");
};
const stack = () => [60, 56, 52, 48].forEach((y, k) => slab(44 + (k % 2), y, 18));
setFrame(18);
stack();
monk({ dx: -11, dy: 1, legs: [5, 5, 5, 5], eye: "blink", arms: [0, -2] });
setFrame(19);
stack();
monk({ dx: -9, dy: -10, legs: [5, 6, 5, 6], eye: "focused", arms: [2, null] });
rect(39, 16, 5, 11, "skin"); // arm up high
setFrame(20);
[60, 56, 52, 48].forEach((y, k) => { // stack snaps in the middle
  const gap = 4 - k;
  slab(43 - (k > 1 ? 1 : 0), y + (k > 1 ? 1 : 0), 10 - gap); slab(53 + gap, y, 10 - gap);
});
monk({ dx: -11, dy: 0, eye: "focused", arms: [-3, null] });
rect(37, 45, 15, 5, "skin"); rect(37, 49, 15, 1, "shade");
dots([[50, 41], [50, 39], [54, 42], [56, 40], [46, 42], [44, 40], [58, 44], [60, 43]], "bronzeLight");
rect(53, 51, 1, 12, "bronzeLight");
setFrame(21);
slab(42, 60, 8); slab(56, 60, 7); slab(47, 57, 6);
[[42, 38, 5], [50, 30, 4], [57, 36, 5], [46, 47, 4], [58, 48, 5], [53, 42, 3]].forEach(([x, y, w]) => slab(x, y, w));
monk({ dx: -11, eye: "wide", arms: [-2, 0] });
setFrame(22);
blob([[45, 57, 4], [52, 55, 5], [59, 57, 4]], "dust", "strawDark");
slab(41, 60, 8); slab(51, 60, 6); slab(58, 60, 6); slab(46, 57, 6);
monk({ dx: -11, dy: 1, legs: [5, 5, 5, 5], eye: "happy", arms: [0, 0] });
setFrame(23); // calm again, palms together
slab(43, 61, 6); slab(52, 61, 5); slab(59, 61, 4);
monk({ dx: -11, eye: "blink", arms: [null, null] });
rect(17, 47, 4, 7, "skin"); rect(22, 47, 4, 7, "skin"); rect(21, 47, 1, 7, "shade");
rect(16, 53, 11, 1, "shade"); rect(16, 47, 1, 7, "shade"); rect(26, 47, 1, 7, "shade");

await save();
