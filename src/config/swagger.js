// src/config/swagger.js
import swaggerJSDoc from "swagger-jsdoc";

class SwaggerConfig {
  constructor() {
    this.options = {
      definition: {
        openapi: "3.0.0",
        info: {
          title: "PRESS 221 — API de gestion du pressing",
          version: "1.0.0",
          description:
            "API REST complète pour la gestion des employés, clients, services et dépôts du pressing PRESS 221.",
          contact: { name: "PRESS 221", email: "contact@press221.sn" },
        },
        servers: [
          {
            url: `http://localhost:${process.env.PORT || 3000}/api`,
            description: "Serveur de développement",
          },
        ],
        tags: [
          { name: "Employés",         description: "Gestion des employés du pressing" },
          { name: "Clients",          description: "Gestion des clients du pressing" },
          { name: "Types de service", description: "Gestion des services proposés" },
          { name: "Dépôts",           description: "Gestion des dépôts de vêtements" },
        ],
        components: {
          schemas: this._buildSchemas(),
        },
      },
      // Les routes n'ont PLUS de JSDoc Swagger — on lit uniquement les fichiers docs/
      apis: ["./src/docs/*.js"],
    };
  }

  _buildSchemas() {
    return {
      Poste: {
        type: "string",
        enum: ["REPASSEUR", "NETTOYEUR", "ACCUEIL"],
      },
      StatutDepot: {
        type: "string",
        enum: ["DEPOSE", "EN_TRAITEMENT", "PRET", "RETIRE"],
      },
      EmployeCreate: {
        type: "object",
        required: ["prenom", "nom", "email", "poste"],
        properties: {
          prenom:    { type: "string", example: "Amadou" },
          nom:       { type: "string", example: "Diallo" },
          email:     { type: "string", format: "email", example: "amadou@press221.sn" },
          telephone: { type: "string", example: "+221771234567" },
          poste:     { $ref: "#/components/schemas/Poste" },
        },
      },
      EmployeUpdate: {
        type: "object",
        properties: {
          prenom:    { type: "string" },
          nom:       { type: "string" },
          email:     { type: "string", format: "email" },
          telephone: { type: "string" },
          poste:     { $ref: "#/components/schemas/Poste" },
        },
      },
      Employe: {
        type: "object",
        properties: {
          id:        { type: "integer", example: 1 },
          prenom:    { type: "string",  example: "Amadou" },
          nom:       { type: "string",  example: "Diallo" },
          email:     { type: "string",  example: "amadou@press221.sn" },
          telephone: { type: "string",  example: "+221771234567" },
          poste:     { $ref: "#/components/schemas/Poste" },
          createdAt: { type: "string",  format: "date-time" },
          updatedAt: { type: "string",  format: "date-time" },
        },
      },
      ClientCreate: {
        type: "object",
        required: ["prenom", "nom", "email", "telephone"],
        properties: {
          prenom:    { type: "string", example: "Moussa" },
          nom:       { type: "string", example: "Sow" },
          email:     { type: "string", format: "email", example: "moussa@gmail.com" },
          telephone: { type: "string", example: "+221781112233" },
          adresse:   { type: "string", example: "Dakar Plateau, Rue 10" },
        },
      },
      ClientUpdate: {
        type: "object",
        properties: {
          prenom:    { type: "string" },
          nom:       { type: "string" },
          email:     { type: "string", format: "email" },
          telephone: { type: "string" },
          adresse:   { type: "string" },
        },
      },
      Client: {
        type: "object",
        properties: {
          id:        { type: "integer", example: 1 },
          prenom:    { type: "string",  example: "Moussa" },
          nom:       { type: "string",  example: "Sow" },
          email:     { type: "string",  example: "moussa@gmail.com" },
          telephone: { type: "string",  example: "+221781112233" },
          adresse:   { type: "string",  example: "Dakar Plateau, Rue 10" },
          createdAt: { type: "string",  format: "date-time" },
          updatedAt: { type: "string",  format: "date-time" },
        },
      },
      TypeServiceCreate: {
        type: "object",
        required: ["code", "libelle", "prix", "delai"],
        properties: {
          code:    { type: "string",  example: "NETT_SEC" },
          libelle: { type: "string",  example: "Nettoyage à sec" },
          prix:    { type: "number",  minimum: 0.01, example: 3500 },
          delai:   { type: "integer", minimum: 1,    example: 48 },
        },
      },
      TypeServiceUpdate: {
        type: "object",
        properties: {
          code:    { type: "string" },
          libelle: { type: "string" },
          prix:    { type: "number",  minimum: 0.01 },
          delai:   { type: "integer", minimum: 1 },
        },
      },
      TypeService: {
        type: "object",
        properties: {
          id:        { type: "integer", example: 1 },
          code:      { type: "string",  example: "NETT_SEC" },
          libelle:   { type: "string",  example: "Nettoyage à sec" },
          prix:      { type: "number",  example: 3500 },
          delai:     { type: "integer", example: 48 },
          createdAt: { type: "string",  format: "date-time" },
          updatedAt: { type: "string",  format: "date-time" },
        },
      },
      DepotCreate: {
        type: "object",
        required: ["clientId", "employeId", "serviceId", "description", "dateDepot"],
        properties: {
          clientId:    { type: "integer", example: 1 },
          employeId:   { type: "integer", example: 1 },
          serviceId:   { type: "integer", example: 1 },
          description: { type: "string",  example: "Costume gris taille L, taches col" },
          dateDepot:   { type: "string",  format: "date-time", example: "2025-04-07T09:00:00.000Z" },
        },
      },
      DepotUpdateStatut: {
        type: "object",
        required: ["statut"],
        properties: {
          statut: { $ref: "#/components/schemas/StatutDepot" },
        },
      },
      Depot: {
        type: "object",
        properties: {
          id:               { type: "integer", example: 1 },
          description:      { type: "string",  example: "Costume gris taille L" },
          dateDepot:        { type: "string",  format: "date-time" },
          dateRetraitPrevue:{ type: "string",  format: "date-time" },
          statut:           { $ref: "#/components/schemas/StatutDepot" },
          client:           { $ref: "#/components/schemas/Client" },
          employe:          { $ref: "#/components/schemas/Employe" },
          service:          { $ref: "#/components/schemas/TypeService" },
          createdAt:        { type: "string",  format: "date-time" },
          updatedAt:        { type: "string",  format: "date-time" },
        },
      },
      SuccessResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          message: { type: "string" },
          data:    { type: "object" },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          message: { type: "string" },
          errors: {
            type: "array",
            items: {
              type: "object",
              properties: {
                field:   { type: "string" },
                message: { type: "string" },
              },
            },
          },
        },
      },
    };
  }

  getSpec() {
    return swaggerJSDoc(this.options);
  }
}

export default new SwaggerConfig();
