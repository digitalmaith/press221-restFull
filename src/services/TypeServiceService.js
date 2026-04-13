// src/services/TypeServiceService.js
import prisma from "../config/prisma.js";
import { BaseService } from "./BaseService.js";
import { AppError } from "../utils/AppError.js";

export class TypeServiceService extends BaseService {
  constructor() {
    super("typeService", "Type de service");
  }

  async #checkCodeUnique(code, excludeId = null) {
    const existing = await prisma.typeService.findFirst({
      where: { code, ...(excludeId ? { NOT: { id: excludeId } } : {}) },
    });
    if (existing) throw new AppError(`Le code '${code}' est déjà utilisé par un autre service.`, 409);
  }

  async #checkHasDepots(id) {
    const count = await prisma.depot.count({ where: { serviceId: id } });
    if (count > 0)
      throw new AppError(
        `Impossible de supprimer le service #${id} : ${count} dépôt(s) y sont rattachés.`,
        409
      );
  }

  async findAll() {
    return super.findAll();
  }

  async findById(id) {
    return super.findById(id);
  }

  async create(data) {
    await this.#checkCodeUnique(data.code);
    return super.create(data);
  }

  async update(id, data) {
    await this.findById(id);
    if (data.code) await this.#checkCodeUnique(data.code, id);
    return super.update(id, data);
  }

  async delete(id) {
    await this.findById(id);
    await this.#checkHasDepots(id);
    return super.delete(id);
  }
}
