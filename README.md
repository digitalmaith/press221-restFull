# 🧺 PRESS 221 — API de Gestion du Pressing

API REST professionnelle pour la gestion des employés, clients, types de service et dépôts de vêtements du pressing **PRESS 221**.

---

## 🏗️ Architecture du projet

```
press221/
├── prisma/
│   ├── schema.prisma          # Modèles de données (Prisma ORM)
│   └── seed.js                # Données initiales
├── src/
│   ├── config/
│   │   ├── prisma.js          # Client Prisma singleton
│   │   └── swagger.js         # Configuration Swagger / OpenAPI 3.0
│   ├── controllers/           # Couche HTTP — reçoit req, envoie res
│   │   ├── employe.controller.js
│   │   ├── client.controller.js
│   │   ├── typeService.controller.js
│   │   └── depot.controller.js
│   ├── services/              # Couche métier — logique, règles, BDD
│   │   ├── employe.service.js
│   │   ├── client.service.js
│   │   ├── typeService.service.js
│   │   └── depot.service.js
│   ├── routes/                # Définition des routes + annotations Swagger
│   │   ├── employe.routes.js
│   │   ├── client.routes.js
│   │   ├── typeService.routes.js
│   │   └── depot.routes.js
│   ├── validators/            # Schémas de validation Zod
│   │   ├── employe.validator.js
│   │   ├── client.validator.js
│   │   ├── typeService.validator.js
│   │   └── depot.validator.js
│   ├── middlewares/
│   │   ├── validate.js        # Middleware générique Zod
│   │   └── errorHandler.js    # Gestionnaire d'erreurs global
│   ├── utils/
│   │   ├── AppError.js        # Classe d'erreur métier personnalisée
│   │   └── response.js        # Helpers de réponse standardisée
│   └── index.js               # Point d'entrée Express
├── .env.example
├── .gitignore
└── package.json
```

---

## ⚙️ Stack technique

| Technologie       | Rôle                          |
|-------------------|-------------------------------|
| Node.js + Express | Serveur HTTP / routage        |
| PostgreSQL        | Base de données relationnelle |
| Prisma ORM        | Modélisation & requêtes BDD   |
| Zod               | Validation des entrées        |
| Swagger UI        | Documentation interactive     |
| Morgan            | Logging HTTP                  |
| dotenv            | Variables d'environnement     |

---

## 🚀 Installation et démarrage

### 1. Cloner et installer les dépendances

```bash
git clone <repo>
cd press221
npm install
```

### 2. Configurer l'environnement

```bash
cp .env.example .env
# Éditer .env avec vos informations PostgreSQL
```

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/press221?schema=public"
PORT=3000
NODE_ENV=development
```

### 3. Initialiser la base de données

```bash
# Générer le client Prisma
npm run prisma:generate

# Appliquer les migrations
npm run prisma:migrate

# (Optionnel) Charger les données de test
npm run prisma:seed
```

### 4. Démarrer le serveur

```bash
# Développement (hot reload)
npm run dev

# Production
npm start
```

---

## 📖 Documentation API

Une fois le serveur démarré, la documentation Swagger est accessible à :

```
http://localhost:3000/api-docs
```

Le JSON OpenAPI brut (pour import Postman) :

```
http://localhost:3000/api-docs.json
```

---

## 🔗 Endpoints disponibles

### Employés — `/api/employes`
| Méthode | Route              | Description              |
|---------|--------------------|--------------------------|
| GET     | `/api/employes`    | Liste tous les employés  |
| GET     | `/api/employes/:id`| Récupère un employé      |
| POST    | `/api/employes`    | Crée un employé          |
| PUT     | `/api/employes/:id`| Met à jour un employé    |
| DELETE  | `/api/employes/:id`| Supprime un employé      |

### Clients — `/api/clients`
| Méthode | Route             | Description           |
|---------|-------------------|-----------------------|
| GET     | `/api/clients`    | Liste tous les clients|
| GET     | `/api/clients/:id`| Récupère un client    |
| POST    | `/api/clients`    | Crée un client        |
| PUT     | `/api/clients/:id`| Met à jour un client  |
| DELETE  | `/api/clients/:id`| Supprime un client    |

### Types de service — `/api/services`
| Méthode | Route              | Description             |
|---------|--------------------|-------------------------|
| GET     | `/api/services`    | Liste tous les services |
| GET     | `/api/services/:id`| Récupère un service     |
| POST    | `/api/services`    | Crée un service         |
| PUT     | `/api/services/:id`| Met à jour un service   |
| DELETE  | `/api/services/:id`| Supprime un service     |

### Dépôts — `/api/depots`
| Méthode | Route                    | Description                  |
|---------|--------------------------|------------------------------|
| GET     | `/api/depots`            | Liste les dépôts (+ filtres) |
| GET     | `/api/depots/:id`        | Récupère un dépôt            |
| POST    | `/api/depots`            | Enregistre un dépôt          |
| PATCH   | `/api/depots/:id/statut` | Met à jour le statut         |

**Filtres disponibles sur GET /api/depots :**
- `?statut=DEPOSE|EN_TRAITEMENT|PRET|RETIRE`
- `?clientId=1`
- `?employeId=1`

---

## ✅ Règles métier implémentées

- ✔ Email unique pour les employés et clients
- ✔ Code unique pour les types de service
- ✔ `dateDepot` ≤ aujourd'hui (validée par Zod)
- ✔ `dateRetraitPrevue` calculée automatiquement = `dateDepot` + délai du service
- ✔ Statut initial des dépôts = `DEPOSE`
- ✔ Un dépôt avec statut `RETIRE` ne peut plus changer de statut
- ✔ Suppression employé bloquée si dépôts en cours (statut ≠ RETIRE)
- ✔ Suppression client bloquée si dépôts non retirés
- ✔ Suppression service bloquée si des dépôts y sont rattachés

---

## 📦 Format de réponse uniforme

```json
// Succès
{
  "success": true,
  "message": "Employé créé avec succès",
  "data": { ... }
}

// Erreur de validation
{
  "success": false,
  "message": "Erreur de validation",
  "errors": [
    { "field": "email", "message": "Format d'email invalide" }
  ]
}

// Erreur métier
{
  "success": false,
  "message": "Impossible de supprimer l'employé #1 : il a 2 dépôt(s) en cours."
}
```

---

## 🛠️ Scripts disponibles

```bash
npm run dev              # Démarre en mode développement (nodemon)
npm start                # Démarre en mode production
npm run prisma:generate  # Génère le client Prisma
npm run prisma:migrate   # Applique les migrations
npm run prisma:studio    # Ouvre Prisma Studio (GUI)
npm run prisma:seed      # Charge les données initiales
```
