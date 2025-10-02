const prompt = require("prompt-sync")();
let bibliotheque = [];
let icompt = 1;

// 1. Introduire un livre
function introduirelivre() {
    const nombrelivre = parseInt(prompt("Combien de livres voulez-vous ajouter ? "));
    for (let i = 1; i <= nombrelivre; i++) {
        let Titre = prompt("Entrer le titre du livre : ");
        let Auteur = prompt("Entrer l'auteur du livre : ");
        let AnneePublication = parseInt(prompt("Entrer l'année de publication : "));
        let livres = {
            Id_livre: icompt,
            Titre: Titre,
            Auteur: Auteur,
            AnneePublication: AnneePublication,
            Disponible: true,
        };
        bibliotheque.push(livres);
        console.log(livres.Titre, livres.Auteur, livres.AnneePublication, "ajouté avec succès");
        icompt++;
    }
}

// 2. Trier par titre
function trierParTitre(ordre) {
    if(bibliotheque.length==0){
        console.log("pas des livres dans la bibliotheque")
        return 
    }
    for (let i = 0; i < bibliotheque.length - 1; i++) {
        for (let j = i + 1; j < bibliotheque.length; j++) {
            let condition = false;

            if (ordre === "asc") {
                condition = bibliotheque[i].Titre > bibliotheque[j].Titre;
            } else if (ordre === "desc") {
                condition = bibliotheque[i].Titre < bibliotheque[j].Titre;
            } else {
                console.log("Ordre invalide. Utilisez 'asc' ou 'desc'.");
                return;
            }

            if (condition) {
                let temp = bibliotheque[i];
                bibliotheque[i] = bibliotheque[j];
                bibliotheque[j] = temp;
            }
        }
    }

    console.log(`Livres triés par titre (${ordre}) :`);
    for (let element = 0; element < bibliotheque.length; element++) {
        console.log("ID :", bibliotheque[element].Id_livre,
                    "Titre :", bibliotheque[element].Titre,
                    "Auteur :", bibliotheque[element].Auteur,
                    "Année :", bibliotheque[element].AnneePublication,
                    "Disponible :", bibliotheque[element].Disponible);
    }
}

// 3. Trier par année
function trierParAnnee() {
    if(bibliotheque.length==0){
        console.log("pas des livres dans la bibliotheque")
        return 
    }
    for (let i = 0; i < bibliotheque.length - 1; i++) {
        for (let j = i + 1; j < bibliotheque.length; j++) {
            if (bibliotheque[i].AnneePublication > bibliotheque[j].AnneePublication) {
                let temp = bibliotheque[i];
                bibliotheque[i] = bibliotheque[j];
                bibliotheque[j] = temp;
            }
        }
    }

    console.log("Livres triés par année :");
    for (let element = 0; element < bibliotheque.length; element++) {
        console.log("ID :", bibliotheque[element].Id_livre,
                    "Titre :", bibliotheque[element].Titre,
                    "Auteur :", bibliotheque[element].Auteur,
                    "Année :", bibliotheque[element].AnneePublication,
                    "Disponible :", bibliotheque[element].Disponible);
    }
}

// 4. Afficher les livres disponibles
function afficherLivresDisponiblesSeulement() {
    console.log("Livres disponibles :");
    for (let livre of bibliotheque) {
        if (livre.Disponible) {
            console.log(`ID: ${livre.Id_livre}, Titre: ${livre.Titre}, Auteur: ${livre.Auteur}`);
        }
    }
}

// 5. Trouver un livre par ID
function trouverlivre(id) {
    const livre = bibliotheque.find(livre => livre.Id_livre === id);
    if (livre) {
        console.log(`Livre trouvé : Titre: ${livre.Titre}, Auteur: ${livre.Auteur}, Année: ${livre.AnneePublication}, Disponible: ${livre.Disponible}`);
    } else {
        console.log("Aucun livre trouvé avec ce ID.");
    }
}

// 6. Menu principal
function menu() {
    let choix;
    do {
        console.log("\n--- MENU ---");
        console.log("1. Ajouter des livres");
        console.log("2. Trier par titre");
        console.log("3. Trier par année");
        console.log("4. Afficher les livres disponibles");
        console.log("5. Trouver un livre par son ID");
        console.log("6. Quitter");

        choix = prompt("Choisissez une option : ");

        switch (choix) {
            case "1":
                introduirelivre();
                break;
            case "2":
                trierParTitre("asc");
                break;
            case "3":
                trierParAnnee();
                break;
            case "4":
                afficherLivresDisponiblesSeulement();
                break;
            case "5":
                const id = parseInt(prompt("Entrez l'ID du livre à rechercher : "));
                trouverlivre(id);
                break;
            case "6":
                console.log("Au revoir !");
                break;
            default:
                console.log("Option invalide.");
        }
    } while (choix !== "6");
}

menu();
