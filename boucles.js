// afficher les nombres de 1 a 100°
for(let i = 1; i<=1000; i++){
    console.log(i)
}

//je veux afficher en console 10 fois le mot "chat"
for(let a=0; a<10; a++){
    console.log("Chat")
}

// je veux afficher les nombres 0 a 1000, en ajoutant 2 a chaque fois 
// 2,4,6,8.....
// 3 facon d'incrementer
//i++
//i=i+1
//i+=1
for(let b=0; b<=1000; b = b+2){
    console.log(b)
}

// Je vais boucler sur tout les chiffres de 0 a 1000
//n'affiche en console que si le chiffre est pair

for(let i=0; i<=1000; i++){
    if(i%2==0){
        console.log(i)
    }
}


// Poulet
// je veux afficher en console les lettres du mot poulet une par une
let mot = "poulet"
for(let i=0; i <= mot.length -1; i++){
    //afficher la lettre a la position i
    console.log(mot[i])
}

// j'ai une adresse mail : je teste si le mail contient bien un arobase
let mail = "nicolerobot@gmail.com"

for(let i=0; i< mail.length-1; i++){
    // si la lettre que je suis entrain de lire est un arobase alors j'affiche :"il y a un arobase"
    if(mail[i]=="@"){
        console.log("il y a un arobase")
    }
}

// On peut aussi parcourir des tableaux en prenant les éléments un par un
let mood = ["😁","😒","😊","😐"]

for(let i=0; i<= mood.length-1; i++){
    // a chaque etape j'affiche l'element de mon tableau qui est la position i
    console.log(mood[i])
}