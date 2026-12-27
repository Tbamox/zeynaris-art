/* =========================================================
   data.js : LES ŒUVRES DU SITE. C'est ici que vous ajoutez, modifiez ou retirez une création.
   Une œuvre = un bloc { … }. Champs :
     titre        titre court et poétique
     description  l'histoire de l'œuvre (affichée dans la visionneuse) ; laissez "" si vous n'en voulez pas
     alt          description de l'image pour les lecteurs d'écran (sobre et factuelle)
     type, theme  type = l'onglet (voir STYLES) ; theme = le filtre à l'intérieur de l'onglet (écrivez-les toujours de la même façon)
     technique, format ("30 × 40 cm"), annee, statut ("Pièce unique"…), mention ("Aperçu"…) : facultatifs
     image        grande image ; mini = miniature de la grille (facultative)
     l, h         largeur et hauteur de la grande image en pixels (évite les sauts de mise en page)
   Image absente = un placeholder indique le chemin attendu : déposez simplement le fichier à cet endroit.
   ========================================================= */

/* Les styles = les onglets de la galerie (dans cet ordre). « type » doit être écrit exactement pareil sur chaque œuvre.
   Pour changer l'ordre des onglets, déplacez une ligne ; pour en ajouter un, copiez une ligne. */
const STYLES = [
  { type: "Tableaux acryliques", onglet: "Tableaux",           singulier: "Tableau acrylique" },
  { type: "Dessins numériques",  onglet: "Dessins numériques", singulier: "Dessin numérique" },
  { type: "Marque-pages",        onglet: "Marque-pages",       singulier: "Marque-page" },
];

/* Valeurs communes, pour ne pas les répéter à chaque œuvre */
const TABLEAU = { type: "Tableaux acryliques", technique: "Acrylique sur toile", statut: "Pièce unique" };   /* ✏️ statut à vérifier pour chaque tableau */
const DESSIN = { type: "Dessins numériques", technique: "Dessin sur tablette graphique", statut: "Création originale" };
const MARQUE_PAGE = { type: "Marque-pages", technique: "Aquarelle et encre", mention: "Aperçu" };          /* ✏️ technique supposée ; retirez « Aperçu » quand la photo est définitive */
const IMG = "assets/images/oeuvres/", DES = "assets/images/dessins/", MP = "assets/images/marque-pages/";

const OEUVRES = [
  /* ----- Tableaux ----- */
  {
    ...TABLEAU,
    titre: "Le gardien de la lune rouge",
    description: "Quand la lune rougit, le renard blanc lève le museau vers elle. Chacune de ses queues garde un vœu murmuré par les voyageurs, et le cordon rouge à son cou rappelle sa promesse à la nuit : veiller jusqu’à l’aube.",
    alt: "Renard blanc à neuf queues, cordon rouge au cou, museau levé devant une grande lune rouge sur fond noir",
    theme: "Esprits & légendes",
    format: "", annee: "",
    image: IMG + "gardien-lune-rouge.webp", mini: IMG + "min/gardien-lune-rouge.webp", l: 804, h: 1000,
  },
  {
    ...TABLEAU,
    titre: "Valse des étoiles",
    description: "Au cœur de la galaxie, les étoiles s’enroulent comme la crème dans une tasse de nuit. Il paraît qu’en suivant la spirale du regard, on finit par entendre le monde tourner tout doucement.",
    alt: "Galaxie en spirale aux nuances de violet, de rose et de blanc, semée d’étoiles sur fond noir",
    theme: "Cosmos",
    format: "", annee: "",
    image: IMG + "valse-etoiles.webp", mini: IMG + "min/valse-etoiles.webp", l: 748, h: 1000,
  },
  {
    ...TABLEAU,
    titre: "Les lunes sœurs",
    description: "Deux lunes veillent côte à côte au milieu d’un nuage rose. La grande protège la petite, et toutes deux se racontent, de très loin, les rêves qu’elles ont croisés.",
    alt: "Deux planètes grise et rose dans un ciel étoilé, entourées de nuages violets et roses",
    theme: "Cosmos",
    format: "", annee: "",
    image: IMG + "lunes-soeurs.webp", mini: IMG + "min/lunes-soeurs.webp", l: 824, h: 1000,
  },
  {
    ...TABLEAU,
    titre: "Le cœur vert du ciel",
    description: "Au centre du vortex, une lueur verte comme une première feuille de printemps. Autour d’elle, des cercles de bleu et de nuit se referment doucement, comme une porte qui s’entrouvre sur un autre monde.",
    alt: "Cercles concentriques de bleu et de turquoise autour d’un cœur vert lumineux, sur un ciel étoilé",
    theme: "Cosmos",
    format: "", annee: "",
    image: IMG + "coeur-vert-ciel.webp", mini: IMG + "min/coeur-vert-ciel.webp", l: 697, h: 1000,
  },
  {
    ...TABLEAU,
    titre: "La cabane des jours lents",
    description: "Un sentier de terre rose mène à une cabane au toit rouge, au bord d’un lac qui scintille. Ici, le temps s’assoit sur le perron, les fleurs veillent, et l’on finit toujours par revenir.",
    alt: "Cabane en bois au toit rouge au bord d’un lac, sentier de terre, arbres verts et fleurs roses",
    theme: "Paysages",
    format: "", annee: "",
    image: IMG + "cabane-jours-lents.webp", mini: IMG + "min/cabane-jours-lents.webp", l: 1000, h: 948,
  },
  {
    ...TABLEAU,
    titre: "L’arbre qui rougit",
    description: "Un arbre solitaire a gardé l’été dans ses feuilles. Il le dépose en flammes d’orange et d’or sur un lac apaisé, juste avant que l’hiver n’arrive sur la pointe des montagnes.",
    alt: "Arbre au feuillage orange et jaune devant un lac gris et des montagnes brumeuses",
    theme: "Paysages",
    format: "", annee: "",
    image: IMG + "arbre-qui-rougit.webp", mini: IMG + "min/arbre-qui-rougit.webp", l: 1000, h: 993,
  },
  {
    ...TABLEAU,
    titre: "Chanson du ruisseau d’or",
    description: "Dans un sous-bois couleur de braise, un petit ruisseau court vers la lumière. Les arbres lui jettent des feuilles d’or comme des lettres, et l’automne s’y mire en silence.",
    alt: "Ruisseau traversant un sous-bois d’automne rouge, orange et jaune, au pied d’un grand tronc gris",
    theme: "Paysages",
    format: "", annee: "",
    image: IMG + "ruisseau-dore.webp", mini: IMG + "min/ruisseau-dore.webp", l: 1000, h: 937,
  },
  {
    ...TABLEAU,
    titre: "Un vœu sur la neige",
    description: "La neige a gardé le silence. Entre deux sapins, une étoile filante trace un vœu que seuls les cœurs éveillés ont vu passer.",
    alt: "Paysage de neige la nuit, sapins sombres sous un ciel bleu traversé par une étoile filante",
    theme: "Paysages",
    format: "", annee: "",
    image: IMG + "voeu-sur-la-neige.webp", mini: IMG + "min/voeu-sur-la-neige.webp", l: 1000, h: 994,
  },

  /* ----- Dessins numériques ----- */
  {
    ...DESSIN,
    titre: "La lune rouge et ses chaînes",
    description: "Recroquevillé contre la nuit, il serre ses genoux comme on retient un secret. Derrière lui, la lune rouge veille, les chaînes tintent doucement, et seul son regard brûle encore.",
    alt: "Personnage aux cheveux rouges et au masque noir, accroupi les bras autour des genoux, devant une grande lune rouge, des chaînes et des éclaboussures sombres",
    theme: "Lune rouge",
    format: "", annee: "",
    image: DES + "lune-rouge-et-chaines.webp", mini: DES + "min/lune-rouge-et-chaines.webp", l: 1309, h: 1400,
  },
  {
    ...DESSIN,
    titre: "Fenêtre sur l’aurore",
    description: "Sur le rebord de la fenêtre, une silhouette serre ses genoux et lève les yeux. Là-haut, une aurore verte ondule au-dessus des sapins, et la nuit lui semble soudain un peu moins grande.",
    alt: "Personnage aux oreilles pointues et aux cheveux noirs et rouges, assis sur un rebord de fenêtre, regardant une aurore boréale verte au-dessus d’une forêt de sapins",
    theme: "Nuits & étoiles",
    format: "", annee: "",
    image: DES + "fenetre-sur-l-aurore.webp", l: 608, h: 827,
  },
  {
    ...DESSIN,
    titre: "Complices dans la lueur rouge",
    description: "Assis côte à côte dans un entrepôt baigné de lumière orange, ils n’ont pas besoin de mots. Un signe de la main, un sourire caché dans un col : la lune rouge garde leur secret.",
    alt: "Deux personnages accroupis côte à côte, l’un aux cheveux bruns et aux yeux de deux couleurs faisant un signe de la main, l’autre aux cheveux rouges, devant une lune rouge, des chaînes et une fenêtre orange",
    theme: "Lune rouge",
    format: "", annee: "",
    image: DES + "complices-lueur-rouge.webp", mini: DES + "min/complices-lueur-rouge.webp", l: 1400, h: 1400,
  },
  {
    ...DESSIN,
    titre: "Un envol vers le ciel de feu",
    description: "Il saute plus haut que le soir. Au bout de son bras, le ballon touche presque le soleil couchant, et le ciel entier s’embrase pour l’applaudir.",
    alt: "Joueur de basket vu de dos, maillot noir et or marqué TAO 15, qui monte au panier pour un dunk sous un ciel de nuages orange et roses, devant une forêt de sapins",
    theme: "Moments de vie",
    format: "", annee: "",
    image: DES + "envol-ciel-de-feu.webp", mini: DES + "min/envol-ciel-de-feu.webp", l: 1096, h: 1400,
  },
  {
    ...DESSIN,
    titre: "Chute entre les gratte-ciel",
    description: "La ville a basculé, les néons coulent vers le haut, et ils flottent main dans la main, quelque part entre deux battements de cœur.",
    alt: "Deux personnages main dans la main flottant devant une ville de gratte-ciel renversée aux néons roses et bleus",
    theme: "Moments de vie",
    format: "", annee: "",
    image: DES + "chute-entre-gratte-ciel.webp", l: 561, h: 804,
  },
  /* ✏️ à vérifier : la signature visible sur l'image est différente de celle de Zeynaris */
  {
    ...DESSIN,
    titre: "Valse sous la pleine lune",
    description: "La pleine lune sert de lustre à leur valse. Les rubans roses tourbillonnent, la robe saupoudrée d’étoiles gonfle comme une nuit, et le temps, le temps d’une danse, s’arrête.",
    alt: "Deux personnages qui valsent devant une pleine lune jaune : l’un aux longs cheveux argentés et à la veste bleu et or, l’autre blond aux mèches roses, en robe violette étoilée avec des rubans roses",
    theme: "Nuits & étoiles",
    format: "", annee: "",
    image: DES + "valse-pleine-lune.webp", l: 763, h: 803,
  },
  {
    ...DESSIN,
    titre: "Fumée de rubis",
    description: "Une volute de fumée monte dans la pénombre rouge. Dans son regard, deux couleurs se disputent : un œil de rubis, un œil de ciel.",
    alt: "Portrait d’un personnage aux oreilles pointues, cheveux noirs et rouges, un œil rouge et un œil bleu, tenant une cigarette dont la fumée s’élève sur un fond rouge sombre",
    theme: "Portraits",
    format: "", annee: "",
    image: DES + "fumee-de-rubis.webp", l: 797, h: 757,
  },
  {
    ...DESSIN,
    titre: "Le carnet des deux amis",
    description: "Allongés dans l’herbe, ils regardent un petit dessin croqué dans un carnet : eux deux, sous la lune. Le ciel du soir rougit, l’un rit aux éclats pendant que l’autre se dit que c’est parfait.",
    alt: "Deux personnages dans l’herbe sous un ciel bleu et orangé : l’un aux oreilles de renard roux montre en riant un carnet de croquis, l’autre aux oreilles de panda le regarde, le menton dans la main",
    theme: "Duos",
    format: "", annee: "",
    image: DES + "carnet-des-deux-amis.webp", l: 826, h: 786,
  },
  {
    ...DESSIN,
    titre: "Deux regards d’étoiles",
    description: "Deux regards qui s’allument dans la pénombre, l’un d’or, l’autre de rubis. Autour d’eux, étoiles et petits cœurs flottent, comme un secret partagé à voix basse.",
    alt: "Deux personnages aux cheveux bruns et noirs-rouges, aux yeux lumineux jaunes et rouges, les mains en griffes, devant un fond brun-rouge parsemé d’étoiles et de cœurs",
    theme: "Duos",
    format: "", annee: "",
    image: DES + "deux-regards-d-etoiles.webp", l: 635, h: 710,
  },
  /* ✏️ à vérifier : le filigrane « @coeurdelune.art » visible sur l'image est un autre compte que Zeynaris */
  {
    ...DESSIN,
    titre: "Sieste au clair de lune",
    description: "Un câlin pour finir la journée : l’un veille en caressant les cheveux de l’autre, déjà endormi contre son épaule. Par la fenêtre, un croissant de lune sourit.",
    alt: "Deux personnages aux oreilles et à la queue d’animal enlacés sur un canapé près d’une fenêtre où brille un croissant de lune : l’un aux cheveux bruns veille, l’autre aux cheveux orange dort",
    theme: "Duos",
    format: "", annee: "",
    image: DES + "sieste-clair-de-lune.webp", mini: DES + "min/sieste-clair-de-lune.webp", l: 1400, h: 1395,
  },
  /* ✏️ à vérifier : image sans signature, au rendu très différent des autres dessins */
  {
    ...DESSIN,
    titre: "Promenade au coucher du soleil",
    description: "Au bord de la mer, le soleil se couche et les lampadaires s’allument un à un. Entre une barbe à papa et une glace, un panda géant, un grand rire, et déjà les premières étoiles filantes.",
    alt: "Deux personnages marchent sur une promenade au bord de la mer au coucher du soleil, l’un portant un panda en peluche et de la barbe à papa, l’autre riant avec une glace, sous des étoiles filantes",
    theme: "Moments de vie",
    format: "", annee: "",
    image: DES + "promenade-coucher-soleil.webp", mini: DES + "min/promenade-coucher-soleil.webp", l: 1400, h: 788,
  },
  {
    ...DESSIN,
    titre: "Danse sur l’eau",
    description: "Deux silhouettes, l’une d’ombre, l’autre de lune, dansent sur un miroir d’eau. Autour d’elles, les étoiles tombent doucement, comme si le ciel retenait son souffle pour ne pas troubler la valse.",
    alt: "Silhouettes lavande d’une femme à queue de loup et noire d’un homme qui dansent sur l’eau sous des étincelles",
    theme: "Nuits & étoiles",
    format: "", annee: "",
    image: DES + "danse-sur-leau.webp", l: 637, h: 769,
  },

  /* ----- Marque-pages (aperçus découpés dans des photos de présentoir ; titres provisoires) ----- */
  { ...MARQUE_PAGE, titre: "Berceuse de lune", theme: "Cosmos", alt: "Ciel violet étoilé, croissant de lune et nuages blancs et lilas", image: MP + "berceuse-de-lune.webp", l: 232, h: 656, },
  { ...MARQUE_PAGE, titre: "Kitsune des cerisiers", theme: "Esprits & légendes", alt: "Cerisier rose et petit renard blanc à neuf queues qui croque un biscuit", image: MP + "kitsune-des-cerisiers.webp", l: 234, h: 656, },
  { ...MARQUE_PAGE, titre: "Rêverie de panda roux", theme: "Nature & animaux", alt: "Panda roux aux yeux fermés tenant une glace aux boules pastel, parmi des fleurs roses", image: MP + "reverie-de-panda-roux.webp", l: 222, h: 656, },
  { ...MARQUE_PAGE, titre: "Aube de sucre", theme: "Paysages", alt: "Ciel pastel de nuages roses, mauves et bleu clair", image: MP + "aube-de-sucre.webp", l: 226, h: 656, },
  { ...MARQUE_PAGE, titre: "La vague qui chante", theme: "Paysages", alt: "Grande vague bleue façon estampe japonaise sur fond beige", image: MP + "la-vague-qui-chante.webp", l: 224, h: 620, },
  { ...MARQUE_PAGE, titre: "Ballet rose", theme: "Nature & animaux", alt: "Deux poissons roses aux grandes nageoires, petits cœurs et étoiles", image: MP + "ballet-rose.webp", l: 196, h: 556, },
  { ...MARQUE_PAGE, titre: "Liberté en crinière", theme: "Nature & animaux", alt: "Un cheval et un poulain marron, branches de cerisier et mot « Freedom »", image: MP + "liberte-en-criniere.webp", l: 192, h: 524, },
  { ...MARQUE_PAGE, titre: "Koï de feu", theme: "Nature & animaux", alt: "Carpes koï rouges et orange sur un fond d’aquarelle clair", image: MP + "koi-de-feu.webp", l: 234, h: 536, },
  { ...MARQUE_PAGE, titre: "Fantômes tendres", theme: "Esprits & légendes", alt: "Fantôme blanc enlaçant un chat noir, et petit fantôme niché dans des citrouilles", image: MP + "fantomes-tendres.webp", l: 190, h: 530, },
  { ...MARQUE_PAGE, titre: "Bonhomme de givre", theme: "Personnages & mots doux", alt: "Bonhomme de neige souriant, bonnet et écharpe rouges", image: MP + "bonhomme-de-givre.webp", l: 226, h: 496, },
  { ...MARQUE_PAGE, titre: "Fleurs de brume", theme: "Fleurs & papillons", alt: "Fleurs dessinées au trait noir sur un fond d’aquarelle bleu pâle", image: MP + "fleurs-de-brume.webp", l: 210, h: 412, },
  { ...MARQUE_PAGE, titre: "Vallée du matin bleu", theme: "Paysages", alt: "Montagnes bleu-vert et forêt sombre sous un ciel où volent des oiseaux", image: MP + "vallee-du-matin-bleu.webp", l: 172, h: 380, },
  { ...MARQUE_PAGE, titre: "Pivoine d’aube", theme: "Fleurs & papillons", alt: "Grande pivoine rose entourée de petites fleurs", image: MP + "pivoine-d-aube.webp", l: 188, h: 416, },
  { ...MARQUE_PAGE, titre: "Petit peuple des sous-bois", theme: "Nature & animaux", alt: "Champignons rouges à pois et petit personnage-champignon endormi", image: MP + "petit-peuple-des-sous-bois.webp", l: 190, h: 430, },
  { ...MARQUE_PAGE, titre: "Voile d’aurore", theme: "Cosmos", alt: "Aurore boréale verte au-dessus de sapins sombres, avec une lune", image: MP + "voile-d-aurore.webp", l: 180, h: 456, },
  { ...MARQUE_PAGE, titre: "Mains de la rose", theme: "Esprits & légendes", alt: "Mains blanches sur fond noir tenant une rose, un fil rouge entre les doigts", image: MP + "mains-de-la-rose.webp", l: 166, h: 386, },
  { ...MARQUE_PAGE, titre: "Murmure violet", theme: "Personnages & mots doux", alt: "Portrait de profil d’une femme aux cheveux violets, fleurs mauves", image: MP + "murmure-violet.webp", l: 166, h: 394, },
  { ...MARQUE_PAGE, titre: "Un tournesol pour toi", theme: "Personnages & mots doux", alt: "Marque-page en étiquette : tournesol et mots « You got this ! »", image: MP + "un-tournesol-pour-toi.webp", l: 288, h: 501, },
  { ...MARQUE_PAGE, titre: "Les petites choses", theme: "Personnages & mots doux", alt: "Nuages bleus, avion en papier et mots « Enjoy the little things »", image: MP + "les-petites-choses.webp", l: 276, h: 477, },
  { ...MARQUE_PAGE, titre: "Promesse de tulipes", theme: "Fleurs & papillons", alt: "Tulipes roses sur fond rose pâle, texte manuscrit", image: MP + "promesse-de-tulipes.webp", l: 252, h: 506, },

];
