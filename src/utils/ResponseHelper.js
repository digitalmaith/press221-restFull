// src/utils/ResponseHelper.js

/**
 * Classe utilitaire pour les réponses HTTP standardisées.
 *
 * Structure de réponse RESTful niveau 3 (HATEOAS) :
 * {
 *   success : boolean,
 *   message : string,
 *   data    : object | array | null,
 *   _links  : Link[]   ← liens hypermédias HATEOAS
 * }
 *
 * Structure d'un lien :
 *   { href, rel, method, title? }
 */
export class ResponseHelper {

  /**
   * Réponse succès — embarque les liens HATEOAS dans _links.
   * @param {import('express').Response} res
   * @param {*}      data
   * @param {string} message
   * @param {number} statusCode
   * @param {Array}  links   Tableau de liens produits par LinkFactory
   */
  static success(res, data, message = "Succès", statusCode = 200, links = []) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      _links: links,
    });
  }

  static error(res, message, statusCode = 400) {
    return res.status(statusCode).json({ success: false, message });
  }

  static validationError(res, errors) {
    return res.status(400).json({
      success: false,
      message: "Erreur de validation",
      errors,
    });
  }
}
