# Gestion de produits

Application web de gestion de produits avec une interface HTML/JavaScript, une API Express et une base de donnees MySQL.

## Prerequis

- Node.js 18 ou une version ulterieure
- MySQL

## Installation

1. Installez les dependances :

   ```sh
   npm install
   ```

2. Creez une base de donnees et la table attendue par l'application :

   ```sql
   CREATE DATABASE gestion_produits;
   USE gestion_produits;

   CREATE TABLE produit (
     id INT AUTO_INCREMENT PRIMARY KEY,
     description VARCHAR(255) NOT NULL,
     image VARCHAR(255),
     prix DECIMAL(10, 2) NOT NULL,
     details TEXT
   );
   ```

3. Copiez `.env.example` vers `.env`, puis renseignez les parametres de connexion MySQL. Le fichier `.env` est ignore par Git; ne publiez pas vos identifiants.

4. Lancez le serveur :

   ```sh
   npm start
   ```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

## API

Toutes les routes sont prefixees par `/api` :

| Methode | Route | Action |
| --- | --- | --- |
| GET | `/getProducts` | Lister les produits |
| GET | `/getProduct/:id` | Obtenir un produit |
| POST | `/createProduct` | Creer un produit |
| PUT | `/updateProduct/:id` | Modifier un produit |
| DELETE | `/deleteProduct/:id` | Supprimer un produit |

Les operations de creation et de modification attendent un corps JSON contenant `description`, `image`, `prix` et `details`.

## Tests

Aucune suite de tests automatisee n'est configuree pour le moment.
