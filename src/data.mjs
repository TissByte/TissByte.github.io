// Single source of truth for every FACT shown on the site.
// Prose lives in copy.mjs and reads these values through {placeholders},
// so a version, a count or a link can never disagree between a row, a sheet and the meta tags.
//
// Versions were checked against release tags and changelogs on 2026-11-22, and the three downloadable apps again on 2026-12-03 (tags win over READMEs).

export const site = {
  url: 'https://tissbyte.github.io',
  org: 'TissByte',
  orgUrl: 'https://github.com/TissByte',
  // The public contact address, kept in two halves on purpose: the page joins them in the browser, so neither the
  // generated HTML nor this file contains a ready-made "name@domain" string for address harvesters to match.
  emailUser: 'tissbyte',
  emailDomain: 'gmail.com',
  year: 2026,
};

// accent = the card's glow (never used for text, so contrast is unaffected).
// The status badge does not use it: its colour belongs to the status (released, development, lab), not to the project.
// releases: the public "<Product>-Releases" repository that only carries a project's builds. Every project that has one
// gets the same "Download" key, on its card and in its sheet, pointing at the latest release there.
// public:true shows a "View on GitHub" link to https://github.com/TissByte/<repo>; false shows nothing about the sources.
export const projects = [
  {
    id: 'castlebomb',
    kind: 'game',
    status: 'development',
    version: '0.1.1',
    repo: 'CastleBomb',
    public: false,
    accent: '#ee8a3c',
    stack: ['Godot 4', 'GDScript', 'macOS'],
    platform: 'macOS',
    icon: 'photo', // cut from the project's own artwork
    art: { kind: 'img', name: 'castlebomb', w: 1920, h: 1080, small: 960, pos: '50% 0%', ratio: '16 / 9' },
  },
  {
    id: 'turretgarden',
    kind: 'game',
    status: 'development',
    version: '0.0.1',
    repo: 'TurretGarden',
    public: false,
    accent: '#f2c063',
    stack: ['Godot 4', 'GDScript', 'macOS'],
    platform: 'macOS',
    icon: 'photo', // cut from the project's own artwork
    art: { kind: 'img', name: 'turretgarden', w: 1344, h: 756, small: 960, pos: '50% 50%', ratio: '16 / 9' },
  },
  {
    id: 'supervisor',
    kind: 'app',
    status: 'released',
    version: '0.6.0',
    repo: 'claude-ai-supervisor',
    public: false,
    releases: 'Claude-AI-Supervisor-Releases',
    accent: '#6fb0f2',
    stack: ['Swift + Python', 'macOS 14+', 'Menu bar + CLI'], // the app's own About window credits Swift, SwiftUI and Python
    platform: 'macOS 14+',
    icon: 'app',
    art: { kind: 'img', name: 'supervisor-cockpit', w: 1400, h: 985, small: 760, pos: '0% 0%', ratio: '3 / 2' },
    // the screenshots from the project's README (wide = windows, tall = the menu-bar panel); captions live in copy.mjs
    gallery: [
      { name: 'sup-edit', kind: 'wide', thumb: 900, full: 1800, w: 1800, h: 1266 },
      { name: 'sup-builder', kind: 'wide', thumb: 900, full: 1800, w: 1800, h: 1266 },
      { name: 'sup-first-launch', kind: 'wide', thumb: 900, full: 1800, w: 1800, h: 1266 },
      { name: 'sup-cockpit-lower', kind: 'wide', thumb: 900, full: 1800, w: 1800, h: 1266 },
      { name: 'sup-stats', kind: 'wide', thumb: 900, full: 1800, w: 1800, h: 1266 },
      { name: 'sup-tuning', kind: 'wide', thumb: 900, full: 1800, w: 1800, h: 1266 },
      { name: 'sup-panel0', kind: 'tall', thumb: 480, full: 952, w: 952, h: 1392 },
      { name: 'sup-panel1', kind: 'tall', thumb: 480, full: 952, w: 952, h: 1392 },
      { name: 'sup-panel2', kind: 'tall', thumb: 480, full: 952, w: 952, h: 1392 },
      { name: 'sup-about', kind: 'tall', thumb: 480, full: 960, w: 960, h: 1422 },
    ],
  },
  {
    id: 'cleaning',
    kind: 'app',
    status: 'released',
    version: '0.7.2',
    repo: 'TissByte-MacOs-Cleaning',
    public: false,
    releases: 'TissByte-Cleaning-Releases',
    accent: '#5ad1c4',
    stack: ['Swift', 'macOS 14+', 'App + CLI'],
    platform: 'macOS 14+',
    icon: 'app',
    art: { kind: 'img', name: 'cleaning-banner', w: 1280, h: 426, small: 760, pos: '50% 50%', ratio: '3 / 1' },
    // the screenshots from the project's README (all on its demo data); captions live in the copy files
    gallery: [
      { name: 'cln-smartscan', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-panel', kind: 'tall', thumb: 480, full: 928, w: 928, h: 1154 },
      { name: 'cln-uninstaller', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-why', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-columns', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-safetynet', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-spacelens', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-developer', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
      { name: 'cln-stats', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1041 },
    ],
  },
  {
    id: 'dock',
    kind: 'app',
    status: 'released',
    version: '0.6.2',
    repo: 'MacOS-Dock',
    public: false,
    releases: 'MacOS-Dock-Releases',
    accent: '#e0b25e',
    stack: ['Swift 6', 'macOS 13+', 'Liquid Glass'],
    platform: 'macOS 13+',
    icon: 'app',
    interfaceLanguages: 7,
    art: { kind: 'img', name: 'dock-banner', w: 1400, h: 467, small: 760, pos: '50% 50%', ratio: '3 / 1' },
    // illustrations: drawn for this site (dock-bar) and by the project itself (dock-screens, made for a light page)
    gallery: [
      { name: 'dock-bar', kind: 'svg', w: 960, h: 420 },
      { name: 'dock-screens', kind: 'svg', light: true, w: 960, h: 410 },
    ],
  },
  {
    id: 'mobimount',
    kind: 'utility',
    status: 'released',
    version: '2.3.0',
    repo: 'MobiMount',
    public: false,
    releases: 'MobiMount-Releases',
    accent: '#4cc2ff',
    stack: ['Swift + Python', 'macOS 14+', 'Android'],
    platform: 'macOS 14+ · Android',
    icon: 'app',
    art: { kind: 'img', name: 'mobimount-window', w: 1600, h: 1057, small: 900, pos: '50% 0%', ratio: '1600 / 1057' },
  },
  {
    id: 'studio',
    kind: 'lab',
    status: 'lab',
    version: null,
    repo: 'tissbyte-gaming-studio',
    public: false,
    accent: '#a99dff',
    stack: ['AI agents', 'Claude Code', 'Godot'],
    art: { kind: 'pipeline', ratio: '3 / 1' },
  },
];

// Derived values: never typed by hand anywhere else.
export const derived = (() => {
  const dock = projects.find((p) => p.id === 'dock');
  return {
    dockLanguages: dock.interfaceLanguages,
    year: site.year,
  };
})();

export const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
