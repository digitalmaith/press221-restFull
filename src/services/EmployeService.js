// src/services/EmployeService.js
import prisma from "../config/prisma.js";
import { BaseService } from "./BaseService.js";
import { AppError } from "../utils/AppError.js";

export class EmployeService extends BaseService {
  constructor() {
    super("employe", "Employé");
  }

  async #checkEmailUnique(email, excludeId = null) {
    const existing = await prisma.employe.findFirst({
      where: { email, ...(excludeId ? { NOT: { id: excludeId } } : {}) },
    });
    if (existing) throw new AppError(`L'email '${email}' est déjà utilisé par un autre employé.`, 409);
  }

  async #checkHasDepotsEnCours(id) {
    const count = await prisma.depot.count({
      where: { employeId: id, statut: { not: "RETIRE" } },
    });
    if (count > 0)
      throw new AppError(
        `Impossible de supprimer l'employé #${id} : ${count} dépôt(s) en cours lui sont assignés.`,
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
    await this.#checkEmailUnique(data.email);
    return super.create(data);
  }

  async update(id, data) {
    await this.findById(id);
    if (data.email) await this.#checkEmailUnique(data.email, id);
    return super.update(id, data);
  }

  async delete(id) {
    await this.findById(id);
    await this.#checkHasDepotsEnCours(id);
    return super.delete(id);
  }
}
