// English copy. Values are trusted HTML written here: only <a>, <abbr>, <code>, <em>, <strong>, &amp; are used.
// Placeholders: {dockLanguages} {year} {version} {name} {what} {faq}
// Facts (versions, counts, platforms) come from data.mjs; never retype them here.
//
// Voice: plain, a little dry, first person plural. Say the specific thing. Skip the slogans.

export default {
  lang: 'en',

  meta: {
    title: 'TissByte: Hand-woven software. Built for fun.',
    description:
      'TissByte is a small software initiative from France. We make Mac tools and games: CastleBomb, Turret Garden, IronShuttle, Claude AI Supervisor, MacOS Dock, TissByte Cleaning, MobiMount and Alambic DIY.',
    ogAlt: 'TissByte: a chrome italic “TB” monogram on a black background.',
  },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer',
    close: 'Close',
    language: 'Language',
    details: 'Details: {name}',
    previous: 'Previous picture',
    next: 'Next picture',
    download: 'Download {name} for macOS',
  },

  nav: { home: 'Home', projects: 'Products', install: 'FAQ' },

  hero: {
    title1: 'Hand-woven software.',
    title2: 'Built for fun.',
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
    viewRepo: 'View on GitHub',
    kinds: { game: 'Game', app: 'macOS app', lab: 'Experiment' },
    statuses: {
      development: 'In development',
      lab: 'In the lab',
      released: 'Released',
      unpublished: 'Not published',
      beta: 'Beta',
    },
    labels: { version: 'Version', status: 'Status', platform: 'Platform' },
    screenshots: 'Screenshots',
    enlarge: 'enlarge',
    // A product's own page. Its title is what a search result shows: the name, then what the thing is, in the words
    // someone would type (`what` in each item). 60 characters at most, name included.
    pageTitle: '{name}: {what}',
    others: 'See also',
    question: 'A question about {name}?',
    start: 'Everything you need to get started is in the <a href="{faq}">FAQ</a>.',
    items: {
      castlebomb: {
        name: 'CastleBomb',
        what: 'a real-time siege strategy game for Mac',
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
          ['Never the same map twice', 'Every battle is generated: hills, water, woods, weather and season.'],
        ],
        specs: [
          ['Engine', 'Godot 4.7.2, statically typed GDScript'],
          ['Platforms', 'macOS first (Apple silicon and Intel), Android later'],
        ],
      },
      turretgarden: {
        name: 'Turret Garden',
        what: 'a tower defence game for Mac',
        tagline: 'A tower defence across ten worlds: set your turrets, step into the street and stop the Convoy.',
        summary:
          'Turret Garden is our second game, a tower defence across ten worlds. Each one has a heart it cannot lose (a keep, a lighthouse, the rocket home), and a Convoy of armoured vehicles is on its way to flatten it. You set turrets along the road, send a warden down to fight beside them, and every victory weaves a cloth of its own that you keep. It is in beta: it plays from start to finish, and very few people have tried it yet. Twice a wave you can take the last eight seconds of the fight back and play them otherwise.',
        artAlt: 'Turret Garden: by night, a control tower with a lit ring under its cab stands under a column of teal light, in front of a city of lit windows and flying taxis.',
        versionLabel: 'Current build',
        versionNote: 'beta',
        highlights: [
          ['Ten worlds, ten rules', 'A medieval town, a corsair archipelago, a giants’ forge, a base on the moon. Each has its own convoy, its own machine to work and a Leviathan of its own.'],
          ['The Convoy shoots back', 'Rams, guns and drones break your turrets. Mend them, move them, or lose the road.'],
          ['A warden on foot', 'Four wardens to choose from. Walk the street, aim by hand and use their power at the right moment.'],
          ['Every win weaves a cloth', 'Each card you pick leaves a thread. Win, and the cloth is yours to wear on the next run, to unravel or to weave again.'],
        ],
        specs: [
          ['Engine', 'Godot 4.7.2, statically typed GDScript'],
          ['Platforms', 'macOS first (Apple silicon and Intel)'],
          ['Languages', 'French and English'],
        ],
      },
      ironshuttle: {
        name: 'IronShuttle',
        what: 'a train driving simulator for Mac',
        tagline: 'Drive 192 classes of locomotive and 24 high-speed sets on four real lines, from the Alps to the Bugey.',
        summary:
          'IronShuttle is our third game, a train driving simulator. Two lines come with it, from Cluses to Saint-Gervais and from Le Fayet to Chamonix; two more are downloaded from its menu, from Chamonix to Vallorcine and from Bourg-en-Bresse to Bellegarde. The track, the mountains, the woods and the houses are rebuilt from public data. You pick a train, then a journey, and drive from the cab by the signals. It is in beta: all four lines play from end to end, and very few people have tried it yet.',
        artAlt: 'IronShuttle: at sunset, a dark green railcar with orange doors and its headlamps lit crosses a tall stone viaduct between wooded slopes, with mountains behind it.',
        versionLabel: 'Current build',
        versionNote: 'beta',
        galleryLabel: 'The game in pictures',
        gallery: [
          'A TGV on the viaduct of Cize-Bolozon, above the river Ain.',
          'A BB 26000 and its coaches in the Arve valley.',
          'A 241 P late in the day, trailing its steam.',
          'The narrow-gauge railcar, at the foot of the climb to Chamonix.',
          'The cab: speed, brakes, speed control and the stations ahead.',
          'In the rain the rail is slippery and stopping takes longer.',
          'Twenty of the 192 classes of locomotive, all to the same scale.',
          'The bank of journeys: stations, times and the profile of the line.',
        ],
        highlights: [
          ['Four real lines', 'From 15 to 65 kilometres, with their true curves and gradients. The scenery is built ahead of the train and cleared behind it: the whole game weighs 480 MB.'],
          ['From steam to high speed', '192 classes of locomotive built from 1900 to 2023, and 24 high-speed sets, five of them from Japan for the fun of it. Each has its own dimensions, weight, power and livery.'],
          ['Journeys drawn from real ones', 'Twenty-six services to drive, with their stations, their time of departure and their timetable where it is known. Lines run in both directions.'],
          ['The rules of the rail', 'Signals, the vigilance device and speed control, according to the age of the engine. An assisted mode can answer them for you.'],
          ['You feel the weight', 'Grip, gradient and the lag of the air brake all count. Every stop is scored for accuracy and punctuality.'],
        ],
        specs: [
          ['Engine', 'Godot 4.7, train physics and sound in C++'],
          ['Requirements', 'Apple silicon, macOS 14 or later, 1.5 GB of free space'],
          ['Picture', 'Smooth or Ultra; one key saves a 3840 × 2160 photograph'],
          ['Language', 'French'],
          ['Liveries', 'Of their period, in approximate shades and without logos; the railcar’s is invented'],
          ['Data', 'IGN (Licence Ouverte 2.0), © OpenStreetMap contributors (ODbL)'],
        ],
      },
      alambic: {
        name: 'Alambic DIY',
        what: 'e-liquid calculator and mixing guide for Mac',
        tileAlt: 'A phone watching the display of a kitchen scale while a bottle fills on it; the beeps draw closer, then one long note says stop.',
        tagline: 'E-liquid recipes to your taste, one dose at a time, with a syringe or in front of a scale.',
        summary:
          'Say which tastes you want, follow a model, or set your own recipe: Alambic DIY gives every dose in milliliters, with the syringe to take. While you mix, there is one thing on the screen: what to draw, how much, and where the plunger has to stop. Rather weigh? Point an iPhone or a webcam at the display of a kitchen scale: what is left to pour counts down, beeps draw closer, and one long note says stop. Once the bottle is stored, what was poured comes off the stock, and the app prepares its batch number, its label and its record. The bottle rests without its nicotine: the cellar counts the days, then says how much to add. Alambic DIY is in beta: the reading of the scale has been tested on simulated displays so far, so keep an eye on the scale itself.',
        artAlt: 'Alambic DIY while a bottle is being mixed: draw the base, 36.50 ml, with a line where the plunger of the syringe has to stop, and the cylinder filling on the right.',
        versionLabel: 'Current build',
        versionNote: 'beta',
        galleryLabel: 'Screenshots (sample recipes)',
        gallery: [
          'The workshop: one line for each dose, with the syringe to take. Everything folds, the sidebar too.',
          'Create a recipe: a point between sweet and fresh, from two flavors to five, and three recipes that follow.',
          'Follow a model, layer by layer: what each one is for, three flavors to choose from, and the dose.',
          'The guide: making a liquid in seven steps, each with a link to the screen where it is done.',
          'Settings: syringe or scale, your syringes, five themes and the background of the pages.',
          'Components: the products found in shops, with their link, their price per ml and your opinion.',
          'In front of a scale: the camera reads its display, and what is left to pour counts down in large figures.',
          'The label: at true size, with its hazard phrases, on A4 sheets, on a roll or as a PDF.',
          'The stock: the lot, the date and the price of each container, and what is left in it.',
          'The register: every bottle, found by lot, by recipe, by flavor or by brand.',
          'The cellar: the days each batch still rests, the nicotine to add after, and your opinion.',
        ],
        highlights: [
          ['A recipe in four questions', 'Your tastes or a model to follow, their character, the bottle, and the recipe is ready. Simple, layered or complex: from two flavors to five.'],
          ['The right syringe, or the scale', 'The app picks among your syringes and shows where the plunger has to stop. In front of a scale, the next step comes by itself at the right weight.'],
          ['The method, step by step', 'A guide in seven steps, from the choice of flavors to your opinion, and one line of advice where a gesture is made. The nicotine goes in once the bottle has rested.'],
          ['Your flavors, compared', 'Paste the link of a product: it goes under the flavor of your recipes, with its price per milliliter, your stars and your remarks.'],
          ['From stock to register', 'The app puts forward the lot that expires first. If a lot turns out to be bad, the register gives the bottles it went into.'],
        ],
        specs: [
          ['Requires', 'macOS 14 or later, Apple silicon or Intel'],
          ['To measure', 'Syringes, from 1 to 60 ml: say which ones you have. Or a scale whose digits are made of segments, to a tenth of a gram or better, read by an iPhone or a webcam'],
          ['Bottles', '10, 30, 50, 60 and 100 ml in one click, or any other size. Several bottles are mixed as one liquid'],
          ['Bases', 'One base bought already mixed, 50/50 or any other ratio, poured as one dose. Or PG and VG poured apart'],
          ['Boosters', '1, 2, 3 or more in one click, with the strength you get. For any other strength, the app says how many to open'],
          ['Languages', 'English and French'],
          ['Themes', 'Copper, porcelain, sage and raspberry, light, dark or as the Mac is. Goldsmith, always dark. The background of the pages is yours to choose too'],
          ['Labels', 'Three sizes. The hazard phrases follow the nicotine strength; add those the safety sheets of your flavors call for'],
          ['Nicotine', 'For adults. Wear gloves, and keep the base away from children and pets'],
          ['Privacy', 'The camera’s picture is read on your Mac and never saved. The app only goes online to look for a new version: shops open in your browser'],
          ['Install', 'A disk image: drag the app onto Applications'],
          ['First launch', 'Signed ad hoc, not notarized: on macOS 15 or later, open it once, then choose Open Anyway in System Settings, Privacy &amp; Security. On macOS 14, right-click the app, then Open'],
        ],
      },
      supervisor: {
        name: 'Claude AI Supervisor',
        what: 'Claude Code usage in your menu bar',
        tileAlt: "A menu bar and its panel: three coding agents, each with its state and what it has used, and the week’s quota as a ring.",
        tagline: 'Follow your Claude Code projects from the menu bar: quota, running agents and settings.',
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
          ["See it all", "The week and the 5-hour session, with a live countdown. For every session and sub-agent: its task, model, tokens and how full its context is."],
          ["Split the week", "Give each project a share of the quota, and spot the ones that will run dry before the reset."],
          ["Steer", "Change a project’s model, effort or permissions in one click, or let the autopilot go easy on a project that’s running short."],
          ["Local", "By itself it opens no network connection and calls no model: it reads files on your Mac."],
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
        what: 'a Dock on every display of your Mac',
        tileAlt: "Three displays side by side: the macOS Dock on the main one, and one more Dock on each of the other two.",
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
          ["Liquid Glass", "The material of the macOS 26 Dock, with adjustable transparency and a tint of your choice. A plain blur on older systems."],
          ["Behaves like the real thing", "Magnification, bouncing icons, stacks, the Trash, auto-hide and recent apps."],
          ["Your apps are already there", "Whatever is pinned in your Dock on first launch, plus everything that’s running."],
          ["Optional extras", "Keep maximized windows clear of the bar, tiles for minimized windows, notification badges. They need the Accessibility permission."],
          ["{dockLanguages} languages", "English, French, German, Spanish, Italian, Japanese and Simplified Chinese."],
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
        what: 'a Mac cleaner that can put things back',
        tileAlt: "Files that were found, each with a gauge of certainty; the surest go to a bin, and an arrow brings them back.",
        tagline: 'A Mac cleaner that tells you how sure it is of each item, and only removes what it can put back.',
        summary:
          "TissByte Cleaning finds what your Mac no longer needs, tells you how sure it is and why, and only removes what it can put back. It’s a macOS app, with a command-line twin called <code>tbclean</code>.",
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
          ["Four confidence tiers", "Every finding is filed under Sure, Probably, Not sure or Protected. Only “Sure” is ticked in advance."],
          ["It shows its reasoning", "Each finding comes with the evidence behind its confidence, and its doubts. When a yes or a no can settle one, it asks."],
          ["Everything can come back", "Anything that isn’t strictly regenerable goes to the Safety Net: restorable for 30 days, with a one-click Undo."],
          ["Built for developers too", "Build folders, stale worktrees, Xcode, package caches, Docker and local AI models. Uncommitted work protects a folder."],
          ["Private", "It reads files on your Mac and sends nothing about them. No account, no analytics."],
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
        what: 'Android file transfer for Mac, in the Finder',
        tileAlt: 'An Android phone linked by a cable to a Finder window showing its folders.',
        tagline: 'Your Android phone’s files, in a window and in the Finder.',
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
        what: 'AI agents that make games',
        tagline: 'An AI game studio: specialised agents, one pipeline and a visual quality bar.',
        summary:
          'A set of specialised agent roles with one shared process and a quality bar, making games under the direction of a human. It works on two of our games, CastleBomb and Turret Garden. Each one carries its own copy for now, until the studio moves into a repository of its own.',
        artAlt: 'A diagram of the studio pipeline in six steps: direct, build, review, gate, sign off and merge.',
        pipeline: ['Direct', 'Build', 'Review', 'Gate', 'Sign off', 'Merge'],
        highlights: [
          ['The owner decides', 'A human sets the direction and picks between rendered options. The studio challenges, designs, builds, reviews and ships.'],
          ['Lots of roles', 'Around sixty: directors, designers, artists, programmers, reviewers, <abbr title="quality assurance">QA</abbr> and judges, each with its own instructions, tools and model.'],
          ['One pipeline', 'Build, independent review, merge gate, sign-off, squash-merged pull request. Nothing merges because a builder said so.'],
          ['A visual bar', 'Art is judged against an approved image bank, and it ships at 9 out of 10 or not at all.'],
        ],
        specs: [
          ['Status', 'Its own repository is a placeholder for now; the move out of the games is planned'],
          ['Lives today in', 'The <code>.studio</code> folder of CastleBomb and of Turret Garden'],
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

  // What a visitor needs once the download is done: getting past the first launch of an app that is not notarized.
  install: {
    title: "Everything you need to get started",
    why: "Why does macOS ask for a confirmation?",
    intro: "Our apps are distributed directly, without going through the App Store or Apple’s notarization. macOS therefore asks you to confirm their first launch. It happens once per app.",
    how: "How do I open an app the first time?",
    steps: [
      ["Install.","Open the file you downloaded, then drag the app into the Applications folder."],
      ["Launch it once.","Double-click the app. macOS shows a message: click “Done”."],
      ["Allow it.","In System Settings, open Privacy &amp; Security. At the very bottom, click “Open Anyway” and confirm."],
    ],
    older: "On macOS 14 or earlier it is shorter: right-click the app, then “Open”.",
    note: "A question? <a href=\"#top\" data-contact-jump>Write to us</a>",
  },

  // Out to download and still being tuned.
  beta: {
    eyebrow: 'In beta',
    note: 'Ready to try today and still being tuned. Tell us what you find.',
  },

  // What is still being made: no download yet.
  bench: {
    eyebrow: 'On the bench',
    note: 'No public download yet. Ask us if one of them interests you.',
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
