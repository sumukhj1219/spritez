// Draws the Bookworm sprite sheet to public/sprites/c45.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, line, sparkle, body, mini, setFrame, save } = createSheet("c45", { page: "fdf6e3", pageDark: "cbbd9b", cover: "2f7d8c", coverDark: "1c515c", shelf: "7a4a2a", shelfDark: "4c2c17", ink: "8b8170" });
const COLORS = ["red", "blue", "gold", "green", "purple", "pink", "orange"];
const openBook = (cx, y, w, h, turn) => { // turn: -1 none, 0..1 page in the air
  rect(cx - w - 1, y + 1, w * 2 + 3, h + 1, "coverDark");
  for (let k = 0; k <= w; k++) { const d = Math.round(Math.sin((k / w) * Math.PI) * -2); [cx - k, cx + k].forEach((x) => { rect(x, y + d, 1, h - d, "page"); px(x, y + d, "pageDark"); }); }
  rect(cx, y, 1, h, "pageDark");
  for (let r = 3; r < h - 1; r += 2) { rect(cx - w + 2, y + r, w - 4, 1, "ink"); rect(cx + 3, y + r, w - 5 - (r % 4), 1, "ink"); }
  if (turn >= 0) { const tx = cx + Math.round(Math.cos(turn * Math.PI) * w * 0.9); line(cx, y, tx, y - 6, "page", 1, h - 2); line(cx, y - 1, tx, y - 7, "pageDark"); }
};

// idle: reading a book
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const bob = i === 2 || i === 3 ? 1 : 0;
  body({ dy: -2 + bob, legs: Array(4).fill(8 - bob), look: [-2, -1, 1, 2, 0, -1][i], arms: [2, 2], eye: i === 4 ? "blink" : "open" });
  openBook(32, 50 + bob, 15, 10, [-1, -1, -1, 0.15, 0.5, 0.85][i]);
  rect(14, 53 + bob, 4, 4, "skin"); rect(47, 53 + bob, 4, 4, "skin");
}
// touch: a castle pops up out of the book
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const h = [0, 8, 20, 24, 20, 8][i];
  body({ dx: -14, dy: i === 3 ? -3 : 0, legs: i === 3 ? [5, 6, 5, 6] : [6, 6, 6, 6], look: 1, arms: [[0, 0, -5, -8, -5, 0][i], [0, -1, -3, -6, -3, -1][i]], eye: i === 1 ? "wide" : i > 1 && i < 5 ? "happy" : "open" });
  if (h) {
    const y = 58 - h;
    rect(44, y + 6, 17, h - 6 > 0 ? h - 6 : 0, "steel"); [44, 49, 54, 59].forEach((x) => rect(x, y + 4, 2, 2, "steel")); rect(41, y, 5, h, "steelDark"); rect(58, y, 5, h, "steelDark");
    if (h > 10) { [43, 60].forEach((x) => { for (let r = 0; r < 5; r++) rect(x - Math.floor(r / 2) - 0, y - 5 + r, 1 + Math.floor(r / 2) * 2, 1, "red"); }); rect(43, y + 4, 1, 3, "ironDark"); rect(60, y + 4, 1, 3, "ironDark"); rect(50, 51, 5, 7, "woodDark"); line(52, y + 4, 52, y - 4, "iron"); rect(53, y - 4 + (i % 2), 5, 3, i % 2 ? "purple" : "pink"); }
    if (i === 3) [[40, 24], [52, 20], [62, 25]].forEach(([x, y2]) => sparkle(x, y2));
  }
  openBook(52, 58, 10, 5, -1);
}
// walk: rolling along a library shelf on a ladder
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const off = Math.round((i * 21) / 6), dy = [0, -1, 0, 0, -1, 0][i];
  [1, 32].forEach((top, r) => { for (let x = 0; x < 64; x++) { const u = (x + off + r * 4) % 21, k = Math.floor(u / 3); const h = [20, 23, 18, 22, 24, 19, 21][k]; rect(x, top + 25 - h, 1, h, COLORS[(k + r * 2) % 7]); if (u % 3 === 0) rect(x, top + 25 - h, 1, h, "shelfDark"); else if (h > 20) px(x, top + 30 - h, "cream"); } rect(0, top + 25, 64, 4, "shelf"); rect(0, top + 28, 64, 1, "shelfDark"); });
  rect(0, 61, 64, 3, "shelf");
  rect(44, 0, 3, 60, "wood"); rect(56, 0, 3, 60, "wood"); rect(46, 0, 1, 60, "woodDark"); rect(58, 0, 1, 60, "woodDark"); for (let y = 6; y < 60; y += 9) rect(47, y, 9, 2, "wood");
  [45, 57].forEach((x) => { rect(x - 1, 59, 4, 4, "ironDark"); px(x + (i % 2), 60 + (i % 3 ? 1 : 0), "steel"); });
  body({ dx: -7, dy: -9 + dy, look: 1, arms: [[-4, -6, -7, -6, -4, -3][i], null], legs: [[6, 6, 6, 6], [5, 6, 6, 6], [4, 5, 6, 6], [4, 5, 6, 6], [5, 6, 6, 6], [6, 6, 6, 6]][i], eye: i === 2 || i === 3 ? "happy" : "open" });
  rect(41, 35 + dy, 6, 4, "skin"); rect(38, 50 + dy, 10, 3, "skin");
}
// hit: sucked into a book and spat out again
const giant = (open, shake = 0) => {
  if (open) { rect(3 + shake, 52, 58, 11, "coverDark"); for (let k = 0; k <= 27; k++) { const d = Math.round(Math.sin((k / 27) * Math.PI) * -4); [32 - k, 32 + k].forEach((x) => { rect(x + shake, 52 + d, 1, 9 - d, "page"); px(x + shake, 52 + d, "pageDark"); }); } rect(32 + shake, 52, 1, 9, "pageDark"); }
  else { rect(8 + shake, 44, 48, 19, "cover"); rect(8 + shake, 44, 48, 1, "coverDark"); rect(8 + shake, 48, 45, 11, "page"); for (let y = 50; y < 59; y += 2) rect(10 + shake, y, 43, 1, "pageDark"); rect(8 + shake, 62, 48, 1, "coverDark"); rect(53 + shake, 44, 3, 19, "coverDark"); }
};
const swirl = (i) => { for (let k = 0; k < 30; k++) { const a = k * 0.5 + i, r = 4 + k * 0.7; px(32 + r * Math.cos(a), 34 - k * 0.6 + r * 0.25 * Math.sin(a), k % 2 ? "purple" : "gold"); } };
setFrame(18); giant(true); body({ dy: -13, eye: "wide", arms: [-6, -6] }); [[6, 40], [57, 40], [10, 30], [54, 30]].forEach(([x, y]) => sparkle(x, y, "gold"));
setFrame(19); swirl(0); mini(25, 42, "open", 0); giant(true);
setFrame(20); giant(false); [26, 34].forEach((x) => rect(x, 38, 3, 6, "shade")); [[14, 38, 10, 34], [48, 38, 53, 34]].forEach((l) => line(...l, "smokeDark"));
setFrame(21); giant(false, 3); [[2, 46], [2, 52], [61, 46], [62, 52]].forEach(([x, y]) => rect(x, y, 1, 4, "smokeDark")); rect(34, 41, 3, 2, "black"); [[30, 34], [42, 31]].forEach(([x, y]) => rect(x, y, 2, 3, "ink"));
setFrame(22); giant(true); body({ dy: -26, eye: "hurt", arms: [-8, -8], legs: [6, 4, 5, 6] }); [[8, 20], [52, 14], [12, 38], [50, 40]].forEach(([x, y]) => { rect(x, y, 6, 7, "page"); rect(x + 1, y + 2, 4, 1, "ink"); rect(x + 1, y + 4, 3, 1, "ink"); rect(x, y + 6, 6, 1, "pageDark"); });
setFrame(23); body({ eye: "happy", arms: [0, 0] }); for (let r = 0; r < 6; r++) { rect(22 - r, 28 + r, 20 + r * 2, 1, r === 0 ? "coverDark" : "cover"); } rect(18, 33, 28, 1, "page"); 
await save();
