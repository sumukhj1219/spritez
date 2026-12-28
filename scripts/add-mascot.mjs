// Adds a drawn mascot to the site: SVG files, preview, component, CSS and config entry.
// Usage: node scripts/add-mascot.mjs 32 Angler
// Safe to run again after redrawing: it won't add a second config entry.
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const [n, label] = process.argv.slice(2);
if (!/^\d+$/.test(n ?? "") || !label) {
  console.error("Usage: node scripts/add-mascot.mjs <number> <Label>");
  process.exit(1);
}
const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const TEMPLATE = "21";

await sharp(path(`public/sprites/c${n}.png`)).extract({ left: 0, top: 0, width: 64, height: 64 })
  .toFile(path(`public/preview/c${n}-preview.png`));
execFileSync(process.execPath, [path("scripts/sprites-to-svg.mjs"), `c${n}`, `preview/c${n}-preview`], { stdio: "inherit" });

const from = `app/collection/claude-mascot-${TEMPLATE}`;
const to = `app/collection/claude-mascot-${n}`;
const rename = (s) => s.replaceAll(`c${TEMPLATE}`, `c${n}`).replaceAll(`ClaudeMascot${TEMPLATE}`, `ClaudeMascot${n}`);
await mkdir(path(to), { recursive: true });
for (const file of [`ClaudeMascot${TEMPLATE}.tsx`, `c${TEMPLATE}.css`])
  await writeFile(path(`${to}/${rename(file)}`), rename(await readFile(path(`${from}/${file}`), "utf8")));

const configPath = path("app/collection/config.ts");
let config = await readFile(configPath, "utf8");
if (!config.includes(`component: ClaudeMascot${n},`)) {
  // The site numbers mascots by their position in the list.
  const count = config.match(/component: ClaudeMascot\d+,/g).length;
  if (count !== Number(n) - 1) throw new Error(`Config has ${count} mascots, so the next number is ${count + 1}, not ${n}`);
  const last = `import ClaudeMascot${count} from "./claude-mascot-${count}/ClaudeMascot${count}";\n`;
  config = config.replace(last, `${last}import ClaudeMascot${n} from "./claude-mascot-${n}/ClaudeMascot${n}";\n`);
  config = config.trimEnd().replace(/\];$/, `  {
    label: "${label}",
    component: ClaudeMascot${n},
    imgSrc: "/preview/c${n}-preview.svg",
    title: "ClaudeMascot ${n}",
  },
];
`);
  await writeFile(configPath, config);
}
