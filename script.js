// =========================================================
//   Calendrier de l'Avent - Noël 2027
// =========================================================

// Le contenu de chaque jour : l'image et la petite phrase
const surprises = {
  1:  "Il n'a pas le droit au bâton, mais au sapin oui. Logique.",
  2:  "Prêt pour la soirée pull moche.",
  3:  "Renne en stage d'observation.",
  4:  "Photo officielle pour le badge de lutin.",
  5:  "Emballé, prêt à être offert.",
  6:  "Attend le père Noël depuis 6h du matin.",
  7:  "Pas d'accord avec le costume. Pas du tout.",
  8:  "Le Grinch a changé de tête.",
  9:  "Rudolph, version saucisse.",
  10: "Much Noël. Very cadeau. Wow.",
  11: "Quelqu'un a parlé de bûche ?",
  12: "Un chocolat chaud de trop.",
  13: "Le vrai père Noël, format réduit.",
  14: "Pilote de traîneau, permis en cours.",
  15: "Petit lutin, grosse attitude.",
  16: "Gardien officiel du sapin.",
  17: "Livraison spéciale, fragile.",
  18: "Il rêve qu'il neige des croquettes.",
  19: "Au chaud devant la cheminée.",
  20: "Trop stylé pour avoir froid.",
  21: "Sur la liste des gentils. Promis juré.",
  22: "Dernière réunion avant les vacances.",
  23: "Bonnet tricoté par mamie.",
  24: "Joyeux Noël à tous !"
};

// L'ordre des cases dans la boîte (mélangé exprès) avec leur style.
// taille : "" (normale), "large", "haute" ou "grande"
// motif  : rouge, vert, creme, ecossais, kraft, sucre
// pos    : où est placé le numéro (hg = haut gauche, bd = bas droite, c = centre, bg = bas gauche)
const cases = [
  { jour: 7,  taille: "grande", motif: "vert",     pos: "hg" },
  { jour: 18, taille: "",       motif: "creme",    pos: "c",  tampon: true },
  { jour: 3,  taille: "haute",  motif: "rouge",    pos: "bd" },
  { jour: 24, taille: "grande", motif: "ecossais", pos: "c" },
  { jour: 11, taille: "large",  motif: "kraft",    pos: "bg" },
  { jour: 2,  taille: "haute",  motif: "vert",     pos: "hg" },
  { jour: 15, taille: "",       motif: "sucre",    pos: "c" },
  { jour: 9,  taille: "",       motif: "rouge",    pos: "hg" },
  { jour: 1,  taille: "large",  motif: "creme",    pos: "bd" },
  { jour: 20, taille: "",       motif: "vert",     pos: "c",  tampon: true },
  { jour: 13, taille: "grande", motif: "rouge",    pos: "bd" },
  { jour: 6,  taille: "haute",  motif: "kraft",    pos: "hg" },
  { jour: 22, taille: "haute",  motif: "creme",    pos: "bg" },
  { jour: 4,  taille: "",       motif: "ecossais", pos: "c" },
  { jour: 16, taille: "",       motif: "kraft",    pos: "bd", tampon: true },
  { jour: 10, taille: "large",  motif: "vert",     pos: "bg" },
  { jour: 23, taille: "",       motif: "rouge",    pos: "c" },
  { jour: 17, taille: "haute",  motif: "sucre",    pos: "hg" },
  { jour: 5,  taille: "",       motif: "creme",    pos: "hg" },
  { jour: 12, taille: "",       motif: "vert",     pos: "bd" },
  { jour: 21, taille: "",       motif: "kraft",    pos: "c" },
  { jour: 14, taille: "",       motif: "rouge",    pos: "c",  tampon: true },
  { jour: 19, taille: "large",  motif: "ecossais", pos: "hg" },
  { jour: 8,  taille: "",       motif: "creme",    pos: "bd" }
];

const grille = document.getElementById("calendrier");
const note = document.getElementById("note");
const visionneuse = document.getElementById("visionneuse");

// ---------- quels jours peut-on ouvrir ? ----------
// En décembre : seulement jusqu'à aujourd'hui.
// Le reste de l'année (ou avec ?triche dans l'adresse) : tout est ouvrable.
const maintenant = new Date();
const triche = new URLSearchParams(location.search).has("triche");
const enDecembre = maintenant.getMonth() === 11;
const jourMax = triche || !enDecembre ? 24 : maintenant.getDate();

// ---------- cases déjà ouvertes (gardées dans le navigateur) ----------
function lireOuvertes() {
  try {
    return JSON.parse(localStorage.getItem("avent2027")) || [];
  } catch (e) {
    return [];
  }
}

function sauverOuvertes(liste) {
  try {
    localStorage.setItem("avent2027", JSON.stringify(liste));
  } catch (e) {
    // pas grave si ça ne marche pas
  }
}

let ouvertes = lireOuvertes();

function cheminImage(jour) {
  return "images/jour" + String(jour).padStart(2, "0") + ".jpg";
}

// ---------- construction des cases ----------
cases.forEach(function (c) {
  const bouton = document.createElement("button");
  bouton.className = ["case", c.taille, "m-" + c.motif].join(" ");
  bouton.setAttribute("aria-label", "Jour " + c.jour);

  bouton.innerHTML =
    '<div class="interieur"><img src="' + cheminImage(c.jour) + '" alt="" loading="lazy"></div>' +
    '<div class="porte">' +
      '<div class="face pos-' + c.pos + (c.tampon ? " tampon" : "") + '"><span class="num">' + c.jour + "</span></div>" +
      '<div class="dos"></div>' +
    "</div>";

  if (c.jour > jourMax) {
    bouton.classList.add("fermee");
  }
  if (ouvertes.includes(c.jour)) {
    bouton.classList.add("ouverte");
  }

  bouton.addEventListener("click", function () {
    cliquerCase(bouton, c.jour);
  });

  grille.appendChild(bouton);
});

function cliquerCase(bouton, jour) {
  // case pas encore disponible -> elle tremble
  if (jour > jourMax) {
    const reste = jour - jourMax;
    note.textContent = reste === 1
      ? "Encore une nuit à attendre pour celle-là."
      : "Patience… encore " + reste + " jours avant d'ouvrir le " + jour + ".";
    bouton.classList.remove("secoue");
    void bouton.offsetWidth; // relance l'animation
    bouton.classList.add("secoue");
    return;
  }

  // déjà ouverte -> on montre la photo en grand
  if (bouton.classList.contains("ouverte")) {
    afficherPhoto(jour);
    return;
  }

  // première ouverture
  bouton.classList.add("ouverte");
  ouvertes.push(jour);
  sauverOuvertes(ouvertes);
  note.textContent = "";

  // on laisse la porte s'ouvrir avant d'afficher la photo
  setTimeout(function () {
    afficherPhoto(jour);
  }, 750);
}

// ---------- visionneuse ----------
function afficherPhoto(jour) {
  document.getElementById("visionneuse-img").src = cheminImage(jour);
  document.getElementById("visionneuse-date").textContent = jour + " décembre";
  document.getElementById("visionneuse-texte").textContent = surprises[jour];
  visionneuse.hidden = false;
}

function fermerPhoto() {
  visionneuse.hidden = true;
}

document.getElementById("fermer").addEventListener("click", fermerPhoto);

visionneuse.addEventListener("click", function (e) {
  if (e.target === visionneuse) fermerPhoto();
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") fermerPhoto();
});

// ---------- guirlande ----------
const couleurs = ["#ff5a4f", "#ffc94a", "#5fd17a", "#5aa9ff", "#ff8fd0", "#ffc94a"];
const guirlande = document.querySelector(".guirlande");
const nbSegments = Math.ceil(window.innerWidth / 86) + 1;

for (let i = 0; i < nbSegments; i++) {
  const segment = document.createElement("div");
  segment.className = "segment";

  const ampoule = document.createElement("span");
  ampoule.className = "ampoule";
  ampoule.style.setProperty("--couleur", couleurs[i % couleurs.length]);
  ampoule.style.setProperty("--angle", (Math.random() * 24 - 12) + "deg");
  ampoule.style.setProperty("--duree", (2.5 + Math.random() * 3) + "s");
  ampoule.style.setProperty("--delai", (-Math.random() * 4) + "s");

  segment.appendChild(ampoule);
  guirlande.appendChild(segment);
}
