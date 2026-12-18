// Copie française. Même structure que copy.en.mjs (le build compare les deux et échoue au moindre écart).
// Les valeurs sont du HTML de confiance : seuls <abbr>, <code>, <em>, <strong>, &amp; sont utilisés.
// Placeholders : {dockLanguages} {year} {version} {name}
//
// Voix : simple, un peu pince-sans-rire, « nous », vouvoiement. On dit la chose précise, pas de slogans.
// On écrit des espaces ordinaires avant : ; ! ? % et autour des « » : src/langs.mjs les remplace par des
// espaces insécables à la compilation (typographie française).

export default {
  lang: 'fr',

  meta: {
    title: 'TissByte : Des logiciels tissés main. Faits pour le plaisir.',
    description:
      'TissByte est une petite initiative logicielle française. Nous faisons des outils et des jeux pour Mac : CastleBomb, Turret Garden, Claude AI Supervisor, MacOS Dock, TissByte Cleaning et MobiMount.',
    ogAlt: 'TissByte : un monogramme « TB » chromé, en italique, sur fond noir.',
  },

  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    close: 'Fermer',
    language: 'Langue',
    details: 'Détails : {name}',
    previous: 'Image précédente',
    next: 'Image suivante',
    download: 'Télécharger {name} pour macOS',
  },

  nav: { home: 'Accueil', projects: 'Produits', principles: 'Principes' },

  hero: {
    title1: 'Des logiciels tissés main.',
    title2: 'Faits pour le plaisir.',
    lead: 'Nous faisons des outils et des jeux pour Mac, pour le plaisir, et pour nous simplifier un peu la vie.',
    ctaGithub: 'Nous suivre sur GitHub',
    ctaContact: 'Nous contacter',
    bannerAlt: 'TissByte : un monogramme « TB » chromé, en italique, sur fond noir.',
  },

  projects: {
    eyebrow: 'Produits',
    highlights: 'Points forts',
    glance: 'En bref',
    sourceLabel: 'Source',
    download: 'Télécharger',
    details: 'Détails',
    shelfReady: { title: 'Prêtes à télécharger', note: 'Signées ad hoc, pas notarisées : chaque page de téléchargement explique comment les ouvrir.' },
    shelfBench: { title: 'Encore sur l’établi', note: 'Pas encore de téléchargement public. L’un d’eux vous intéresse ? Écrivez-nous.' },
    viewRepo: 'Voir sur GitHub',
    kinds: { game: 'Jeu', app: 'App macOS', utility: 'Utilitaire', lab: 'Expérience' },
    statuses: {
      development: 'En développement',
      released: 'Disponible',
      lab: 'Au labo',
      unpublished: 'Non publié',
    },
    labels: { version: 'Version', status: 'Statut', platform: 'Plateforme' },
    screenshots: 'Captures d’écran',
    enlarge: 'agrandir',
    items: {
      castlebomb: {
        name: 'CastleBomb',
        tagline: 'Bâtissez une cité fortifiée, traînez vos machines de siège à travers la carte et faites tomber le château du roi d’en face.',
        summary:
          'CastleBomb est notre premier jeu, un jeu de stratégie de siège en temps réel, contre l’ordinateur. Vous partez d’un château et de quelques huttes, vous faites grandir une ville tout autour, vous entraînez des troupes et vous poussez vos machines de siège jusqu’aux remparts ennemis, jusqu’à la chute de l’autre roi. Il est né comme un duel de canons au tour par tour, et cette première version existe toujours.',
        artAlt:
          'CastleBomb : une ville médiévale fortifiée, aux tours de tuiles rouges et aux maisons à colombages, dans la lumière dorée du soir, un lac derrière elle, un chemin de terre menant à une cité rivale fortifiée, et le titre CastleBomb au-dessus.',
        versionLabel: 'Dernière version',
        versionNote: 'le prototype au tour par tour',
        highlights: [
          ['La ville fait l’économie', 'Maisons, fermes et ateliers sortent de terre pendant que la bataille se déroule. Perdez un bâtiment et vous perdez ce qu’il produisait.'],
          ['Les soldats sont vos propres gens', 'Chaque compagnie entraînée, ce sont quelques bras de moins à la maison : impossible d’avoir à la fois une armée et une ville. Il faut choisir.'],
          ['Les machines de siège visent seules', 'Vous les hissez en position et leur désignez une cible. Elles tirent d’elles-mêmes, et le vent dévie chaque tir.'],
          ['Brouillard de guerre', 'Vous ne voyez que ce que voient vos gens. Envoyez des éclaireurs d’abord, ou avancez à l’aveugle.'],
          ['Pas de triche', 'L’ordinateur joue avec la même économie, les mêmes règles et le même brouillard que vous.'],
          ['Jamais deux fois la même carte', 'Chaque bataille est générée : collines, eau, forêts, météo et saison.'],
        ],
        specs: [
          ['Moteur', 'Godot 4.7.2, GDScript à typage statique'],
          ['Plateformes', 'macOS d’abord (Apple silicon et Intel), Android ensuite'],
        ],
      },
      turretgarden: {
        name: 'Turret Garden',
        tagline: 'Tenez la route : dressez des tourelles de métal liquide, descendez vous-même dans la rue et arrêtez le Convoi avant qu’il n’atteigne le cœur de chaque monde.',
        summary:
          'Turret Garden est notre deuxième jeu, un tower defense à travers dix mondes. Chacun a un cœur qu’il ne peut pas perdre (un donjon, un phare, la fusée du retour), et un Convoi de véhicules blindés vient le mettre à plat. Vous posez des tourelles le long de la route, vous envoyez un gardien se battre à leurs côtés, et chaque victoire tisse une étoffe unique que vous gardez. Il est encore sur l’établi : il se joue du début à la fin, mais personne en dehors du studio ne l’a encore essayé.',
        artAlt: 'Turret Garden : un donjon de pierre au crépuscule au bout d’une route pavée, des tourelles chromées sur des anneaux de laiton de chaque côté, des chariots de guerre rouges qui passent la porte dans la fumée, des maisons à colombages aux fenêtres éclairées.',
        versionLabel: 'Version en cours',
        versionNote: 'pas encore publiée',
        highlights: [
          ['Dix mondes, dix règles', 'Un bourg médiéval, un archipel corsaire, une forge de géants, une base sur la Lune. Chacun a son convoi, sa machine à actionner et son propre Léviathan.'],
          ['Le Convoi riposte', 'Béliers, canons et drones cassent vos tourelles. Réparez-les, déplacez-les, ou perdez la route.'],
          ['Un gardien à pied', 'Quatre gardiens au choix. Marchez dans la rue, visez à la main et lancez leur capacité au bon moment.'],
          ['Chaque victoire tisse une étoffe', 'Chaque carte choisie laisse un fil. Gagnez, et l’étoffe est à vous : à porter à la partie suivante, à défaire ou à retisser.'],
          ['La Longue Nuit', 'Une partie sans dernière vague : les Léviathans se succèdent, et chacun de ceux que vous abattez vous coûte un pacte.'],
          ['Jamais deux fois la même partie', 'Routes, vagues et dépêches sont tirées à nouveau à chaque fois.'],
        ],
        specs: [
          ['Moteur', 'Godot 4.7.2, GDScript à typage statique'],
          ['Plateformes', 'macOS d’abord (Apple silicon et Intel)'],
          ['Langues', 'Français et anglais'],
        ],
      },
      supervisor: {
        name: 'Claude AI Supervisor',
        tagline: 'La tour de contrôle de Claude Code : chaque agent, chaque modèle, chaque token, d’un coup d’œil.',
        summary:
          'Claude AI Supervisor garde un œil sur tous les projets Claude Code qui tournent sur votre Mac. Il montre quelle part de votre quota hebdomadaire chacun consomme, quels agents sont occupés en ce moment et quand le quota se réinitialise, et il vous laisse régler les paramètres projet par projet. C’est une application de barre des menus, le cockpit, posée sur un petit outil en ligne de commande appelé <code>sup</code>.',
        artAlt:
          'La fenêtre du cockpit : les limites du forfait, la consommation par modèle, la session et la semaine, puis la courbe hebdomadaire, devant un fond d’écran violet.',
        gallery: [
          'La modification du tableau de bord : déplacer, redimensionner, colorer ou retirer chaque widget.',
          'La création d’un widget : forme, mesure, regroupement et période, avec un aperçu sur vos chiffres.',
          'Premier lancement : une fenêtre hebdomadaire supposée, clairement signalée comme telle, et une carte de prise en main.',
          'Plus bas dans le tableau de bord : les projets avec leurs contrôles intégrés, et leur suivi.',
          'Les statistiques : la répartition par modèle et par projet, ce qui pèse sur votre limite et les sessions en cours.',
          'Les réglages d’IA d’un projet, avec les profils du pilote automatique.',
          'Le panneau de la barre des menus, onglet Projets.',
          'L’onglet En cours.',
          'L’onglet Conseils.',
          'La fenêtre À propos.',
        ],
        highlights: [
          ['Tout voir', 'La semaine et la session de 5 heures, telles que les montre <code>/usage</code>, avec un compte à rebours en direct. Chaque session et chaque sous-agent aussi : sa tâche, son modèle, ses tokens, sa vitesse et le remplissage de son contexte.'],
          ['Un tableau de bord à votre façon', 'Déplacez, redimensionnez et colorez les widgets, retirez ceux dont vous n’avez pas besoin ou créez les vôtres. Le panneau de la barre des menus se personnalise aussi.'],
          ['Répartir la semaine', 'Donnez à chaque projet une part du quota avec une barre à faire glisser, et repérez ceux qui seront à sec avant la réinitialisation.'],
          ['Piloter', 'Changez le modèle, le modèle des sous-agents, l’effort ou les permissions d’un projet en un clic. Ou laissez le pilote automatique ménager un projet dont le quota s’épuise.'],
          ['Des conseils concrets', 'Ralentir. Lancer <code>/compact</code> sur un contexte surchargé. Réveiller une session endormie.'],
          ['Il ne coûte rien à faire tourner', 'Il lit des fichiers sur votre Mac, n’ouvre aucune connexion réseau et n’appelle aucun modèle : il ne consomme donc aucun token par lui-même. La boîte d’instructions, facultative et désactivée par défaut, peut lancer un tour qui en consomme. La désinstallation retire tout.'],
          ['Un mot sur la signature', 'L’application est signée ad hoc, pas notarisée : macOS vous demande donc de confirmer le premier lancement. La page de téléchargement vous guide pas à pas.'],
        ],
        specs: [
          ['Prérequis', 'Apple silicon, macOS 14 ou plus récent, Claude Code, python3 3.9+'],
          ['Dépendances', 'Aucune'],
          ['Langues', 'Anglais et français'],
          ['Installation', 'Téléchargez le DMG et glissez l’app dans Applications'],
        ],
      },
      dock: {
        name: 'MacOS Dock',
        tagline: 'Un Dock pour chacun des autres écrans de votre Mac.',
        summary:
          'macOS n’affiche son Dock que sur un seul écran à la fois. MacOS Dock place une barre façon Dock sur chacun des autres écrans, pour que vos apps restent à un clic où que vous travailliez. Le vrai Dock n’est pas touché.',
        artAlt: 'MacOS Dock : une icône d’app bleu marine avec un engrenage argenté, à côté du nom en chrome, au-dessus d’une miniature de la barre.',
        galleryLabel: 'Illustrations',
        gallery: [
          'La barre : les icônes grossissent sous le pointeur, un point signale les apps ouvertes, les pastilles s’affichent, un dossier se déploie en pile, et l’engrenage ouvre tous les réglages.',
          'Le vrai Dock reste sur votre écran principal. MacOS Dock en garde un sur chacun des autres.',
        ],
        highlights: [
          ['Liquid Glass', 'Le même matériau que le Dock de macOS 26, avec une transparence réglable (un simple flou sur les systèmes plus anciens) et la teinte de votre choix.'],
          ['Vos apps y sont déjà', 'Tout ce qui est épinglé dans votre Dock au premier lancement, plus tout ce qui tourne, avec un point sous les apps ouvertes.'],
          ['Se comporte comme l’original', 'Agrandissement, icônes qui rebondissent, piles, Corbeille, masquage automatique et apps récentes.'],
          ['Extras facultatifs', 'Garder les fenêtres agrandies à l’écart de la barre, donner une vignette aux fenêtres réduites, afficher les pastilles de notification. Ils demandent l’autorisation Accessibilité, et c’est à vous de décider de l’accorder.'],
          ['{dockLanguages} langues', 'Anglais, français, allemand, espagnol, italien, japonais et chinois simplifié.'],
          ['Écrit très peu', 'Seulement ses propres préférences et ses rapports de plantage.'],
        ],
        specs: [
          ['Prérequis', 'macOS 13 ou plus récent, Apple silicon ou Intel, au moins deux écrans'],
          ['Testé sur', 'macOS 26'],
          ['Compilé avec', 'Swift 6 et les Command Line Tools, sans Xcode'],
          ['Premier lancement', 'Signée ad hoc, pas notarisée : autorisez-la dans Réglages Système, Confidentialité et sécurité, Ouvrir quand même'],
          ['Installation', 'Téléchargez le zip, décompressez-le et placez l’app dans Applications'],
        ],
      },
      cleaning: {
        name: 'TissByte Cleaning',
        tagline: 'Un nettoyeur de Mac qui sait ce qu’il sait, dit où il doute, et peut toujours tout remettre en place.',
        summary:
          'TissByte Cleaning trouve ce dont votre Mac n’a plus besoin, vous dit à quel point il en est sûr et pourquoi, et ne supprime que ce qu’il peut remettre en place. C’est une app macOS, avec un jumeau en ligne de commande appelé <code>tbclean</code>, construite sur une idée : un nettoyeur ne mérite la confiance que s’il sait dire « j’en suis sûr » et « je n’en suis pas sûr », et le pense dans les deux cas. Tout est parti d’un vrai grand ménage, le Mac d’un développeur rempli à 92 %, dont 80 Go de traces de profilage dans un dossier temporaire qu’aucun nettoyeur n’affiche.',
        artAlt:
          'TissByte Cleaning : une icône d’app noir mat montrant un disque chromé rempli à l’échelle, à côté du monogramme TissByte, du nom en chrome et des quatre niveaux de confiance : Sûr, Probable, Pas sûr et Protégé.',
        galleryLabel: 'Captures d’écran (données de démonstration)',
        gallery: [
          'Smart Scan : ce qui part à coup sûr, les quatre niveaux et le disque à l’échelle.',
          'Le panneau de la barre des menus : l’espace libre, la prévision de disque plein, le Safety Net et la santé du stockage.',
          'Le désinstallateur : une app et tout ce qu’elle a laissé dans votre Bibliothèque, chaque chemin avec la façon dont il a été rattaché.',
          'L’inspecteur « Pourquoi » : le raisonnement derrière une confiance, et un doute sérieux auquel vous répondez par oui ou par non.',
          'Les résultats en trois colonnes : Sûr, Probable et Pas sûr, chaque résultat avec son doute. Seul « Sûr » est coché d’avance.',
          'Le Safety Net : ce qui est conservé, le compte à rebours avant expiration, la restauration d’un élément ou d’un nettoyage entier.',
          'Space Lens : où est passé le disque, en blocs ou en bulles.',
          'Développeur : les projets, les worktrees laissés par les agents IA, et ce que le Guardian protège.',
          'Statistiques : l’espace libre dans le temps avec sa prévision, la santé du stockage et un repère à chaque nettoyage.',
        ],
        highlights: [
          ['Quatre niveaux', 'Chaque résultat tombe dans Sûr, Probable, Pas sûr ou Protégé. Seul « Sûr » est coché pour le nettoyage en un clic, et ce que le moteur ne sait pas identifier n’est jamais proposé à la suppression. Les trois premiers sont côte à côte, chacun avec son total ; les éléments protégés se replient dessous.'],
          ['Il montre son raisonnement', 'Chaque résultat vient avec les indices derrière sa confiance (« son outil le régénère », « non ouvert depuis 94 jours », « un script ailleurs le mentionne ») et ses doutes nommés. Quand un oui ou un non peut en lever un, il pose la question, s’en souvient et réévalue sur-le-champ.'],
          ['Sûr par construction', 'Neuf contrôles, le Guardian, décident quand un résultat est construit, puis de nouveau, de zéro, à l’instant de la suppression. Tout ce qui n’est pas strictement régénérable va dans le Safety Net : restaurable 30 jours, annulation en un clic. Quand l’un refuse, les étapes pour débloquer l’élément sont indiquées.'],
          ['Malin pour les développeurs', 'Dossiers de build repérés par leur fichier marqueur, conscient de git (le travail non commité protège un dossier), worktrees obsolètes, Xcode, caches de paquets, Docker et tous les modèles d’IA locaux, avec qui les référence encore.'],
          ['Où est passé le disque ?', 'Tout le volume à l’échelle, Space Lens en blocs ou en bulles, et de vraies statistiques : l’espace libre dans le temps avec prévision de disque plein, la santé du stockage et ce qui grossit. On peut aussi nettoyer depuis la carte : le Guardian juge l’élément d’abord.'],
          ['Un désinstallateur qui montre son travail', 'Une app et tout ce qu’elle a laissé dans votre Bibliothèque, chaque chemin avec la façon dont il a été rattaché. Ce qui ressemble à vos données n’est jamais coché pour vous.'],
          ['Privé', 'Il lit des fichiers sur votre Mac et n’en envoie rien. Pas de compte, pas de mesure d’audience : il ne se connecte que si vous lui demandez de chercher une mise à jour, et la désinstallation retire tout ce qu’il a écrit.'],
        ],
        specs: [
          ['Prérequis', 'macOS 14 ou plus récent (le rendu Liquid Glass demande macOS 26, les systèmes plus anciens ont un flou)'],
          ['Compilé avec', 'Swift et les Command Line Tools, sans Xcode et sans dépendances'],
          ['Premier lancement', 'Signée ad hoc, pas notarisée : clic droit sur l’app, puis Ouvrir'],
          ['Installation', 'Téléchargez le DMG et glissez l’app dans Applications'],
        ],
      },
      mobimount: {
        name: 'MobiMount',
        tagline: 'Les fichiers de votre téléphone Android dans une fenêtre et dans le Finder. Sans extension du noyau, sans mot de passe administrateur, sans option développeur.',
        summary:
          'macOS ne gère pas Android : branchez un téléphone et rien ne se passe. MobiMount relie deux choses déjà présentes, le cadre logiciel d’Apple pour les appareils photo, capable de parler MTP (le protocole de transfert de fichiers d’Android) à un téléphone branché, et le client WebDAV intégré à macOS. Une petite app de barre des menus et un serveur local font la traduction : le téléphone s’ouvre dans sa propre fenêtre et apparaît dans le Finder.',
        highlights: [
          ['Brancher et parcourir', 'Les fichiers du téléphone s’affichent en grille, en liste ou en colonnes comme dans le Finder, avec des vignettes. Les photos s’ouvrent sur toute la fenêtre et les vidéos se lisent directement depuis le téléphone.'],
          ['Glisser dans les deux sens', 'Entre le Mac et le téléphone, et d’un dossier à l’autre sur le téléphone. Rien n’est jamais remplacé : un nom déjà pris reçoit un numéro, ou le déplacement est refusé.'],
          ['Un nettoyage réversible', 'Vignettes, corbeilles d’Android et de Samsung, anciens installateurs, médias WhatsApp et doublons. Ce qui ne peut pas être refait est d’abord copié dans un filet de sécurité sur le Mac.'],
          ['Rien à activer', 'Pas d’extension du noyau, pas de mot de passe administrateur, pas d’option développeur sur le téléphone.'],
        ],
        artAlt: 'La fenêtre de MobiMount : le dossier de l’appareil photo d’un téléphone en grille, avec des fichiers inventés, à côté d’une barre latérale (emplacements, nettoyage, filet de sécurité).',
        specs: [
          ['Prérequis', 'macOS 14 ou plus récent, les Command Line Tools d’Apple et un câble USB de données'],
          ['Testé sur', 'macOS 27 avec un Samsung Galaxy S24+'],
          ['Installation', 'Une image disque : glisser l’app dans Applications'],
          ['Premier lancement', 'Signée ad hoc, non notarisée : sur macOS 15 ou plus récent, l’ouvrir une fois puis choisir « Ouvrir quand même » dans Réglages Système, Confidentialité et sécurité. Sur macOS 14, clic droit sur l’app, puis Ouvrir'],
          ['Limites', 'Un téléphone à la fois, et seulement son premier espace de stockage'],
        ],
      },
      studio: {
        name: 'TissByte Gaming Studio',
        tagline: 'Un studio de jeux à base d’IA : des agents spécialisés, un seul pipeline et un niveau d’exigence visuel.',
        summary:
          'Un ensemble de rôles d’agents spécialisés, avec un processus commun et un niveau d’exigence, qui fabriquent des jeux sous la direction d’un humain. Il vit pour l’instant dans CastleBomb, et aura son propre dépôt dès qu’un deuxième projet en aura besoin.',
        artAlt: 'Un schéma du pipeline du studio en six étapes : diriger, réaliser, relire, contrôler, valider et fusionner.',
        pipeline: ['Diriger', 'Réaliser', 'Relire', 'Contrôler', 'Valider', 'Fusionner'],
        highlights: [
          ['Le propriétaire décide', 'Un humain donne la direction et choisit entre des options rendues à l’écran. Le studio conteste, conçoit, construit, relit et livre.'],
          ['Beaucoup de rôles', 'Une soixantaine : directeurs, concepteurs, artistes, programmeurs, relecteurs, <abbr title="assurance qualité">QA</abbr> et juges, chacun avec ses propres consignes, ses outils et son modèle.'],
          ['Un seul pipeline', 'Construction, relecture indépendante, barrière de fusion, validation, pull request fusionnée en squash. Rien n’est fusionné parce qu’un constructeur l’a dit.'],
          ['Une exigence visuelle', 'L’art est jugé par rapport à une banque d’images approuvée, et il ne sort qu’à 9 sur 10, sinon pas du tout.'],
        ],
        specs: [
          ['Statut', 'Un espace réservé pour l’instant ; la sortie de CastleBomb est prévue'],
          ['Vit aujourd’hui dans', 'Le dossier <code>.studio</code> de CastleBomb'],
          ['Fournira', 'Un studio installable, une barrière de fusion pour les projets Godot, un jugement visuel et une chaîne d’assets sans risque de licence'],
        ],
      },
    },
  },

  // Le menu de contact derrière le bouton « Nous contacter ».
  contact: {
    label: 'Options de contact',
    write: 'Écrire un e-mail',
    copy: 'Copier l’adresse',
    copied: 'Adresse copiée',
    gmail: 'Ouvrir dans Gmail',
    subject: 'Bonjour TissByte',
    plain: 'Nous contacter :',
  },

  // La bande de clôture : ce sur quoi vous pouvez compter. La vie privée d’abord, exprès.
  promises: {
    title: 'Ce sur quoi vous pouvez compter',
    items: [
      {
        icon: 'lock',
        title: 'Rien ne quitte votre Mac',
        text: 'Nos apps n’envoient rien sur vous ni sur vos fichiers. Tout changement vous est annoncé avant d’être fait, et la désinstallation ne laisse rien.',
        more: 'Ni compte ni statistiques d’usage. TissByte Cleaning ne se connecte que si vous lui demandez de chercher une mise à jour, et chez lui ce qui ne se reconstruit pas à coup sûr attend 30 jours dans un Safety Net, à un clic du retour.',
      },
      {
        icon: 'chip',
        title: 'Natives, par choix',
        text: 'Du Swift et de l’AppKit, sans Xcode à installer. Quand un script suffit, du Python pur, sans aucune dépendance.',
        more: 'macOS Dock est écrit en Swift 6. MobiMount ne demande ni extension du noyau ni mot de passe administrateur : rien ne touche votre téléphone sans vous.',
      },
      {
        icon: 'check',
        title: 'Les limites, dites d’emblée',
        text: 'Chaque README expose les siennes. Nos builds sont signés ad hoc, non notarisés : nous le disons, et montrons comment les ouvrir.',
        more: 'Au premier lancement, macOS vous demande de confirmer. Chaque produit affiche aussi où il en est : disponible, en développement ou encore au labo.',
      },
      {
        icon: 'flask',
        title: 'Éprouvé avant d’être montré',
        text: 'Les règles du jeu reposent sur un moteur déterministe, testé et équilibré machine contre machine. Dans son code, un avertissement vaut une erreur.',
        more: 'Dans notre studio de jeux, une relecture indépendante et une validation précèdent toute fusion. Rien n’entre sur la seule parole de son auteur.',
      },
    ],
  },

  footer: {
    madeIn: 'Fait en France',
    rights: '© {year} TissByte',
  },

  notFound: {
    title: 'Page introuvable | TissByte',
    heading: 'Ce fil ne mène nulle part.',
    text: 'La page que vous cherchiez n’existe pas, ou elle a été déplacée.',
    cta: 'Retour à l’accueil',
  },
};
