// =======================
// Question 5
// Voir toutes les demandes
// =======================

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Demande")

.then(r=>r.json())

.then(function(data){

let table=document.getElementById("table");

for(let i=0;i<data.length;i++){

table.innerHTML+=

"<tr>"+

"<td>"+data[i].titre+"</td>"+

"<td>"+data[i].etat+"</td>"+

"<td>"+

"<button onclick='changer("+data[i].id+",\"Acceptée\")'>Accepter</button>"+

"<button onclick='changer("+data[i].id+",\"Rejetée\")'>Rejeter</button>"+

"<button onclick='changer("+data[i].id+",\"En attente\")'>En attente</button>"+

"</td>"+

"</tr>";

}

});

// =======================
// Question 6
// Changer l'état
// =======================

function changer(id,etat){

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Demande/"+id,{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

etat:etat

})

})

.then(function(){

location.reload();

});

}