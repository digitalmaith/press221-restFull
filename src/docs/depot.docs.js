// src/docs/depot.docs.js

/**
 * @swagger
 * /depots:
 *   get:
 *     summary: Récupérer tous les dépôts
 *     tags: [Dépôts]
 *     description: Retourne la liste de tous les dépôts. Des filtres optionnels peuvent être appliqués.
 *     parameters:
 *       - in: query
 *         name: statut
 *         schema:
 *           $ref: '#/components/schemas/StatutDepot'
 *         description: Filtrer par statut du dépôt
 *       - in: query
 *         name: clientId
 *         schema:
 *           type: integer
 *         description: Filtrer par identifiant client
 *       - in: query
 *         name: employeId
 *         schema:
 *           type: integer
 *         description: Filtrer par identifiant employé réceptionniste
 *     responses:
 *       200:
 *         description: Liste des dépôts
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Depot'
 */

/**
 * @swagger
 * /depots/{id}:
 *   get:
 *     summary: Récupérer un dépôt par ID
 *     tags: [Dépôts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identifiant du dépôt
 *     responses:
 *       200:
 *         description: Dépôt trouvé
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Depot'
 *       404:
 *         description: Dépôt introuvable
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /depots:
 *   post:
 *     summary: Enregistrer un nouveau dépôt
 *     tags: [Dépôts]
 *     description: |
 *       Enregistre un vêtement déposé par un client.
 *
 *       **Règles automatiques appliquées :**
 *       - Le statut initial est forcé à `DEPOSE`.
 *       - La `dateRetraitPrevue` est **calculée automatiquement** :
 *         `dateDepot + délai du service (en heures)`.
 *       - La `dateDepot` ne peut pas être dans le futur.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DepotCreate'
 *           example:
 *             clientId: 1
 *             employeId: 1
 *             serviceId: 1
 *             description: "Costume gris taille L, taches sur le col"
 *             dateDepot: "2025-04-07T09:00:00.000Z"
 *     responses:
 *       201:
 *         description: Dépôt enregistré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Depot'
 *       400:
 *         description: Erreur de validation (dateDepot future, champs manquants…)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Client, employé ou service introuvable
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /depots/{id}/statut:
 *   patch:
 *     summary: Mettre à jour le statut d'un dépôt
 *     tags: [Dépôts]
 *     description: |
 *       Met à jour le statut d'un dépôt existant.
 *
 *       **Transitions autorisées :**
 *       `DEPOSE` → `EN_TRAITEMENT` → `PRET` → `RETIRE`
 *
 *       Un dépôt avec statut `RETIRE` **ne peut plus** changer de statut.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identifiant du dépôt
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DepotUpdateStatut'
 *           example:
 *             statut: "EN_TRAITEMENT"
 *     responses:
 *       200:
 *         description: Statut mis à jour
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Depot'
 *       400:
 *         description: Statut invalide
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Dépôt introuvable
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       409:
 *         description: Dépôt déjà retiré — changement de statut impossible
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
