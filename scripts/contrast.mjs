// WCAG 2.x contrast audit of the design tokens against the lightest and darkest places each text colour can sit.
//   node scripts/contrast.mjs        (exit code 1 if any pair misses its target)
//
// The page is one flat black surface with relief painted on it (plates are lit from the top left, wells are
// cut in), so unlike a translucent design the pixels behind a word never depend on what scrolls underneath. We
// still test the worst case: the lightest stop of every plate gradient with the brightest highlight
// on top, and each LED / label colour at its strongest.
//
// Targets (WCAG 2.2 level AAA): normal text >= 7:1, large text (>= 24px, or >= 18.66px bold) >= 4.5:1,
// focus indicator >= 3:1.

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const over = (top, a, base) => top.map((t, i) => t * a + base[i] * (1 - a)); // alpha composite

// ---- tokens: keep in sync with src/styles.css (:root) ---------------------------------------------------------
const T = {
  surface: hex('#0e1523'),
  plateLight: [150, 178, 240].map((v, i) => v * 0.055 + hex('#162034')[i] * 0.945), // lightest stop of --convex, under the plate's cool sheen
  wellLight: hex('#101827'), //  lightest stop of --concave
  ink: hex('#fbf8f0'),
  ink2: hex('#f0ebdf'),
  champagne: hex('#fbe9c0'),
  metalText: hex('#161412'),
  metalDark: hex('#dcd7cd'), // darkest stop of the platinum key
};
const LIT = [255, 244, 226];
const RIM = 0.1; // the brightest inner rim / hover highlight under or near text
const lift = (base, a = RIM) => over(LIT, a, base); // plates and wells: the brightest rim or hover highlight

const rows = [];
const check = (label, fg, bg, target) => {
  const r = ratio(fg, bg);
  rows.push({ label, r, target, ok: r >= target });
};

// the light (body::after): evaluated geometrically. A radial gradient fixed to the viewport (radii in vmax, centre in %
// of the viewport, linear fade to transparent at `stop`), so we walk a grid of points over several viewport shapes and
// keep the brightest pixel. Keep in sync with body::after in styles.css.
const GLOWS = [
  { cx: 0.5, cy: 1, rx: 46, ry: 30, color: [247, 226, 180], a: 0.07, stop: 0.7 }, // it moves sideways: the peak is the same everywhere
];
const brightestLight = () => {
  let best = T.surface;
  for (const [W, H] of [[1440, 900], [1920, 1080], [2560, 1440], [390, 844], [820, 1180], [1024, 768]]) {
    const vmax = Math.max(W, H) / 100;
    for (let y = 0; y <= H; y += H / 60) for (let x = 0; x <= W; x += W / 60) {
      let c = T.surface;
      for (const g of [...GLOWS].reverse()) { // paint the bottom layer first
        const r = Math.hypot((x - g.cx * W) / (g.rx * vmax), (y - g.cy * H) / (g.ry * vmax));
        if (r < g.stop) c = over(g.color, g.a * (1 - r / g.stop), c);
      }
      if (lum(c) > lum(best)) best = c;
    }
  }
  return best;
};
// the backdrop (html::before, body::before): the graphite light at its centre, with the brightest sphere over it, under
// the passing light. Keep in sync with styles.css.
const BACKDROP = { light: [29, 42, 71], lightAlpha: 0.7, sphere: [150, 178, 240], sphereAlpha: 0.1 };
const tinted = brightestLight();
const lit = over(BACKDROP.light, BACKDROP.lightAlpha, T.surface);
const onSurface = over(BACKDROP.sphere, BACKDROP.sphereAlpha, tinted.map((v, i) => v + lit[i] - T.surface[i]));
const onPlate = lift(T.plateLight);
const onWell = lift(T.wellLight);
// each product's colour (tint in data.mjs): its kind label, the tint mixed 34 % into white, on a plate
const TINTS = {"castlebomb":"#e08a3c","turretgarden":"#2fb8c6","ironshuttle":"#ef7a62","alambic":"#ea6a86","supervisor":"#c9a45c","cleaning":"#35c4b2","dock":"#4f7fe6","mobimount":"#58c27a","studio":"#9d8cf5"};
for (const [name, h] of Object.entries(TINTS)) check(`kind label of ${name} on a plate`, hex(h).map((v) => v * 0.34 + 255 * 0.66), onPlate, 7);

for (const [where, bg] of [['the page surface', onSurface], ['a plate (cards, sheet, menus)', onPlate], ['a well (labels, displays, specs)', onWell]]) {
  check(`ink on ${where}`, T.ink, bg, 7);
  check(`ink-2 on ${where}`, T.ink2, bg, 7);
  check(`champagne on ${where}`, T.champagne, bg, 7);
}
// dividing lines (--rule, champagne at .5): held to the 3:1 of meaningful graphics, on the page and on a plate
check('separator line on the page surface (non-text, 3:1)', over([251, 233, 192], 0.5, onSurface), onSurface, 3);
check('separator line on a plate (non-text, 3:1)', over([251, 233, 192], 0.5, onPlate), onPlate, 3);
check('chapter title (large), its darkest metal, on the page surface', hex('#e8d3a0'), onSurface, 4.5);
check('headline (large) on the page surface', hex('#fbf8f0'), onSurface, 4.5);
check('headline italic (large) on the page surface', T.champagne, onSurface, 4.5);

// the nav fade (the surface colour at .96) sits over scrolling content: the menu plates are opaque, so only the fade's own colour matters
check('ink-2 on the pushed-in menu key', T.ink2, onWell, 7);
check('champagne on the pushed-in menu key', T.champagne, onWell, 7);

// the platinum key: dark text on its darkest stop, also while pressed (a brown inner shadow, at most .15 under the text)
check('key text on the platinum key', T.metalText, T.metalDark, 7);
check('key text on the pressed platinum key', T.metalText, over([60, 50, 35], 0.15, T.metalDark), 7);
// the first screen's two keys, on the least contrasted stop of each gradient
check('ink on the ivory key', hex('#161412'), hex('#ddd7cb'), 7);
check('ink on the graphite key', T.ink, hex('#19243d'), 7);

// the LED beside each status word is decoration (the word carries the meaning)
for (const [name, rgb] of [['released', [112, 224, 166]], ['development', [246, 185, 78]], ['lab', [169, 157, 255]], ['unpublished', [197, 205, 220]], ['beta', [111, 176, 242]]]) {
  check(`status LED "${name}" against its well (non-text, 3:1)`, rgb, T.wellLight, 3);
}

check('focus ring (white) vs page surface', hex('#ffffff'), T.surface, 3);
check('focus ring (white) vs platinum key', hex('#ffffff'), T.metalDark, 1); // the 3px gap shows the surface; informational

const pad = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s.padEnd(n));
const real = rows.filter((r) => r.target > 1);
console.log(`${pad('pair', 74)} ${'ratio'.padStart(6)}  target  result`);
for (const r of real) console.log(`${pad(r.label, 74)} ${r.r.toFixed(2).padStart(6)}  ${String(r.target).padStart(4)}:1  ${r.ok ? 'AAA ✓' : 'FAIL ✗'}`);
const failed = real.filter((r) => !r.ok);
console.log(failed.length ? `\n${failed.length} pair(s) below target` : '\nAll pairs meet WCAG 2.2 AAA on the lightest and darkest surfaces.');
process.exit(failed.length ? 1 : 0);
