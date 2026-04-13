// src/services/DepotService.js
import prisma from "../config/prisma.js";
import { BaseService } from "./BaseService.js";
import { AppError } from "../utils/AppError.js";

export class DepotService extends BaseService {
  constructor() {
    super("depot", "Dépôt");
  }

  /** Relations à inclure systématiquement */
  get #include() {
    return { client: true, employe: true, service: true };
  }

  async #resolveRelations(clientId, employeId, serviceId) {
    const [client, employe, service] = await Promise.all([
      prisma.client.findUnique({ where: { id: clientId } }),
      prisma.employe.findUnique({ where: { id: employeId } }),
      prisma.typeService.findUnique({ where: { id: serviceId } }),
    ]);
    if (!client)  throw new AppError(`Client #${clientId} introuvable.`, 404);
    if (!employe) throw new AppError(`Employé #${employeId} introuvable.`, 404);
    if (!service) throw new AppError(`Type de service #${serviceId} introuvable.`, 404);
    return { client, employe, service };
  }

  #calcDateRetraitPrevue(dateDepot, delaiHeures) {
    return new Date(new Date(dateDepot).getTime() + delaiHeures * 60 * 60 * 1000);
  }

  async findAll(filters = {}) {
    const where = {};
    if (filters.statut)    where.statut    = filters.statut;
    if (filters.clientId)  where.clientId  = Number(filters.clientId);
    if (filters.employeId) where.employeId = Number(filters.employeId);

    return prisma.depot.findMany({
      where,
      include: this.#include,
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id) {
    const depot = await prisma.depot.findUnique({
      where: { id },
      include: this.#include,
    });
    if (!depot) throw new AppError(`Dépôt #${id} introuvable.`, 404);
    return depot;
  }

  async create({ clientId, employeId, serviceId, description, dateDepot }) {
    const { service } = await this.#resolveRelations(clientId, employeId, serviceId);

    const dateRetraitPrevue = this.#calcDateRetraitPrevue(dateDepot, service.delai);

    return prisma.depot.create({
      data: {
        clientId,
        employeId,
        serviceId,
        description,
        dateDepot:         new Date(dateDepot),
        dateRetraitPrevue,
        statut:            "DEPOSE",
      },
      include: this.#include,
    });
  }

  async updateStatut(id, statut) {
    const depot = await this.findById(id);

    if (depot.statut === "RETIRE")
      throw new AppError("Un dépôt déjà retiré ne peut plus changer de statut.", 409);

    return prisma.depot.update({
      where: { id },
      data:  { statut },
      include: this.#include,
    });
  }
}
