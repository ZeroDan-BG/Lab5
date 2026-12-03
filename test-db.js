function listerProduit() {
    //gestion de laffichage des sections de la page html
    document.getElementById("zoneModificationProduit").style.display = "none";
    document.getElementById("zoneSuppressionProduit").style.display = "none";
    document.getElementById("zoneNouveauProduit").style.display = "none";
    document.getElementById("zoneListeProduit").style.display = "block";

    const corpsTableau = document.getElementById("idIorpsTableau");
    corpsTableau.innerHTML = ""; //vider le tableau

    //appel a lapi en utilisant fetch
    fetch("http://localhost:3000/api/getProducts")
        .then(response => {
            if (!response.ok) throw new Error("Erreur lors de la récupération des produits");
                return response.json(); //transforme la reponse en objet JSON
        })
        .then(data => {
            data.forEach(produit => {
                const ligne = document.createElement("tr");
                ligne.innerHTML = `
                    <td>${produit.id}</td>
                    <td>${produit.description}</td>
                    <td><img src="${produit.image}" style="width:50%"></td>
                    <td>${produit.prix}</td>
                    <td>${produit.details}</td>
                    `;
                corpsTableau.appendChild(ligne);
            });
        })
        .catch(error => {
            alert("Erreur lors de la récupération des produits : ", error);
        });
}

function enregistrer() {
    // Récupérer les valeurs des champs du formulaire
    const description = document.getElementById("txtDescriptionN").value;
    const image = document.getElementById("txtImageN").value;
    const prix = document.getElementById("txtPrixN").value;
    const details = document.getElementById("txtDetailN").value;

    const nouveauProduit = {description, image, prix, details};

    // Envoyer les données au serveur
    fetch("http://localhost:3000/api/createProduct", {
        method: "POST",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify(nouveauProduit) //serialise lobjet JS en chaine json
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Erreur lors de l'enregistrement du produit");
        }
        return response.json(); //le backend renvoie un objet JSON avec un message de succès
    })
    .then(result => {
        alert(result);
        // Réinitialiser le formulaire
        document.getElementById("txtDescriptionN").value = "";
        document.getElementById("txtImageN").value = "";
        document.getElementById("txtPrixN").value = "";
        document.getElementById("txtDetailN").value = "";
    })
    .catch(error => {
        alert("Erreur lors de l'enregistrement du produit : " + error.message);
    });
}

        