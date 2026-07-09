// ======================
// Question 4
// Lire utilisateur
// ======================

let user = JSON.parse(sessionStorage.getItem("user"));

if(user == null){

    window.location = "login.html";

}

// ======================
// Afficher couleur
// ======================

document.getElementById("couleur").value = user.couleur;

// ======================
// Visiteur moins de 15 ans
// ======================

if(user.admin == false && Number(user.age) < 15){

    document.getElementById("formulaire").style.display = "none";

    document.getElementById("message").innerHTML =
    "Vous ne pouvez pas modifier la couleur.";

}

// ======================
// Modifier couleur
// ======================

function modifierCouleur(){

    let couleur = document.getElementById("couleur").value;

    user.couleur = couleur;

    sessionStorage.setItem("user", JSON.stringify(user));

    fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire/" + user.id,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(user)

    })

    .then(function(){

        alert("Couleur modifiée");

    });

}