// Single source of truth for every FACT shown on the site.
// Prose lives in copy.mjs and reads these values through {placeholders},
// so a version, a count or a link can never disagree between a row, a sheet and the meta tags.
//
// Versions were checked against release tags and changelogs on 2026-11-22, and the three downloadable apps again on 2026-12-03 (tags win over READMEs).

export const site = {
  url: 'https://tissbyte.github.io',
  org: 'TissByte',
  orgUrl: 'https://github.com/TissByte',
  youtubeUrl: 'https://www.youtube.com/@tissbyte',
  instagramUrl: 'https://www.instagram.com/tissbyte/',
  // The public contact address, kept in two halves on purpose: the page joins them in the browser, so neither the
  // generated HTML nor this file contains a ready-made "name@domain" string for address harvesters to match.
  emailUser: 'tissbyte',
  emailDomain: 'gmail.com',
  year: 2026,
};

// The status badge's colour belongs to the status (released, development, lab), never to the project.
// tint = the product's own colour, taken from its icon. It only dresses its tile (stage, rim, kind label), never body text.
// releases: the public "<Product>-Releases" repository that only carries a project's builds. Every project that has one
// gets the same "Download" key, on its card and in its sheet, pointing at the latest release there.
// public:true shows a "View on GitHub" link to https://github.com/TissByte/<repo>; false shows nothing about the sources.
// slug: the folder of the product's own page (/<slug>/ and /fr/<slug>/). It is an address people keep: never rename one.
// category: what the page tells search engines the app is (a schema.org application category), "UtilitiesApplication" unless said.
export const projects = [
  {
    id: 'castlebomb',
    slug: 'castlebomb',
    tint: '#e08a3c',
    kind: 'game',
    status: 'development',
    version: '0.1.1',
    repo: 'CastleBomb',
    public: false,
    stack: ['Godot 4', 'GDScript', 'macOS'],
    platform: 'macOS',
    icon: 'photo', // cut from the project's own artwork
    art: { kind: 'img', name: 'castlebomb', w: 1920, h: 1080, small: 960, pos: '50% 0%', ratio: '16 / 9' },
  },
  {
    id: 'turretgarden',
    slug: 'turret-garden',
    tint: '#2fb8c6',
    kind: 'game',
    status: 'beta', // out to try, on a shelf of its own until it is tuned
    version: '0.2.3',
    repo: 'TurretGarden',
    public: false,
    releases: 'TurretGarden-Releases',
    stack: ['Godot 4', 'GDScript', 'macOS'],
    platform: 'macOS',
    icon: 'photo', // cut from the project's own artwork
    art: { kind: 'img', name: 'turretgarden', w: 1344, h: 756, small: 960, pos: '50% 50%', ratio: '16 / 9' },
  },
  {
    id: 'ironshuttle',
    slug: 'ironshuttle',
    tint: '#ef7a62',
    kind: 'game',
    status: 'beta',
    version: '0.2.0',
    repo: 'IronShuttle',
    public: false,
    releases: 'IronShuttle-Releases',
    stack: ['Godot 4', 'C++', 'macOS'],
    platform: 'macOS',
    icon: 'photo', // cut from the project's own artwork
    art: { kind: 'img', name: 'ironshuttle', w: 1920, h: 1080, small: 960, pos: '50% 50%', ratio: '16 / 9' },
    // captured in the game itself; captions live in the copy files
    gallery: [
      { name: 'iron-viaduct', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-valley', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-steam', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-mountain', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-cab', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-rain', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-fleet', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
      { name: 'iron-journeys', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 900 },
    ],
  },
  {
    id: 'alambic',
    slug: 'alambic-diy',
    tint: '#ea6a86',
    kind: 'app',
    status: 'beta', // its reading has not met many real scales yet
    version: '0.14.1',
    repo: 'Alambic',
    public: false,
    releases: 'Alambic-Releases',
    stack: ['Swift 6', 'macOS 14+', 'Camera'],
    platform: 'macOS 14+',
    icon: 'app',
    tile: { name: 'alambic-scale', w: 960, h: 320 },
    art: { kind: 'img', name: 'alambic-syringe', w: 1600, h: 1025, small: 900, pos: '50% 0%', ratio: '1600 / 1025' },
    // sample recipes, no one's own
    gallery: [
      { name: 'alb-workshop', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-create', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-model', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-guide', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-settings', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-components', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-scale', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-label', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1078 },
      { name: 'alb-stock', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-register', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
      { name: 'alb-cellar', kind: 'wide', thumb: 900, full: 1600, w: 1600, h: 1025 },
    ],
  },
  {
    id: 'supervisor',
    slug: 'claude-ai-supervisor',
    category: 'DeveloperApplication',
    tint: '#c9a45c',
    kind: 'app',
    status: 'released',
    version: '0.6.0',
    repo: 'claude-ai-supervisor',
    public: false,
    releases: 'Claude-AI-Supervisor-Releases',
    stack: ['Swift + Python', 'macOS 14+', 'Menu bar + CLI'], // the app's own About window credits Swift, SwiftUI and Python
    platform: 'macOS 14+',
    icon: 'app',
    tile: { name: 'supervisor-tower', w: 960, h: 320 },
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
    slug: 'tissbyte-cleaning',
    tint: '#35c4b2',
    kind: 'app',
    status: 'released',
    version: '0.7.2',
    repo: 'TissByte-MacOs-Cleaning',
    public: false,
    releases: 'TissByte-Cleaning-Releases',
    stack: ['Swift', 'macOS 14+', 'App + CLI'],
    platform: 'macOS 14+',
    icon: 'app',
    tile: { name: 'cleaning-tiers', w: 960, h: 320 },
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
    slug: 'macos-dock',
    tint: '#4f7fe6',
    kind: 'app',
    status: 'released',
    version: '0.6.2',
    repo: 'MacOS-Dock',
    public: false,
    releases: 'MacOS-Dock-Releases',
    stack: ['Swift 6', 'macOS 13+', 'Liquid Glass'],
    platform: 'macOS 13+',
    icon: 'app',
    interfaceLanguages: 7,
    tile: { name: 'dock-displays', w: 960, h: 320 },
    art: { kind: 'img', name: 'dock-banner', w: 1400, h: 467, small: 760, pos: '50% 50%', ratio: '3 / 1' },
    // illustrations: drawn for this site (dock-bar) and by the project itself (dock-screens, made for a light page)
    gallery: [
      { name: 'dock-bar', kind: 'svg', w: 960, h: 420 },
      { name: 'dock-screens', kind: 'svg', light: true, w: 960, h: 410 },
    ],
  },
  {
    id: 'mobimount',
    slug: 'mobimount',
    tint: '#58c27a',
    kind: 'app',
    status: 'released',
    version: '2.3.0',
    repo: 'MobiMount',
    public: false,
    releases: 'MobiMount-Releases',
    stack: ['Swift + Python', 'macOS 14+', 'Android'],
    platform: 'macOS 14+, Android',
    icon: 'app',
    tile: { name: 'mobimount-link', w: 960, h: 320 }, // tile = a drawing made for the product's tile, saying in one picture what it does; screenshots stay in its sheet
    art: { kind: 'img', name: 'mobimount-window', w: 1600, h: 1057, small: 900, pos: '50% 0%', ratio: '1600 / 1057' },
  },
  {
    id: 'studio',
    slug: 'tissbyte-gaming-studio',
    tint: '#9d8cf5',
    kind: 'lab',
    status: 'lab',
    version: null,
    repo: 'tissbyte-gaming-studio',
    public: false,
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
