# API Backend Talent

API Backend pour la gestion des utilisateurs avec authentification et autorisation basée sur les rôles.

## Description

Ce projet est une API RESTful construite avec Node.js, TypeScript et Express qui fournit des endpoints pour générer des utilisateurs fictifs, importer des utilisateurs par lot, l'authentification avec JWT, et la gestion des profils utilisateurs avec contrôle d'accès basé sur les rôles.

## Fonctionnalités

- Générer des utilisateurs fictifs avec des données réalistes
- Importation par lot d'utilisateurs à partir de fichiers JSON
- Authentification basée sur JWT
- Autorisation basée sur les rôles (admin/utilisateur)
- Base de données MongoDB avec Mongoose ODM
- Documentation complète de l'API avec Swagger/OpenAPI
- Hachage des mots de passe avec bcrypt
- Tests unitaires avec Jest
- TypeScript pour la sécurité des types

## Stack technique

- **Runtime :** Node.js (v18+)
- **Langage :** TypeScript
- **Framework :** Express.js
- **Base de données :** MongoDB avec Mongoose
- **Authentification :** JWT (JSON Web Tokens)
- **Hachage des mots de passe :** bcryptjs
- **Génération de données :** @faker-js/faker
- **Documentation API :** Swagger/OpenAPI
- **Tests :** Jest, Supertest
- **Téléchargement de fichiers :** Multer

## Prérequis

Avant d'exécuter ce projet, assurez-vous d'avoir installé les éléments suivants :

- Node.js (v18 ou supérieur)
- npm ou yarn
- MongoDB (instance locale ou cloud)

## Installation

1. Cloner le dépôt :
```bash
git clone <url-du-dépôt>
cd talent
```

2. Installer les dépendances :
```bash
npm install
```

3. Créer un fichier `.env` dans le répertoire racine :
```bash
cp .env.example .env
```

4. Mettre à jour le fichier `.env` avec votre configuration :
```env
PORT=9090
MONGODB_URI=mongodb://localhost:27017/talent_db
JWT_SECRET=votre_clé_secrète_jwt_à_changer_en_production
NODE_ENV=development
```

## Exécution de l'application

### Mode développement
```bash
npm run dev
```

### Build de production
```bash
npm run build
npm start
```

### Exécution des tests
```bash
npm test
```

Le serveur démarrera sur le port 9090 par défaut.

## Documentation de l'API

Une fois le serveur en cours d'exécution, vous pouvez accéder à la documentation Swagger à l'adresse :

```
http://localhost:9090/api-docs
```

## Endpoints de l'API

### 1. Générer des utilisateurs
Générer des utilisateurs fictifs avec des données réalistes.

**Endpoint :** `GET /api/users/generate`

**Paramètres de requête :**
- `count` (optionnel) : Nombre d'utilisateurs à générer (par défaut : 10, max : 1000)

**Exemple :**
```bash
curl "http://localhost:9090/api/users/generate?count=5"
```

**Réponse :** Téléchargement d'un fichier JSON avec les utilisateurs générés

### 2. Importation par lot d'utilisateurs
Importer des utilisateurs à partir d'un fichier JSON.

**Endpoint :** `POST /api/users/batch`

**Content-Type :** `multipart/form-data`

**Corps :**
- `file` : Fichier JSON contenant un tableau d'utilisateurs

**Exemple :**
```bash
curl -X POST http://localhost:9090/api/users/batch \
  -F "file=@users.json"
```

**Réponse :**
```json
{
  "totalRecords": 10,
  "importedRecords": 8,
  "failedRecords": 2
}
```

### 3. Authentification
S'authentifier et recevoir un jeton JWT.

**Endpoint :** `POST /api/auth`

**Content-Type :** `application/json`

**Corps :**
```json
{
  "username": "john.doe ou john@example.com",
  "password": "password123"
}
```

**Exemple :**
```bash
curl -X POST http://localhost:9090/api/auth \
  -H "Content-Type: application/json" \
  -d '{"username":"john.doe","password":"password123"}'
```

**Réponse :**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 4. Obtenir mon profil
Obtenir le profil de l'utilisateur authentifié.

**Endpoint :** `GET /api/users/me`

**Authentification :** Requise (jeton JWT Bearer)

**Exemple :**
```bash
curl http://localhost:9090/api/users/me \
  -H "Authorization: Bearer VOTRE_JETON"
```

### 5. Obtenir un utilisateur par nom d'utilisateur
Obtenir le profil d'un utilisateur par son nom d'utilisateur.

**Endpoint :** `GET /api/users/{username}`

**Authentification :** Requise (jeton JWT Bearer)

**Autorisation :**
- Les utilisateurs administrateurs peuvent voir n'importe quel profil
- Les utilisateurs réguliers ne peuvent voir que leur propre profil

**Exemple :**
```bash
curl http://localhost:9090/api/users/john.doe \
  -H "Authorization: Bearer VOTRE_JETON"
```

## Structure des données utilisateur

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "birthDate": "1990-05-15",
  "city": "Paris",
  "country": "FR",
  "avatar": "https://cloudflare-ipfs.com/ipfs/...",
  "company": "Tech Corp",
  "jobPosition": "Software Engineer",
  "mobile": "+33612345678",
  "username": "john.doe",
  "email": "john.doe@example.com",
  "password": "mot_de_passe_haché",
  "role": "user"
}
```

## Structure du projet

```
talent/
├── src/
│   ├── config/
│   │   ├── database.ts       # Connexion MongoDB
│   │   └── swagger.ts        # Configuration Swagger
│   ├── controllers/
│   │   ├── authController.ts # Logique d'authentification
│   │   └── userController.ts # Logique de gestion des utilisateurs
│   ├── middlewares/
│   │   └── auth.middleware.ts # Authentification JWT
│   ├── models/
│   │   └── User.ts           # Modèle Mongoose User
│   ├── routes/
│   │   ├── authRoutes.ts     # Endpoints d'authentification
│   │   └── userRoutes.ts     # Endpoints utilisateurs
│   ├── types/
│   │   └── user.types.ts     # Types TypeScript
│   ├── utils/
│   │   ├── auth.ts           # Utilitaires d'authentification
│   │   └── userGenerator.ts  # Génération d'utilisateurs
│   ├── __tests__/            # Tests unitaires
│   └── index.ts              # Point d'entrée de l'application
├── .env                      # Variables d'environnement
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Décisions techniques

### Choix de la base de données
**MongoDB avec Mongoose** a été sélectionné pour les raisons suivantes :
- Schéma flexible pour les données utilisateur
- Facile à configurer et à utiliser
- Bonnes performances pour ce cas d'usage
- Support JSON natif
- Validation intégrée

### Stratégie d'authentification
**JWT (JSON Web Tokens)** fournit :
- Authentification sans état
- Facile à implémenter
- Évolutif pour les systèmes distribués
- Aucun stockage de session côté serveur requis

### Sécurité des mots de passe
**bcryptjs** est utilisé pour le hachage des mots de passe :
- Algorithme standard de l'industrie
- Génération de sel pour une sécurité accrue
- Protection contre les attaques par table arc-en-ciel

### Génération de données
**@faker-js/faker** fournit :
- Données fictives réalistes
- Grande variété de types de données
- Support de la localisation
- API cohérente

## Considérations de sécurité

1. **Hachage des mots de passe :** Tous les mots de passe sont hachés avec bcrypt avant le stockage
2. **Secret JWT :** Utilisez une clé secrète forte en production
3. **Validation des entrées :** Validation du schéma Mongoose pour toutes les entrées utilisateur
4. **Prévention des doublons :** Contraintes d'unicité sur l'email et le nom d'utilisateur
5. **Accès basé sur les rôles :** Middleware pour appliquer les règles d'autorisation

## Tests

Le projet inclut des tests unitaires pour :
- Utilitaires de génération d'utilisateurs
- Hachage et vérification des mots de passe
- Génération et vérification des jetons JWT

Exécuter les tests avec :
```bash
npm test
```

Pour la couverture des tests :
```bash
npm test -- --coverage
```

## Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|---------|
| `PORT` | Port du serveur | 9090 |
| `MONGODB_URI` | Chaîne de connexion MongoDB | mongodb://localhost:27017/talent_db |
| `JWT_SECRET` | Clé secrète pour la signature JWT | (requis) |
| `NODE_ENV` | Mode d'environnement | development |

## Gestion des erreurs

L'API renvoie des codes de statut HTTP appropriés :
- `200` - Succès
- `400` - Mauvaise requête (erreurs de validation)
- `401` - Non autorisé (identifiants/jeton invalides)
- `403` - Interdit (permissions insuffisantes)
- `404` - Non trouvé
- `500` - Erreur interne du serveur

## Améliorations futures

- [ ] Ajouter un mécanisme de jeton de rafraîchissement
- [ ] Implémenter la limitation du taux de requêtes
- [ ] Ajouter la pagination pour les listes d'utilisateurs
- [ ] Vérification par email
- [ ] Fonctionnalité de réinitialisation du mot de passe
- [ ] Recherche et filtrage des utilisateurs
- [ ] Journalisation des audits
- [ ] Tests d'intégration
- [ ] Conteneurisation Docker
- [ ] Pipeline CI/CD

## Licence

ISC

## Auteur

Développé dans le cadre d'une évaluation technique des compétences en développement backend.