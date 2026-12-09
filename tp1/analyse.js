// analyse.js — TP1 : bulletin de la promotion
import { etudiants } from "./etudiants.js";

// 1. Moyenne d'une liste de notes (fléchée + reduce + destructuring)
const moyenne = (notes) =>
  notes.reduce((somme, { valeur }) => somme + valeur, 0) / notes.length;

// 2. Mention selon la moyenne (conditions)
const mention = (m) => {
  if (m >= 16) return "Très bien";
  if (m >= 14) return "Bien";
  if (m >= 12) return "Assez bien";
  if (m >= 10) return "Passable";
  return "Ajourné";
};

// 3. Enrichir chaque étudiant sans modifier l'original (map + spread)
const resultats = etudiants.map((e) => {
  const moy = moyenne(e.notes);
  return { ...e, moyenne: Number(moy.toFixed(2)), mention: mention(moy) };
});

// 4. Afficher (destructuring + template literal)
for (const { prenom, nom, moyenne: moy, mention: m } of resultats) {
  console.log(`${prenom} ${nom.toUpperCase()} : ${moy}/20 (${m})`);
}

// 5. Statistiques de la promotion (reduce, filter)
const moyennePromo =
  resultats.reduce((s, e) => s + e.moyenne, 0) / resultats.length;
const admis = resultats.filter((e) => e.moyenne >= 10);
const major = resultats.reduce((best, e) =>
  e.moyenne > best.moyenne ? e : best
);

console.log(`Moyenne de la promotion : ${moyennePromo.toFixed(2)}/20`);
console.log(`Admis : ${admis.length}/${resultats.length}`);
console.log(`Major de promotion : ${major.prenom} ${major.nom} (${major.moyenne}/20)`);

// 6. Effectif par formation (reduce vers un objet)
const parFormation = resultats.reduce((acc, { formation }) => {
  acc[formation] = (acc[formation] ?? 0) + 1;
  return acc;
}, {});
console.log("Effectif par formation :", parFormation);

// Bonus : paramètre rest
export const moyenneDe = (...valeurs) =>
  valeurs.reduce((s, v) => s + v, 0) / valeurs.length;

// Bonus : ajouter un étudiant avec spread (sans modifier le tableau d'origine)
export const avecNouvelEtudiant = (liste, nouveau) => [...liste, nouveau];
