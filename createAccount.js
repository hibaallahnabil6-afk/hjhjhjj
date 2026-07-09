function ajouter(){

    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let age = document.getElementById("age").value;
    let pseudo = document.getElementById("pseudo").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmer = document.getElementById("confirmer").value;
    let couleur = document.getElementById("couleur").value;

    let erreurs = document.getElementById("erreurs");

    erreurs.innerHTML="";

   
    // Question 2
   
    // ======================

    if(nom=="" || prenom=="" || age=="" || pseudo=="" ||
       email=="" || password=="" || confirmer==""){

        erreurs.innerHTML="<li>Remplir tous les champs</li>";
        return;
    }

  
    // Question 3
    
    // ======================

    let maj = /[A-Z]/;
    let min = /[a-z]/;
    let chiffre = /[0-9]/;
    let special = /[^A-Za-z0-9]/;

    if(password.length < 8){
        erreurs.innerHTML+="<li>8 caractères minimum</li>";
    }

    if(!maj.test(password)){
        erreurs.innerHTML+="<li>Une majuscule</li>";
    }

    if(!min.test(password)){
        erreurs.innerHTML+="<li>Une minuscule</li>";
    }

    if(!chiffre.test(password)){
        erreurs.innerHTML+="<li>Un chiffre</li>";
    }

    if(!special.test(password)){
        erreurs.innerHTML+="<li>Un caractère spécial</li>";
    }

    
    // Question 4
    
    // ======================

    if(password != confirmer){

        erreurs.innerHTML+="<li>Mot de passe différent</li>";

        return;
    }

    if(erreurs.innerHTML!=""){
        return;
    }

  
    // Question 5
    
    // ======================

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

    .then(function(res){

        
        // Question 6
        
        // ======================

        window.location="login.html";

    });

}