// déclaration de variable (globales)
// boutons +
 const btnPlus = Array.from(document.getElementsByClassName("fa-plus-circle"));
//  boutons -
 const btnMois = Array.from(document.querySelectorAll(".fa-minus-circle"));
// card
 const carteProduit = Array.from(document.getElementsByClassName("card"));
//trash (poubelle)
const btnTrash = Array.from(document.getElementsByClassName("fa-trash-alt"));
// coeurs pour like et dislike
const btnCoeur = Array.from(document.getElementsByClassName("fa-heart"));




// fonction d'incrémentation du bouton plus
 for(let i =0 ;i< btnPlus.length;i++){
     btnPlus[i].addEventListener("click", function(){
        btnPlus[i].nextElementSibling.innerHTML++;
        totalPrix();
     });
     
 }

 //fonction décrémentation du bouton mois
 for(let decr of btnMois){
     decr.addEventListener("click", function(){
        if(decr.previousElementSibling.innerHTML>0)
            decr.previousElementSibling.innerHTML--;
totalPrix();
     });
 }

//  fonction de suppression de toute la card
for (let i in carteProduit) {
    btnTrash[i].addEventListener("click", function(){
        carteProduit[i].remove();
        totalPrix();
    });
}

// fonction de changement de couleur au click 
for (let coeur of btnCoeur) {
    coeur.addEventListener("click",function(){
    if(coeur.style.color=== "red"){
        coeur.style.color = "black";
    }else{
       coeur.style.color = "red"; 
    }
    });
}
// fonction pour calculer le prix totale
function totalPrix(){
    //récupérer le tableau des prix unitaires de chaque produit
   const prixUnit = Array.from(document.getElementsByClassName("unit-price")); 
   //récupérer le tableau des prix qunatités de chaque produit
   const quantity = Array.from(document.getElementsByClassName("quantity")); 
   //initialisation somme des produits = prix total 
   var prixTotal = 0;
   // boucle qui va calculer le prix total
   for(let i in prixUnit){
    prixTotal = prixTotal + parseFloat(prixUnit[i].innerHTML)*parseFloat(quantity[i].innerHTML);
   }
   // l'afichage du prix total à l'emplacement de ma page
   document.querySelector(".total").innerHTML = prixTotal +"$";
}
