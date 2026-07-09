// =========================
// Question 3
// Lire les données du sessionStorage
// =========================

let user = JSON.parse(sessionStorage.getItem("user"));

if(user == null){

    window.location = "login.html";

}

// =========================
// Afficher les informations
// =========================

document.getElementById("nom").value = user.nom;

document.getElementById("prenom").value = user.prenom;

document.getElementById("age").value = user.age;

document.getElementById("pseudo").value = user.pseudo;

document.getElementById("email").value = user.email;

document.getElementById("couleur").value = user.couleur;

document.getElementById("pays").value = user.Pays;