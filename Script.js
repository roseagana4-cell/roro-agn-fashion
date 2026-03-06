function ajouterAuPanier(nom, prix, image) {
    // On récupère les données
    let panier = JSON.parse(localStorage.getItem('panier')) || [];
    
    // On ajoute l'objet
    panier.push({ nom: nom, prix: prix, image: image });
    
    // On enregistre
    localStorage.setItem('panier', JSON.stringify(panier));

    // ON CONNECTE LE COMPTEUR (Le "MON PANIER (0)")
    let compteur = document.getElementById('compteur-panier');
    if (compteur) {
        compteur.innerText = "MON PANIER (" + panier.length + ")";
    }

    alert(nom + " ajouté au panier !");
}
// Pour que le chiffre s'affiche même quand on actualise la page
window.onload = function() {
    let panier = JSON.parse(localStorage.getItem('panier')) || [];
    let compteur = document.getElementById('compteur-panier');
    if (compteur) {
        compteur.innerText = "MON PANIER (" + panier.length + ")";
    }
};