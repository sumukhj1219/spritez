// Draws the Lazybones sprite sheet to public/sprites/c26.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, eyes, block, setFrame, save } = createSheet("c26", {
  net: "3fa7a0", netDark: "2a7772", netLight: "8fdcd2", post: "9a6237", postDark: "6f4424", rope: "e2c48d",
  bag: "7a62c9", bagDark: "54409a", bagLight: "9d88e0", red: "e0313f", cream: "fff1cf", corn: "ffd86b", cornDark: "d9a441",
  cushion: "5b8fd9", cushionDark: "3f6bb0", snail: "e9c46a", snailDark: "b98f35", shell: "c2577a", shellDark: "8d3553", bubble: "bfe9f5",
});

const posts = () => [2, 58].forEach((x) => {
  rect(x, 18, 4, 46, "post");
  rect(x, 18, 1, 46, "postDark");
  dots([[2, 30], [2, 31], [1, 45], [1, 46]], "postDark", x);
});

// Hammock hanging between the posts; its lowest point is at (32 + dx, 54 + dy).
function hammock(dx, dy, front) {
  const top = (x) => 38 + dy + 9 * (1 - ((x - 32 - dx) / 25) ** 2);
  const inside = (x, y) => Math.abs(x - 32 - dx) <= 24 && y >= top(x) && y <= top(x) + 1.5 + 6 * (1 - ((x - 32 - dx) / 25) ** 2);
  if (!front) {
    line(6, 24, 8 + dx, 38 + dy, "rope");
    line(57, 24, 56 + dx, 38 + dy, "rope");
    return;
  }
  shape(inside, "net", "netDark");
  for (let x = 12; x < 54; x += 6) for (let y = 38; y < 60; y++) {
    if (inside(x + dx, y) && inside(x + dx, y - 1) && inside(x + dx, y + 1)) px(x + dx, y, "netLight");
  }
}

function lounging(dx, dy, eye, arm) {
  hammock(dx, dy, false);
  rect(47 + dx, 40 + dy, 7, 3, "shade"); rect(51 + dx, 35 + dy, 3, 6, "shade"); // feet up
  rect(47 + dx, 37 + dy, 4, 3, "skin"); rect(48 + dx, 32 + dy, 3, 6, "skin");
  block(15 + dx, 29 + dy, 32, 22);
  rect(15 + dx, 29 + dy, 14, 1, "shade");
  eyes(eye, 15 + dx, 29 + dy);
  hammock(dx, dy, true);
  rect(13 + dx, 44 + dy, 4, 9 + arm, "skin"); // arm dangles over the side
  rect(13 + dx, 44 + dy, 1, 9 + arm, "shade");
}

// idle: swinging in a hammock
for (let i = 0; i < 6; i++) {
  setFrame(i);
  posts();
  lounging([0, 2, 3, 0, -2, -3][i], [1, 0, 0, 1, 0, 0][i], i === 1 || i === 2 ? "open" : "blink", [0, 1, 2, 1, 0, 0][i]);
}

// touch: tossing popcorn into its mouth from a beanbag
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const squash = [0, 0, 0, 0, 1, 0][i];
  blob([[13, 53, 9], [26, 54, 11], [38, 55, 9], [9, 45, 6]], "bag", "bagDark");
  dots([[7, 41], [6, 42], [5, 43], [5, 44]], "bagLight");
  rect(40, 53, 9, 3, "skin"); rect(40, 58, 9, 3, "shade"); // legs stretched out
  block(9, 32 + squash, 32, 24 - squash);
  rect(9, 32 + squash, 14, 1, "shade");
  eyes(i === 4 || i === 5 ? "happy" : "open", 9, 32 + squash - (i > 0 && i < 4 ? 1 : 0));
  if (i >= 1 && i <= 3) { rect(22, 46, 5, 5, "black"); rect(23, 49, 3, 2, "red"); } // open mouth
  else rect(22, 48, i === 4 ? 5 : 4, 1, "black");
  rect(9, 55, 34, 1, "bagDark");
  blob([[16, 62, 5], [26, 62, 6], [36, 62, 4]], "bag", "bagDark");
  for (let y = 50; y < 64; y++) { // popcorn bucket
    const inset = Math.floor((y - 50) / 5);
    for (let x = 50 + inset; x < 63 - inset; x++) px(x, y, Math.floor((x - 50) / 3) % 2 ? "cream" : "red");
  }
  blob([[52, 48, 2], [56, 47, 2], [60, 48, 2]], "cream", "corn");
  const hand = [[41, 46, 11, 4], [41, 38, 4, 9], [41, 36, 4, 10], [41, 40, 4, 8], [41, 45, 7, 4], [41, 46, 11, 4]][i];
  rect(...hand, "skin");
  const kernel = [null, [43, 33], [39, 18], [27, 32], null, [51, 42]][i];
  if (kernel) blob([[...kernel, 2]], "cream", "cornDark");
  if (i === 2) dots([[43, 28], [42, 24]], "corn");
  if (i === 3) dots([[33, 20], [30, 25]], "corn");
  if (i === 4) dots([[20, 53], [29, 52], [31, 49]], "corn");
}

// walk: asleep on a cushion, towed by a snail
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const inch = [0, 1, 2, 2, 1, 0][i]; // the snail stretches, then pulls
  const breathe = [0, 0, 1, 1, 1, 0][i];
  blob([[5, 59, 4], [36, 59, 4]], "cushion", "cushionDark");
  rect(5, 55, 32, 9, "cushion"); rect(5, 63, 32, 1, "cushionDark"); rect(5, 55, 32, 1, "cushionDark");
  dots([[14, 59], [20, 59], [26, 59]], "cushionDark");
  rect(1, 48, 5, 3, "shade"); rect(1, 52, 5, 3, "shade"); // legs trail behind
  block(5, 38 - breathe, 33, 18 + breathe);
  rect(5, 38 - breathe, 14, 1, "shade");
  eyes("blink", 7, 36 - breathe);
  rect(20, 51, 4, 1, "black");
  rect(29, 52, 9, 4, "skin"); rect(29, 55, 9, 1, "shade"); // arm hangs down
  const r = [1, 1, 2, 3, 3, 0][i]; // sleep bubble grows and pops
  if (r) shape((x, y) => (x - 23) ** 2 + (y - 48 + r) ** 2 <= r * r + 1, "bubble", "white");
  else dots([[20, 42], [26, 42], [19, 46], [27, 46]], "bubble");
  line(40, 58, 46 + inch, 58 + (i === 1 || i === 4 ? 1 : 0), "rope");
  rect(44 + inch, 60, 17 - inch, 4, "snail"); rect(43 + inch, 63, 18 - inch, 1, "snailDark");
  rect(57, 54, 4, 8, "snail"); rect(57, 54, 1, 6, "snailDark");
  line(58, 53, 57, 50, "snailDark"); line(60, 53, 61, 50, "snailDark");
  px(57, 49, "black"); px(61, 49, "black"); px(60, 57, "black");
  shape((x, y) => (x - 50 - inch / 2) ** 2 + (y - 55) ** 2 <= 31, "shell", "shellDark");
  dots([[-2, 0], [-2, -1], [-1, -2], [0, -2], [1, -1], [1, 0], [0, 1], [2, 2]], "shellDark", 50 + Math.floor(inch / 2), 55);
}

// hit: the hammock flips and dumps it on the floor
setFrame(18);
posts();
lounging(0, -4, "wide", 0);
dots([[10, 22], [12, 24], [52, 22], [50, 24], [31, 19], [31, 21]], "red");
setFrame(19); // thrown out
posts();
hammock(0, -10, false); hammock(0, -10, true);
block(16, 4, 32, 22);
[[18, -2], [22, 0], [39, 0], [43, -2]].forEach(([x, y], k) => rect(x, 26, 3, 6 + y, k === 3 ? "skin" : "shade"));
rect(12, 8, 4, 5, "shade"); rect(48, 8, 4, 5, "skin");
eyes("wide", 16, 5);
setFrame(20); // upside down
posts();
hammock(2, -8, false); hammock(2, -8, true);
[[19, 23], [23, 25], [40, 25], [44, 22]].forEach(([x, y], k) => rect(x, y, 3, 9, k === 3 ? "skin" : "shade"));
rect(16, 32, 32, 22, "skin"); rect(16, 32, 1, 22, "shade"); rect(16, 32, 28, 1, "shade");
rect(12, 42, 4, 5, "shade"); rect(48, 42, 4, 5, "skin");
[21, 38].forEach((x) => { rect(x - 1, 41, 5, 7, "shade"); rect(x, 42, 3, 5, "black"); });
setFrame(21); // flat on the floor
posts();
hammock(-2, -9, false); hammock(-2, -9, true);
rect(12, 57, 40, 7, "skin"); rect(12, 57, 1, 7, "shade"); rect(12, 63, 36, 1, "shade");
rect(7, 60, 5, 3, "shade"); rect(52, 60, 5, 3, "skin");
[22, 38].forEach((x) => dots([[0, 58], [1, 59], [2, 60], [1, 61], [0, 62]].map(([a, b]) => [x === 22 ? a : 2 - a, b]), "black", x));
blob([[9, 55, 2]], "cream", "rope"); blob([[54, 55, 2]], "cream", "rope");
dots([[24, 54], [32, 53], [40, 54]], "corn");
setFrame(22); // climbing back in
posts();
hammock(0, 2, false);
block(17, 34, 32, 22);
eyes("blink", 17, 34);
rect(20, 56, 3, 7, "shade"); rect(25, 56, 3, 5, "shade");
hammock(0, 2, true);
rect(13, 42, 5, 4, "skin"); rect(48, 42, 5, 4, "skin");
setFrame(23);
posts();
lounging(-1, 1, "blink", 1);

await save();
