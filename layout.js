// lire les données

let user = JSON.parse(sessionStorage.getItem("user"));

// afficher le nom

document.getElementById("nom").innerHTML =
user.prenom + " " + user.nom;

// afficher la couleur

document.body.style.backgroundColor = user.couleur;

// mettre la couleur dans le select

document.getElementById("couleur").value = user.couleur;

// changer la couleur

function changerCouleur() {

    let couleur = document.getElementById("couleur").value;

    user.couleur = couleur;

    sessionStorage.setItem("user", JSON.stringify(user));

    document.body.style.backgroundColor = couleur;

    alert("Couleur changée");
}

// déconnexion

function logout() {

    sessionStorage.removeItem("user");

    window.location = "login.html";

}





// _______________________________________________________________
// =====================
// Question 1
// Lire les données du sessionStorage
// =====================

let user = JSON.parse(sessionStorage.getItem("user"));

if(user == null){

    window.location = "login.html";

}

// =====================
// Afficher Nom + Prénom
// =====================

document.getElementById("nom").innerHTML =
user.nom + " " + user.prenom;

// =====================
// Lire la couleur
// =====================

document.body.style.backgroundColor =
user.couleur;

// =====================
// Déconnexion
// =====================

function logout(){

    sessionStorage.removeItem("user");

    window.location="login.html";

}
setTimeout(function(){

sessionStorage.clear();

alert("Session expirée");

window.location="login.html";

},300000);