
import { PRODUITS, Panier } from "./catalogue.js";

const [tajine, tapis, babouches] = PRODUITS;

const panier = new Panier()
    .ajouter(tajine, 2)
    .ajouter(babouches)
    .ajouter(tajine);

console.log(
    panier.nombreArticles,
    "articles · sous-total",
    panier.sousTotal,
    "· total",
    panier.total
);

panier.appliquerCode("souqly10");

console.log(
    "avec SOUQLY10 :",
    panier.total,
    "·",
    JSON.stringify(panier)
);

for (const essai of [
    () => panier.ajouter(tapis, 3),
    () => panier.appliquerCode("GRATUIT"),
    () => panier.ajouter(tapis, 0)
]) {
    try {
        essai();
    } catch (e) {
        console.log("refusé :", e.message);
    }
}
