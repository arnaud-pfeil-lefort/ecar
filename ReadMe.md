# E-Car Project

Bienvenue sur le projet **E-Car**, une application complète de catalogue et de gestion de véhicules électriques. Ce projet est composé d'une API RESTful (Backend) et d'une application mobile/web (Frontend).

## 📋 Description

Le projet permet de consulter des véhicules, des accessoires et des articles liés au monde de l'automobile électrique.
- **Backend** : API Node.js construite avec Express et Sequelize pour gérer la base de données MySQL.
- **Frontend** : Application React Native avec Expo, utilisant Expo Router pour la navigation et compatible Web.

## 🛠️ Technologies Utilisées

### Backend (`ecar-api`)
- **Node.js** & **Express** : Serveur et routing.
- **Sequelize** : ORM pour interagir avec la base de données.
- **MySQL2 / MariaDB** : Base de données relationnelle.
- **Dotenv** : Gestion des variables d'environnement.

### Frontend (`ecar-frontend`)
- **React Native** & **Expo** : Framework de développement mobile multiplateforme.
- **TypeScript** : Typage statique pour un code plus robuste.
- **Expo Router** : Gestion de la navigation par fichiers.
- **NativeWind (Tailwind CSS)** : Stylisation des composants.

---

## 🚀 Installation et Configuration

### Prérequis
- **Node.js** (v18 ou supérieur recommandé)
- **MySQL** ou **MariaDB** installé et en cours d'exécution.

### 1. Configuration de la Base de Données

Avant de lancer le backend, vous devez préparer votre base de données.

1. Créez une base de données vide (par exemple `ecar_db`) via votre outil de gestion SQL (phpMyAdmin, DBeaver, ou ligne de commande).
2. Dans le dossier `ecar-api`, créez un fichier `.env` à la racine en vous basant sur les variables suivantes :

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=ecar_db
DB_PORT=3306
PORT=3000
```

### 2. Installation du Backend (`ecar-api`)

Ouvrez un terminal dans le dossier `ecar-api` :

```bash
cd ecar-api

# Installer les dépendances
npm install

# Créer la base de données (assurez-vous que config/config.json correspond à vos identifiants)
npx sequelize-cli db:create

# Exécuter les migrations (création des tables)
npx sequelize-cli db:migrate

# Exécuter les seeders (remplissage des données de test)
npx sequelize-cli db:seed:all
```

Pour lancer le serveur API :

```bash
# Mode développement (avec rechargement automatique)
npm run dev
```
*Le serveur sera accessible sur `http://localhost:3000`.*

### 3. Installation du Frontend (`ecar-frontend`)

Ouvrez un nouveau terminal dans le dossier `ecar-frontend` :

```bash
cd ecar-frontend

# Installer les dépendances
npm install
```

Pour lancer l'application en mode Web :

```bash
# Lancer Expo en mode Web
npm run web
# ou
npx expo start --web
```

L'application s'ouvrira dans votre navigateur par défaut (généralement sur `http://localhost:8081`).

---

## 📝 Commandes Utiles

### Backend
- `npx sequelize-cli db:migrate:undo:all` : Annuler toutes les migrations (supprimer les tables).
- `npx sequelize-cli migration:generate --name nom-migration` : Créer une nouvelle migration.

### Frontend
- `npm run android` : Lancer sur un émulateur Android ou un appareil connecté.
- `npm run ios` : Lancer sur un simulateur iOS (macOS uniquement).

## 📂 Structure du Projet

```
ecar/
├── ecar-api/           # Code source du Backend
│   ├── config/         # Configuration DB
│   ├── controllers/    # Logique métier
│   ├── models/         # Modèles Sequelize
│   ├── routes/         # Définition des routes API
│   ├── migrations/     # Scripts de création de tables
│   ├── seeders/        # Scripts de données de test
│   └── server.js       # Point d'entrée
│
└── ecar-frontend/      # Code source du Frontend
    ├── app/            # Pages et navigation (Expo Router)
    ├── components/     # Composants Réutilisables
    ├── ecar-backend/   # Services d'appel API
    └── assets/         # Images et polices
```
