// Draws the Pirate sprite sheet to public/sprites/c27.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, blob, body, setFrame, save } = createSheet("c27", {
  green: "3fae49", greenDark: "26753a", red: "e0313f", yellow: "ffd23f", gold: "f2b632", goldDark: "b57f1c",
  wood: "9a6237", woodDark: "643c1e", iron: "4a5060", ironDark: "2c303c", ironLight: "7b8396",
  sea: "4aa3df", seaDark: "2f77b5", foam: "d8f1fb", sand: "efcf8a", sandDark: "c9a052", smoke: "e4e4ea", smokeDark: "a3a7ba", orange: "ff8a1f",
});

// The one accessory: an eyepatch.
function pirate(o) {
  body(o);
  const { dx = 0, dy = 0 } = o;
  line(16 + dx, 38 + dy, 27 + dx, 36 + dy, "black");
  line(27 + dx, 36 + dy, 31 + dx, 34 + dy, "black");
  rect(20 + dx, 39 + dy, 7, 6, "black");
  rect(21 + dx, 45 + dy, 5, 1, "black");
}

// Parrot with its feet at (x, y). wings: 0 folded, 1 up, 2 down.
function parrot(x, y, wings, beak = false) {
  rect(x - 3, y - 7, 6, 7, "green");
  rect(x - 2, y - 11, 6, 5, "green");
  rect(x - 3, y - 7, 1, 7, "greenDark");
  rect(x - 1, y - 12, 3, 1, "red");
  rect(x + 1, y - 10, 2, 2, "white"); px(x + 2, y - 9, "black");
  rect(x + 4, y - 9, 2, 2, "yellow"); px(x + 4, y - 7 + (beak ? 1 : 0), "yellow");
  dots([[-4, -2], [-5, -1], [-6, 0], [-4, -1], [-5, 0]], "red", x, y);
  if (wings === 0) { rect(x - 2, y - 6, 3, 5, "greenDark"); rect(x - 2, y - 3, 3, 1, "yellow"); }
  if (wings === 1) dots([[-3, -7], [-4, -8], [-5, -9], [-6, -10], [-4, -7], [-5, -8], [-6, -9], [-7, -10], [-7, -11], [-5, -7], [-6, -8]], "greenDark", x, y);
  if (wings === 2) dots([[-4, -5], [-5, -4], [-6, -3], [-7, -2], [-4, -4], [-5, -3], [-6, -2], [-4, -6], [-5, -5]], "greenDark", x, y);
}
const coin = (x, y, thin) => { rect(x, y, thin ? 1 : 3, 3, "gold"); px(x + (thin ? 0 : 1), y + 1, "yellow"); };

// idle: on a tiny island, a parrot hops along its head
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const bob = [-6, -5, -6, -6, -5, -6][i];
  const sway = [-1, 0, 1, 2, 1, 0][i];
  for (let x = 6; x < 59; x++) { // island and waves
    const y = 57 + Math.round(((x - 32) / 27) ** 2 * 5);
    rect(x, y, 1, 64 - y, "sand"); if (x % 7 === 3) px(x, y + 2, "sandDark");
  }
  for (let x = 0; x < 64; x++) {
    const y = 61 + Math.round(1.2 * Math.sin((x / 16 + i / 6) * 2 * Math.PI));
    rect(x, y, 1, 64 - y, "sea"); px(x, y, "foam");
  }
  pirate({ dx: sway, dy: bob, legs: Array(4).fill(-bob), look: [-1, 0, 1, 1, 0, -1][i], arms: [[0, 1, 0, -1, -4, -2][i], [-4, -2, 0, 1, 0, -1][i]], eye: i === 4 ? "blink" : "open" });
  const x = [24, 29, 35, 41, 36, 30][i] + sway;
  parrot(x, 34 + [0, -4, 0, 0, -4, 0][i] + bob, [0, 1, 0, 0, 1, 0][i], i === 3);
  if (i === 3) dots([[50, 22], [52, 21], [50, 25], [53, 25], [50, 28], [52, 29]], "black");
}

// touch: a treasure chest bursts open
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const open = [0, 1, 2, 2, 2, 1][i];
  const jump = [0, 0, -4, -5, -2, 0][i];
  if (open) for (const [x, y] of [[44, 34], [49, 29], [54, 27], [59, 30]]) line(x, y, x + (53 - x) * 0.3, y + 6, "yellow"); // glow
  if (open === 2) { rect(45, 40, 18, 11, "woodDark"); rect(46, 41, 16, 4, "wood"); rect(53, 40, 2, 11, "gold"); }
  if (open === 1) { rect(45, 44, 18, 5, "wood"); rect(45, 44, 18, 1, "woodDark"); rect(53, 44, 2, 5, "gold"); }
  if (open) { blob([[49, 50, 3], [54, 49, 3], [59, 50, 3]], "gold", "goldDark"); dots([[48, 48], [53, 47], [58, 48], [56, 50]], "yellow"); }
  else { rect(45, 46, 18, 6, "wood"); rect(45, 46, 18, 1, "woodDark"); rect(46, 45, 16, 1, "woodDark"); rect(53, 46, 2, 6, "gold"); }
  rect(44, 51, 20, 13, "wood");
  rect(44, 51, 20, 1, "woodDark"); rect(44, 57, 20, 1, "woodDark"); rect(44, 63, 20, 1, "woodDark");
  [44, 53, 63].forEach((x) => rect(x, 51, x === 53 ? 2 : 1, 13, "gold"));
  rect(52, 53, 4, 4, "goldDark"); px(53, 54, "black"); px(54, 54, "black");
  pirate({ dx: -12, dy: jump, look: 1, eye: open === 2 ? "happy" : "open", arms: open === 2 ? [-6, -6] : [0, 0], legs: jump ? [5, 6, 5, 6] : [6, 6, 6, 6] });
  if (i === 2) { coin(46, 36); coin(58, 34, true); coin(52, 31); }
  if (i === 3) { coin(43, 27, true); coin(60, 25); coin(52, 20, true); }
  if (i === 4) { coin(42, 33); coin(61, 31, true); coin(50, 25); }
}

// walk: rowing a boat
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const rock = [0, 1, 1, 0, -1, -1][i];
  rect(7, 12 + rock, 2, 42, "woodDark"); // mast and flag, blown back by the wind
  for (let x = 0; x < 7; x++) rect(x, 13 + rock + Math.round(Math.sin(((x + i) / 3) * Math.PI)), 1, 8, "black");
  rect(2, 15 + rock, 3, 2, "white"); rect(2, 18 + rock, 1, 1, "white"); rect(4, 18 + rock, 1, 1, "white");
  pirate({ dx: 0, dy: -8 + rock, look: 1, eye: i === 5 ? "blink" : "open", arms: [0, null], legs: [0, 0, 0, 0] });
  for (let r = 0; r < 11; r++) rect(3 + r, 49 + r + rock, 59 - r * 2, 1, r === 0 || r === 5 ? "woodDark" : "wood"); // hull
  rect(1, 47 + rock, 5, 2, "woodDark"); rect(58, 46 + rock, 5, 3, "woodDark");
  const tip = [[56, 58], [51, 62], [42, 63], [33, 61], [37, 53], [48, 51]][i]; // oar goes round
  line(44, 41 + rock, tip[0], tip[1], "gold", 2);
  rect(tip[0] - 2, tip[1] - 3, 5, 5, "goldDark");
  rect(42, 39 + rock, 5, 4, "skin");
  for (let x = 0; x < 64; x++) {
    const y = 59 + Math.round(1.4 * Math.sin((x / 16 + i / 6) * 2 * Math.PI));
    rect(x, y, 1, 64 - y, "sea"); px(x, y, "foam");
    if ((x + i * 3) % 9 < 3) px(x, y + 3, "seaDark");
  }
}

// hit: fired out of a cannon, the parrot flies it back down
const cannon = (fuse) => {
  rect(14, 42, 36, 5, "ironLight"); rect(14, 46, 36, 1, "ironDark");
  rect(16, 47, 32, 13, "iron"); rect(16, 47, 2, 13, "ironDark"); rect(43, 48, 2, 10, "ironLight"); rect(16, 51, 32, 2, "gold");
  blob([[18, 59, 4], [45, 59, 4]], "wood", "woodDark");
  rect(18, 59, 1, 1, "gold"); rect(45, 59, 1, 1, "gold");
  if (fuse) { line(48, 54, 48 + fuse, 54 - fuse, "gold"); blob([[49 + fuse, 53 - fuse, 1]], "yellow", "orange"); dots([[52 + fuse, 50 - fuse], [47 + fuse, 49 - fuse]], "orange"); }
};
setFrame(18); pirate({ dy: -12, eye: "wide", arms: [null, null], legs: [0, 0, 0, 0] }); cannon(8);
setFrame(19); pirate({ dy: -7, eye: "blink", arms: [null, null], legs: [0, 0, 0, 0] }); cannon(3);
setFrame(20);
pirate({ dy: -34, eye: "wide", arms: [3, 3], legs: [5, 6, 6, 5] });
blob([[22, 39, 5], [32, 36, 6], [42, 39, 5]], "yellow", "orange");
blob([[10, 42, 5], [54, 42, 5], [6, 49, 3], [58, 49, 3]], "smoke", "smokeDark"); cannon(0);
setFrame(21);
blob([[26, 35, 5], [36, 32, 6], [30, 24, 4], [39, 21, 3]], "smoke", "smokeDark"); cannon(0);
dots([[32, 3], [32, 5], [31, 4], [33, 4], [32, 4]], "yellow");
setFrame(22);
pirate({ dy: -8, eye: "happy", arms: [-9, -9], legs: [6, 5, 6, 5] });
parrot(32, 24, 1, true); line(29, 24, 26, 26, "goldDark"); line(34, 24, 38, 26, "goldDark");
dots([[14, 20], [14, 23], [50, 20], [50, 23]], "smokeDark");
setFrame(23);
pirate({ eye: "happy" });
dots([[30, 50], [31, 50], [31, 51], [41, 52], [42, 52], [20, 52], [21, 53]], "ironDark");
parrot(26, 34, 0);

await save();
