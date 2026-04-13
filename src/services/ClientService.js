// src/services/ClientService.js
import prisma from "../config/prisma.js";
import { BaseService } from "./BaseService.js";
import { AppError } from "../utils/AppError.js";

export class ClientService extends BaseService {
  constructor() {
    super("client", "Client");
  }

  async #checkEmailUnique(email, excludeId = null) {
    const existing = await prisma.client.findFirst({
      where: { email, ...(excludeId ? { NOT: { id: excludeId } } : {}) },
    });
    if (existing) throw new AppError(`L'email '${email}' est déjà utilisé par un autre client.`, 409);
  }

  async #checkHasDepotsNonRetires(id) {
    const count = await prisma.depot.count({
      where: { clientId: id, statut: { not: "RETIRE" } },
    });
    if (count > 0)
      throw new AppError(
        `Impossible de supprimer le client #${id} : ${count} dépôt(s) non retiré(s) lui appartiennent.`,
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
    await this.#checkHasDepotsNonRetires(id);
    return super.delete(id);
  }
}
