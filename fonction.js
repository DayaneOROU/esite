//generer le HTML pour chaque produit  
 
 export function generateProduitHTML(produit) {
    return `
    

    <div class="cart">
       
       <img class="profil" src="${produit.img}" alt="image"/>
    
        
        <div class="text"> 
            <p class="nom">${produit.nom}</p>
            <p class="barer">${produit.prixf} XOF</p>
            <p class="prix">${produit.prix} XOF</p>
            <p class="description">${produit.description}</p>
            <p class="categorie">${produit.categorie}</p>


        </div>
    </div> 
`

}