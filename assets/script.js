function creerProduit() {
    document.getElementById("zoneNouveauProduit").style.display = "block";
    document.getElementById("zoneModificationProduit").style.display = "none";
    document.getElementById("zoneSuppressionProduit").style.display = "none";
    document.getElementById("zoneListeProduit").style.display = "none";
}

function modifierProduit() {
    document.getElementById("zoneNouveauProduit").style.display = "none";
    document.getElementById("zoneModificationProduit").style.display = "block";
    document.getElementById("zoneSuppressionProduit").style.display = "none";
    document.getElementById("zoneListeProduit").style.display = "none";
}

function supprimerProduit() {
    document.getElementById("zoneNouveauProduit").style.display = "none";
    document.getElementById("zoneModificationProduit").style.display = "none";
    document.getElementById("zoneSuppressionProduit").style.display = "block";
    document.getElementById("zoneListeProduit").style.display = "none";
}

function listerProduit() {
    //gestion de laffichage des sections de la page html
    document.getElementById("zoneModificationProduit").style.display = "none";
    document.getElementById("zoneSuppressionProduit").style.display = "none";
    document.getElementById("zoneNouveauProduit").style.display = "none";
    document.getElementById("zoneListeProduit").style.display = "block";

    const corpsTableau = document.getElementById("idCorpsTableau");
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
                const imageSrc = produit.image
                    ? (produit.image.startsWith("http") || produit.image.startsWith("/")
                        ? produit.image
                        : `/data_src/${produit.image}`)
                    : "";
                ligne.innerHTML = `
                    <td>${produit.id}</td>
                    <td>${produit.description}</td>
                    <td><img src="${imageSrc}" style="width:50%" alt="${produit.description}"></td>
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
        alert(result.message);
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

function rechercherModification() {
    const id = document.getElementById("txtIdM").value.trim();
    if (!id) {
        alert("Veuillez entrer l'identifiant du produit.");
        return;
    }

    fetch(`/api/getProduct/${encodeURIComponent(id)}`)
        .then(response => response.json().then(data => ({ response, data })))
        .then(({ response, data }) => {
            if (!response.ok) {
                throw new Error(data.error || "Erreur lors de la recherche du produit");
            }
            if (!data.product) {
                alert(data.message);
                return;
            }

            document.getElementById("txtDescriptionM").value = data.product.description;
            document.getElementById("txtImageM").value = data.product.image;
            document.getElementById("txtPrixM").value = data.product.prix;
            document.getElementById("txtDetailM").value = data.product.details;
        })
        .catch(error => {
            alert("Erreur lors de la recherche du produit : " + error.message);
        });
}

function modifier() {
    const id = document.getElementById("txtIdM").value.trim();
    if (!id) {
        alert("Veuillez entrer l'identifiant du produit.");
        return;
    }

    const produitModifie = {
        description: document.getElementById("txtDescriptionM").value,
        image: document.getElementById("txtImageM").value,
        prix: document.getElementById("txtPrixM").value,
        details: document.getElementById("txtDetailM").value
    };

    fetch(`/api/updateProduct/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json; charset=utf-8"
        },
        body: JSON.stringify(produitModifie)
    })
    .then(response => response.json().then(data => ({ response, data })))
    .then(({ response, data }) => {
        if (!response.ok) {
            throw new Error(data.error || "Erreur lors de la modification du produit");
        }
        alert(data.message);
    })
    .catch(error => {
        alert("Erreur lors de la modification du produit : " + error.message);
    });
}

function rechercherProduit() {
    const id = document.getElementById("txtIdS").value.trim();
    if (!id) {
        alert("Veuillez entrer l'identifiant du produit.");
        return;
    }

    fetch(`/api/getProduct/${encodeURIComponent(id)}`)
        .then(response => response.json().then(data => ({ response, data })))
        .then(({ response, data }) => {
            if (!response.ok) {
                throw new Error(data.error || "Erreur lors de la recherche du produit");
            }
            if (!data.product) {
                document.getElementById("txtDescriptionS").value = "";
                document.getElementById("txtImageS").value = "";
                document.getElementById("txtPrixS").value = "";
                document.getElementById("txtDetailS").value = "";
                alert(data.message);
                return;
            }

            document.getElementById("txtDescriptionS").value = data.product.description;
            document.getElementById("txtImageS").value = data.product.image;
            document.getElementById("txtPrixS").value = data.product.prix;
            document.getElementById("txtDetailS").value = data.product.details;
        })
        .catch(error => {
            alert("Erreur lors de la recherche du produit : " + error.message);
        });
}

function supprimer() {
    const id = document.getElementById("txtIdS").value.trim();
    if (!id) {
        alert("Veuillez entrer l'identifiant du produit.");
        return;
    }
    if (!confirm("Voulez-vous vraiment supprimer ce produit ?")) {
        return;
    }

    fetch(`/api/deleteProduct/${encodeURIComponent(id)}`, {
        method: "DELETE"
    })
    .then(response => response.json().then(data => ({ response, data })))
    .then(({ response, data }) => {
        if (!response.ok) {
            throw new Error(data.error || "Erreur lors de la suppression du produit");
        }
        alert(data.message);
        document.getElementById("txtDescriptionS").value = "";
        document.getElementById("txtImageS").value = "";
        document.getElementById("txtPrixS").value = "";
        document.getElementById("txtDetailS").value = "";
        document.getElementById("txtIdS").value = "";
    })
    .catch(error => {
        alert("Erreur lors de la suppression du produit : " + error.message);
    });
}

        