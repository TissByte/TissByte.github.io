// English copy. Values are trusted HTML written here: only <abbr>, <code>, <em>, <strong>, &amp; are used.
// Placeholders: {dockLanguages} {year} {version} {name}
// Facts (versions, counts, platforms) come from data.mjs; never retype them here.
//
// Voice: plain, a little dry, first person plural. Say the specific thing. Skip the slogans.

export default {
  lang: 'en',

  meta: {
    title: 'TissByte: Hand-woven software. Built for fun.',
    description:
      'TissByte is a small software initiative from France. We make Mac tools and games: CastleBomb, Turret Garden, Claude AI Supervisor, MacOS Dock, TissByte Cleaning and MobiMount.',
    ogAlt: 'TissByte: a chrome italic “TB” monogram on a black background.',
  },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    close: 'Close',
    language: 'Language',
    details: 'Details: {name}',
    previous: 'Previous picture',
    next: 'Next picture',
    download: 'Download {name} for macOS',
  },

  nav: { home: 'Home', projects: 'Products', principles: 'Principles' },

  hero: {
    title1: 'Hand-woven software.',
    title2: 'Built for fun.',
    lead: 'We make Mac tools and games for the fun of it, and to make our own days a bit easier.',
    ctaGithub: 'Find us on GitHub',
    ctaContact: 'Contact us',
    bannerAlt: 'TissByte: a chrome, italic “TB” monogram on a black background.',
  },

  projects: {
    eyebrow: 'Products',
    highlights: 'Highlights',
    glance: 'At a glance',
    sourceLabel: 'Source',
    download: 'Download',
    details: 'Details',
    shelfReady: { title: 'Ready to download', note: 'Signed ad hoc, not notarized: each download page shows how to open them.' },
    shelfBench: { title: 'Still on the bench', note: 'No public download yet. Ask us if one of them interests you.' },
    viewRepo: 'View on GitHub',
    kinds: { game: 'Game', app: 'macOS app', utility: 'Utility', lab: 'Experiment' },
    statuses: {
      development: 'In development',
      released: 'Released',
      lab: 'In the lab',
      unpublished: 'Not published',
    },
    labels: { version: 'Version', status: 'Status', platform: 'Platform' },
    screenshots: 'Screenshots',
    enlarge: 'enlarge',
    items: {
      castlebomb: {
        name: 'CastleBomb',
        tagline: 'Raise a walled town, drag your siege engines across the map and knock down the other king’s castle.',
        summary:
          'CastleBomb is our first game, a real-time siege strategy game played against the computer. You start with a castle and a few huts, grow a town around it, train troops and push your siege engines up to the enemy walls until the other king falls. It began life as a turn-based cannon duel, and that first version is still around.',
        artAlt:
          'CastleBomb: a walled medieval town of red-tiled towers and timber houses at golden hour, a lake behind it, a dirt road leading to a rival walled city, and the CastleBomb title above.',
        versionLabel: 'Latest release',
        versionNote: 'the turn-based prototype',
        highlights: [
          ['The town is the economy', 'Houses, farms and workshops go up while the battle is running. Lose a building and you lose whatever it was making.'],
          ['Soldiers are your own people', 'Every company you train is a few fewer hands at home, so you can’t just have an army and a town. You have to choose.'],
          ['Siege engines aim themselves', 'You haul them into position and give them a target. They fire on their own, and the wind bends every shot.'],
          ['Fog of war', 'You only see what your people see. Scout first, or arrive blind.'],
          ['No cheating', 'The <abbr title="computer opponent">CPU</abbr> plays with the same economy, rules and fog that you do.'],
          ['Never the same map twice', 'Every battle is generated: hills, water, woods, weather and season.'],
        ],
        specs: [
          ['Engine', 'Godot 4.7.2, statically typed GDScript'],
          ['Platforms', 'macOS first (Apple silicon and Intel), Android later'],
        ],
      },
      turretgarden: {
        name: 'Turret Garden',
        tagline: 'Hold the road: raise turrets of liquid metal, step down into the street yourself, and stop the Convoy before it reaches the heart of each world.',
        summary:
          'Turret Garden is our second game, a tower defence across ten worlds. Each one has a heart it cannot lose (a keep, a lighthouse, the rocket home), and a Convoy of armoured vehicles is on its way to flatten it. You set turrets along the road, send a warden down to fight beside them, and every victory weaves a cloth of its own that you keep. It is still on the bench: it plays from start to finish, but nobody outside the studio has tried it yet.',
        artAlt: 'Turret Garden: a stone gatehouse keep at dusk at the end of a paved road, chrome turrets on brass rings lining both sides, red war wagons coming through the gate in smoke, timber-framed houses with lit windows.',
        versionLabel: 'Current build',
        versionNote: 'not published yet',
        highlights: [
          ['Ten worlds, ten rules', 'A medieval town, a corsair archipelago, a giants’ forge, a base on the moon. Each has its own convoy, its own machine to work and a Leviathan of its own.'],
          ['The Convoy shoots back', 'Rams, guns and drones break your turrets. Mend them, move them, or lose the road.'],
          ['A warden on foot', 'Four wardens to choose from. Walk the street, aim by hand and use their power at the right moment.'],
          ['Every win weaves a cloth', 'Each card you pick leaves a thread. Win, and the cloth is yours to wear on the next run, to unravel or to weave again.'],
          ['The Long Night', 'A run with no last wave: the Leviathans come one after another, and each one you fell costs you a pact.'],
          ['Never the same run twice', 'Roads, waves and omens are drawn again every time.'],
        ],
        specs: [
          ['Engine', 'Godot 4.7.2, statically typed GDScript'],
          ['Platforms', 'macOS first (Apple silicon and Intel)'],
          ['Languages', 'French and English'],
        ],
      },
      supervisor: {
        name: 'Claude AI Supervisor',
        tagline: 'The control tower for Claude Code: every agent, every model, every token, at a glance.',
        summary:
          'Claude AI Supervisor keeps an eye on every Claude Code project running on your Mac. It shows how much of your weekly quota each one is using, which agents are busy right now and when the quota resets, and it lets you change settings project by project. It’s a menu-bar app, the cockpit, sitting on top of a small command-line tool called <code>sup</code>.',
        artAlt:
          'The cockpit window: the plan limits, the use of each model, the session and the week, then the weekly curve, over a purple wallpaper.',
        gallery: [
          'Editing the dashboard: move, resize, colour or remove each widget.',
          'Building a widget: shape, measure, grouping and period, with a preview on your figures.',
          'First launch: an assumed weekly window, clearly flagged as assumed, and a getting-started card.',
          'Further down the dashboard: projects with their controls inline, and their follow-up.',
          'Statistics: the split by model and by project, what weighs on your limit, and the sessions running now.',
          'One project’s AI settings, with the autopilot profiles.',
          'The menu-bar panel, Projects tab.',
          'The Running tab.',
          'The Advice tab.',
          'The About window.',
        ],
        highlights: [
          ['See it all', 'The week and the 5-hour session, as <code>/usage</code> shows them, with a live countdown. Every session and sub-agent too: its task, model, tokens, speed and how full its context is.'],
          ['A dashboard your way', 'Move, resize and colour the widgets, drop the ones you do not need, or build your own. The menu-bar panel can be tailored too.'],
          ['Split the week', 'Give each project a share of the quota with a draggable bar, and spot the ones that will run dry before the reset.'],
          ['Steer', 'Change a project’s model, sub-agent model, effort or permissions in one click. Or let the autopilot go easy on a project that’s running short.'],
          ['Advice you can act on', 'Slow down. Run <code>/compact</code> on a bloated context. Wake up a sleeping session.'],
          ['It costs nothing to run', 'It reads files on your Mac, opens no network connection and calls no model, so it uses no tokens of its own. The optional instruction inbox, off by default, can start a turn that does. Uninstalling removes everything.'],
          ['A word on signing', 'The app is signed ad hoc, not notarized, so macOS asks you to confirm the first launch. The download page walks you through it.'],
        ],
        specs: [
          ['Requires', 'Apple silicon, macOS 14 or later, Claude Code, python3 3.9+'],
          ['Dependencies', 'None'],
          ['Languages', 'English and French'],
          ['Install', 'Download the DMG and drag the app onto Applications'],
        ],
      },
      dock: {
        name: 'MacOS Dock',
        tagline: 'A Dock for every other screen of your Mac.',
        summary:
          'macOS only shows its Dock on one display at a time. MacOS Dock puts a Dock-style bar on every other display, so your apps stay one click away wherever you’re working. The real Dock is left alone.',
        artAlt: 'MacOS Dock: a navy app icon with a silver gear, beside the chrome name, over a miniature of the bar.',
        galleryLabel: 'Illustrations',
        gallery: [
          'The bar: icons grow under the pointer, a dot marks the running apps, badges show up, a folder fans out as a stack, and the gear opens every setting.',
          'The real Dock stays on your main display. MacOS Dock keeps one on each of the others.',
        ],
        highlights: [
          ['Liquid Glass', 'The same material as the macOS 26 Dock, with adjustable transparency (a plain blur on older systems) and a tint of your choice.'],
          ['Your apps are already there', 'Whatever is pinned in your Dock on first launch, plus everything that’s running, with a dot under the running ones.'],
          ['Behaves like the real thing', 'Magnification, bouncing icons, stacks, the Trash, auto-hide and recent apps.'],
          ['Optional extras', 'Keep maximized windows clear of the bar, give minimized windows a tile, show notification badges. They need the Accessibility permission, and granting it is up to you.'],
          ['{dockLanguages} languages', 'English, French, German, Spanish, Italian, Japanese and Simplified Chinese.'],
          ['Writes very little', 'Only its own preferences and crash reports.'],
        ],
        specs: [
          ['Requires', 'macOS 13 or later, Apple silicon or Intel, at least two displays'],
          ['Tested on', 'macOS 26'],
          ['Built with', 'Swift 6 and the Command Line Tools, no Xcode'],
          ['First launch', 'Signed ad hoc, not notarized: allow it in System Settings, Privacy &amp; Security, Open Anyway'],
          ['Install', 'Download the zip, unzip it and move the app to Applications'],
        ],
      },
      cleaning: {
        name: 'TissByte Cleaning',
        tagline: 'A Mac cleaner that knows what it knows, says where it doubts, and can always put things back.',
        summary:
          'TissByte Cleaning finds what your Mac no longer needs, tells you how sure it is and why, and only removes what it can put back. It’s a macOS app, with a command-line twin called <code>tbclean</code>, built on one idea: a cleaner is only worth trusting if it can say “I’m sure” and “I’m not sure” and mean both. It started from a real clean-up, a developer’s Mac at 92% full, 80 GB of it profiler traces in a temporary folder that no cleaner shows.',
        artAlt:
          'TissByte Cleaning: a matte black app icon showing a chrome disk filled to scale, beside the TissByte monogram, the chrome name and the four confidence tiers: Sure, Probably, Not sure and Protected.',
        galleryLabel: 'Screenshots (demo data)',
        gallery: [
          'Smart Scan: what is sure to go, the four tiers and the disk shown to scale.',
          'The menu-bar panel: free space, the disk-full forecast, the Safety Net and storage health.',
          'The uninstaller: an app and everything it left in your Library, each path with how it was matched.',
          'The Why inspector: the reasoning behind a confidence, and a serious doubt you can answer with Yes or No.',
          'Results in three columns: Sure, Probably and Not sure, each finding with its doubt. Only “Sure” is ticked in advance.',
          'The Safety Net: what is held, the expiry countdown, restore one item or a whole run.',
          'Space Lens: where the disk went, as blocks or bubbles.',
          'Developer: projects, the work trees left by AI agents, and what the Guardian protects.',
          'Statistics: free space over time with its forecast, storage health and a marker at each clean.',
        ],
        highlights: [
          ['Four tiers', 'Every finding lands in Sure, Probably, Not sure or Protected. Only “Sure” is ticked for the one-click clean, and what the engine can’t identify is never offered for removal. The first three sit side by side, each with its total; protected items fold underneath.'],
          ['It shows its reasoning', 'Each finding comes with the evidence behind its confidence (“its tool rebuilds it”, “not opened for 94 days”, “a script elsewhere mentions it”) and its named doubts. When a yes or a no can settle one, it asks, remembers and re-assesses on the spot.'],
          ['Safe by construction', 'Nine gates, called the Guardian, decide when a finding is built and again, from scratch, at the instant of removal. Anything that isn’t strictly regenerable goes to the Safety Net: restorable for 30 days, with a one-click Undo. When one refuses, it lists the steps to unblock the item.'],
          ['Smart about developers', 'Build folders found by project marker, git-aware (uncommitted work protects a folder), stale worktrees, Xcode, package caches, Docker and every local AI model, with who still references it.'],
          ['Where did the disk go?', 'The whole volume shown to scale, Space Lens in blocks or bubbles, and real statistics: free space over time with a disk-full forecast, storage health and what’s growing. You can also clean from the map: the Guardian judges the item first.'],
          ['An uninstaller that shows its work', 'An app and everything it left in your Library, each path with how it was matched. What looks like your data is never ticked for you.'],
          ['Private', 'It reads files on your Mac and sends nothing about them. No account, no analytics; it goes online only when you ask it to look for an update, and uninstalling removes everything it wrote.'],
        ],
        specs: [
          ['Requires', 'macOS 14 or later (the Liquid Glass look needs macOS 26, older systems get a blur)'],
          ['Built with', 'Swift and the Command Line Tools, no Xcode and no dependencies'],
          ['First launch', 'Signed ad hoc, not notarized: right-click the app, then Open'],
          ['Install', 'Download the DMG and drag the app onto Applications'],
        ],
      },
      mobimount: {
        name: 'MobiMount',
        tagline: 'Your Android phone’s files in a window and in the Finder. No kernel extension, no admin password, no developer option.',
        summary:
          'macOS has no native Android support: plug a phone in and nothing happens. MobiMount bridges two things that are already there, Apple’s camera framework, which can speak MTP (Android’s file-transfer protocol) to a plugged phone, and the WebDAV client built into macOS. A small menu-bar app and a local server translate between them, so the phone opens in its own window and shows up in the Finder.',
        highlights: [
          ['Plug in and browse', 'The phone’s files open as a grid, a list or columns as in the Finder, with thumbnails. Photos preview over the whole window and videos play straight from the phone.'],
          ['Drag both ways', 'Between the Mac and the phone, and from folder to folder on the phone. Nothing is ever replaced: a name already taken gets a number, or the move is refused.'],
          ['Cleaning, with a way back', 'Thumbnails, Android’s and Samsung’s trash, old installers, WhatsApp media and duplicates. What can’t be made again is first copied to a safety net on the Mac.'],
          ['Nothing to switch on', 'No kernel extension, no admin password and no developer option on the phone.'],
        ],
        artAlt: 'MobiMount’s window: the camera folder of a phone as a grid of photos, all invented files, beside a sidebar of places, cleaning and the safety net.',
        specs: [
          ['Requires', 'macOS 14 or later, Apple’s Command Line Tools and a USB data cable'],
          ['Tested on', 'macOS 27 with a Samsung Galaxy S24+'],
          ['Install', 'A disk image: drag the app onto Applications'],
          ['First launch', 'Signed ad hoc, not notarized: on macOS 15 or later, open it once, then choose Open Anyway in System Settings, Privacy &amp; Security. On macOS 14, right-click the app, then Open'],
          ['Limits', 'One phone at a time, and only its first storage'],
        ],
      },
      studio: {
        name: 'TissByte Gaming Studio',
        tagline: 'An AI game studio: specialised agents, one pipeline and a visual quality bar.',
        summary:
          'A set of specialised agent roles with one shared process and a quality bar, making games under the direction of a human. It lives inside CastleBomb for now, and will get its own repository once a second project needs it.',
        artAlt: 'A diagram of the studio pipeline in six steps: direct, build, review, gate, sign off and merge.',
        pipeline: ['Direct', 'Build', 'Review', 'Gate', 'Sign off', 'Merge'],
        highlights: [
          ['The owner decides', 'A human sets the direction and picks between rendered options. The studio challenges, designs, builds, reviews and ships.'],
          ['Lots of roles', 'Around sixty: directors, designers, artists, programmers, reviewers, <abbr title="quality assurance">QA</abbr> and judges, each with its own instructions, tools and model.'],
          ['One pipeline', 'Build, independent review, merge gate, sign-off, squash-merged pull request. Nothing merges because a builder said so.'],
          ['A visual bar', 'Art is judged against an approved image bank, and it ships at 9 out of 10 or not at all.'],
        ],
        specs: [
          ['Status', 'A placeholder for now; the move out of CastleBomb is planned'],
          ['Lives today in', 'CastleBomb’s <code>.studio</code> folder'],
          ['Will provide', 'An installable studio, a merge gate for Godot projects, visual judging and a licence-safe asset pipeline'],
        ],
      },
    },
  },

  // The contact menu behind the "Contact us" button.
  contact: {
    label: 'Contact options',
    write: 'Write an email',
    copy: 'Copy the address',
    copied: 'Address copied',
    gmail: 'Open in Gmail',
    subject: 'Hello TissByte',
    plain: 'Contact us:',
  },

  // The closing strip: what you can count on. Privacy first, on purpose.
  promises: {
    title: 'What you can count on',
    items: [
      {
        icon: 'lock',
        title: 'Nothing leaves your Mac',
        text: 'Our apps send nothing about you or your files. Every change is announced before it is made, and uninstalling leaves nothing behind.',
        more: 'No account and no analytics. TissByte Cleaning goes online only when you ask it to look for an update, and in it whatever can’t simply be rebuilt waits 30 days in a Safety Net, one click from coming back.',
      },
      {
        icon: 'chip',
        title: 'Native, by choice',
        text: 'Swift and AppKit, with no Xcode to install. Where a script is enough, plain Python without a single dependency.',
        more: 'macOS Dock is written in Swift 6. MobiMount asks for no kernel extension and no admin password: nothing touches your phone unless you do.',
      },
      {
        icon: 'check',
        title: 'Limits, stated up front',
        text: 'Every README sets out its own. Our builds are signed ad hoc, not notarized: we say so, and show you how to open them.',
        more: 'On first launch, macOS asks you to confirm. Each product also shows where it stands: available, in development or still in the lab.',
      },
      {
        icon: 'flask',
        title: 'Proven before it is shown',
        text: 'The game’s rules run on a deterministic engine, tested and balanced machine against machine. In its code, a warning is an error.',
        more: 'In our game studio, an independent review and a sign-off come before any merge. Nothing goes in on its author’s word alone.',
      },
    ],
  },

  footer: {
    madeIn: 'Made in France',
    rights: '© {year} TissByte',
  },

  notFound: {
    title: 'Page not found | TissByte',
    heading: 'This thread leads nowhere.',
    text: 'The page you were looking for doesn’t exist, or it has moved.',
    cta: 'Back to the home page',
  },
};
