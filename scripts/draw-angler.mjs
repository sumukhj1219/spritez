// Draws the Angler sprite sheet to public/sprites/c32.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, ellipse, water, body, setFrame, save } = createSheet("c32", {
  fish: "ff9a3d", fishDark: "c9641a", octo: "b05fc9", octoDark: "7a3a94", octoLight: "e3a6f0", ink: "23253a", shell: "5d9e57", shellDark: "356b3c", turtle: "a5cf6b", turtleDark: "6f9a43",
});
const fish = (x, y, up) => {
  ellipse(x, y, 5, 3, "fish", "fishDark");
  const t = up ? 1 : -1;
  dots([[-5, 0], [-6, -1], [-6, 0], [-6, 1], [-7, -2], [-7, 2], [-7, -1], [-7, 1]], "fishDark", x, y + (up ? 1 : 0));
  rect(x + 2, y - 1, 1, 1, "black"); px(x, y - 3 * t, "fishDark");
};
const dock = () => { rect(0, 54, 42, 3, "wood"); rect(0, 56, 42, 1, "woodDark"); [4, 20, 36].forEach((x) => rect(x, 57, 3, 7, "woodDark")); for (let x = 8; x < 42; x += 9) px(x, 55, "woodDark"); };

// idle: sitting on a dock, legs dangling, fishing
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const bob = [0, 0, 1, 2, 1, 0][i];
  dock();
  body({ dx: -8, dy: -4, look: 1, arms: [2, [-1, -1, 0, 1, 0, -1][i]], eye: i === 4 ? "blink" : "open", legs: [[6, 5, 6, 5], [6, 6, 5, 5], [5, 6, 5, 6], [5, 6, 6, 6], [6, 5, 6, 6], [6, 5, 5, 6]][i] });
  line(42, 44 + bob / 2, 57, 24 + bob, "woodDark", 1, 2);
  line(57, 24 + bob, 57, 54 + bob, "steel");
  water(i, 58);
  rect(56, 54 + bob, 3, 2, "red"); rect(56, 56 + bob, 3, 2, "white");
  const x = 64 - i * 4; ellipse(x - 6, 62, 4, 1.5, "seaDark");
  if (i === 3) dots([[53, 58], [61, 58], [52, 57], [62, 57]], "foam");
}
// touch: a fish leaps on the line
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const [fx, fy] = [[57, 56], [55, 42], [52, 26], [54, 18], [57, 32], [58, 50]][i];
  const lean = [0, -1, -3, -3, -2, 0][i];
  dock();
  body({ dx: -12 + lean / 3, dy: -10 + (i === 2 || i === 3 ? -3 : 0), eye: i === 0 ? "wide" : i < 4 ? "happy" : "open", arms: [[0, -3, -8, -8, -4, 0][i], -5], look: 1 });
  const tip = [[54, 30], [51, 22], [46, 12], [46, 8], [50, 16], [54, 26]][i];
  line(38, 36, ...tip, "woodDark", 1, 2); line(...tip, fx, fy - 2, "steel");
  fish(fx, fy, i < 3);
  water(i, 58);
  if (i === 0 || i === 5) dots([[50, 54], [48, 51], [62, 54], [63, 50], [52, 50]], "foam");
  else dots([[fx - 6, fy + 6], [fx + 3, fy + 7], [fx - 2, fy + 9]], "foam");
}
// walk: riding a turtle
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -1, 0, -1, -1][i];
  const paddle = [0, 2, 3, 2, 0, -1][i];
  body({ dx: -3, dy: -17 + dy, look: 1, arms: [[-2, -4, -3, -2, 0, 0][i], [0, 0, -2, -4, -3, -2][i]], eye: i === 2 ? "happy" : "open", legs: [5, 5, 5, 5] });
  rect(50, 47 + dy, 8, 6, "turtle"); ellipse(57, 46 + dy, 5, 4.5, "turtle", "turtleDark"); rect(58, 44 + dy, 2, 3, "black"); rect(59, 49 + dy, 3, 1, "turtleDark");
  [[12, paddle], [24, -paddle], [36, paddle], [46, -paddle]].forEach(([x, p]) => { rect(x + p, 57 + dy, 6, 7 - dy, "turtle"); rect(x + p, 62, 7, 2, "turtleDark"); });
  shape((x, y) => y <= 58 + dy && ((x - 29) / 25) ** 2 + ((y - 58 - dy) / 17) ** 2 <= 1, "shell", "shellDark");
  [18, 29, 40].forEach((x) => { line(x - 4, 50 + dy, x, 46 + dy, "shellDark"); line(x, 46 + dy, x + 4, 50 + dy, "shellDark"); line(x - 4, 50 + dy, x, 54 + dy, "shellDark"); line(x, 54 + dy, x + 4, 50 + dy, "shellDark"); });
  rect(2, 56 + dy, 4, 2, "turtleDark");
}
// hit: an octopus squirts it with ink
const octopus = (y, eye) => {
  ellipse(52, y, 10, 9, "octo", "octoDark");
  for (let k = 0; k < 4; k++) { line(44 + k * 5, y + 6, 42 + k * 5 + (k % 2 ? 2 : -1), y + 16, "octo", 3); px(44 + k * 5, y + 12, "octoLight"); }
  [48, 54].forEach((x) => (eye ? (rect(x, y - 2, 3, 4, "white"), rect(x, y, 2, 2, "black")) : dots([[x, y], [x + 1, y - 1], [x + 2, y]], "black")));
  rect(46, y + 4, 3, 3, "octoDark");
};
const inked = (dx, blink) => {
  body({ dx, fill: "ink", edge: "black" });
  [22, 39].forEach((x) => (blink ? rect(x + dx - 1, 44, 5, 2, "white") : (rect(x + dx - 1, 39, 5, 7, "white"), rect(x + dx + 1, 41, 2, 4, "black"))));
};
setFrame(18); body({ dx: -12, eye: "wide", look: 1 }); octopus(54, true); water(0, 60);
setFrame(19); body({ dx: -12, eye: "wide", arms: [-5, -5] }); octopus(38, true); blob([[38, 43, 4], [32, 44, 5], [25, 42, 4]], "ink", "black"); dots([[18, 36], [16, 50], [30, 52], [36, 36]], "ink"); water(1, 60);
setFrame(20); inked(-13, true); octopus(38, false); blob([[1, 36, 2], [42, 32, 1], [14, 26, 2], [32, 27, 1]], "ink", "black"); water(2, 60);
setFrame(21); inked(-12, false); octopus(46, false); water(3, 60); rect(12, 60, 3, 2, "ink"); rect(30, 60, 5, 2, "ink");
setFrame(22); body({ dx: -12, eye: "hurt", arms: [-4, -4] }); rect(4, 34, 32, 4, "ink"); [4, 11, 19, 27, 32].forEach((x, k) => rect(x, 38, 4, 2 + (k % 3) * 2, "ink")); blob([[2, 28, 2], [42, 28, 2], [20, 24, 2], [44, 44, 1]], "ink", "black"); water(4, 60);
setFrame(23); body({ dx: -12, dy: -2, eye: "happy" }); rect(8, 50, 3, 3, "ink"); rect(29, 34, 4, 3, "ink"); rect(21, 51, 2, 2, "ink"); water(5, 60);
await save();
