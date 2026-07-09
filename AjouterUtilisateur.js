// ==========================
// Ajouter Utilisateur
// ==========================

function ajouter(){

    let nom = document.getElementById("nom").value;

    let prenom = document.getElementById("prenom").value;

    let age = document.getElementById("age").value;

    let pseudo = document.getElementById("pseudo").value;

    let email = document.getElementById("email").value;

    let password = document.getElementById("password").value;

    let couleur = document.getElementById("couleur").value;

    fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            nom:nom,

            prenom:prenom,

            age:age,

            pseudo:pseudo,

            email:email,

            MotDePasse:password,

            couleur:couleur,

            admin:false

        })

    })

    .then(function(){

        alert("Utilisateur ajouté");

        window.location="ListeUtilisateurs.html";

    });

}