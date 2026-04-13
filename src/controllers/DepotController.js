// src/controllers/DepotController.js
import { BaseController } from "./BaseController.js";
import { DepotService } from "../services/DepotService.js";
import { LinkFactory } from "../utils/LinkFactory.js";
import { ResponseHelper } from "../utils/ResponseHelper.js";

export class DepotController extends BaseController {
  constructor() {
    super(new DepotService(), {
      // Pour les dépôts, item reçoit l'objet complet (statut nécessaire pour les transitions)
      item:       (req, id, depot) => LinkFactory.depotLinks(req, depot),
      collection: (req)            => LinkFactory.depotsCollectionLinks(req),
    });
    this.updateStatut = this.updateStatut.bind(this);
  }

  // Surcharge getAll pour passer les filtres query string
  async getAll(req, res, next) {
    try {
      const { statut, clientId, employeId } = req.query;
      const data  = await this.service.findAll({ statut, clientId, employeId });
      const links = this.linksFor.collection(req);
      ResponseHelper.success(res, data, "Liste des dépôts récupérée", 200, links);
    } catch (err) { next(err); }
  }

  async create(req, res, next) {
    try {
      const data  = await this.service.create(req.body);
      const links = LinkFactory.depotLinks(req, data);
      ResponseHelper.success(res, data, "Dépôt enregistré avec succès", 201, links);
    } catch (err) { next(err); }
  }

  async updateStatut(req, res, next) {
    try {
      const data  = await this.service.updateStatut(Number(req.params.id), req.body.statut);
      const links = LinkFactory.depotLinks(req, data);
      ResponseHelper.success(res, data, "Statut du dépôt mis à jour", 200, links);
    } catch (err) { next(err); }
  }
}
