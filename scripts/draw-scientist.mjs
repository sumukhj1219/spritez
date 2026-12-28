// Draws the Scientist sprite sheet to public/sprites/c34.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, sparkle, body, mini, setFrame, save } = createSheet("c34", {
  glass: "cfe8f2", glassDark: "7fa3b8", goo: "7be04a", gooDark: "3f9a2a", gooLight: "c8ff9a",
});
const flask = (x, y, level, c, dark) => { // conical, x is the centre and y the bottom
  for (let r = 0; r < 14; r++) { const h = r < 5 ? 2 : 2 + (r - 4); rect(x - h, y - 14 + r, h * 2 + 1, 1, r >= 14 - level ? c : "glass"); px(x - h, y - 14 + r, "glassDark"); px(x + h, y - 14 + r, "glassDark"); }
  rect(x - 3, y - 15, 7, 1, "glassDark"); rect(x - 11, y, 23, 1, dark);
};

// idle: a flask bubbles over a burner
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const c = ["goo", "goo", "blue", "blue", "pink", "pink"][i];
  const d = { goo: "gooDark", blue: "blueDark", pink: "redDark" }[c];
  body({ dx: -13, dy: i % 3 === 1 ? 1 : 0, legs: Array(4).fill(i % 3 === 1 ? 5 : 6), look: 1, eye: i === 2 ? "wide" : i === 5 ? "blink" : "open", arms: [[0, 0, -5, -5, 0, 0][i], [0, -1, -2, -2, -1, 0][i]] });
  flask(51, 53, 7 + (i % 2), c, d);
  rect(43, 54, 17, 2, "steelDark"); rect(43, 56, 2, 8, "steelDark"); rect(58, 56, 2, 8, "steelDark");
  shape((x, y) => y >= 56 && y < 61 && Math.abs(x - 51 - (i % 2)) <= (y - 55) * 0.7, "yellow", "orange"); rect(48, 61, 7, 3, "iron");
  [[50, 0], [53, 2], [49, 4]].forEach(([x, s]) => { const t = (i + s) % 6; const y = 36 - t * 5; if (y > 3) blob([[x + (t % 2) * 2, y, t < 3 ? 1 : 2]], c, d); });
  dots([[48, 49], [53, 50], [50, 47]], "white", 0, i % 2);
}
// touch: a potion makes it shrink and grow
const scaled = (w, h, eye) => { // any size, centred on x=26, feet on the ground
  const x = 26 - Math.floor(w / 2), leg = Math.max(2, Math.round(h / 4)), top = 64 - h - leg, k = w / 32;
  [0.06, 0.2, 0.72, 0.86].forEach((o, n) => rect(x + Math.round(w * o), 64 - leg, Math.max(1, Math.round(3 * k)), leg, n === 3 ? "skin" : "shade"));
  rect(x, top, w, h, "skin"); rect(x, top, 1, h, "shade"); rect(x, 63 - leg, w - 2, 1, "shade");
  const a = Math.max(2, Math.round(4 * k)); rect(x - a, top + Math.round(h / 2), a, a, "shade"); rect(x + w, top + Math.round(h / 2), a, a, "skin");
  [0.19, 0.72].forEach((o) => { const ex = x + Math.round(w * o), ey = top + Math.round(h * 0.29), ew = Math.max(2, Math.round(3 * k)); if (eye === "happy") dots([[0, 1], [1, 0], [2, 1]], "black", ex, ey); else rect(ex, ey, ew, Math.max(2, Math.round(5 * k)), "black"); });
};
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const [w, h] = [[32, 24], [22, 16], [12, 9], [22, 18], [38, 34], [42, 40]][i];
  scaled(w, h, i === 2 ? "happy" : "open");
  flask(56, 63, [9, 7, 5, 5, 3, 9][i] > 9 ? 9 : [9, 7, 5, 5, 3, 9][i], i < 3 ? "purple" : "goo", i < 3 ? "purpleDark" : "gooDark");
  if (i === 1 || i === 2) [[26, 28], [12, 40], [40, 40], [18, 32], [34, 32]].forEach(([x, y]) => sparkle(x, y, "purple"));
  if (i === 3 || i === 4) [[4, 20], [48, 24], [3, 44], [48, 12]].forEach(([x, y]) => sparkle(x, y, "gooDark"));
}
// walk: strutting on mechanical legs
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const dy = [0, -1, -2, 0, -1, -2][i];
  const f = [[-7, 0], [-3, 0], [3, -2], [8, 0], [4, 0], [-2, -2]][i], b = [[8, 0], [4, 0], [-2, -2], [-7, 0], [-3, 0], [3, -2]][i];
  [[42, b, "steelDark"], [22, f, "steel"]].forEach(([x, [o, l], c]) => { line(x, 42 + dy, x + 4 + o / 2, 51 + dy, c, 3); line(x + 4 + o / 2, 51 + dy, x + o, 60 + l, c, 3); rect(x + o - 3, 61 + l, 10, 3, "iron"); rect(x + 4 + Math.round(o / 2), 50 + dy, 4, 4, "gold"); });
  body({ dy: -25 + dy, look: 1, arms: [[-2, -3, -4, -2, -1, 0][i], null], legs: [0, 0, 0, 0], eye: i === 4 ? "happy" : "open" });
  rect(12, 30 + dy, 40, 13, "iron"); rect(12, 30 + dy, 40, 2, "steelDark"); rect(12, 42 + dy, 40, 1, "ironDark");
  rect(17, 34 + dy, 12, 6, "ironDark"); line(18 + i, 38 + dy, 21 + i, 35 + dy, "goo"); [33, 38, 43].forEach((x, k) => rect(x, 35 + dy, 3, 3, (i + k) % 3 ? "redDark" : "yellow"));
  line(49, 30 + dy, 53, 22 + dy, "steelDark"); blob([[53, 21 + dy, 1]], "red", "redDark"); rect(46, 24 + dy, 6, 4, "skin");
}
// hit: splits into four tiny copies
setFrame(18); body({ eye: "wide", arms: [-3, -3] }); [[8, 20], [54, 18], [32, 26], [6, 56], [57, 56]].forEach(([x, y]) => sparkle(x, y, "gooDark")); for (let y = 34; y < 58; y += 2) px(32, y, "gooDark");
setFrame(19); [[4, 0], [36, 1]].forEach(([x], k) => { rect(x, 40, 22, 18, "skin"); rect(x, 40, 1, 18, "shade"); rect(x, 57, 20, 1, "shade"); [2, 6, 13, 17].forEach((o, n) => rect(x + o, 58, 3, 6, n === 3 ? "skin" : "shade")); [4, 14].forEach((o) => { rect(x + o - 1, 43, 5, 8, "shade"); rect(x + o, 44, 3, 6, "black"); }); rect(x - 2 + k * 23, 48, 3, 4, "skin"); });
rect(31, 34, 2, 28, "goo"); sparkle(32, 30, "gooDark");
setFrame(20); mini(3, 63, "open", 0); mini(48, 63, "open", 1); mini(17, 48, "open", 0); mini(34, 46, "open", 1); [[32, 28], [10, 40], [54, 38]].forEach(([x, y]) => sparkle(x, y, "gooDark"));
setFrame(21); mini(9, 58, "happy", 1); mini(44, 56, "happy", 0); mini(26, 63, "happy", 1); mini(26, 34, "happy", 0); 
setFrame(22); mini(25, 63, "open", 0); mini(25, 50, "open", 1); mini(26, 37, "open", 0); mini(24, 24, "happy", 1); line(16, 30, 12, 34, "smokeDark"); line(46, 46, 50, 50, "smokeDark");
setFrame(23); body({ dx: -6, eye: "happy" }); mini(48, 63, "happy", 0);
await save();
