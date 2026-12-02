// Imaginer une fonction qui fait la somme d'un tableau de nombre

// role : fait la somme des elements du tableau
// parametres : tableauNombres un tableau de nombres
// retour : les sommes des nombres

function somme(tableauNombres){
    // je vais stocker la somme dans une variable
    let somme = 0
    // je parcours mon tableau de nombre
    tableauNombres.forEach(nombre => {
        somme = somme + nombre
    })
    return somme
}

//Role : affiche dans le document (ma page web)
//parametre: le texte a afficher
//retour : rien
function afficheDansBody(texte){
    document.querySelector("body").innerHTML += texte
}

//## Exercice 5 : Hello world 🔥
//Écrire une fonction qui affiche en console salut a la personne dont le nom et le prénom sont passés en paramètre.
//Et si on faisait la même mais qui écrit dans le document?? Amusez vous en appelant cette fonction plusieurs fois dans la console a dire bonjour a plein de monde ! 🙂

function bonjour(prenom){
		console.log(`Bonjour ${prenom}`)
}
bonjour("Marwan")

// role: dire bonjour a quelqu'un dans le document
// parametre : prenom, nom
// retour : pas besoin

function bonjourDocument(prenom,nom){
    afficheDansBody(`Bonjour ${prenom} ${nom}`)
}
bonjourDocument

//## Exercice 6 : Moyenne (oui encore !)🔥
//A partir du script de l’exercice sur la moyenne, écrire une fonction qui retourne la moyenne des notes d’un tableau de notes passé en paramètre.

// Role : calculer la moyenne des notes d'un tableau
// Parametres : notes, un tableau de note
// Retour : la moyenne des notes 
function MoyenneNotes(notes){
    let somme=0
    notes.forEach(note => {
    somme=somme+note
})
return somme/notes.length
}



let moy = MoyenneNotes([10,15,20])
console.log(`la moyenne de Marwan est de  : ${moy} /20`)

//## Exercice 7 : Le plus petit🔥🔥🔥
//Ecrire une fonction qui retourne la plus petite note du tableau de notes passé en paramètre
//(vous vous aiderez de la documentation si vous avez besoin de quelque chose que l’on a pas encore vu 😉)

// Role : donne la plus petite note du tableau de note
// parametres : notes
// retour : donne le chiffre le plus petit du tableau de note

function petitchiffre(notes){
    
   return Math.min(...notes)
}
let petit = petitchiffre([10,1,42])
console.log(`le plus petite note du tableau est ${petit}`)

//## Exercice 8 : Des pommes, des poires et des scoubidous🔥
//Ecrire le une fonction qui compte le nombre de pommes dans un tableau de fruits
//Ecrire une fonction capable de compter le nombre de fruits différents dans un panier de fruits et qui affiche le résultat en console sous la forme

let panier = ["pomme", "pomme", "cerise", "poire", "pomme","cerise","pomme","abricot", "cerise", "poire","abricot","pomme", "abricot","pomme"]

function panierfruits(fruits){

}

