---
colors:
  navy: "#0E4979"
  navy-2: "#1A5C93"
  navy-deep: "#0A3459"
  red: "#B3191F"
  red-deep: "#931419"
  red-ink: "#A3161C"
  paper: "#FCFAF4"
  white: "#FFFDF8"
  limestone: "#F7F0DC"
  limestone-deep: "#EFE5CB"
  sky-pale: "#EEF3F8"
  ink: "#13233A"
  ink-soft: "#4A5668"
  rule: "#E2D9C3"
  rule-cool: "#D5DEE8"
  rule-strong: "#8A8577"
typography:
  display:
    fontFamily: "Besley"
    fontWeight: 600
    fontSize: "clamp(2.75rem, 5vw, 4.75rem)"
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Besley"
    fontWeight: 600
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Libre Franklin"
    fontWeight: 400
    fontSize: "1.0625rem"
    lineHeight: 1.65
rounded:
  control: "4px"
  photo: "4px"
  panel: "6px"
spacing:
  section: "clamp(72px, 9vw, 128px)"
  gap: "clamp(32px, 5vw, 80px)"
  grid-gap: "clamp(16px, 2vw, 24px)"
  gutter: "clamp(20px, 4vw, 56px)"
---

# Design System: Monument sign website

## Overview

National Monument (owner, 2026-12-03; redesigned with Hallmark the same day). A stonecutter's
catalogue: warm paper, the logo's navy set large in Besley, red kept for the one action and the
numerals, hairline rules instead of floating cards, the owner's photographs set big. It refuses the
generated look the owner objected to: pills on everything, icon coins, soft-shadow cards, hover
lifts and spring easing. The owner asked for the fanned photo deck and the drifting photo strips
back (2026-12-03): they show the work, so they stay, each with a pause.

## Logo

The owner's logo, upscaled 4× (Real-ESRGAN) and cut out from its white ground (`brand/`). Header: a
horizontal lockup, 44px tall. Footer: the stacked logo as supplied, 200px wide. Never recolored,
stretched or set on a colored ground. Favicon: the mark alone.

## Colors

### Primary
Navy is headings, links, money, the current-page underline, secondary buttons and selected chips.
It is never a full-bleed ground.

### Secondary
Red fills the primary action (`on-red` text; hover `red-deep`). `red-ink` sets step numerals and
icons at text size, never in a coloured disc. Red also marks the current nav link's underline and
the "us" side of the share figures. Errors never use red: they use ink and weight.

### Neutral
Grounds are flat: `paper` for the page, a `limestone` band (`.section-mist`, the footer) and a pale
sky band (`.section-sage`). No gradients on grounds. Text is `ink` or `ink-soft`. Hairlines are
`rule` on warm grounds, `rule-cool` on the sky band.

### Named Rules
- **Nothing dark.** No dark sections or footers; the owner asked for light colors.
- **Flat colour.** No gradients, shines or coloured glows on navy or red. The one gradient is the
  lit sign's lamp glow in its proof drawing, because it pictures light.
- **Every colour is a token.** No colour literal past the `:root` block.

## Typography

Besley at weight 600 for every heading, set tight, sentence case, one colour (navy). Libre
Franklin for text, labels and controls, at 400 and 600 only. Labels, captions and footer heads are
the body face a step smaller, never tracked capitals. Numerals in prices and steps are Besley.

## Layout

Content width 1240px. Two gaps only: `--gap` between a section's columns, `--grid-gap` between
items in a grid. The home hero fills the first screen: headline and actions beside one photograph
viewer, the three facts on a rule beneath. Inner banners put the title beside a photograph or a
flat group of three.

## Elevation & Depth

Flat. Surfaces separate by ground colour and 1px hairlines. One shadow (`--shadow-m`) is kept for
things that float over the page: the open phone menu, dialogs and the sketcher's title bar.

## Shapes

Controls and photographs 4px; panels (the call card, the quote card, the note card, the sketcher
stage) 6px. No pills, no arches on photographs.

## Components

- **Buttons:** square-shouldered. Solid red is primary, solid navy is secondary, a navy outline is
  tertiary. Hover deepens the colour; the trailing arrow nudges 3px. No lift, no shadow.
- **Text link:** navy, 1px underline, a red arrow at text size.
- **Photo deck** (`{{@deck}}`): photographs as prints in a white mat, fanned in a pile; every 4.4
  seconds the top one is dealt to the back. Beneath: its name, the count, a pause button and two
  square buttons. It rests while hovered, focused, off screen or under reduced motion, and stops for
  good once someone chooses a photograph.
- **Photo strips** (`{{@marquee}}`, home only): two rows of captioned photographs drifting in
  opposite directions (90 s and 110 s a loop, transform only). They rest on hover, focus and off
  screen, stand still under reduced motion, and a "Pause the photographs" button stops them.
- **Share figures:** "2%" and "100%" set in Besley at display size on two rules, the "us" rule red.
- **Steps:** five columns, each a red numeral, a title and a line, on a navy rule; a numbered list
  on phones. **Step path** (`steps-detail`): the same, one row per step, full detail.
- **Points, ticks, price lists, contact list:** rows on hairlines, no cards.
- **Catalogue cards** (upgrades, shapes): picture, title, line, price on a rule; the title is the
  link, stretched over the item. The four top shapes are photographs of real signs with that top
  (Silon, Geneva Park, Bluefield Manor, Belmont College).
- **Chips:** 4px controls with a hairline; the chosen one is solid navy.
- **Gallery:** a grid of photographs, each captioned beneath; filters are chips.
- **Proof:** a sign drawn the way a customer's proof is drawn, on white stock with a hairline:
  the sketcher's own elevation drawing (`draw.js`: ink outlines, flat paint, routed letters with
  their cast shadow, coursed stone, a hatched grade line, architect's dimension ticks), composed by
  `scripts/lib/sign-art.js` for the five ways, the sizes, the lit face and the LED board. Sample
  wording "Alder Creek", as in the sketcher. No sky, lawn, sheen or toy-like scenery.
- **Size picker:** a proof of one size to scale beside a six-foot scale figure, the face
  dimensioned (dimensions hidden on phones); a ruled list carries every price, the chosen row
  marked by a navy edge.
- **Motion:** the deck and the strips above, the five ways turning every 2.8 seconds until someone
  chooses, the LED board's message drifting; and one reveal on wide screens (a block settles 16px as it scrolls into view, hidden only
  while the script runs); ease-out only; nothing listens to scroll; everything still under reduced
  motion; phones get no reveal.
