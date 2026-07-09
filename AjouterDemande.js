// =======================
// Question 1
// Ajouter une demande
// =======================

function ajouterDemande(){

let user=JSON.parse(sessionStorage.getItem("user"));

let titre=document.getElementById("titre").value;

let description=document.getElementById("description").value;

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Demande",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

titre:titre,

description:description,

etat:"En attente",

idUser:user.id

})

})

.then(function(){

alert("Demande ajoutée");

});

}