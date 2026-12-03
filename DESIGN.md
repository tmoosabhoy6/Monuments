---
colors:
  navy: "#0E4979"
  navy-2: "#1A5C93"
  navy-deep: "#0A3459"
  red: "#B3191F"
  red-deep: "#931419"
  red-ink: "#A3161C"
  limestone: "#F7F0DC"
  stone-disc: "#F4ECD6"
  warm-white: "#FFFDF8"
  sky-pale: "#EEF3F9"
  sky-tint: "#DCE7F3"
  sky-line: "#A9C3DC"
  ink: "#13233A"
  ink-soft: "#4A5668"
  rule: "#DCE3EC"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Besley"
    fontWeight: 740
    fontSize: "clamp(2.75rem, 6vw, 5.25rem)"
    lineHeight: 0.98
    letterSpacing: "-0.038em"
  heading:
    fontFamily: "Besley"
    fontWeight: 700
    fontSize: "clamp(2.125rem, 4.2vw, 3.625rem)"
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  body:
    fontFamily: "Libre Franklin"
    fontWeight: 400
    fontSize: "1.0625rem"
    lineHeight: 1.65
rounded:
  control: "12px"
  card: "22px"
  panel: "34px"
  pill: "999px"
spacing:
  section: "clamp(76px, 10vw, 152px)"
  gap: "clamp(32px, 5vw, 84px)"
  gutter: "clamp(18px, 4vw, 56px)"
---

# Design System: Monument sign website

## Overview

National Monument (owner, 2026-12-03). The palette is the logo's: flag navy and flag red on white,
with the limestone of its pillars for warmth. Sunlit photographs of finished signs and soft depth.
It refuses both the sign-shop template (stock hero, blocks of blue) and the minimal serif page; the
red and blue stay in type, buttons and small marks, never full-bleed bands.

## Logo

The owner's logo, upscaled 4× (Real-ESRGAN) and cut out from its white ground (`brand/`). Header: a
horizontal lockup, the mark beside the wordmark, 52px tall. Footer: the stacked logo as supplied,
220px wide. Never recolored, stretched or set on a colored ground. Favicon: the mark alone.

## Colors

### Primary
Navy is headings, links, money, the current-page pill and secondary actions. It is never a
full-bleed ground.

### Secondary
Red is a flat colour. Solid `red` fills the primary action (white text; hover `red-deep`); `red-ink`
sets step numerals and icons, which sit on a pale `stone-disc` circle; red marks rules and the ring
around the photo deck. Errors never use red: they use ink and weight.

### Neutral
Grounds are white lit by limestone and pale sky-blue radial light (`.section-mist`, `.section-sage`,
the hero). Text is `ink` (navy-black) or `ink-soft`.

### Named Rules
- **Nothing dark.** No dark sections or footers; the owner asked for light colors.
- **Flat colour.** No gradients, shines or coloured glows on navy or red; depth comes from the neutral shadows.

## Typography

Besley, a Clarendon, set heavy and tight like routed park-sign lettering, in sentence case.
Libre Franklin for text and controls. Numerals in prices and steps are Besley.

## Layout

Content width 1320px. Sections alternate lit grounds. Photographs lead: a deck of prints in the
home hero, strips, a mosaic, three prints beside each inner-page title.

## Elevation & Depth

Three shadows, tinted navy, each an offset with a soft blur: `--shadow-s` (resting cards and
chips), `--shadow-m` (photographs, panels), `--shadow-l` (the deck, hover, dialogs). Shadows are never red. Phones use tighter blurs.

## Shapes

Pills for every control. Cards 22px, panels 34px. Photographs are rounded prints or sit under an
arched top, the shape of a sign face, on a thin base line.

## Components

- **Buttons:** pills; solid red is primary, navy is secondary, white with a navy ring is tertiary. Hover lifts and deepens the colour.
- **Photo deck:** stacked prints with white borders; the top one is dealt to the back.
  Any number of cards (`{{@deck:sizes|id|...}}`); the home page holds 14, About 7.
- **Step path:** the five steps in full (`steps-detail` partial): red numerals joined by a thin
  line, one white card per step, a pale sky panel for the upgrade options.
- **Call panel:** a phone button beside a white "Leave your number" card (`call` partial).
- **Scene:** sky over lawn with a sun; holds the illustrated signs (`scripts/lib/sign-art.js`).
- **Size picker:** a scene showing one size to scale beside a six-foot figure; cards carry every price.
- **Steps:** white cards with red numerals, joined by arrows on pale limestone discs.
- **Motion:** headline lines rise from masks; blocks arrive with a spring; hover lifts; no scroll listeners; all still under reduced motion.
