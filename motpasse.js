// le visiteur entre un mot de passe

let motDePasse = prompt("Choisissez un mot de passe qui contient 12 caractères")
// si le mot de passe tapé contient 12 caractères
if(motDePasse.length >= 12 ){
    // j'affiche un popup :"mot de passe valide"
    alert("Mot de passe valide") 

//sinon
}else{

    // affiche un popup :"mot de passe invalide"
    alert("Mot de passe invalide")
}