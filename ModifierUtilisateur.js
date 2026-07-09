let id = new URLSearchParams(window.location.search).get("id");

fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire/"+id)

.then(function(res){

    return res.json();

})

.then(function(user){

    document.getElementById("nom").value = user.nom;

});

function modifier(){

    fetch("https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire/"+id,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            nom:document.getElementById("nom").value

        })

    })

    .then(function(){

        alert("Modification réussie");

    });

}