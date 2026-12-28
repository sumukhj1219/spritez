// Draws the Juggler sprite sheet to public/sprites/c31.png.
import { createSheet } from "./lib/pixel-sheet.mjs";

const { px, rect, dots, line, shape, blob, body, setFrame, save } = createSheet("c31", {
  red: "ef4056", redDark: "b0263a", blue: "3f8fe8", blueDark: "2763ad", yellow: "ffd23f", yellowDark: "c9962a",
  stick: "a8713d", plate: "f4f7fb", plateDark: "8f9db5", tyre: "2f3340", rim: "b4bccb", cream: "fff4dc", creamDark: "d9bf8c", crust: "c98a45", cherry: "d9203a", tongue: "f27a9b",
});
const TAU = 2 * Math.PI;
const BALLS = ["red", "blue", "yellow"];

// idle: juggling three balls
for (let i = 0; i < 6; i++) {
  setFrame(i);
  // Steps from side to side to stay under the balls.
  body({ dx: [-4, -2, 2, 4, 2, -2][i], dy: [0, -3, 0, 0, -3, 0][i], legs: [[6, 6, 6, 3], [6, 7, 5, 4], [6, 6, 6, 6], [3, 6, 6, 6], [4, 5, 7, 6], [6, 6, 6, 6]][i],
    arms: [[-9, -5, -2, -5, -8, -5][i], [-5, -8, -5, -9, -5, -2][i]], look: [-1, 0, 1, 1, 0, -1][i], eye: i === 3 ? "blink" : "open" });
  BALLS.forEach((c, k) => {
    const t = ((i + k * 2 + 0.5) % 6) / 6;
    const there = t < 0.5;
    const u = there ? t * 2 : (t - 0.5) * 2;
    const x = there ? 10 + 43 * u : 53 - 43 * u;
    const y = 39 - (there ? 33 : 25) * 4 * u * (1 - u);
    blob([[Math.round(x), Math.round(y), 3]], c, `${c}Dark`);
    px(Math.round(x) - 1, Math.round(y) - 1, "white");
  });
}

// touch: spinning plates
for (let i = 0; i < 6; i++) {
  setFrame(6 + i);
  const step = [0, 1, 1, 0, -1, -1][i];
  body({ dx: step, arms: [-7, -7], legs: i < 3 ? [6, 5, 6, 6] : [6, 6, 5, 6], look: step, eye: i === 2 || i === 5 ? "happy" : "open" });
  [[11, 14, 41, 0], [32, 7, 33, 2], [53, 14, 41, 4]].forEach(([x, y, foot, s], k) => {
    const tilt = Math.round(1.6 * Math.sin(((i + s) / 6) * TAU));
    const c = BALLS[k];
    line(x + step, foot, x, y + 2, "stick", 2);
    for (let a = -9; a <= 9; a++) {
      const yy = y + Math.round((tilt * a) / 9);
      rect(x + a, yy, 1, Math.abs(a) < 6 ? 3 : 2, "plate");
      px(x + a, yy + (Math.abs(a) < 6 ? 3 : 2), "plateDark");
      if ((a + 20 + i * 2) % 6 < 2) rect(x + a, yy + 1, 1, 1, c);
      if (Math.abs(a) === 9) px(x + a, yy, "plateDark");
    }
    if ((i + k) % 2) dots([[-11, -2], [-12, -1], [11, 4], [12, 3]], "plateDark", x, y);
  });
}

// walk: riding a unicycle
for (let i = 0; i < 6; i++) {
  setFrame(12 + i);
  const a = (i / 6) * TAU;
  const lean = [0, 1, 1, 0, -1, -1][i];
  const cx = 32, cy = 54;
  shape((x, y) => { const d = Math.hypot(x - cx, y - cy); return d <= 9.4 && d > 6.8; }, "tyre");
  for (let k = 0; k < 6; k++) line(cx, cy, cx + Math.round(6 * Math.cos(a + (k * TAU) / 6)), cy + Math.round(6 * Math.sin(a + (k * TAU) / 6)), "rim");
  rect(31, 39, 3, 15, "red"); rect(31, 39, 1, 15, "redDark"); rect(25, 37, 15, 3, "redDark");
  const p1 = [cx + Math.round(5 * Math.cos(a)), cy + Math.round(5 * Math.sin(a))];
  const p2 = [cx - Math.round(5 * Math.cos(a)), cy - Math.round(5 * Math.sin(a))];
  line(22 + lean, 36, p2[0] - 5, p2[1] - 2, "shade", 3); rect(p2[0] - 5, p2[1], 6, 2, "shade");
  body({ dx: lean, dy: -21, arms: [[-4, -6, -7, -4, 0, 1][i], [-4, -1, 1, -4, -7, -6][i]], look: 1, eye: i === 4 ? "blink" : "open", legs: [0, 0, 0, 0] });
  line(39 + lean, 36, p1[0] + 1, p1[1] - 2, "skin", 3); rect(p1[0], p1[1], 6, 2, "skin");
  rect(cx - 1, cy - 1, 3, 3, "yellow");
}

// hit: a cream pie in the face
const pie = (x, y) => { // flying, seen from the side
  blob([[x, y - 5, 3], [x - 1, y, 4], [x, y + 5, 3]], "cream", "creamDark");
  rect(x + 2, y - 8, 3, 17, "crust"); rect(x + 5, y - 6, 1, 13, "plateDark"); blob([[x - 5, y, 1]], "cherry", "cherry");
};
setFrame(18); body({ eye: "wide", look: 1, arms: [-2, -2] }); pie(56, 36); dots([[62, 30], [63, 30], [63, 42], [62, 42]], "plateDark");
setFrame(19); // splat
body({ dx: -4, arms: [-6, -6] });
blob([[28, 43, 10], [18, 40, 5], [38, 40, 6], [22, 50, 5], [35, 51, 5], [28, 34, 5]], "cream", "creamDark");
blob([[28, 42, 6]], "plate", "crust"); blob([[28, 42, 3]], "plate", "plateDark");
blob([[6, 28, 2], [10, 20, 1], [48, 26, 2], [53, 34, 1], [50, 18, 1], [30, 22, 2], [4, 42, 1], [54, 48, 2]], "cream", "creamDark");
setFrame(20); // plate slides off, cream drips
body({ dx: -2, arms: [0, 0] });
blob([[30, 43, 9], [20, 41, 5], [40, 41, 6], [24, 50, 4], [37, 51, 4], [30, 36, 4]], "cream", "creamDark");
rect(22, 52, 3, 5, "cream"); rect(35, 53, 3, 7, "cream"); rect(29, 51, 3, 4, "cream");
rect(44, 56, 13, 2, "crust"); rect(45, 58, 11, 1, "plateDark");
setFrame(21); // two eyes open in the cream
body({ arms: [0, 0] });
blob([[32, 43, 9], [22, 42, 6], [42, 42, 6], [26, 50, 4], [39, 50, 4]], "cream", "creamDark");
rect(24, 53, 3, 6, "cream"); rect(37, 53, 3, 8, "cream");
rect(22, 40, 3, 5, "black"); rect(39, 40, 3, 5, "black"); blob([[32, 35, 2]], "cherry", "redDark"); rect(47, 62, 13, 2, "crust");
setFrame(22); // licks it off
body({ dy: 1, legs: [5, 5, 5, 5], arms: [-3, -3], eye: "happy" });
blob([[20, 52, 3], [44, 51, 3], [25, 36, 2]], "cream", "creamDark"); rect(28, 49, 9, 1, "black"); rect(33, 50, 5, 3, "tongue"); rect(35, 53, 2, 1, "tongue"); rect(47, 62, 13, 2, "crust");
setFrame(23);
body({ eye: "happy" }); blob([[20, 53, 1], [45, 51, 1]], "cream", "creamDark"); rect(30, 49, 5, 1, "black"); blob([[32, 32, 2]], "cherry", "redDark"); line(32, 30, 34, 27, "stick");

await save();
