// =======================
// Question 3
// Voir mes demandes
// =======================

let user=JSON.parse(sessionStorage.getItem("user"));

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Demande")

.then(r=>r.json())

.then(function(data){

let t=document.getElementById("liste");

for(let i=0;i<data.length;i++){

if(data[i].idUser==user.id){

t.innerHTML+=

"<tr>"+

"<td>"+data[i].titre+"</td>"+

"<td>"+data[i].description+"</td>"+

"<td>"+data[i].etat+"</td>"+

"<td>";


// =======================
// Question 4
// Annuler demande
// =======================

if(data[i].etat=="En attente"){

t.innerHTML+=

"<button onclick='annuler("+data[i].id+")'>Annuler</button>";

}

t.innerHTML+="</td></tr>";

}

}

});

function annuler(id){

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Demande/"+id,{

method:"DELETE"

})

.then(function(){

location.reload();

});

}