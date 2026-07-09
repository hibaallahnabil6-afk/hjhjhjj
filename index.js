// ==========================
// Question 2
// Lire utilisateur
// ==========================

let user = JSON.parse(sessionStorage.getItem("user"));

let menu = document.getElementById("menu");

// ==========================
// Menu Admin
// ==========================

if(user.admin == true){

    menu.innerHTML = `
    <ul>

        <li><a href="Accueil.html">Accueil</a></li>

        <li><a href="VoirMonProfile.html">Voir Mon Profile</a></li>

        <li><a href="ModifierCouleur.html">Modifier Couleur</a></li>

        <li><a href="ListeUtilisateurs.html">Liste Utilisateurs</a></li>

        <li><a href="AjouterUtilisateur.html">Ajouter Utilisateur</a></li>

    </ul>
    `;

}

// ==========================
// Menu Visiteur
// ==========================

else{

    menu.innerHTML = `
    <ul>

        <li><a href="Accueil.html">Accueil</a></li>

        <li><a href="VoirMonProfile.html">Voir Mon Profile</a></li>

        <li><a href="ModifierCouleur.html">Modifier Couleur</a></li>

    </ul>
    `;

}