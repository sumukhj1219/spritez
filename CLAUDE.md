@AGENTS.md

# ClaudeSpritez

Interactive pixel-art Claude mascots, in three parts: the Next.js gallery (repository root), the `claudesprites` npm package (`package/sprites`) and a Chrome extension (`extension`). Each part has its own copy of the mascots.

## Sprites

- For any new or changed mascot or animation, follow the `new-mascot` skill (`.claude/skills/new-mascot/SKILL.md`).
- Animations must not repeat. Check `.claude/skills/new-mascot/animations.md` before choosing an idea, and add new mascots to it.
- A sheet is 1536x64: 24 frames of 64x64, six each for idle, touch, walk and hit, in that order.
- `public/sprites/cN.png` is the source. `cN.svg` is generated from it, so never edit the SVG by hand.
- The site renders sprites and card previews from the SVGs. Only the "Download sprite sheet" button uses the PNG.
- `/sprites` and `/preview` are cached for a year as immutable. Changing a deployed file needs a new filename.
- `app/collection/config.ts` is ordered: a mascot's number is its position in the list. Only add to the end.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`
- `npx tsc --noEmit`: type check
- `node scripts/sprites-to-svg.mjs cN`: convert a sheet to SVG and verify it against the PNG
- `node scripts/add-mascot.mjs N <Label>`: add a drawn sheet to the site
- `node scripts/sync-package.mjs`: copy new site mascots into the npm package
- `node scripts/check-animations.mjs cN`: check a mascot for repeated animations
- `node scripts/preview-sprite.mjs cN <folder>`: contact sheet and animated GIF for review

## Publishing the package

Pushing a tag such as `v1.1.0` runs `.github/workflows/publish.yml`, which publishes `package/sprites`
to npm. The tag must match the version in `package/sprites/package.json`.
It uses the `NPM_TOKEN` repository secret, which has to be replaced when the token expires.

## Ask first

Don't publish to npm, upload to Cloudinary, deploy or commit unless asked.
