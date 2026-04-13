// src/utils/HateoasBuilder.js

/**
 * Classe responsable de la construction des liens HATEOAS.
 *
 * HATEOAS (Hypermedia As The Engine Of Application State) est la contrainte
 * qui rend une API pleinement RESTful (niveau 3 de Richardson).
 *
 * Chaque réponse embarque ses propres liens hypermédias, permettant au client
 * de naviguer dans l'API sans connaître les URLs à l'avance.
 *
 * Structure d'un lien :
 *   { href, rel, method, title? }
 *
 * Rels standards utilisés :
 *   self       → lien vers la ressource elle-même
 *   collection → lien vers la liste de ressources
 *   create     → créer une nouvelle ressource
 *   update     → mettre à jour la ressource
 *   delete     → supprimer la ressource
 *   related    → lien vers une ressource liée
 */
export class HateoasBuilder {
  /**
   * @param {import('express').Request} req  Requête Express (pour construire l'URL de base)
   */
  constructor(req) {
    const protocol = req.protocol;
    const host     = req.get("host");
    this.base      = `${protocol}://${host}/api`;
    this._links    = [];
  }

  // ── Méthodes fluides (chaînage) ────────────────────────────────────────────

  add(rel, href, method = "GET", title = null) {
    const link = { href, rel, method };
    if (title) link.title = title;
    this._links.push(link);
    return this;
  }

  self(path, method = "GET") {
    return this.add("self", `${this.base}${path}`, method);
  }

  collection(resource) {
    return this.add("collection", `${this.base}/${resource}`, "GET", `Liste des ${resource}`);
  }

  create(resource, title = null) {
    return this.add("create", `${this.base}/${resource}`, "POST", title || `Créer un(e) ${resource}`);
  }

  update(path, title = null) {
    return this.add("update", `${this.base}${path}`, "PUT", title || "Mettre à jour");
  }

  patch(path, rel, title = null) {
    return this.add(rel, `${this.base}${path}`, "PATCH", title);
  }

  remove(path, title = null) {
    return this.add("delete", `${this.base}${path}`, "DELETE", title || "Supprimer");
  }

  related(rel, path, title = null) {
    return this.add(rel, `${this.base}${path}`, "GET", title);
  }

  // ── Construction finale ────────────────────────────────────────────────────

  build() {
    return this._links;
  }
}
