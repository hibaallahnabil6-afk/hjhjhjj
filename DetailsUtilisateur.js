let id = new URLSearchParams(window.location.search).get("id");

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire/"+id)

.then(function(res){

    return res.json();

})

.then(function(user){

    document.getElementById("info").innerHTML =

    "Nom : "+user.nom+"<br>" +

    "Prénom : "+user.prenom+"<br>" +

    "Age : "+user.age+"<br>" +

    "Email : "+user.email;

});