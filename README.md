````markdown
# API Express JWT

API REST Node.js avec Express pour gérer l’authentification (login/register/profile) avec :

- JSON Web Token (JWT) pour l’authentification
- Rate limiting pour limiter les requêtes (global et login)
- Logs avec Winston (requêtes et erreurs)
- Swagger pour la documentation
- Fichier `users.json` comme base de données simple

---

## 🚀 Installation

1. Cloner le projet

```bash
git clone <repo-url>
cd express
````

2. Installer les dépendances

```bash
npm install
```

3. Créer le fichier `.env` à la racine

```env
PORT=3000
JWT_SECRET=super_secret_token_123
```

4. Créer le dossier `logs` pour Winston

```bash
mkdir logs
touch logs/.gitkeep
```

---

## ⚙️ Scripts npm

```bash
npm start      # Lancer le serveur
npm run dev    # Lancer le serveur en mode développement avec nodemon
```

---

## 📂 Structure du projet

```
express/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── routes/
│   │   └── auth.routes.js
│   ├── modules/
│   │   └── auth/
│   │       ├── auth.controller.js
│   │       └── auth.service.js
│   ├── middlewares/
│   │   ├── logger.middleware.js
│   │   ├── error.middleware.js
│   │   └── auth.middleware.js
│   └── config/
│       └── swagger.js
├── users.json
├── logs/
│   └── .gitkeep
├── package.json
└── .env
```

---

## 🔐 Auth / Endpoints

### Register

```
POST /api/auth/register
Content-Type: application/json
Body:
{
  "email": "test@test.com",
  "password": "123456"
}
```

Réponse :

```json
{
  "email": "test@test.com",
  "password": "<hashed_password>"
}
```

---

### Login

```
POST /api/auth/login
Content-Type: application/json
Body:
{
  "email": "test@test.com",
  "password": "123456"
}
```

Réponse :

```json
{
  "token": "<JWT_TOKEN>"
}
```

> Limité à 5 tentatives toutes les 15 minutes par IP

---

### Profile (JWT)

```
GET /api/auth/profile
Headers:
Authorization: Bearer <JWT_TOKEN>
```

Réponse :

```json
{
  "email": "test@test.com"
}
```

---

## 🛡️ Rate Limiting

* Global : 100 requêtes / IP / heure
* Login : 5 tentatives / IP / 15 minutes

---

## 📊 Logs avec Winston

* `logs/api.log` → toutes les requêtes (méthode, URL, body, query, headers)
* `logs/errors.log` → toutes les erreurs (stack, message, endpoint)

---

## 📖 Swagger Documentation

* URL : [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
* Documentation interactive avec tous les endpoints et modèles JSON

---

## ⚡ Notes

* Le projet utilise un simple fichier `users.json` comme DB. Pour production, remplacer par une vraie base de données.
* `.gitignore` :

```gitignore
node_modules
.env
/logs/*
!/logs/.gitkeep
```

* Ne jamais committer les tokens ou mots de passe réels.

---

## 🛠️ Stack

* Node.js
* Express
* JSON Web Token (JWT)
* Bcrypt
* Morgan
* Winston
* express-rate-limit
* Swagger UI / swagger-jsdoc

---

## 👨‍💻 Développement

* Lancer en dev avec reload automatique :

```bash
npm run dev
```

* Logs en console + fichier
* Tester les endpoints avec Postman ou Swagger UI

```

---

Si tu veux, je peux te faire **une version enrichie avec diagramme d’architecture + exemple de Swagger prêt à coller**, pour que le README soit vraiment **pro et partageable avec ton équipe**.  

Veux‑tu que je fasse ça ?
```
