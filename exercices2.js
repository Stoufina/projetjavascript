// Exercice 2 : Les multiplications 1 x 1 = 1, 1 x 2 = 2 … 🔥
//Ecrire un script qui permet d’afficher la table de multiplication d’un nombre “n” en console
let n = 9
for(let i=1; i<=10; i++ ){
    console.log(`${i} * ${n} = ${i*n} ` )
}

//## Exercice 3 : Moyenne🔥🔥
//Ecrire un script qui permet de calculer la moyenne a partir d’un tableau de notes
let notes = [10, 7, 14 , 16]
let somme = 0
notes.forEach(note => {
    somme=somme+note
})
console.log(somme/notes.length)

//## Exercice 4 (BONUS pas facile !🔥🔥🔥 ) : Le sapin de Noël 🎄
//Ecrire un code qui dessine en console ce superbe sapin de Noël