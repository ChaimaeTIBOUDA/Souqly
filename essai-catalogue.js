
import {
    PRODUITS,
    filtrer,
    trier,
    categories,
    prixFinal
} from "./catalogue.js";

const afficher = liste =>
    liste.map(p => `${p.nom} (${prixFinal(p)} DH)`)
         .join(" | ");

console.log(categories(PRODUITS).join(", "));

console.log(
    afficher(filtrer(PRODUITS, { texte: "safi" }))
);

console.log(
    afficher(
        trier(
            filtrer(PRODUITS, {
                prixMax: 300,
                enStock: true
            }),
            "prix-croissant"
        )
    )
);

console.log(
    afficher(
        filtrer(PRODUITS, {
            categorie: "poterie",
            texte: "EMAILLE"
        })
    )
);
