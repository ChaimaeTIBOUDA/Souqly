 import { readFile } from "node:fs/promises";
 import { mesurer, capturer } from "../outils/navigateur.js";

 const lire = f => readFile(new URL("./public/" + f, import.meta.url), "utf8");
 const html = (await lire("vitrine.html")).replace('<link rel="stylesheet" href="style.css">', `<style>${await lire("style.css")}</style>`);

 for (const [nom, largeur] of [["téléphone", 375], ["tablette", 820], ["ordinateur", 1280]]) {
 const r = await mesurer(html, () => {
 const cartes = [...document.querySelectorAll(".carte")].map(c => c.getBoundingClientRect());
 const rech = document.querySelector(".recherche").getBoundingClientRect();
 return { colonnes: new Set(cartes.map(c => c.x)).size, rechercheSousLogo: rech.top > 40 }; }, { largeur });
 console.log(`${nom.padEnd(10)} ${largeur} px : ${r.colonnes} colonne(s), recherche ${r.rechercheSousLogo ? "sur sa propre ligne" : "dans l'en-tête"}`);
 await capturer(html, `vitrine-${largeur}.png`, { largeur, hauteur: largeur < 500 ? 760 : 620 });
 }