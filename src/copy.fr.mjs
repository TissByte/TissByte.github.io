// Copie française. Même structure que copy.en.mjs (le build compare les deux et échoue au moindre écart).
// Les valeurs sont du HTML de confiance : seuls <a>, <abbr>, <code>, <em>, <strong>, &amp; sont utilisés.
// Placeholders : {dockLanguages} {year} {version} {name} {what} {faq}
//
// Voix : simple, un peu pince-sans-rire, « nous », vouvoiement. On dit la chose précise, pas de slogans.
// On écrit des espaces ordinaires avant : ; ! ? % et autour des « » : src/langs.mjs les remplace par des
// espaces insécables à la compilation (typographie française).

export default {
  lang: 'fr',

  meta: {
    title: 'TissByte : Des logiciels tissés main. Faits pour le plaisir.',
    description:
      'TissByte est une petite initiative logicielle française. Nous faisons des outils et des jeux pour Mac : CastleBomb, Turret Garden, IronShuttle, Claude AI Supervisor, MacOS Dock, TissByte Cleaning, MobiMount et Alambic DIY.',
    ogAlt: 'TissByte : un monogramme « TB » chromé, en italique, sur fond noir.',
  },

  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    footerNav: 'Pied de page',
    close: 'Fermer',
    language: 'Langue',
    details: 'Détails : {name}',
    previous: 'Image précédente',
    next: 'Image suivante',
    download: 'Télécharger {name} pour macOS',
  },

  nav: { home: 'Accueil', projects: 'Produits', install: 'FAQ' },

  hero: {
    title1: 'Des logiciels tissés main.',
    title2: 'Faits pour le plaisir.',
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
    viewRepo: 'Voir sur GitHub',
    kinds: { game: 'Jeu', app: 'App macOS', lab: 'Expérience' },
    statuses: {
      development: 'En développement',
      lab: 'Au labo',
      released: 'Disponible',
      unpublished: 'Non publié',
      beta: 'Bêta',
    },
    labels: { version: 'Version', status: 'Statut', platform: 'Plateforme' },
    screenshots: 'Captures d’écran',
    enlarge: 'agrandir',
    // La page propre à un produit. Son titre est ce qu’affiche un résultat de recherche : le nom, puis ce que c’est,
    // avec les mots que l’on taperait (`what` dans chaque produit). 60 caractères au plus, nom compris.
    pageTitle: '{name} : {what}',
    others: 'Voir aussi',
    question: 'Une question sur {name} ?',
    start: 'Tout pour bien démarrer est dans la <a href="{faq}">FAQ</a>.',
    items: {
      castlebomb: {
        name: 'CastleBomb',
        what: 'un jeu de stratégie de siège en temps réel',
        tagline: 'Bâtissez une cité fortifiée, traînez vos machines de siège sur la carte et faites tomber le château d’en face.',
        summary:
          'CastleBomb est notre premier jeu, un jeu de stratégie de siège en temps réel, contre l’ordinateur. Vous partez d’un château et de quelques huttes, vous faites grandir une ville tout autour, vous entraînez des troupes et vous poussez vos machines de siège jusqu’aux remparts ennemis, jusqu’à la chute de l’autre roi. Il est né comme un duel de canons au tour par tour, et cette première version existe toujours.',
        artAlt:
          'CastleBomb : une ville médiévale fortifiée, aux tours de tuiles rouges et aux maisons à colombages, dans la lumière dorée du soir, un lac derrière elle, un chemin de terre menant à une cité rivale fortifiée, et le titre CastleBomb au-dessus.',
        versionLabel: 'Dernière version',
        versionNote: 'le prototype au tour par tour',
        highlights: [
          ['La ville fait l’économie', 'Maisons, fermes et ateliers sortent de terre pendant que la bataille se déroule. Perdez un bâtiment et vous perdez ce qu’il produisait.'],
          ['Vos soldats sont vos habitants', 'Chaque compagnie que vous entraînez, ce sont des bras en moins en ville. Entre l’armée et la ville, il faut choisir.'],
          ['Les machines de siège visent toutes seules', 'Vous les hissez en position et leur désignez une cible. Elles tirent d’elles-mêmes, et le vent dévie chaque tir.'],
          ['Jamais deux fois la même carte', 'Chaque bataille est générée : collines, eau, forêts, météo et saison.'],
        ],
        specs: [
          ['Moteur', 'Godot 4.7.2, GDScript à typage statique'],
          ['Plateformes', 'macOS d’abord (Apple silicon et Intel), Android ensuite'],
        ],
      },
      turretgarden: {
        name: 'Turret Garden',
        what: 'un tower defense pour Mac',
        tagline: 'Un tower defense à travers dix mondes : posez vos tourelles, descendez dans la rue et arrêtez le Convoi.',
        summary:
          'Turret Garden est notre deuxième jeu, un tower defense à travers dix mondes. Chacun a un cœur qu’il ne peut pas perdre (un donjon, un phare, la fusée du retour), et un Convoi de véhicules blindés vient le raser. Vous posez des tourelles le long de la route, vous envoyez un gardien se battre à leurs côtés, et chaque victoire tisse une étoffe unique que vous gardez. Il est en bêta : il se joue du début à la fin, et très peu de gens l’ont encore essayé. Deux fois par vague, vous pouvez remonter le combat de huit secondes et le jouer autrement.',
        artAlt: 'Turret Garden : de nuit, une tour de contrôle à l’anneau éclairé se dresse sous une colonne de lumière turquoise, devant une ville aux fenêtres allumées et ses taxis volants.',
        versionLabel: 'Version en cours',
        versionNote: 'bêta',
        highlights: [
          ['Dix mondes, dix règles', 'Un bourg médiéval, un archipel corsaire, une forge de géants, une base sur la Lune. Chacun a son convoi, sa machine à actionner et son propre Léviathan.'],
          ['Le Convoi riposte', 'Béliers, canons et drones cassent vos tourelles. Réparez-les, déplacez-les, ou perdez la route.'],
          ['Un gardien à pied', 'Quatre gardiens au choix. Marchez dans la rue, visez à la main et lancez leur capacité au bon moment.'],
          ['Chaque victoire tisse une étoffe', 'Chaque carte choisie laisse un fil. Gagnez, et l’étoffe est à vous : à porter à la partie suivante, à défaire ou à retisser.'],
        ],
        specs: [
          ['Moteur', 'Godot 4.7.2, GDScript à typage statique'],
          ['Plateformes', 'macOS d’abord (Apple silicon et Intel)'],
          ['Langues', 'Français et anglais'],
        ],
      },
      ironshuttle: {
        name: 'IronShuttle',
        what: 'un simulateur de conduite de train pour Mac',
        tagline: 'Conduisez 192 séries de locomotives et 24 rames à grande vitesse sur quatre vraies lignes, des Alpes au Bugey.',
        summary:
          'IronShuttle est notre troisième jeu, un simulateur de conduite ferroviaire. Deux lignes viennent avec lui, de Cluses à Saint-Gervais et du Fayet à Chamonix ; deux autres se téléchargent depuis son menu, de Chamonix à Vallorcine et de Bourg-en-Bresse à Bellegarde. Le tracé, les montagnes, les forêts et les maisons sont reconstruits à partir de données publiques. Vous choisissez un train, puis un trajet, et vous conduisez depuis la cabine en suivant les signaux. Il est en bêta : les quatre lignes se jouent de bout en bout, et très peu de gens l’ont encore essayé.',
        artAlt: 'IronShuttle : au soleil couchant, un autorail vert sombre aux portes orange, phares allumés, traverse un haut viaduc de pierre entre des versants boisés, devant les montagnes.',
        versionLabel: 'Version en cours',
        versionNote: 'bêta',
        galleryLabel: 'Le jeu en images',
        gallery: [
          'Un TGV sur le viaduc de Cize-Bolozon, au-dessus de l’Ain.',
          'Une BB 26000 et ses voitures dans la vallée de l’Arve.',
          'Une 241 P en fin de journée, son panache derrière elle.',
          'L’automotrice à voie étroite, au départ de la montée vers Chamonix.',
          'La cabine : vitesse, freins, contrôle de vitesse et prochaines gares.',
          'Sous la pluie, le rail glisse et les distances de freinage s’allongent.',
          'Vingt des 192 séries de locomotives, toutes à la même échelle.',
          'La banque de trajets : les gares, les heures et le profil de la ligne.',
        ],
        highlights: [
          ['Quatre vraies lignes', 'De 15 à 65 kilomètres, avec leurs vraies courbes et leurs vraies pentes. Le décor se construit devant le train et s’efface derrière lui : le jeu entier pèse 480 Mo.'],
          ['De la vapeur à la grande vitesse', '192 séries de locomotives construites de 1900 à 2023, et 24 rames à grande vitesse, dont cinq venues du Japon pour le plaisir. Chacune a ses dimensions, sa masse, sa puissance et sa livrée.'],
          ['Des trajets inspirés du réel', 'Vingt-six services à conduire, avec leurs gares, leur heure de départ et leur horaire quand il est connu. Les lignes se parcourent dans les deux sens.'],
          ['Les règles du rail', 'Signaux, veille automatique et contrôle de vitesse, selon l’époque de l’engin. Un mode assisté peut y répondre à votre place.'],
          ['Le poids se sent', 'L’adhérence, la pente et le retard du frein à air comptent. Chaque arrêt est noté sur la précision et sur l’horaire.'],
        ],
        specs: [
          ['Moteur', 'Godot 4.7, physique du train et son en C++'],
          ['Prérequis', 'Apple silicon, macOS 14 ou plus récent, 1,5 Go d’espace libre'],
          ['Image', 'Fluide ou Ultra ; une touche enregistre une photo en 3840 × 2160'],
          ['Langue', 'Français'],
          ['Livrées', 'D’époque, en teintes approchées et sans logo ; celle de l’automotrice est imaginée'],
          ['Données', 'IGN (Licence Ouverte 2.0), © les contributeurs d’OpenStreetMap (ODbL)'],
        ],
      },
      alambic: {
        name: 'Alambic DIY',
        what: 'calculateur d’e-liquide et guide de mélange',
        tileAlt: 'Un téléphone tourné vers l’écran d’une balance de cuisine pendant qu’un flacon s’y remplit ; les bips se rapprochent, puis une note longue dit d’arrêter.',
        tagline: 'Des recettes d’e-liquide selon vos goûts, dose par dose, à la seringue ou devant une balance.',
        summary:
          'Dites quels goûts vous voulez, suivez un modèle, ou réglez votre propre recette : Alambic DIY donne chaque dose en millilitres, avec la seringue à prendre. Pendant la préparation, il n’y a qu’une chose à l’écran : quoi aspirer, combien, et où arrêter le piston. Vous préférez peser ? Tournez un iPhone ou une webcam vers l’écran d’une balance de cuisine : ce qu’il reste à verser se décompte, des bips se rapprochent, et une note longue dit stop. Une fois le flacon rangé, le stock baisse de ce qui a été versé, et l’app prépare le numéro de lot, l’étiquette et la fiche. Le flacon repose sans sa nicotine : la cave compte les jours, puis dit combien en ajouter. Alambic DIY est en bêta : la lecture de la balance n’a été testée que sur des écrans simulés pour l’instant, alors gardez un œil sur la balance elle-même.',
        artAlt: 'Alambic DIY pendant une préparation : aspirer la base, 36,50 ml, avec le repère où arrêter le piston de la seringue, et l’éprouvette qui se remplit à droite.',
        versionLabel: 'Version en cours',
        versionNote: 'bêta',
        galleryLabel: 'Captures d’écran (recettes d’exemple)',
        gallery: [
          'L’atelier : une ligne par dose, avec la seringue à prendre. Tout se replie, la barre latérale aussi.',
          'Créer une recette : un point entre le sucré et le frais, de deux à cinq arômes, et trois recettes qui suivent.',
          'Suivre un modèle, couche par couche : à quoi sert chacune, trois arômes au choix, et la dose.',
          'Le guide : faire un liquide en sept gestes, chacun avec un lien vers l’écran où il se fait.',
          'Les réglages : seringue ou balance, vos seringues, cinq thèmes et le fond des pages.',
          'Les composants : les produits trouvés en boutique, avec leur lien, leur prix au ml et votre avis.',
          'Devant une balance : la caméra lit son écran, et ce qu’il reste à verser se décompte en grand.',
          'L’étiquette : à taille réelle, avec ses mentions de danger, sur planche A4, sur rouleau ou en PDF.',
          'Le stock : le lot, la date et le prix de chaque contenant, et ce qu’il en reste.',
          'Le registre : tous les flacons, retrouvés par lot, par recette, par arôme ou par marque.',
          'La cave : les jours de repos qu’il reste à chaque lot, la nicotine à ajouter ensuite, et votre avis.',
        ],
        highlights: [
          ['Une recette en quatre questions', 'Vos goûts ou un modèle à suivre, leur caractère, le flacon, et la recette est prête. Simple, nuancée ou complexe : de deux à cinq arômes.'],
          ['La bonne seringue, ou la balance', 'L’app choisit parmi vos seringues et montre où arrêter le piston. Devant une balance, l’étape suivante vient toute seule au bon poids.'],
          ['La méthode, pas à pas', 'Un guide en sept gestes, du choix des arômes à votre avis, et une ligne de conseil là où un geste se fait. La nicotine s’ajoute une fois le flacon reposé.'],
          ['Vos arômes, comparés', 'Collez le lien d’un produit : il se range sous l’arôme de vos recettes, avec son prix au millilitre, vos étoiles et vos remarques.'],
          ['Du stock au registre', 'L’app propose d’abord le lot qui expire le premier. Si un lot est en cause, le registre donne les flacons où il est entré.'],
        ],
        specs: [
          ['Prérequis', 'macOS 14 ou plus récent, Apple silicon ou Intel'],
          ['Pour mesurer', 'Des seringues, de 1 à 60 ml : indiquez les vôtres. Ou une balance dont les chiffres sont faits de segments, au dixième de gramme ou mieux, lue par un iPhone ou une webcam'],
          ['Flacons', '10, 30, 50, 60 et 100 ml en un clic, ou toute autre contenance. Plusieurs flacons se préparent en un seul mélange'],
          ['Bases', 'Une base achetée déjà mélangée, 50/50 ou autre, versée en une dose. Ou PG et VG versés à part'],
          ['Boosters', '1, 2, 3 ou plus en un clic, avec le taux obtenu. Pour un autre taux, l’app dit combien en ouvrir'],
          ['Langues', 'Français et anglais'],
          ['Thèmes', 'Cuivre, porcelaine, sauge et framboise, en clair, en sombre ou comme le Mac. Orfèvre, toujours sombre. Le fond des pages se choisit aussi'],
          ['Étiquettes', 'Trois formats. Les phrases de danger suivent le taux de nicotine ; ajoutez celles que demandent les fiches de sécurité de vos arômes'],
          ['Nicotine', 'Réservé aux adultes. Mettez des gants, et gardez la base loin des enfants et des animaux'],
          ['Vie privée', 'L’image de la caméra est lue sur votre Mac et n’est jamais enregistrée. L’app ne se connecte que pour chercher une nouvelle version : les boutiques s’ouvrent dans votre navigateur'],
          ['Installation', 'Une image disque : glisser l’app dans Applications'],
          ['Premier lancement', 'Signée ad hoc, non notarisée : sur macOS 15 ou plus récent, l’ouvrir une fois puis choisir « Ouvrir quand même » dans Réglages Système, Confidentialité et sécurité. Sur macOS 14, clic droit sur l’app, puis Ouvrir'],
        ],
      },
      supervisor: {
        name: 'Claude AI Supervisor',
        what: 'Claude Code dans la barre des menus',
        tileAlt: "Une barre des menus et son panneau : trois agents de code, chacun avec son état et sa consommation, et le quota de la semaine en anneau.",
        tagline: 'Suivez vos projets Claude Code depuis la barre des menus : quota, agents en cours et réglages.',
        summary:
          'Claude AI Supervisor garde un œil sur tous les projets Claude Code qui tournent sur votre Mac. Il montre quelle part de votre quota hebdomadaire chacun consomme, quels agents sont occupés en ce moment et quand le quota se réinitialise, et vous permet de régler chaque projet séparément. Le cockpit est une app de barre des menus, qui s’appuie sur un petit outil en ligne de commande appelé <code>sup</code>.',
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
          ["Tout voir", "La semaine et la session de 5 heures, avec un compte à rebours en direct. Pour chaque session et sous-agent : sa tâche, son modèle, ses tokens et le remplissage de son contexte."],
          ["Répartir la semaine", "Donnez à chaque projet une part du quota, et repérez ceux qui auront épuisé la leur avant la réinitialisation."],
          ["Piloter", "Changez le modèle, l’effort ou les permissions d’un projet en un clic, ou laissez le pilote automatique ménager un projet dont le quota s’épuise."],
          ["Local", "Par lui-même, il n’ouvre aucune connexion réseau et n’appelle aucun modèle : il lit des fichiers sur votre Mac."],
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
        what: 'un Dock sur chaque écran de votre Mac',
        tileAlt: "Trois écrans côte à côte : le Dock de macOS sur l’écran principal, et un Dock de plus sur chacun des deux autres.",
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
          ["Liquid Glass", "Le matériau du Dock de macOS 26, avec une transparence réglable et la teinte de votre choix. Un simple flou sur les systèmes plus anciens."],
          ["Se comporte comme l’original", "Agrandissement, icônes qui rebondissent, piles, Corbeille, masquage automatique et apps récentes."],
          ["Vos apps y sont déjà", "Tout ce qui est épinglé dans votre Dock au premier lancement, plus tout ce qui tourne."],
          ["Extras facultatifs", "Des fenêtres agrandies qui ne passent pas sous la barre, des vignettes pour les fenêtres réduites et des pastilles de notification. Ces options demandent l’autorisation Accessibilité."],
          ["{dockLanguages} langues", "Anglais, français, allemand, espagnol, italien, japonais et chinois simplifié."],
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
        what: 'un nettoyeur de Mac réversible',
        tileAlt: "Des fichiers trouvés, chacun avec une jauge de certitude ; les plus sûrs partent vers une corbeille, d’où une flèche les ramène.",
        tagline: 'Un nettoyeur de Mac qui dit à quel point il est sûr de lui, et ne supprime que ce qu’il peut restaurer.',
        summary:
          "TissByte Cleaning trouve ce dont votre Mac n’a plus besoin, vous dit à quel point il en est sûr et pourquoi, et ne supprime que ce qu’il peut remettre en place. C’est une app macOS, avec un jumeau en ligne de commande appelé <code>tbclean</code>.",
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
          ["Quatre niveaux de confiance", "Chaque résultat est classé Sûr, Probable, Pas sûr ou Protégé. Seul « Sûr » est coché d’avance."],
          ["Il montre son raisonnement", "Chaque résultat est accompagné des indices qui le justifient, et des doutes qui restent. Si un oui ou un non suffit à lever un doute, l’app pose la question."],
          ["Tout peut revenir", "Ce qui ne peut pas être recréé à l’identique va dans le Safety Net : vous pouvez le restaurer pendant 30 jours, ou tout annuler en un clic."],
          ["Pensé aussi pour les développeurs", "Dossiers de build, worktrees obsolètes, Xcode, caches de paquets, Docker et modèles d’IA locaux. Un dossier qui contient du travail non commité est protégé."],
          ["Privé", "Il lit des fichiers sur votre Mac et n’en envoie rien. Pas de compte, pas de mesure d’audience."],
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
        what: 'transfert de fichiers Android sur Mac',
        tileAlt: 'Un téléphone Android relié par un câble à une fenêtre du Finder qui montre ses dossiers.',
        tagline: 'Les fichiers de votre téléphone Android, dans une fenêtre et dans le Finder.',
        summary:
          'macOS ne gère pas Android : branchez un téléphone et rien ne se passe. MobiMount s’appuie sur deux outils déjà présents dans macOS. Le premier, prévu pour les appareils photo, sait parler MTP, le protocole de transfert de fichiers d’Android. Le second est le client WebDAV. Une petite app de barre des menus et un serveur local font le lien : le téléphone s’ouvre dans sa propre fenêtre et apparaît dans le Finder.',
        highlights: [
          ['Brancher et parcourir', 'Les fichiers du téléphone s’affichent en grille, en liste ou en colonnes comme dans le Finder, avec des vignettes. Les photos s’ouvrent sur toute la fenêtre et les vidéos se lisent directement depuis le téléphone.'],
          ['Glisser dans les deux sens', 'Entre le Mac et le téléphone, et d’un dossier à l’autre sur le téléphone. Rien n’est jamais remplacé : si un nom est déjà pris, un numéro y est ajouté, ou le déplacement est refusé.'],
          ['Un nettoyage réversible', 'Vignettes, corbeilles d’Android et de Samsung, anciens fichiers d’installation, médias WhatsApp et doublons. Ce qui ne peut pas être recréé est d’abord copié dans un filet de sécurité sur le Mac.'],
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
        what: 'des agents IA qui font des jeux',
        tagline: 'Un studio de jeux à base d’IA : des agents spécialisés, un seul pipeline et un niveau d’exigence visuel.',
        summary:
          'Un ensemble de rôles d’agents spécialisés, avec un processus commun et un niveau d’exigence, qui fabriquent des jeux sous la direction d’un humain. Il travaille sur deux de nos jeux, CastleBomb et Turret Garden. Chacun en porte sa propre copie pour l’instant, en attendant que le studio ait son propre dépôt.',
        artAlt: 'Un schéma du pipeline du studio en six étapes : diriger, réaliser, relire, contrôler, valider et fusionner.',
        pipeline: ['Diriger', 'Réaliser', 'Relire', 'Contrôler', 'Valider', 'Fusionner'],
        highlights: [
          ['Le propriétaire décide', 'Un humain donne la direction et choisit entre plusieurs rendus. Le studio remet en question, conçoit, réalise, relit et livre.'],
          ['Beaucoup de rôles', 'Une soixantaine : directeurs, concepteurs, artistes, programmeurs, relecteurs, <abbr title="assurance qualité">QA</abbr> et juges, chacun avec ses propres consignes, ses outils et son modèle.'],
          ['Un seul pipeline', 'Réalisation, relecture indépendante, contrôle avant fusion, validation, puis pull request fusionnée en squash. L’avis de celui qui a réalisé le travail ne suffit jamais pour fusionner.'],
          ['Une exigence visuelle', 'Chaque visuel est comparé à une banque d’images approuvée. En dessous de 9 sur 10, il n’est pas retenu.'],
        ],
        specs: [
          ['Statut', 'Son propre dépôt est un espace réservé pour l’instant ; le studio quittera ensuite le dossier des jeux'],
          ['Vit aujourd’hui dans', 'Le dossier <code>.studio</code> de CastleBomb et de Turret Garden'],
          ['Fournira', 'Un studio installable, un contrôle avant fusion pour les projets Godot, une évaluation visuelle et une chaîne de production d’assets aux licences vérifiées'],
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

  // Ce qu’il faut une fois le téléchargement fait : passer le premier lancement d’une app non notarisée.
  install: {
    title: "Tout pour bien démarrer",
    why: "Pourquoi macOS demande-t-il une confirmation ?",
    intro: "Nos apps sont distribuées directement, sans passer par l’App Store ni par la notarisation d’Apple. macOS vous demande donc de confirmer leur premier lancement. Cela ne se fait qu’une fois par app.",
    how: "Comment ouvrir une app la première fois ?",
    steps: [
      ["Installez.","Ouvrez le fichier téléchargé, puis glissez l’app dans le dossier Applications."],
      ["Lancez-la une fois.","Double-cliquez sur l’app. macOS affiche un message : cliquez sur « Terminé »."],
      ["Autorisez-la.","Dans Réglages Système, ouvrez Confidentialité et sécurité. Tout en bas, cliquez sur « Ouvrir quand même » et confirmez."],
    ],
    older: "Sur macOS 14 ou plus ancien, c’est plus court : clic droit sur l’app, puis « Ouvrir ».",
    note: "Une question ? <a href=\"#top\" data-contact-jump>Écrivez-nous</a>",
  },

  // What is still being made: no download yet.
  beta: {
    eyebrow: 'En bêta',
    note: 'À essayer dès aujourd’hui, encore en cours de réglage. Dites-nous ce que vous en pensez.',
  },

  bench: {
    eyebrow: 'Sur l’établi',
    note: 'Pas encore de téléchargement public. L’un d’eux vous intéresse ? Écrivez-nous.',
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
