# Système de Réservation d'Hôtel API

## Résumé du Brief

Un hôtel souhaite mettre en place un **nouveau système de réservation**. La mission consiste à développer une **première version fonctionnelle** permettant d’effectuer les principales opérations de gestion liées aux clients et aux réservations.

## Spécifications Fonctionnelles et Règles de Gestion

### Côté Hôtel (Routes Admin)

- **Lister tous les clients** : Récupérer la liste complète des clients.
- **Récupérer les informations d’un client spécifique** : Obtenir les détails d'un client par ID.
- **Ajouter un client** : Simuler l'ajout d'un nouveau client (retourne un message de confirmation sans modifier les données).
- **Modifier les informations d’un client** : Simuler la modification des informations d'un client (retourne un message de confirmation sans modifier les données).
- **Réserver une chambre pour un client** : Simuler la réservation d'une chambre pour un client (retourne un message de confirmation sans modifier les données).
- **Annuler une réservation** : Simuler l'annulation d'une réservation (retourne un message de confirmation sans modifier les données).

### Côté Client (Routes Utilisateur)

- **Consulter les informations générales de l’hôtel** : Obtenir les informations de base de l'hôtel.
- **Lister toutes les chambres disponibles** : Récupérer la liste des chambres disponibles.
- **Récupérer les informations d’une chambre spécifique** : Obtenir les détails d'une chambre par ID.
- **Réserver une chambre** : Simuler la réservation d'une chambre (retourne un message de confirmation sans modifier les données).
- **Annuler une réservation** : Simuler l'annulation d'une réservation (retourne un message de confirmation sans modifier les données).

> **Note** : Toutes les actions (ajout, modification, suppression) sont simulées et ne modifient pas réellement les données. Elles retournent uniquement un message de confirmation.

## Assets Fournis

Deux fichiers JSON contenant les données de base :

- `hotel.json` : Contient les informations générales de l'hôtel et la liste des chambres.
- `clients.json` : Contient la liste des clients.

## Technologies Utilisées

- **Node.js** : Environnement d'exécution JavaScript côté serveur.
- **Express.js** : Framework pour construire l'API REST.

## Installation

1. Clonez ce repository ou téléchargez les fichiers.
2. Assurez-vous d'avoir Node.js installé (version 14 ou supérieure).
3. Installez les dépendances :
   ```
   npm install
   ```
4. Placez les fichiers `hotel.json` et `clients.json` dans le répertoire racine du projet.

## Démarrage

Pour démarrer le serveur :
```
node index.js
```

Le serveur sera accessible sur `http://localhost:3000` (ou le port configuré).

## Routes API

### Routes Admin (Côté Hôtel)

- `GET /admin/clients` : Lister tous les clients.
- `GET /admin/clients/:id` : Récupérer les informations d’un client spécifique.
- `POST /admin/clients` : Ajouter un client (simulé).
- `PUT /admin/clients/:id` : Modifier les informations d’un client (simulé).
- `POST /admin/reservations` : Réserver une chambre pour un client (simulé).
- `DELETE /admin/reservations/:id` : Annuler une réservation (simulé).

### Routes Utilisateur (Côté Client)

- `GET /hotel` : Consulter les informations générales de l’hôtel.
- `GET /chambres` : Lister toutes les chambres disponibles.
- `GET /chambres/:id` : Récupérer les informations d’une chambre spécifique.
- `POST /reservations` : Réserver une chambre (simulé).
- `DELETE /reservations/:id` : Annuler une réservation (simulé).
