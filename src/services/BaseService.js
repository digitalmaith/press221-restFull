// src/services/BaseService.js
import prisma from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

/**
 * Classe de base abstraite pour tous les services.
 * Fournit les opérations CRUD génériques via Prisma.
 */
export class BaseService {
  /**
   * @param {string} modelName  Nom du modèle Prisma (ex: "employe")
   * @param {string} entityLabel  Label lisible pour les messages d'erreur (ex: "Employé")
   */
  constructor(modelName, entityLabel) {
    if (new.target === BaseService) {
      throw new Error("BaseService est une classe abstraite et ne peut pas être instanciée directement.");
    }
    this.model = prisma[modelName];
    this.entityLabel = entityLabel;
  }

  async findAll(options = {}) {
    return this.model.findMany({ orderBy: { createdAt: "desc" }, ...options });
  }

  async findById(id, options = {}) {
    const record = await this.model.findUnique({ where: { id }, ...options });
    if (!record) throw new AppError(`${this.entityLabel} #${id} introuvable`, 404);
    return record;
  }

  async create(data) {
    return this.model.create({ data });
  }

  async update(id, data) {
    await this.findById(id);
    return this.model.update({ where: { id }, data });
  }

  async delete(id) {
    await this.findById(id);
    return this.model.delete({ where: { id } });
  }
}
