
export const PRODUITS = [
    {
        id: 1, nom: "Tajine en terre cuite",
        prix: 180, categorie: "poterie",
        artisan: "Fatima", ville: "Safi",
        stock: 12, remise: 0.15
    },
    {
        id: 2, nom: "Tapis Beni Ouarain",
        prix: 2400, categorie: "tapis",
        artisan: "Itto", ville: "Azrou",
        stock: 2, remise: 0
    },
    {
        id: 3, nom: "Babouches en cuir",
        prix: 220, categorie: "cuir",
        artisan: "Omar", ville: "Fès",
        stock: 25, remise: 0
    },
    {
        id: 4, nom: "Huile d'argan 250 ml",
        prix: 95, categorie: "cosmétique",
        artisan: "Coopérative Tifaout", ville: "Agadir",
        stock: 0, remise: 0
    },
    {
        id: 5, nom: "Lanterne en cuivre",
        prix: 340, categorie: "décoration",
        artisan: "Youssef", ville: "Marrakech",
        stock: 7, remise: 0.1
    },
    {
        id: 6, nom: "Plat à couscous émaillé",
        prix: 250, categorie: "poterie",
        artisan: "Fatima", ville: "Safi",
        stock: 4, remise: 0
    }
];

const simplifier = t =>
    t.normalize("NFD")
     .replace(/[\u0300-\u036f]/g, "")
     .toLowerCase();

export const prixFinal = p =>
    Math.round(p.prix * (1 - (p.remise ?? 0)));

export function filtrer(produits, {
    texte = "",
    categorie = null,
    prixMax = Infinity,
    enStock = false
} = {}) {
    const q = simplifier(texte.trim());

    return produits.filter(p =>
        (!q || simplifier(
            `${p.nom} ${p.artisan} ${p.ville}`
        ).includes(q)) &&
        (!categorie || p.categorie === categorie) &&
        prixFinal(p) <= prixMax &&
        (!enStock || p.stock > 0)
    );
}

const TRIS = {
    "prix-croissant": (a, b) =>
        prixFinal(a) - prixFinal(b),

    "prix-decroissant": (a, b) =>
        prixFinal(b) - prixFinal(a),

    nom: (a, b) =>
        a.nom.localeCompare(b.nom, "fr")
};

export function trier(produits, critere = "nom") {
    if (!TRIS[critere]) {
        throw new Error(`Tri inconnu : ${critere}`);
    }

    return produits.toSorted(TRIS[critere]);
}

export const categories = produits =>
    [...new Set(produits.map(p => p.categorie))]
        .sort((a, b) => a.localeCompare(b, "fr"));

export class Panier {
    #lignes = new Map();
    #remise = 0;

    static CODES = {
        SOUQLY10: 0.1,
        RAMADAN15: 0.15
    };

    ajouter(produit, quantite = 1) {
        if (!Number.isInteger(quantite) || quantite < 1) {
            throw new Error("Quantité invalide");
        }

        const deja =
            this.#lignes.get(produit.id)?.quantite ?? 0;

        if (deja + quantite > produit.stock) {
            throw new Error(
                `Stock insuffisant : ${produit.stock} disponible(s)`
            );
        }

        this.#lignes.set(produit.id, {
            produit,
            quantite: deja + quantite
        });

        return this;
    }

    retirer(id) {
        this.#lignes.delete(id);
        return this;
    }

    appliquerCode(code) {
        const taux = Panier.CODES[code.toUpperCase()];

        if (taux === undefined) {
            throw new Error(`Code promo inconnu : ${code}`);
        }

        this.#remise = taux;
    }

    get lignes() {
        return [...this.#lignes.values()];
    }

    get nombreArticles() {
        return this.lignes.reduce(
            (n, l) => n + l.quantite, 0
        );
    }

    get sousTotal() {
        return this.lignes.reduce(
            (s, l) =>
                s + prixFinal(l.produit) * l.quantite,
            0
        );
    }

    get total() {
        return Math.round(
            this.sousTotal * (1 - this.#remise)
        );
    }

    toJSON() {
        return this.lignes.map(l => ({
            id: l.produit.id,
            quantite: l.quantite
        }));
    }
}
