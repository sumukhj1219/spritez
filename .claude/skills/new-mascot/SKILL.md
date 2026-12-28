---
name: new-mascot
description: Create a new animated Claude mascot for ClaudeSpritez, or redraw or change an existing one. Use for any request for a new mascot, sprite, sprite sheet, character, theme or animation, and for converting sprite sheets from PNG to SVG. Covers choosing an idea that isn't already used, drawing the frames, converting, checking for repeats, and adding it to the site.
---

# New mascot

Every mascot is one 1536x64 sheet: 24 frames of 64x64, drawn by a script.

| Frames | Action | Plays when | Loop |
| --- | --- | --- | --- |
| 0-5 | idle | nothing is happening | repeats |
| 6-11 | touch | the cursor is near | repeats |
| 12-17 | walk | the visitor clicks elsewhere on the page | repeats |
| 18-23 | hit | the mascot is clicked | once, then idle |

The order is touch before walk. Below, `N` is the next free number in `public/sprites`.

## 1. Choose an idea that isn't used

Read [animations.md](animations.md) first. No action may reuse an idea from that table, in any
column: a chef is taken because c1 uses it for `touch`. Follow its "Overused" list too.

All four actions need their own idea, and they should tell one story about the character. Write
the four ideas down in one line each before drawing. If the user asks for something that is
already used, tell them which mascot has it and suggest a different take.

## 2. Draw it

Write `scripts/draw-<theme>.mjs` using `createSheet` from `scripts/lib/pixel-sheet.mjs`, which has the
bare body, the eyes, shape helpers and saving to `public/sprites/cN.png`. See
`scripts/draw-dune.mjs` for an example.

- **Body:** 32 px wide from x=16, about 24 px tall, four 3 px wide legs, small arms at the sides.
  The feet touch the bottom row when the mascot stands.
- **Little or no costume:** keep the body bare, like mascots 1 to 20. Show the character through props,
  effects, eyes and movement. One small accessory (a hat, a pipe) is the most it should wear. Don't
  cover the body in clothes: c21 and c22 do, and the user asked for less than that.
- **Colours:** skin `d97757`, shade `c96a4b` on the left and bottom edges, black eyes about 3x5.
- **Pixels:** whole pixels, flat colours, fully opaque. No gradients, blur or antialiasing.
- **Frame edges:** nothing may leave its own 64x64 frame. `px` clips, so look for cut-off art.
- **Loops:** frame 5 must lead back into frame 0. `hit` must end close to the idle pose.
- **Movement:** change more than the height. Vary the eyes, arms, legs and props between frames.
- **Direction:** face right. The site mirrors the mascot when it walks left.
- **Backgrounds:** it is shown on light and dark areas. Outline white or very pale parts.

## 3. Convert and check

```bash
node scripts/draw-<theme>.mjs
node scripts/sprites-to-svg.mjs cN          # must report 0 different pixels
node scripts/preview-sprite.mjs cN <folder> # use a temporary folder
```

Open `cN-frames.png` and look at all 24 frames. Fix gaps in outlines, stray pixels, cut-off art
and frames that look the same. Never edit the SVG by hand: change the drawing script and rerun.

Add a row for `cN` to `animations.md`, then run:

```bash
node scripts/check-animations.mjs cN
```

It fails when an action is at least 75% the same as another one, the row is missing, or a label is
used twice. On a failure, redraw that action. Don't raise the limit. The script only compares
pixels, so a pass doesn't prove that the idea is new. Step 1 does that.

## 4. Add it to the site

```bash
node scripts/add-mascot.mjs N <Label>
```

This makes the SVGs, the preview, the component and its CSS, and adds the entry at the end of
`app/collection/config.ts`. The detail panel works out the component name and the download file from
the position in that list, so add mascots in number order. Run it again after redrawing a sheet.

The site shows SVGs only: `cN.svg` in the CSS and `cN-preview.svg` as `imgSrc`. The "Download sprite
sheet" button deliberately gives the PNG, so keep both files.

Then run `npx tsc --noEmit`, and try all four actions in the browser on the running dev server.
`hit` lasts 0.8 s, so pause the animation to take a screenshot of it.

## 5. npm package and extension

The site tells visitors to import `ClaudeMascotN` from `claudesprites`, so don't deploy a mascot
before the package that contains it is published. Ask the user before doing this step.

- **Package:** run `node scripts/sync-package.mjs`, then `npm run build` in `package/sprites`, and
  raise the package version. New sprite URLs are `REPLACE_ME` placeholders, which block
  `npm publish` until `npm run upload-sprites` has been run (it needs `CLOUDINARY_URL` in
  `package/sprites/.env`).
- **Extension:** only if asked. Copy the PNG to `extension/sprites` and add it to `MASCOTS` in
  `extension/popup.js`.
- **READMEs:** update the number of mascots in both. Keep them short.

Uploading to Cloudinary (`npm run upload-sprites`), publishing to npm and committing are the
user's decision. Never do them without being asked.

## Changing an existing sheet

`/sprites` and `/preview` are cached for a year as immutable. If a deployed file changes, visitors
keep the old one, so give the new version a new filename and update its references.
Mascots 1 to 20 are hand-drawn and have no drawing script. Don't overwrite their PNGs.
