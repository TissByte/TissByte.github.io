# Studio

The rules this site is designed, written and published by. They are its owner's standing instructions: read them
before changing anything, hold to them without being told again, and add to them whenever a new rule is given.

`npm run check` enforces what a script can read (the build, `scripts/contrast.mjs`, `scripts/studio.mjs`); those rules
are marked *(checked)*. The others are for whoever changes the site to hold to.

## What the site is

- The showcase of a brand. TissByte is a brand that has products: the brand is the large thing on the page, the
  products are what it makes.
- It aims at the finish of a luxury house: fine, polished, precise to the pixel. It must look designed by a person,
  never assembled from a template.
- A person uses it. Nothing is added because it is clever: no gadget, nothing to click that a reader does not need.
- It sells. What a visitor must be told is told plainly and once, never as a problem with the product, and never
  beside a download key.

## The brand comes first

- The monogram and the headline are the largest things on the page. A product's name never exceeds 1.25rem, the
  headline stays at least a fifth above it, and a section's name never exceeds the headline. *(checked)*
- A product tile is narrower than the monogram at every width, on a phone above all. *(checked: a tile is 264px wide
  at most)*
- The animated monogram is not redrawn or recoloured. Only its metal is shown: its black ground is cut away with its
  own mask, so it sits on the page's colour.
- The monogram appears once, at the top. It is not repeated as an ornament.
- On a wide screen the monogram and the words face each other across a vertical hairline on the page's axis. Below
  960px they stack.
- The light that passes over the monogram is slow and rare. Whatever answers it does so faintly: the monogram is the
  one thing that shines.

## Restraint

- An effect earns its place. Before adding one, take one away.
- No ornament for its own sake: no numerals or seals on sections, no icons in circles, no rows of identical cards
  with a slogan.
- When the owner asks for proposals, show them as boards rendered from the real site, with a recommendation, and
  apply nothing until one is chosen.

## Navigation: think of the person

The first principle of navigation here is the person using it, with their habits and their faults. They scan and do
not read, they are in a hurry, they press Back, they tap beside the target, and they do not come back up a page.

- Every section of the page is in the top menu, under the same word as its title, at every width and in both
  languages. *(checked)* The menu lights the section being read.
- A word in the menu is one a visitor already knows. One or two words.
- Back closes what was opened. A product sheet is a step in the history: Back closes it and stays on the site, and
  its address (`/#supervisor`) opens it again, so it can be shared.
- A sheet closes the ways people try: its key, Escape, a click beside it, Back.
- Things open where they were asked for. A menu appears beside the link that called it; nobody is carried elsewhere
  in the page for a click.
- The whole tile opens its sheet, not only the word "Details". The mark in the footer goes back to the top.
- "Details" is also a real link to the product's own page: a plain click opens the sheet, a new tab or a browser
  without scripts gets the page.
- On a product's page the menu leads back to the home page's sections, and the key of the shelf the product sits on
  is lit. The name of the house at the top leads home.
- Changing language keeps the visitor at the section they were reading.
- A target is 44px at least, on the narrowest phone too. *(checked for keys)*
- Nothing is offered to click that does nothing for the reader, and nothing moves that they did not ask to move.

## Palette

- One deep navy surface (`--surface`). A plate is a shade above it, a well a shade below: they must never look like
  a different colour laid on the page.
- Platinum is the one primary key. Champagne is for hairlines and small labels.
- Each product has one colour of its own (`tint` in `src/data.mjs`), taken from its icon, so that the products read as
  different software and not the same tile four times. It is used sparingly: a hairline along the top of its tile,
  the lines of its drawing that carry the meaning, its kind label. No two products share a colour. *(checked)*
- Text meets WCAG 2.2 AAA (7:1) on the lightest place it can sit, the backdrop's lights included. *(checked)*

## Shapes and edges

- Drawn with a hairline, an inner highlight and a short contact shadow. No soft double shadows, nothing heavy.
- Corners come from one family (`--r-xs` to `--r-xl`), 16px at most. No capsules. *(checked)*
- Lines are one pixel and fade at their ends.
- One outer edge: whatever sits outside a card starts where the cards start.
- One rhythm: the room between the end of a list and the next section's line is the same everywhere, the first
  screen included. No hole, no stray gap.
- A row of tiles that is not full sits in the middle. A shelf is two tiles wide or four, never three and one.

## Sections

- A section opens with two things and no more: a hairline across the page, and the section's name set into it,
  interrupting it. The name is one or two words, in the light serif, in one plain champagne. Letters are never cut
  out of a gradient: a browser that forces its own dark mode dims it and the word disappears.
- "Products" is what can be downloaded; "In beta" what is playable but unfinished; "On the bench" the rest. A section
  that exists is in the top menu, and every section is reachable from the menu or the footer. *(checked)*

## Type

Three voices, each with one job. System fonts only: nothing is downloaded.

- A light serif for the headline, section names and product names.
- The system sans for everything that is read, and for labels (small capitals, wide spacing).
- A monospace for version numbers, nothing else.
- No text under 11px; a control is at least 44px tall. *(checked)*

## Products

- A small tile per product, apart from its neighbours: a picture, the name, one sentence, the facts, one key and a
  "Details" link. The app's icon is kept for its sheet.
- The picture is a drawing made for the tile that says in one image what the product does (`tile` in `src/data.mjs`, an
  SVG of 960 by 320 in `src/assets/gallery`): line work at one pixel, no fills, the product's colour only on the lines
  that carry the meaning. Screenshots belong to the detail sheet. A game shows its illustration instead. Every
  downloadable app has its drawing and a description of it in each language. *(checked)*
- "Download" is the one filled key of a tile, in platinum, and the most visible thing on it. "Details" is a link.
- The same kind of thing gets the same label: every downloadable app is filed under "app". *(checked)*

## Words

- Say what the thing does, in one sentence of 120 characters at most. Five highlights at most. *(checked)*
- No slogans, no exclamation marks, no em dashes, no "seamless" and its cousins. *(checked)*
- English and French carry the same structure (the build refuses anything else).
- Never name a part of the site after a chore or a fault of the product. The first launch is covered in a short FAQ at
  the foot of the page, closed by default: a "why" and a "how". The "how" is three numbered steps, read while doing
  them in another window.

## Being found

A visitor who has never heard of TissByte searches for what a product does, not for its name. Search engines and
assistants answer with pages, so every product has one.

- Every product has a page of its own in each language, at `/<slug>/` and `/fr/<slug>/` (`slug` in `src/data.mjs`).
  An address is kept for good: a slug is never renamed. *(checked: the page exists and the home page links to it)*
- The page says what the sheet says, from the same source, so the two cannot disagree.
- Its title is the name, then what the thing is in the words someone would type (`what` in the copy files): "a Mac
  cleaner", not a slogan. 60 characters at most, name included. *(checked)*
- What machines read (the description of the software: name, system, version, download) comes from `src/data.mjs`
  like everything else. Nothing is written for machines that a visitor cannot also read on the page: no hidden
  text, no page that differs by who is asking.
- Every page is in the sitemap, in both languages. Nothing is blocked in `robots.txt`.

## Every screen

- The site adapts to every width; it is neither a desk design shrunk nor a phone design stretched. Looked at before
  anything is published at 320, 375, 768, 1024, 1440 and 1920 pixels wide, in both languages: no horizontal scroll,
  nothing set in a narrow column, the menu on one line, no orphan tile.
- On a phone, tiles go two to a row and the detail sheet fills the screen.

## Publishing

Before the first change to the site, previews come first. Nothing under `src/`, `docs/` or `scripts/` is edited, and
nothing is committed, pushed, opened as a pull request or merged, until the owner has seen previews of the result and
said yes. A preview is built from a copy, never from the repository, so the repository stays untouched while the owner
decides. A yes covers what was previewed and nothing more.

One change needs no preview: a new version number for a product that already has its download. It is the line
`factory site <product> <version> --pr` writes in `src/data.mjs`, and it moves nothing on the page. Its pull request
may be opened at once; it is still merged only once the owner agrees. Texts, screenshots, layout and a first download
keep the preview.

1. Work on a branch; never commit on `main`.
2. `npm run check` passes.
3. Show the owner the result in the preview before publishing, and say what was not looked at.
4. Open a pull request. The site goes live when it is merged, so it is merged only once its owner agrees.
5. After the deployment, read the live pages and confirm they show what was merged.
