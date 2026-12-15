// Idées d'images pour chaque chiffre.
// [emoji, nom, explication, type] + un groupe facultatif : deux images du même groupe se confondent facilement.
// Types : forme (ça ressemble au chiffre), sens (ça se compte ou ça y fait penser), son (ça rime ou ça commence pareil). On peut en mettre deux : "son forme".
const CHIFFRES = [
  { mot: "zéro", couleur: "#c3d3ea", idees: [
    ["🥚", "Un œuf", "Ovale, exactement comme un 0.", "forme", "oeuf"],
    ["🍩", "Un donut", "Un rond avec du vide au milieu.", "forme"],
    ["🛟", "Une bouée", "Ronde comme un 0, et elle flotte.", "forme"],
    ["⚽", "Un ballon de foot", "Tout rond, comme un 0.", "forme"],
    ["🕶️", "James Bond", "Son matricule commence par un double zéro : 007.", "sens", "detective"],
    ["🧊", "Un glaçon", "L'eau gèle à 0 °C.", "sens", "froid"],
    ["🕳️", "Un trou", "Dedans, il n'y a rien : zéro.", "sens"],
    ["🦸", "Un super-héros", "Zéro, héros : ça rime.", "son"],
    ["🦓", "Un zèbre", "Zéro, zèbre : ça commence pareil.", "son"]
  ]},
  { mot: "un", couleur: "#ffcb45", idees: [
    ["🤠", "Lucky Luke", "Le cow-boy solitaire : il est seul, il est un.", "sens"],
    ["☀️", "Le soleil", "Il n'y en a qu'un dans notre ciel.", "sens"],
    ["🥇", "La médaille d'or", "Pour celui qui arrive numéro 1.", "sens"],
    ["🦄", "Une licorne", "Une seule corne sur le front.", "sens"],
    ["🕯️", "Une bougie", "Droite comme un 1.", "forme"],
    ["✏️", "Un crayon", "Long, fin et droit comme un 1.", "forme"],
    ["🚀", "Une fusée", "Debout sur son pas de tir, comme un 1.", "forme"],
    ["🥖", "Une baguette de pain", "Un, pain : ça rime. Et elle est droite comme un 1.", "son forme"],
    ["🐰", "Un lapin", "Un, lapin : ça rime.", "son"]
  ]},
  { mot: "deux", couleur: "#8ad0ff", idees: [
    ["🦢", "Un cygne", "Son cou courbé dessine un 2 sur l'eau.", "forme"],
    ["🚲", "Un vélo", "Deux roues.", "sens"],
    ["🐫", "Un chameau", "Deux bosses, alors que le dromadaire n'en a qu'une.", "sens"],
    ["🥸", "Dupond et Dupont", "Deux détectives presque identiques.", "sens", "detective"],
    ["👽", "Lilo et Stitch", "Un duo inséparable : une petite fille et son extraterrestre.", "sens"],
    ["🤡", "Des chaussures de clown", "Une paire énorme : deux chaussures bien trop grandes.", "sens", "pieds"],
    ["👯", "Des jumelles", "Elles vont toujours par deux.", "sens"],
    ["👀", "Des yeux", "Une paire d'yeux, et en plus ça rime avec deux.", "son"],
    ["🔥", "Un feu", "Deux, feu : ça rime.", "son"],
    ["🎀", "Un nœud", "Il a deux boucles, et il rime avec deux.", "son"]
  ]},
  { mot: "trois", couleur: "#ff9fc6", idees: [
    ["🐷", "Les trois petits cochons", "Trois frères et trois maisons : paille, bois, briques.", "sens"],
    ["🤺", "Les mousquetaires", "Les trois du titre : Athos, Porthos et Aramis.", "sens", "mousquetaire"],
    ["🔱", "Un trident", "Trois dents, c'est dans son nom.", "sens"],
    ["🚦", "Un feu tricolore", "Trois couleurs : vert, orange, rouge.", "sens"],
    ["☘️", "Un trèfle", "Trois feuilles, pour le trèfle ordinaire.", "sens", "trefle"],
    ["❤️", "Un cœur", "Couche le 3, bosses en l'air : c'est le haut d'un cœur.", "forme"],
    ["👑", "Un roi", "Trois, roi : ça rime.", "son"],
    ["🪵", "Du bois", "Trois, bois : ça rime.", "son"]
  ]},
  { mot: "quatre", couleur: "#a5dd62", idees: [
    ["🍀", "Un trèfle porte-bonheur", "Celui qui a quatre feuilles.", "sens", "trefle"],
    ["⚔️", "D'Artagnan", "Le quatrième mousquetaire, qui rejoint les trois autres.", "sens", "mousquetaire"],
    ["🚗", "Une voiture", "Quatre roues.", "sens"],
    ["🐘", "Un éléphant", "Quatre grosses pattes bien posées.", "sens"],
    ["🍂", "Les saisons", "Printemps, été, automne, hiver : quatre.", "sens"],
    ["🧭", "Une boussole", "Quatre directions : nord, sud, est, ouest.", "sens"],
    ["⛵", "Un voilier", "Le haut du 4 ressemble à une voile contre son mât.", "forme"],
    ["🪑", "Une chaise", "Un 4 à l'envers, et elle a quatre pieds.", "forme"],
    ["🎭", "Un théâtre", "Quatre, théâtre : ça rime.", "son"]
  ]},
  { mot: "cinq", couleur: "#ff9d5c", idees: [
    ["✋", "Une main", "Cinq doigts. Tu l'as toujours sur toi.", "sens"],
    ["⭐", "Une étoile", "Cinq branches quand on la dessine.", "sens"],
    ["🔦", "Le Club des Cinq", "Quatre enfants et leur chien Dagobert.", "sens", "detective"],
    ["🎼", "Une portée", "La musique s'écrit sur cinq lignes.", "sens"],
    ["👃", "Un nez", "L'odorat est l'un des cinq sens.", "sens"],
    ["🪝", "Un hameçon", "Le bas du 5 s'arrondit comme un crochet.", "forme"],
    ["🐒", "Un singe", "Cinq, singe : ça commence pareil.", "son"],
    ["🪣", "Un seau en zinc", "Cinq, zinc : ça rime.", "son"]
  ]},
  { mot: "six", couleur: "#c9a9ff", idees: [
    ["🐌", "Un escargot", "Sa coquille s'enroule comme un 6.", "forme"],
    ["🍒", "Une cerise", "Ronde en bas, avec sa queue en haut.", "forme"],
    ["🎲", "Un dé", "Six faces, de 1 à 6.", "sens"],
    ["🐝", "Une abeille", "Six pattes, et des alvéoles à six côtés.", "sens"],
    ["🎸", "Une guitare", "Six cordes.", "sens"],
    ["❄️", "Un flocon", "Les flocons ont six branches.", "sens", "froid"],
    ["🌭", "Une saucisse", "Six, saucisse : ça rime.", "son"],
    ["🍬", "Un réglisse", "Six, réglisse : ça rime.", "son"]
  ]},
  { mot: "sept", couleur: "#ff8a7d", idees: [
    ["⛏️", "Les sept nains", "Sept, en route vers la mine.", "sens"],
    ["🌈", "Un arc-en-ciel", "On lui compte sept couleurs.", "sens"],
    ["👢", "Les bottes de sept lieues", "Celles que le Petit Poucet vole à l'ogre.", "sens", "pieds"],
    ["🐞", "Une coccinelle", "La plus connue porte sept points.", "sens"],
    ["📅", "Une semaine", "Sept jours, du lundi au dimanche.", "sens"],
    ["🪃", "Un boomerang", "Coudé comme un 7.", "forme"],
    ["🧦", "Une chaussette", "Sept, chaussette : ça rime.", "son", "pieds"],
    ["🎺", "Une trompette", "Sept, trompette : ça rime.", "son"]
  ]},
  { mot: "huit", couleur: "#5edbc6", idees: [
    ["⛄", "Un bonhomme de neige", "Deux boules l'une sur l'autre : un 8.", "forme", "froid"],
    ["👓", "Des lunettes", "Deux ronds qui se touchent : un 8 couché.", "forme"],
    ["♾️", "L'infini", "Un 8 qui fait la sieste.", "forme"],
    ["🐙", "Une pieuvre", "Huit bras.", "sens"],
    ["🕷️", "Une araignée", "Huit pattes. Les insectes, eux, en ont six.", "sens"],
    ["🦪", "Une huître", "Huit, huître : ça commence pareil.", "son"],
    ["🍟", "Des frites", "Huit, frites : ça rime.", "son"]
  ]},
  { mot: "neuf", couleur: "#e6bd86", idees: [
    ["🎈", "Un ballon", "Tout rond, avec sa ficelle qui pend.", "forme"],
    ["🔍", "Une loupe", "Un rond et un manche, comme un 9.", "forme"],
    ["🥄", "Une cuillère", "Ronde en haut, avec son manche en bas.", "forme"],
    ["👶", "Un bébé", "Il se fait attendre neuf mois.", "sens"],
    ["🐱", "Un chat", "On dit parfois qu'il a neuf vies.", "sens"],
    ["🐂", "Un bœuf", "Neuf, bœuf : ça rime.", "son"],
    ["🐣", "Un œuf qui éclot", "Neuf, œuf : ça rime.", "son", "oeuf"],
    ["👟", "Des baskets neuves", "Neuf, comme tout neuf.", "son", "pieds"]
  ]}
];
const EMOJIS_PERSO = "🦁 🐯 🐻 🐼 🐸 🐢 🐬 🦈 🦋 🦉 🐧 🦖 🐉 👻 🤖 👽 🧙 🧚 🧜 🧛 🕵️ 👮 👩‍🚒 👩‍🍳 👵 🤡 🏰 🏠 ⛺ 🌋 🌙 ⚡ 🌵 🌻 🌲 🍄 🍕 🍔 🍦 🎂 🍌 🍓 ⚽ 🏀 🎾 🎹 🥁 🎨 ✈️ 🚂 🚜 🛸 ⚓ 🔑 💎 🎁 ☂️ 🎩 ⏰ 📚".split(" ");
