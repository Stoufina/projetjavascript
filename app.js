// ceci est un commentaire

// affiche en console
console.log("Hello World")

// les variables : une boite dans laquelle on range des données */

//déclarer une variable
let pv = 142
pv = 150
console.log(pv)

// constante : boite dans laquelle on range
// une valeur qui ne change pas 
const c = 300000

// avec des nombres je peux faire des maths !
// + - * /
// ceci fait un arrondi
Math.round(1.4586)
// pour les nombres décimaux on utilise le . décimal

// type string (texte)
let prenom ="Nicolas"
console.log(prenom)

// Concaténation : mettre bout 2 chaines de caracteres
let phrase = "Hello"+ " " + prenom
console.log(phrase)
// interpolation
let interpol = `Bonjour ${prenom}`
// la longueur d'une chaine de caractere :
"Helicoptere".length

// on peut acceder aux ettres d'une chaine en donnant sa position :
"hélico"[0]   //le code sort 'h'

// le booléen (boolean, bool) : true / False
let vrai = true

// type undefined
let mavariable
console.log(mavariable)

// liste / tableaux (array)
let liste = ["salade verte", "poulet", "pomme de terre"]
let listeDeNombre = [2,4,6,8]
let mood = ["😊", "😒", "😐"]