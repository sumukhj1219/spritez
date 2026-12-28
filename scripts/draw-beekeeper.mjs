// Draws the Beekeeper sprite sheet to public/sprites/c41.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, ellipse, body, setFrame, save } = createSheet("c41", { honey: "ffb21f", honeyDark: "c97a0c", honeyLight: "ffdc7a", pot: "c9743d", potDark: "87431c", wing: "dff3fb", wingDark: "8fb9cc", sore: "f0504a", soreDark: "b52b2b", tape: "f3dcae" });
const bee = (x, y, f, left = false) => { const s = left ? -1 : 1; ellipse(x, y, 4, 3, "yellow", "goldDark"); [-1, 2].forEach((o) => rect(x - s * o, y - 2, 1, 5, "black")); px(x + s * 3, y - 1, "black"); px(x - s * 5, y, "black"); if (f % 2) { rect(x - 2, y - 6, 3, 3, "wing"); dots([[-3, -5], [-2, -7], [-1, -7], [0, -7], [1, -5]], "wingDark", x, y); } else { rect(x - 4, y - 5, 4, 2, "wing"); dots([[-5, -5], [-4, -6], [-3, -6], [-2, -6], [0, -4]], "wingDark", x, y); } };

// idle: dipping into a honey pot
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const lift = [0, 5, 11, 13, 9, 3][i];
  blob([[47, 56, 7], [55, 56, 7]], "pot", "potDark"); rect(43, 48, 17, 4, "honeyDark"); rect(43, 48, 17, 2, "honey"); rect(42, 51, 19, 2, "potDark"); rect(46, 55, 10, 5, "cream"); rect(48, 57, 6, 1, "honeyDark"); rect(45, 52, 3, 3 + (i % 3), "honey");
  body({ dx: -13, dy: i === 3 ? -1 : 0, legs: Array(4).fill(i === 3 ? 7 : 6), look: 1, eye: i === 3 ? "happy" : i === 5 ? "blink" : "open", arms: [[0, 0, -2, -3, -1, 0][i], null] });
  const y = 46 - lift;
  line(37, 44 - lift / 2, 52, y - 4, "wood", 2); rect(35, 44 - Math.floor(lift / 2), 4, 5, "skin");
  if (lift) { rect(49, y - 3, 6, 6, "honey"); rect(49, y - 1, 6, 1, "honeyDark"); rect(49, y + 1, 6, 1, "honeyDark"); rect(51, y + 3, 2, Math.max(0, 47 - y - 3), "honey"); px(51, y + 4, "honeyLight"); }
  bee(10 + [0, 6, 13, 20, 13, 6][i], 20 + [0, -4, -3, 1, 4, 3][i], i, i > 2);
}
// touch: a ring of dancing bees
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const spots = [0, 1, 2, 3, 4, 5].map((k) => { const a = ((k + i) / 6) * 2 * Math.PI + i * 0.17; return [Math.round(32 + 26 * Math.cos(a)), Math.round(18 + 10 * Math.sin(a)), Math.sin(a), k]; });
  spots.filter((s) => s[2] < 0).forEach(([x, y, , k]) => bee(x, y, i + k, false));
  body({ dx: [-1, 0, 1, 1, 0, -1][i], dy: [0, -2, -3, 0, -2, -3][i], legs: [[6, 6, 6, 6], [5, 6, 6, 5], [6, 4, 4, 6]][i % 3], eye: i % 3 === 0 ? "open" : "happy", arms: i % 3 === 0 ? [-2, -2] : [-7, -7] });
  spots.filter((s) => s[2] >= 0).forEach(([x, y, , k]) => bee(x, y, i + k, true));
}
// walk: lifted along by a team of bees
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -3, -4, -3, -1][i], sway = [0, 1, 1, 0, -1, -1][i];
  const team = [[10, 14], [21, 8], [33, 13], [44, 7], [55, 13]].map(([x, y], k) => [x, y + [0, 1, 1, 0, -1, -1][(i + k * 2) % 6] + Math.round(dy / 2)]);
  team.forEach(([x, y], k) => line(x, y + 3, 18 + k * 7 + sway, 31 + dy, "smokeDark"));
  body({ dx: sway, dy: -3 + dy, look: 1, arms: [[2, 1, 0, 1, 2, 2][i], [1, 2, 2, 2, 1, 0][i]], legs: [[5, 6, 5, 6], [6, 6, 5, 5], [6, 5, 6, 5], [5, 5, 6, 6], [5, 6, 6, 5], [6, 5, 5, 6]][i], eye: i === 3 ? "happy" : i === 5 ? "blink" : "open" });
  team.forEach(([x, y], k) => bee(x, y, i + k));
  dots([[14, 62], [18, 63], [46, 62], [50, 63]], "smokeDark", -i * 2);
}
// hit: stung, and its nose swells up
const nose = (r, dx = 0) => { ellipse(32 + dx, 46, r, r * 0.85, "sore", "soreDark"); rect(32 + dx - Math.floor(r / 2), 46 - Math.floor(r / 2), 2, 2, "white"); };
setFrame(18); body({ dx: -5, eye: "wide", look: 0 }); bee(50, 46, 1, true); [[57, 44], [58, 47], [60, 45]].forEach(([x, y]) => rect(x, y, 4, 1, "smokeDark"));
setFrame(19); body({ dx: -7, dy: -7, eye: "hurt", arms: [-7, -7], legs: [5, 6, 6, 5] }); ellipse(25, 39, 2.5, 2.5, "sore", "soreDark"); bee(47, 30, 0); [[14, 24, 10, 20], [36, 24, 40, 20], [25, 22, 25, 17]].forEach((l) => line(...l, "red"));
setFrame(20); body({ dx: -4, eye: "wide", arms: [0, 0] }); nose(6, -4); bee(53, 18, 1);
setFrame(21); body({ dx: -2, eye: "wide", arms: [2, 2] }); nose(11, -2); [[14, 36], [46, 36], [12, 54], [48, 54]].forEach(([x, y]) => rect(x, y, 2, 2, "red")); 
setFrame(22); body({ dx: -4, eye: "blink", arms: [-3, -3] }); nose(8, -4); dots([[18, 48], [18, 50], [18, 52], [39, 48], [39, 50]], "blue");
setFrame(23); body({ dx: -10, eye: "happy" }); nose(4, -10); line(18, 48, 25, 43, "tape", 2, 2); line(18, 43, 25, 48, "tape", 2, 2);
await save();
