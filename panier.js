// 1. FONCTION POUR AJOUTER (à utiliser sur produits.html)
function ajouterAuPanier(nom, prix, image) {
    let panier = JSON.parse(localStorage.getItem("panier")) || [];
    
    panier.push({ nom: nom, prix: prix, image: image });
    
    localStorage.setItem("panier", JSON.stringify(panier));
    
    alert("Produit ajouté au panier !");
}

// 2. FONCTION POUR AFFICHER (automatique sur panier.html)
function afficherLePanier() {
    let panier = JSON.parse(localStorage.getItem("panier")) || [];
    let conteneur = document.getElementById("liste-panier");
    let totalAffichage = document.getElementById("total-prix");

    // Si on est bien sur la page panier
    if (conteneur) {
        if (panier.length === 0) {
            conteneur.innerHTML = "<p>Votre panier est vide.</p>";
            totalAffichage.innerText = "0";
        } else {
            conteneur.innerHTML = ""; // On nettoie le message "vide"
            let totalGeneral = 0;

            panier.forEach((produit) => {
                // On crée le HTML pour chaque produit
                conteneur.innerHTML += `
                    <div style="display: flex; align-items: center; margin-bottom: 15px; background: #f9f9f9; padding: 10px; border-radius: 5px;">
                        <img src="${produit.image}" width="70" style="margin-right: 15px;">
                        <div>
                            <strong style="display: block;">${produit.nom}</strong>
                            <span>Prix : ${produit.prix}</span>
                        </div>
                    </div>
                `;
                // On calcule le total (on transforme "70$" en nombre 70)
                totalGeneral += parseFloat(produit.prix);
            });

            totalAffichage.innerText = totalGeneral;
        }
    }
}

// 3. FONCTION POUR TOUT EFFACER
function viderLePanier() {
    if(confirm("Voulez-vous vraiment vider le panier ?")) {
        localStorage.removeItem("panier");
        afficherLePanier(); // Rafraîchit l'écran
    }
}


function envoyerWhatsApp() {
    let panier = JSON.parse(localStorage.getItem('panier')) || [];
    let numero = "243831968811"; 
    let total = 0;
    
    // On utilise des guillemets simples ' ' pour éviter les erreurs de backticks
    let message = "Bonjour Roro Agn Fashion, je souhaite commander : \n\n";

    panier.forEach((article) => {
        // On utilise le signe + pour ajouter le texte sans erreur
        message += "- " + article.nom + " : " + article.prix + "€\n";
        total += article.prix;
    });

    message += "\nTotal de la commande : " + total + "€";

    let url = "https://api.whatsapp.com/send?phone=" + numero + "&text=" + encodeURIComponent(message);

    window.open(url, '_blank');
}