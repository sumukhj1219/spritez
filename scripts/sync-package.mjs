// Copies mascots that are on the site but not yet in the npm package into package/sprites.
// Usage: node scripts/sync-package.mjs
// New sprite URLs are REPLACE_ME placeholders, which block `npm publish` until
// `npm run upload-sprites` has been run in package/sprites.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const read = (p) => readFile(path(p), "utf8");
const replaceOnce = (text, from, to) => {
  if (text.split(from).length !== 2) throw new Error(`Expected exactly one "${from}"`);
  return text.replace(from, () => to);
};

const SRC = "package/sprites/src";
const config = await read("app/collection/config.ts");
const total = config.match(/component: ClaudeMascot\d+,/g).length;
let index = await read(`${SRC}/index.ts`);
let urls = await read(`${SRC}/sprite-urls.ts`);
const added = [];

for (let n = 1; n <= total; n++) {
  if (index.includes(`as ClaudeMascot${n} }`)) continue;
  const from = `app/collection/claude-mascot-${n}`;
  const to = `${SRC}/claude-mascot-${n}`;
  let tsx = await read(`${from}/ClaudeMascot${n}.tsx`);
  tsx = replaceOnce(tsx, `from "@/lib/types";`, `from "../types";\nimport { SPRITE_SHEET_URLS } from "../sprite-urls";`);
  const speed = `["--playback-speed" as any]: speeds[animation],\n`;
  tsx = replaceOnce(tsx, speed, `${speed}          ["--sprite-url" as any]: \`url(\${SPRITE_SHEET_URLS[${n}]})\`,\n`);
  const css = replaceOnce(await read(`${from}/c${n}.css`), `url("/sprites/c${n}.svg")`, "var(--sprite-url)");

  await mkdir(path(to), { recursive: true });
  await writeFile(path(`${to}/ClaudeMascot${n}.tsx`), tsx);
  await writeFile(path(`${to}/c${n}.css`), css);
  index = `${index.trimEnd()}\nexport { default as ClaudeMascot${n} } from "./claude-mascot-${n}/ClaudeMascot${n}";\n`;
  if (!new RegExp(`^  ${n}: `, "m").test(urls)) urls = replaceOnce(urls, "\n};", `\n  ${n}: "REPLACE_ME/c${n}.png",\n};`);
  added.push(n);
}
await writeFile(path(`${SRC}/index.ts`), index);
await writeFile(path(`${SRC}/sprite-urls.ts`), urls);
console.log(added.length ? `Added ${added.length} mascots: ${added.join(", ")}` : "The package is up to date");
