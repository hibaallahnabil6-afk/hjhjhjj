// ======================
// ListeUtilisateurs
// Lire tous les utilisateurs
// ======================

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire")

.then(function(res){

    return res.json();

})

.then(function(users){

    let tableau = document.getElementById("liste");

    for(let i=0;i<users.length;i++){

        tableau.innerHTML +=

        "<tr>" +

        "<td>"+users[i].nom+"</td>" +

        "<td>"+users[i].prenom+"</td>" +

        "<td>"+users[i].age+"</td>" +

        "<td>" +

        "<a href='DetailsUtilisateur.html?id="+users[i].id+"'>Details</a> | " +

        "<a href='ModifierUtilisateur.html?id="+users[i].id+"'>Modifier</a> | " +

        "<a href='#' onclick='supprimer("+users[i].id+")'>Supprimer</a>" +

        "</td>" +

        "</tr>";

    }

});

// ======================
// Supprimer utilisateur
// ======================

function supprimer(id){

    fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire/"+id,{

        method:"DELETE"

    })

    .then(function(){

        location.reload();

    });

}


function rechercher(){

let nom=document.getElementById("recherche").value.toLowerCase();

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire")

.then(function(res){

return res.json();

})

.then(function(users){

let table=document.getElementById("liste");

table.innerHTML="";

for(let i=0;i<users.length;i++){

if(users[i].nom.toLowerCase().includes(nom)){

table.innerHTML+=

"<tr>"+

"<td>"+users[i].nom+"</td>"+

"<td>"+users[i].prenom+"</td>"+

"<td>"+users[i].age+"</td>"+

"</tr>";

}

}

});

}function trier(){

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire")

.then(function(res){

return res.json();

})

.then(function(users){

users.sort(function(a,b){

return a.age-b.age;

});

console.log(users);

});

}