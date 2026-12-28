// Draws the Bouncy sprite sheet to public/sprites/c44.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { rect, dots, line, sparkle, body, setFrame, save } = createSheet("c44", { mat: "2f6fc4", crack: "7d8fa8" });
const TAU = 2 * Math.PI;
const flipped = (x, y, eye = "open") => { // upside down, top left corner of the body
  [2, 6, 23, 27].forEach((o, k) => rect(x + o, y - 6, 3, 6, k === 0 ? "skin" : "shade"));
  rect(x, y, 32, 24, "skin"); rect(x + 31, y, 1, 24, "shade"); rect(x + 4, y, 28, 1, "shade"); rect(x - 4, y + 8, 4, 5, "shade"); rect(x + 32, y + 8, 4, 5, "skin");
  [6, 23].forEach((o) => { rect(x + o - 1, y + 11, 5, 7, "shade"); if (eye === "happy") dots([[0, 13], [1, 14], [2, 13]], "black", x + o, y); else rect(x + o, y + 12, 3, 5, "black"); });
};

// idle: hula hooping
for (let i = 0; i < 6; i++) {
  setFrame(i);
  const a = (i / 6) * TAU, sx = Math.round(4 * Math.cos(a)), tilt = 2.5 * Math.sin(a);
  const hoop = (front) => { for (let d = 0; d < 360; d += 1) { const r = (d * Math.PI) / 180; if ((Math.sin(r) > 0) !== front) continue; const x = 32 - sx + 26 * Math.cos(r), y = 51 + 5 * Math.sin(r) + tilt * Math.cos(r); rect(x, y, 1, 2, Math.floor((d + i * 60) / 30) % 2 ? "pink" : "yellow"); } };
  hoop(false);
  body({ dx: sx, dy: i % 3 === 1 ? -1 : 0, legs: [6, 6, 6, 6].map((l) => l + (i % 3 === 1 ? 1 : 0)), arms: [-8, -8], eye: i === 2 || i === 3 ? "happy" : i === 5 ? "blink" : "open" });
  hoop(true);
}
// touch: trampoline somersaults
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const dip = [5, 0, -1, -1, 0, 2][i];
  rect(6, 54, 52, 1, "steel"); [8, 30, 53].forEach((x) => rect(x, 54, 2, 10, "steelDark")); rect(4, 52, 5, 3, "blue"); rect(55, 52, 5, 3, "blue");
  for (let x = 9; x < 55; x++) rect(x, 52 + Math.round(dip * Math.sin(((x - 9) / 45) * Math.PI)), 1, 2, "mat");
  if (i === 0) body({ dy: -7, eye: "blink", arms: [2, 2], legs: [5, 5, 5, 5] });
  if (i === 1) body({ dy: -20, eye: "open", arms: [-8, -8], legs: [6, 6, 6, 6] });
  if (i === 2) { rect(20, 4, 24, 32, "skin"); rect(20, 4, 1, 32, "shade"); rect(20, 35, 20, 1, "shade"); [6, 10, 27, 31].forEach((o, k) => rect(14, o, 6, 3, k === 3 ? "skin" : "shade")); [10, 26].forEach((y) => { rect(31, y - 1, 7, 5, "shade"); rect(32, y, 5, 3, "black"); }); rect(29, 1, 5, 3, "skin"); rect(29, 36, 5, 4, "shade"); }
  if (i === 3) flipped(16, 9, "happy");
  if (i === 4) { rect(20, 8, 24, 32, "skin"); rect(43, 8, 1, 32, "shade"); rect(20, 39, 24, 1, "shade"); [10, 14, 31, 35].forEach((o, k) => rect(44, o, 6, 3, k === 0 ? "skin" : "shade")); [14, 30].forEach((y) => { rect(26, y - 1, 7, 5, "shade"); rect(27, y, 5, 3, "black"); }); rect(29, 5, 5, 3, "skin"); rect(29, 40, 5, 4, "shade"); }
  if (i === 5) body({ dy: -12, eye: "happy", arms: [-6, -6], legs: [6, 6, 6, 6] });
  if (i > 0 && i < 5) [[6, 20 + i * 4], [57, 40 - i * 4]].forEach(([x, y]) => rect(x, y, 1, 6, "smokeDark"));
}
// walk: on a pogo stick
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const up = [0, -4, -8, -9, -6, -2][i], squash = i === 0 ? 5 : i === 5 ? 2 : 0;
  const base = 63 + up, seat = 41 + up + squash;
  rect(31, seat, 3, base - seat, "red"); rect(33, seat, 1, base - seat, "redDark"); // stick
  rect(20, seat + 5, 25, 2, "iron"); // foot pegs
  for (let y = seat + 8, k = 0; y < base - 3; y += squash ? 2 : 3, k++) line(28, y, 36, y + (k % 2), "steel");
  rect(29, base - 3, 7, 2, "iron"); rect(31, base - 1, 3, 2, "ironDark");
  body({ dy: seat - 58, look: 1, legs: [5, 5, 5, 5], arms: [[2, -2, -7, -8, -5, 0][i], [2, -2, -7, -8, -5, 0][i]], eye: i === 2 || i === 3 ? "happy" : i === 0 ? "blink" : "open" });
  if (i === 0) [[20, 61], [16, 63], [42, 61], [46, 63]].forEach(([x, y]) => rect(x, y, 3, 1, "smokeDark"));
  else if (i < 4) [[10, 50], [53, 50]].forEach(([x, y]) => rect(x, y + up, 1, 7, "smokeDark"));
}
// hit: jumps at the screen and splats against the glass
const huge = (x, y, w, h, eye) => { rect(x, y, w, h, "skin"); rect(x, y, 1, h, "shade"); rect(x, y + h - 1, w - 5, 1, "shade"); const ex = Math.round(w * 0.2), eh = Math.round(h * 0.24), ew = Math.round(w * 0.1); [x + ex, x + w - ex - ew].forEach((q, k) => { if (eye === "squash") { const [from, to] = k ? [q + ew, q] : [q, q + ew]; line(from, y + eh, to, y + eh + 3, "black", 1, 2); line(from, y + eh + 6, to, y + eh + 3, "black", 1, 2); } else rect(q, y + eh, ew, eh, "black"); }); };
const cracks = () => [[32, 30, 6, 6], [32, 30, 58, 4], [32, 30, 61, 40], [32, 30, 4, 46], [32, 30, 36, 2], [14, 14, 20, 4], [50, 14, 60, 18], [12, 41, 4, 34], [54, 37, 58, 50]].forEach((l) => line(...l, "crack"));
setFrame(18); body({ dy: 3, legs: [3, 3, 3, 3], eye: "focused", arms: [3, 3] }); [[8, 56], [6, 60], [55, 56], [57, 60]].forEach(([x, y]) => rect(x, y, 2, 1, "smokeDark"));
setFrame(19); huge(11, 12, 42, 34); [14, 20, 41, 46].forEach((x, k) => rect(x, 46, 4, 8, k === 3 ? "skin" : "shade")); rect(5, 14, 6, 7, "shade"); rect(53, 14, 6, 7, "skin"); [[2, 2, 7, 7], [61, 2, 56, 7], [2, 61, 7, 56], [61, 61, 56, 56]].forEach((l) => line(...l, "smokeDark"));
setFrame(20); huge(4, 8, 56, 44, "squash"); [8, 16, 42, 50].forEach((x, k) => rect(x, 52, 5, 7, k === 3 ? "skin" : "shade")); rect(0, 14, 4, 9, "shade"); rect(60, 14, 4, 9, "skin"); rect(22, 36, 20, 5, "black"); rect(27, 38, 10, 3, "pink"); cracks();
setFrame(21); huge(6, 22, 52, 36, "squash"); [10, 17, 41, 48].forEach((x, k) => rect(x, 58, 5, 6, k === 3 ? "skin" : "shade")); rect(24, 45, 16, 4, "black"); rect(28, 46, 8, 3, "pink"); cracks(); [16, 32, 48].forEach((x) => rect(x, 13, 1, 7, "smokeDark"));
setFrame(22); body({ dy: 3, legs: [3, 3, 3, 3], eye: "blink", arms: [3, 3] }); [0, 1, 2].forEach((k) => sparkle(20 + k * 12, 27 - (k % 2) * 3));
setFrame(23); body({ dx: 2, dy: -3, eye: "happy", arms: [-6, -6], legs: [6, 5, 6, 5] });
await save();
