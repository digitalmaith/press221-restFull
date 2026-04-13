// src/controllers/BaseController.js
import { ResponseHelper } from "../utils/ResponseHelper.js";

/**
 * Classe de base abstraite pour tous les controllers.
 *
 * Chaque méthode accepte un paramètre `linksFor` (objet de fonctions
 * LinkFactory) injecté par les sous-classes, permettant de construire
 * les liens HATEOAS adaptés à chaque ressource.
 */
export class BaseController {
  /**
   * @param {import('../services/BaseService.js').BaseService} service
   * @param {{ item: Function, collection: Function }} linksFor
   */
  constructor(service, linksFor) {
    if (new.target === BaseController) {
      throw new Error("BaseController est une classe abstraite.");
    }
    this.service  = service;
    this.linksFor = linksFor;

    this.getAll  = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.create  = this.create.bind(this);
    this.update  = this.update.bind(this);
    this.delete  = this.delete.bind(this);
  }

  async getAll(req, res, next) {
    try {
      const data  = await this.service.findAll();
      const links = this.linksFor.collection(req);
      ResponseHelper.success(res, data, "Liste récupérée", 200, links);
    } catch (err) { next(err); }
  }

  async getById(req, res, next) {
    try {
      const data  = await this.service.findById(Number(req.params.id));
      const links = this.linksFor.item(req, data.id, data);
      ResponseHelper.success(res, data, "Enregistrement récupéré", 200, links);
    } catch (err) { next(err); }
  }

  async create(req, res, next) {
    try {
      const data  = await this.service.create(req.body);
      const links = this.linksFor.item(req, data.id, data);
      ResponseHelper.success(res, data, "Créé avec succès", 201, links);
    } catch (err) { next(err); }
  }

  async update(req, res, next) {
    try {
      const data  = await this.service.update(Number(req.params.id), req.body);
      const links = this.linksFor.item(req, data.id, data);
      ResponseHelper.success(res, data, "Mis à jour avec succès", 200, links);
    } catch (err) { next(err); }
  }

  async delete(req, res, next) {
    try {
      await this.service.delete(Number(req.params.id));
      const links = this.linksFor.collection(req);
      ResponseHelper.success(res, null, "Supprimé avec succès", 200, links);
    } catch (err) { next(err); }
  }
}
