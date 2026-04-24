import { data } from "./data.js"
import { generateProduitHTML} from "./fonction.js"

console.log(data);

const produitContainer = document.querySelector(".produit");

   
   




  const afficherProduit = (produit) => {
    produit.forEach ((produit) => {

    const produitHTML = document.createElement("div");
    
    produitHTML.classList.add("produit");

    produitHTML.innerHTML =  generateProduitHTML(produit) ;

    produitContainer.appendChild(produitHTML) })}

afficherProduit(data);







    const input = document.querySelector(".recherche")

    input.addEventListener("keyup" ,  (e) => { 

    console.log(e.target.value);

    const filtre = data.filter (p => 
    p.nom.toLocaleLowerCase().includes(e.target.value)||
    p.description.toLowerCase().includes(e.target.value) ||
    p.categorie.toLowerCase().includes(e.target.value));

    produitContainer.innerHTML= "";

    afficherProduit(filtre)});

    const btn = document.querySelector("#mode");

      const click = () => {
        console.log("coucou");
        const body = document.querySelector("body");
        const header = document.querySelector("header")

        body.classList.toggle("sombre-body");
        header.classList.toggle("sombre-header");
        if (body.classList.contains("sombre-body")) {
          btn.textContent = "mode clair";
        } else {
          btn.textContent = "mode sombre";
        }
      };
       btn.addEventListener("click", click);