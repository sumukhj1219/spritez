// Draws the Camper sprite sheet to public/sprites/c29.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, body, setFrame, save } = createSheet("c29", {
  wood: "8a5630", woodDark: "5a3519", red: "f0452b", orange: "ff8f1f", yellow: "ffe04a", cream: "fff6e0", toast: "d9a25c",
  glass: "8ccfe0", glow: "e8ff5a", glowDark: "a8c92b", lid: "9aa2b1", lidDark: "646c7c",
  pack: "3f7d54", packDark: "27543a", strap: "d9a441", roll: "4d79c7", rollDark: "33548f", pot: "6b7386",
  tent: "f2a33a", tentDark: "b8711c", tentIn: "5d3a16", night: "26324f",
});

// idle: roasting a marshmallow
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const bob = [0, 0, 1, 1, 0, 0][i];
  body({ dx: -12, dy: bob, legs: Array(4).fill(6 - bob), arms: [0, [0, 0, -1, -1, 0, 0][i]], look: 1, eye: i === 3 ? "blink" : i === 5 ? "happy" : "open" });
  const flicker = [0, 2, -1, 1, 3, 0][i];
  shape((x, y) => y >= 46 - flicker && y < 60 && Math.abs(x - 54 - Math.sin((y + i * 2) / 2.5) * 1.2) <= (y - 45 + flicker) * 0.42, "orange", "red");
  shape((x, y) => y >= 52 - flicker / 2 && y < 60 && Math.abs(x - 54 - Math.sin((y - i * 2) / 2) * 0.8) <= (y - 50) * 0.36, "yellow");
  line(46, 62, 61, 58, "wood", 1, 2); line(47, 58, 62, 62, "woodDark", 1, 2);
  const [mx, my] = [[53, 38], [53, 37], [54, 38], [54, 37], [53, 37], [52, 38]][i];
  line(39, 47 + bob, mx + 2, my + 2, "woodDark");
  rect(mx, my, 5, 5, "cream"); rect(mx, my + 3, 5, 2, "toast"); px(mx + (i % 5), my + 2, "toast");
  [[50, 0], [57, 2], [60, 4]].forEach(([x, s]) => { const t = (i + s) % 6; if (t < 5) px(x + (t % 2), 34 - t * 5, t < 3 ? "orange" : "red"); });
}

// touch: catching fireflies in a jar
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const dy = [0, -1, -3, -2, -1, 0][i];
  const y0 = 32 + dy;
  body({ dx: -12, dy, legs: dy < -1 ? [5, 6, 5, 6] : [6, 6, 6, 6].map((l) => l - dy), arms: [[0, -3, -6, -5, -3, 0][i], -3], look: 1, eye: i === 0 || i === 5 ? "open" : "happy" });
  rect(42, y0 + 3, 16, 19, "glass"); rect(43, y0 + 4, 14, 17, "night");
  rect(44, y0, 12, 3, "lid"); rect(44, y0 + 2, 12, 1, "lidDark");
  rect(54, y0 + 6, 1, 9, "glass");
  rect(39, y0 + 13, 5, 4, "skin");
  [[45, 7], [51, 9], [47, 15], [53, 17]].forEach(([x, y], k) => {
    const wobble = [0, 1, 1, 0, -1, -1][(i + k * 2) % 6];
    const lit = (i + k) % 3 !== 0;
    if (lit) blob([[x + wobble, y0 + y, 1]], "glow", "glowDark"); else px(x + wobble, y0 + y, "glowDark");
  });
  [[8, 16, 0], [28, 9, 2], [47, 14, 4], [60, 24, 1]].forEach(([x, y, s]) => { // loose ones circle
    const a = ((i + s) / 6) * 2 * Math.PI;
    const fx = Math.round(x + 3 * Math.cos(a)), fy = Math.round(y + 3 * Math.sin(a));
    if ((i + s) % 3) blob([[fx, fy, 1]], "glow", "glowDark"); else rect(fx, fy, 2, 1, "glowDark");
  });
}

// walk: hiking with an enormous backpack
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -1, 0, -1, -1][i];
  const sag = [1, 0, 0, 1, 0, 0][i];
  const legs = [[6, 4, 6, 4], [7, 5, 7, 5], [6, 7, 6, 7], [4, 6, 4, 6], [5, 7, 5, 7], [7, 6, 7, 6]][i];
  const y = dy + sag;
  body({ dx: 7, dy, legs, arms: [null, [-2, -1, 0, -2, -1, 0][i]], look: 1, eye: i === 3 ? "blink" : "open" });
  shape((a, b) => a >= 2 && a <= 22 && b >= 20 + y && b <= 54 + y && !((a < 4 || a > 20) && (b < 22 + y || b > 52 + y)), "pack", "packDark");
  rect(5, 38 + y, 14, 12, "packDark"); rect(6, 39 + y, 12, 10, "pack"); rect(5, 41 + y, 14, 1, "strap"); rect(11, 40 + y, 2, 4, "strap");
  rect(3, 28 + y, 19, 1, "strap");
  blob([[4, 15 + y, 4], [20, 15 + y, 4]], "roll", "rollDark"); rect(4, 11 + y, 17, 9, "roll"); rect(4, 11 + y, 17, 1, "rollDark"); rect(4, 19 + y, 17, 1, "rollDark");
  rect(8, 11 + y, 2, 9, "strap"); rect(16, 11 + y, 2, 9, "strap");
  line(23, 36 + y, 27, 48 + dy, "strap", 2); // strap across the shoulder
  const swing = [0, 1, 1, 0, -1, -1][i]; // dangling pot
  line(2, 48 + y, 3 + swing, 54 + y, "lidDark"); rect(1 + swing, 54 + y, 6, 5, "pot"); rect(1 + swing, 54 + y, 6, 1, "lid");
  const tip = [61, 60, 59, 58, 59, 60][i]; // walking stick
  line(60, 32 + dy, tip, 63, "wood", 2); rect(58, [44, 45, 46, 44, 45, 46][i] + dy, 4, 4, "skin");
}

// hit: the tent collapses on top of it
const cloth = (height, bumps = 0) => {
  const top = (x) => 63 - height * Math.sqrt(Math.max(0, 1 - ((x - 31.5) / 31) ** 2)) - bumps * Math.sin(x / 3);
  shape((x, y) => y >= top(x) && y < 64, "tent", "tentDark");
};
const tent = (lean) => {
  shape((x, y) => y >= 10 && y < 64 && Math.abs(x - 31.5 - (lean * (63 - y)) / 53) <= 1 + (y - 10) * 0.56, "tent", "tentDark");
  shape((x, y) => y >= 24 && y < 64 && Math.abs(x - 31.5 - (lean * (63 - y)) / 53) <= (y - 24) * 0.75 && Math.abs(x - 31.5) <= 21, "tentIn");
  rect(31 + lean, 6, 2, 5, "woodDark");
};
setFrame(18); tent(0); body({ dy: 0, eye: "wide", arms: [null, null] }); dots([[4, 20], [5, 21], [6, 22], [59, 20], [58, 21], [57, 22]], "red");
setFrame(19); tent(-9); body({ eye: "wide", arms: [-4, -4] }); [[42, 14], [47, 20], [50, 27]].forEach(([x, y]) => rect(x, y, 10, 1, "lid"));
setFrame(20); cloth(30); [[18, 40, 27, 36], [36, 35, 46, 41], [10, 54, 16, 47], [48, 48, 54, 55]].forEach(([a, b, c, d]) => line(a, b, c, d, "tentDark")); line(4, 30, 12, 42, "woodDark", 2);
rect(8, 60, 3, 2, "lid");
setFrame(21); cloth(26, 2); blob([[22, 38, 6], [43, 42, 5]], "tent", "tentDark"); rect(17, 41, 12, 5, "tent"); rect(38, 44, 11, 5, "tent"); [[28, 46, 34, 42], [12, 54, 18, 49], [48, 50, 54, 56]].forEach(([a, b, c, d]) => line(a, b, c, d, "tentDark"));
dots([[8, 34], [10, 32], [54, 34], [52, 32]], "lidDark");
setFrame(22); body({ dy: 2, eye: "open", arms: [null, null], legs: [0, 0, 0, 0] });
shape((x, y) => y >= 50 - 4 * Math.sin((x / 63) * Math.PI) + Math.sin(x / 2) && y < 64 && x > 1 && x < 62, "tent", "tentDark"); [[14, 56, 20, 52], [40, 53, 48, 58]].forEach(([a, b, c, d]) => line(a, b, c, d, "tentDark"));
setFrame(23); body({ dx: -8, eye: "happy", arms: [-2, -2] }); shape((x, y) => y >= 60 - Math.sin(x / 4) && y < 64 && x > 0 && x < 60, "tent", "tentDark"); rect(14, 32, 12, 3, "tent"); rect(12, 34, 6, 3, "tent"); rect(14, 35, 12, 1, "tentDark");

await save();
