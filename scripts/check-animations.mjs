// Checks that a mascot's animations don't repeat existing ones.
// Usage: node scripts/check-animations.mjs c22 [c23 ...]
// Fails if an action looks too much like any other action in the collection,
// if the mascot is missing from the skill's catalogue, or if its label is taken.
import { readFile, readdir } from "node:fs/promises";
import sharp from "sharp";

const ROOT = new URL("../", import.meta.url);
const CATALOGUE = ".claude/skills/new-mascot/animations.md";
const ACTIONS = ["idle", "touch", "walk", "hit"];
const FRAMES = 6;
const SIZE = 64;
const LIMIT = 0.75; // share of drawn pixels that are identical

async function loadFrames(name) {
  const { data, info } = await sharp(await readFile(new URL(`public/sprites/${name}.png`, ROOT)))
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const count = ACTIONS.length * FRAMES;
  if (info.width !== SIZE * count || info.height !== SIZE)
    throw new Error(`${name}.png is ${info.width}x${info.height}, expected ${SIZE * count}x${SIZE}`);
  return Array.from({ length: count }, (_, f) => {
    const frame = new Uint32Array(SIZE * SIZE);
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++) {
        const p = (y * info.width + f * SIZE + x) * 4;
        if (data[p + 3]) frame[y * SIZE + x] = data.readUInt32BE(p);
      }
    return frame;
  });
}

function similarity(a, b) {
  let same = 0;
  let drawn = 0;
  for (let i = 0; i < a.length; i++) {
    if (!a[i] && !b[i]) continue;
    drawn++;
    if (a[i] === b[i]) same++;
  }
  return drawn ? same / drawn : 1;
}

// Best match over every starting frame, so a shifted loop still counts as a repeat.
function compare(a, b) {
  let best = 0;
  for (let shift = 0; shift < FRAMES; shift++) {
    let total = 0;
    for (let f = 0; f < FRAMES; f++) total += similarity(a[f], b[(f + shift) % FRAMES]);
    best = Math.max(best, total / FRAMES);
  }
  return best;
}

const targets = process.argv.slice(2);
if (!targets.length) {
  console.error("Usage: node scripts/check-animations.mjs c22 [c23 ...]");
  process.exit(1);
}
const names = (await readdir(new URL("public/sprites/", ROOT)))
  .filter((f) => /^c\d+\.png$/.test(f)).map((f) => f.slice(0, -4));
const all = [];
for (const name of new Set([...names, ...targets])) {
  const frames = await loadFrames(name);
  ACTIONS.forEach((action, i) =>
    all.push({ name, action, frames: frames.slice(i * FRAMES, (i + 1) * FRAMES) }));
}
const catalogue = await readFile(new URL(CATALOGUE, ROOT), "utf8");
const config = await readFile(new URL("app/collection/config.ts", ROOT), "utf8");
const labels = [...config.matchAll(/label: "(.+?)"/g)].map((m) => m[1].toLowerCase());

let failed = false;
const fail = (message) => { failed = true; console.log(`  FAIL ${message}`); };
for (const label of new Set(labels.filter((l, i) => labels.indexOf(l) !== i)))
  fail(`label "${label}" is used more than once in config.ts`);

for (const name of targets) {
  console.log(name);
  if (!new RegExp(`^\\| ${name} \\|`, "m").test(catalogue)) fail(`no row for ${name} in ${CATALOGUE}`);
  for (const mine of all.filter((a) => a.name === name)) {
    const [closest] = all.filter((o) => o !== mine)
      .map((o) => ({ id: `${o.name} ${o.action}`, score: compare(mine.frames, o.frames) }))
      .sort((a, b) => b.score - a.score);
    const result = `${mine.action}: closest is ${closest.id}, ${Math.round(closest.score * 100)}% the same`;
    if (closest.score >= LIMIT) fail(result);
    else console.log(`  ok   ${result}`);
  }
}
process.exitCode = failed ? 1 : 0;
