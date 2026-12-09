
import {
    PRODUITS,
    filtrer,
    trier,
    categories,
    prixFinal,
    Panier
} from "./catalogue.js";

// Sélection des éléments HTML
const recherche = document.querySelector("#recherche");
const categorie = document.querySelector("#categorie");
const tri = document.querySelector("#tri");
const stock = document.querySelector("#stock");

const zoneProduits = document.querySelector("#produits");
const listePanier = document.querySelector("#liste-panier");
const total = document.querySelector("#total");
const compteur = document.querySelector("#compteur");

// Création du panier
const panier = new Panier();

// Formater les prix
function formaterPrix(prix) {
    return `${prix.toLocaleString("fr-FR")} DH`;
}

// Récupération des catégories
for (const cat of categories(PRODUITS)) {
    const option = document.createElement("option");

    option.value = cat;
    option.textContent = cat;

    categorie.appendChild(option);
}

// Sauvegarder le panier
function sauvegarderPanier() {
    localStorage.setItem(
        "panierSouqly",
        JSON.stringify(panier)
    );
}

// Restaurer le panier
function chargerPanier() {
    try {
        const lignes = JSON.parse(
            localStorage.getItem("panierSouqly") || "[]"
        );

        if (!Array.isArray(lignes)) return;

        for (const ligne of lignes) {
            const produit = PRODUITS.find(
                p => p.id === ligne.id
            );

            if (
                produit &&
                Number.isInteger(ligne.quantite) &&
                ligne.quantite > 0 &&
                ligne.quantite <= produit.stock
            ) {
                panier.ajouter(produit, ligne.quantite);
            }
        }
    } catch (erreur) {
        console.error("Panier enregistré invalide", erreur);
    }
}

// Afficher le panier
function afficherPanier() {
    listePanier.replaceChildren();

    for (const ligne of panier.lignes) {
        const li = document.createElement("li");

        const description = document.createElement("span");

        description.textContent =
            `${ligne.produit.nom} × ${ligne.quantite} - ` +
            formaterPrix(
                prixFinal(ligne.produit) * ligne.quantite
            );

        const bouton = document.createElement("button");

        bouton.type = "button";
        bouton.textContent = "Retirer";

        bouton.addEventListener("click", () => {
            panier.retirer(ligne.produit.id);

            sauvegarderPanier();
            afficherPanier();
        });

        li.append(description, " ", bouton);
        listePanier.appendChild(li);
    }

    total.textContent = formaterPrix(panier.total);
    compteur.textContent = panier.nombreArticles;
}

// Ajouter un produit au panier
function ajouterAuPanier(produit) {
    try {
        panier.ajouter(produit);

        sauvegarderPanier();
        afficherPanier();
    } catch (erreur) {
        alert(erreur.message);
    }
}

// Afficher les produits
function afficherProduits() {
    let liste = filtrer(PRODUITS, {
        texte: recherche.value,
        categorie: categorie.value || null,
        enStock: stock.checked
    });

    liste = trier(liste, tri.value);

    zoneProduits.replaceChildren();

    const symboles = {
        poterie: "🏺",
        tapis: "🧶",
        cuir: "👞",
        cosmétique: "🧴",
        décoration: "🏮"
    };

    for (const produit of liste) {
        const carte = document.createElement("article");
        carte.className = "carte";

        const visuel = document.createElement("div");
        visuel.className = "visuel";
        visuel.textContent =
            symboles[produit.categorie] || "🛍️";

        const nom = document.createElement("h2");
        nom.textContent = produit.nom;

        const artisan = document.createElement("p");
        artisan.textContent =
            `${produit.artisan} - ${produit.ville}`;

        const prix = document.createElement("p");
        prix.className = "prix";
        prix.textContent = formaterPrix(prixFinal(produit));

        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = produit.stock > 0
            ? "Ajouter au panier"
            : "Rupture de stock";

        bouton.disabled = produit.stock === 0;

        bouton.addEventListener("click", () => {
            ajouterAuPanier(produit);
        });

        carte.append(visuel, nom, artisan, prix, bouton);
        zoneProduits.appendChild(carte);
    }

    if (liste.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Aucun produit trouvé.";
        zoneProduits.appendChild(message);
    }
}

// Événements utilisateur
recherche.addEventListener("input", afficherProduits);
categorie.addEventListener("change", afficherProduits);
tri.addEventListener("change", afficherProduits);
stock.addEventListener("change", afficherProduits);

// Initialisation
chargerPanier();
afficherProduits();
afficherPanier();
