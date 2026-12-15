// Idées d'images pour chaque chiffre.
// [emoji, nom, explication, type] + un groupe facultatif : deux images du même groupe se confondent facilement.
// Types : forme (ça ressemble au chiffre), sens (ça se compte ou ça y fait penser), son (ça rime ou ça commence pareil). On peut en mettre deux : "son forme".
// À la place de l'emoji, on peut mettre ":nom:" pour utiliser un dessin de DESSINS.
const DESSINS = {
  mousquetaire: `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">
    <path d="M24 44C14 58 16 78 24 88c5 4 11 2 13-3h26c2 5 8 7 13 3 8-10 10-30 0-44z" fill="#6b3d1e"/>
    <path d="M30 86l20-8 20 8-6 11H36z" fill="#fff"/><path d="M30 86l20-8 20 8-6 11H36z" fill="none" stroke="#c9d3e6" stroke-width="2"/>
    <path d="M29 44h42v18c0 14-9 24-21 24S29 76 29 62z" fill="#ffd0a1"/>
    <circle cx="34.500" cy="64" r="4" fill="#ff9d86"/><circle cx="65.500" cy="64" r="4" fill="#ff9d86"/>
    <circle cx="41" cy="55" r="3.200" fill="#2a1a12"/><circle cx="59" cy="55" r="3.200" fill="#2a1a12"/>
    <path d="M50 56c3 4 3 7 0 7.500" fill="none" stroke="#d9935f" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M50 67c-4-3-9-2-12 1-2 2-5 2-7-1 0 6 5 8 10 7 4 0 7-2 9-4 2 2 5 4 9 4 5 1 10-1 10-7-2 3-5 3-7 1-3-3-8-4-12-1z" fill="#4a2710"/>
    <path d="M45.500 77h9L50 90z" fill="#4a2710"/>
    <path d="M27 39C27 20 35 12 50 12s23 8 23 27z" fill="#2f5fd0"/>
    <path d="M3 37c4 6 12 4 20 1 17-5 37-5 54 0 8 3 16 5 20-1 1 10-7 15-18 12-19-5-39-5-58 0C10 52 2 47 3 37z" fill="#2450b5"/>
    <path d="M27 31c14-4 32-4 46 0v7c-14-4-32-4-46 0z" fill="#ffcb45"/>
    <path d="M66 34C60 14 70 2 84 2c9 0 14 7 13 14-1 6-6 9-10 7 3 4 0 9-5 8 1 4-4 7-9 4-2 1-5 1-7-1z" fill="#e8383d"/>
    <path d="M67 33C66 20 73 9 87 8" fill="none" stroke="#ffd9d2" stroke-width="2.500" stroke-linecap="round"/>
  </svg>`,
  // Sept nains en trois rangs (2, 3, 2), un bonnet de couleur chacun : [x, y, couleur]
  nains: `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">${
    [[33, 1, "#2f5fd0"], [67, 1, "#ffcb45"], [17, 27, "#3fa34d"], [50, 27, "#e8383d"], [83, 27, "#8a4fd0"], [33, 54, "#ff7a1a"], [67, 54, "#19a7b8"]].map(([x, y, c]) => `<g transform="translate(${x} ${y})">
      <path d="M-15 24c-2 12 5 21 15 21s17-9 15-21z" fill="#fff" stroke="#1d1b3f" stroke-width="1.500"/>
      <path d="M-12 17h24v7c0 7-5 10-12 10s-12-3-12-10z" fill="#ffd0a1"/>
      <path d="M-12 29c4 2 8 1 12-2 4 3 8 4 12 2-1 7-6 9-12 9s-11-2-12-9z" fill="#fff"/>
      <circle cx="-5" cy="22.500" r="1.900" fill="#1d1b3f"/><circle cx="5" cy="22.500" r="1.900" fill="#1d1b3f"/><circle cy="26.500" r="3.200" fill="#ff9d86"/>
      <path d="M-15 19C-12 8-6 1 5 0c-1 3 8 9 10 19-9-3-21-3-30 0z" fill="${c}" stroke="#1d1b3f" stroke-width="1.500" stroke-linejoin="round"/>
    </g>`).join("")}</svg>`,
  famille: `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">
    <g transform="translate(28 22)"><path d="M-23 78V42c0-16 8-25 23-25s23 9 23 25v36z" fill="#2f5fd0"/><circle cy="0" r="16" fill="#ffd0a1"/>
      <path d="M-17 1C-19-22 19-22 17 1c-3-3-4-6-4-9-8 2-18 2-26 0 0 3-1 6-4 9z" fill="#3a2212"/><circle cx="-4.500" cy="1" r="1.800" fill="#2a1a12"/><circle cx="4.500" cy="1" r="1.800" fill="#2a1a12"/><path d="M-4 6c2 3 6 3 8 0" fill="none" stroke="#b3503c" stroke-width="2" stroke-linecap="round"/></g>
    <g transform="translate(72 26)"><path d="M-18-2c0-24 36-24 36 0 0 12 2 20 5 26h-46c3-6 5-14 5-26z" fill="#8a4a1f"/><path d="M-22 74V44c0-17 8-26 22-26s22 9 22 26v30z" fill="#e8383d"/><circle cy="0" r="14.500" fill="#ffd0a1"/>
      <path d="M-15 0C-14-18 14-18 15 0 8-2 2-6-1-10c-2 5-7 9-14 10z" fill="#8a4a1f"/><circle cx="-4.500" cy="1" r="1.800" fill="#2a1a12"/><circle cx="4.500" cy="1" r="1.800" fill="#2a1a12"/><path d="M-4 6c2 3 6 3 8 0" fill="none" stroke="#b3503c" stroke-width="2" stroke-linecap="round"/></g>
    <g transform="translate(31 64)">
      <path d="M-16 36c0-14 6-20 16-20s16 6 16 20z" fill="#ffcb45"/>
      <circle cx="-15" cy="4" r="5.500" fill="#3a2212"/><circle cx="15" cy="4" r="5.500" fill="#3a2212"/><circle cy="0" r="13.500" fill="#3a2212"/>
      <circle cy="2" r="11.500" fill="#ffd0a1"/><path d="M-12 0C-10-13 10-13 12 0 5-2 0-5-2-7c-1 3-5 6-10 7z" fill="#3a2212"/><circle cx="-4.500" cy="1" r="1.800" fill="#2a1a12"/><circle cx="4.500" cy="1" r="1.800" fill="#2a1a12"/><path d="M-4 6c2 3 6 3 8 0" fill="none" stroke="#b3503c" stroke-width="2" stroke-linecap="round"/></g>
    <g transform="translate(69 64)">
      <path d="M-16 36c0-14 6-20 16-20s16 6 16 20z" fill="#19a7b8"/>
      <circle cx="-15" cy="4" r="5.500" fill="#c9792b"/><circle cx="15" cy="4" r="5.500" fill="#c9792b"/><circle cy="0" r="13.500" fill="#c9792b"/>
      <circle cy="2" r="11.500" fill="#ffd0a1"/><path d="M-12 0C-10-13 10-13 12 0 5-2 0-5-2-7c-1 3-5 6-10 7z" fill="#c9792b"/><circle cx="-4.500" cy="1" r="1.800" fill="#2a1a12"/><circle cx="4.500" cy="1" r="1.800" fill="#2a1a12"/><path d="M-4 6c2 3 6 3 8 0" fill="none" stroke="#b3503c" stroke-width="2" stroke-linecap="round"/></g>
  </svg>`
};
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
    [":mousquetaire:", "D'Artagnan", "Le quatrième mousquetaire, qui rejoint les trois autres.", "sens", "mousquetaire"],
    [":famille:", "La famille", "Un papa, une maman et deux filles : quatre.", "sens"],
    ["⛓️", "Les Dalton", "Quatre frères bandits, du plus petit au plus grand, toujours entre deux évasions.", "sens"],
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
    [":nains:", "Les sept nains", "Sept petits bonshommes barbus, en route vers la mine.", "sens"],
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
    ["🥚", "Un œuf", "Neuf, œuf : ça rime.", "son", "oeuf"],
    ["🐣", "Un poussin qui éclot", "Il sort de son œuf, tout neuf.", "son", "oeuf"],
    ["👟", "Des baskets neuves", "Neuf, comme tout neuf.", "son", "pieds"]
  ]}
];
const EMOJIS_PERSO = "🦁 🐯 🐻 🐼 🐸 🐢 🐬 🦈 🦋 🦉 🐧 🦖 🐉 👻 🤖 👽 🧙 🧚 🧜 🧛 🕵️ 👮 👩‍🚒 👩‍🍳 👵 🤡 🏰 🏠 ⛺ 🌋 🌙 ⚡ 🌵 🌻 🌲 🍄 🍕 🍔 🍦 🎂 🍌 🍓 ⚽ 🏀 🎾 🎹 🥁 🎨 ✈️ 🚂 🚜 🛸 ⚓ 🔑 💎 🎁 ☂️ 🎩 ⏰ 📚".split(" ");
