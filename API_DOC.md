# Exemples d'utilisation de l'API

Ce document fournit des exemples pratiques pour tester tous les endpoints de l'API.

## Prérequis

1. Assurez-vous que MongoDB est en cours d'exécution
2. Démarrez le serveur : `npm run dev`
3. Le serveur sera disponible à : `http://localhost:9090`

## 1. Générer des utilisateurs

Générer des utilisateurs fictifs et télécharger sous forme de fichier JSON.

```bash
# Générer 10 utilisateurs (par défaut)
curl -o users.json "http://localhost:9090/api/users/generate"

# Générer 50 utilisateurs
curl -o users.json "http://localhost:9090/api/users/generate?count=50"
```

**Utilisation de PowerShell (Windows) :**
```powershell
Invoke-WebRequest -Uri "http://localhost:9090/api/users/generate?count=10" -OutFile "users.json"
```

**Utilisation du navigateur :**
Visitez simplement : `http://localhost:9090/api/users/generate?count=10`

Le navigateur téléchargera automatiquement le fichier.

---

## 2. Importer des utilisateurs (Lot)

Importer des utilisateurs à partir d'un fichier JSON dans la base de données.

```bash
# Linux/Mac
curl -X POST http://localhost:9090/api/users/batch \
  -F "file=@users.json"

# Windows PowerShell
$form = @{
    file = Get-Item -Path "users.json"
}
Invoke-RestMethod -Uri "http://localhost:9090/api/users/batch" -Method Post -Form $form
```

**Réponse attendue :**
```json
{
  "totalRecords": 50,
  "importedRecords": 50,
  "failedRecords": 0
}
```

---

## 3. Connexion utilisateur (Authentification)

Se connecter pour obtenir un jeton JWT.

```bash
# Utilisation de curl
curl -X POST http://localhost:9090/api/auth \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john.doe",
    "password": "abc123"
  }'
```

**Utilisation de PowerShell :**
```powershell
$body = @{
    username = "john.doe"
    password = "abc123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:9090/api/auth" -Method Post -ContentType "application/json" -Body $body
```

**Réponse :**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImpvaG4uZG9lQGV4YW1wbGUuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3MDk1NTAwMDAsImV4cCI6MTcwOTYzNjQwMH0.xxxxxx"
}
```

**Note :** Sauvegardez ce jeton ! Vous en aurez besoin pour les endpoints suivants.

---

## 4. Obtenir mon profil

Obtenir le profil de l'utilisateur actuellement authentifié.

```bash
# Remplacez VOTRE_JETON par le jeton réel obtenu lors de la connexion
curl http://localhost:9090/api/users/me \
  -H "Authorization: Bearer VOTRE_JETON"
```

**Utilisation de PowerShell :**
```powershell
$token = "VOTRE_JETON"
$headers = @{
    Authorization = "Bearer $token"
}
Invoke-RestMethod -Uri "http://localhost:9090/api/users/me" -Headers $headers
```

**Réponse :**
```json
{
  "_id": "65a1234567890abcdef12345",
  "firstName": "John",
  "lastName": "Doe",
  "birthDate": "1990-05-15T00:00:00.000Z",
  "city": "Paris",
  "country": "FR",
  "avatar": "https://cloudflare-ipfs.com/ipfs/...",
  "company": "Tech Corp",
  "jobPosition": "Software Engineer",
  "mobile": "+33612345678",
  "username": "john.doe",
  "email": "john.doe@example.com",
  "role": "user",
  "createdAt": "2024-01-12T10:30:00.000Z",
  "updatedAt": "2024-01-12T10:30:00.000Z"
}
```

---

## 5. Obtenir un utilisateur par nom d'utilisateur

Obtenir le profil d'un utilisateur par son nom d'utilisateur.

**Note :**
- Les utilisateurs administrateurs peuvent voir N'IMPORTE QUEL profil
- Les utilisateurs réguliers peuvent uniquement voir leur PROPRE profil

```bash
# Voir un profil utilisateur (en tant qu'administrateur ou son propre profil)
curl http://localhost:9090/api/users/john.doe \
  -H "Authorization: Bearer VOTRE_JETON"
```

**Utilisation de PowerShell :**
```powershell
$token = "VOTRE_JETON"
$username = "john.doe"
$headers = @{
    Authorization = "Bearer $token"
}
Invoke-RestMethod -Uri "http://localhost:9090/api/users/$username" -Headers $headers
```

**Réponse en cas de succès :** (Identique à "Obtenir mon profil")

**Réponse d'erreur (403 - Interdit) :**
```json
{
  "error": "Accès refusé. Seuls les administrateurs peuvent voir les autres profils"
}
```

---

## Exemple de flux de travail complet

Voici un flux de travail complet pour tester tous les endpoints :

### Étape 1 : Générer et télécharger des utilisateurs
```bash
curl -o users.json "http://localhost:9090/api/users/generate?count=20"
```

### Étape 2 : Importer les utilisateurs dans la base de données
```bash
curl -X POST http://localhost:9090/api/users/batch \
  -F "file=@users.json"
```

### Étape 3 : Ouvrir le fichier users.json et sélectionner les identifiants d'un utilisateur
Recherchez une entrée utilisateur et notez son `username` et son `password`.

Exemple tiré de users.json :
```json
{
  "username": "jane.smith",
  "password": "test123",
  "role": "user"
}
```

### Étape 4 : Se connecter avec ces identifiants
```bash
curl -X POST http://localhost:9090/api/auth \
  -H "Content-Type: application/json" \
  -d '{
    "username": "jane.smith",
    "password": "test123"
  }'
```

Sauvegardez le `accessToken` retourné.

### Étape 5 : Obtenir votre profil
```bash
curl http://localhost:9090/api/users/me \
  -H "Authorization: Bearer VOTRE_JETON_ICI"
```

### Étape 6 : Essayer d'accéder au profil d'un autre utilisateur
```bash
# Cela échouera si vous n'êtes pas administrateur
curl http://localhost:9090/api/users/autre.utilisateur \
  -H "Authorization: Bearer VOTRE_JETON_ICI"
```

---

## Tests avec Postman

1. **Importer une collection :** Créer une nouvelle collection Postman
2. **Définir les variables :**
    - `baseUrl` : `http://localhost:9090`
    - `token` : (sera défini après la connexion)

### Endpoints :

**1. Générer des utilisateurs**
- Méthode : GET
- URL : `{{baseUrl}}/api/users/generate?count=20`

**2. Importation par lot**
- Méthode : POST
- URL : `{{baseUrl}}/api/users/batch`
- Corps : form-data
    - Clé : `file`
    - Type : File
    - Valeur : Sélectionnez votre fichier users.json

**3. Connexion**
- Méthode : POST
- URL : `{{baseUrl}}/api/auth`
- En-têtes : `Content-Type: application/json`
- Corps (JSON brut) :
```json
{
  "username": "jane.smith",
  "password": "test123"
}
```
- Tests (pour sauvegarder le jeton) :
```javascript
const response = pm.response.json();
pm.environment.set("token", response.accessToken);
```

**4. Obtenir mon profil**
- Méthode : GET
- URL : `{{baseUrl}}/api/users/me`
- En-têtes : `Authorization: Bearer {{token}}`

**5. Obtenir un utilisateur par nom d'utilisateur**
- Méthode : GET
- URL : `{{baseUrl}}/api/users/:username`
- En-têtes : `Authorization: Bearer {{token}}`

---

## Problèmes courants et solutions

### Problème : "Aucun jeton fourni" (401)
**Solution :** Assurez-vous d'inclure l'en-tête Authorization avec le jeton Bearer.

### Problème : "Identifiants invalides" (401)
**Solution :**
- Vérifiez que vous avez importé les utilisateurs avant d'essayer de vous connecter
- Vérifiez le nom d'utilisateur/mot de passe depuis le fichier JSON généré
- Les noms d'utilisateur et e-mails ne sont pas sensibles à la casse (stockés en minuscules)

### Problème : "Accès refusé" (403)
**Solution :** Vous essayez d'accéder au profil d'un autre utilisateur. Seuls les administrateurs peuvent le faire.

### Problème : "Utilisateur non trouvé" (404)
**Solution :** Le nom d'utilisateur n'existe pas dans la base de données. Importez d'abord les utilisateurs.

### Problème : Erreur de connexion MongoDB
**Solution :**
- Assurez-vous que MongoDB est en cours d'exécution : `mongod` ou démarrez le service MongoDB
- Vérifiez que votre fichier `.env` contient le bon MONGODB_URI

---

## Vérification de santé

Vérifier si l'API fonctionne :

```bash
curl http://localhost:9090/health
```

**Réponse :**
```json
{
  "status": "OK",
  "timestamp": "2024-01-12T10:30:00.000Z"
}
```

---

## Documentation Swagger

Pour une documentation interactive de l'API, visitez :

**http://localhost:9090/api-docs**

Cela fournit une interface conviviale pour tester tous les endpoints directement depuis votre navigateur.