// utilisateur

let user = {
    nom: "Funk",
    prenom: "Rose",
    couleur: "maroon"
};

// enregistrer dans sessionStorage

sessionStorage.setItem("user", JSON.stringify(user));

// aller vers layout

window.location = "layout.html";


// ______________________________________________
let tentative = 0;

window.onload = function(){

    let data = localStorage.getItem("remember");

    if(data != null){

        let user = JSON.parse(data);

        document.getElementById("pseudo").value = user.pseudo;
        document.getElementById("password").value = user.password;

    }

}

function login(){

    let pseudo = document.getElementById("pseudo").value;
    let password = document.getElementById("password").value;

    let erreurs = document.getElementById("erreurs");

    erreurs.innerHTML = "";
  
    // Q1___________________________________


    if(pseudo == ""){

        erreurs.innerHTML += "<li>Entrer le pseudo</li>";

    }

    if(password == ""){

        erreurs.innerHTML += "<li>Entrer le mot de passe</li>";

    }

    if(pseudo == "" || password == ""){
        return;
    }
// Q2________________________________________________________
    fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire")

    .then(function(res){
        return res.json();
    })

    .then(function(users){

        let trouve = false;

        for(let i=0;i<users.length;i++){

            if(users[i].pseudo == pseudo &&
               users[i].MotDePasse == password){

                trouve = true;

                sessionStorage.setItem("user",JSON.stringify(users[i]));
// Q6___________________________________________
                if(document.getElementById("remember").checked){

                    localStorage.setItem("remember",
                    JSON.stringify({
                        pseudo:pseudo,
                        password:password
                    }));

                }

                window.location = "layout.html";
            }

        }

        if(trouve == false){
// Q3__________________________________
            tentative++;
// Q4____________________________________
            erreurs.innerHTML = "<li>Utilisateur ou mot de passe incorrect</li>";

            if(tentative == 3){

                document.getElementById("btnLogin").disabled = true;

                erreurs.innerHTML += "<li>3 tentatives, Login bloqué</li>";

            }

        }

    });

}

