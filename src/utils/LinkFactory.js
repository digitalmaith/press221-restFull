// src/utils/LinkFactory.js
import { HateoasBuilder } from "./HateoasBuilder.js";

/**
 * Fabrique de liens HATEOAS par type de ressource.
 *
 * Centralise la logique de génération des liens pour chaque entité.
 * Chaque méthode statique retourne un tableau de liens prêts à être
 * embarqués dans la réponse JSON.
 */
export class LinkFactory {

  // ── Employés ───────────────────────────────────────────────────────────────

  static employeLinks(req, id) {
    return new HateoasBuilder(req)
      .self(`/employes/${id}`)
      .update(`/employes/${id}`, "Modifier l'employé")
      .remove(`/employes/${id}`, "Supprimer l'employé")
      .collection("employes")
      .create("employes", "Créer un nouvel employé")
      .related("depots", `/depots?employeId=${id}`, "Dépôts de cet employé")
      .build();
  }

  static employesCollectionLinks(req) {
    return new HateoasBuilder(req)
      .self("/employes")
      .create("employes", "Créer un nouvel employé")
      .build();
  }

  // ── Clients ────────────────────────────────────────────────────────────────

  static clientLinks(req, id) {
    return new HateoasBuilder(req)
      .self(`/clients/${id}`)
      .update(`/clients/${id}`, "Modifier le client")
      .remove(`/clients/${id}`, "Supprimer le client")
      .collection("clients")
      .create("clients", "Créer un nouveau client")
      .related("depots", `/depots?clientId=${id}`, "Dépôts de ce client")
      .build();
  }

  static clientsCollectionLinks(req) {
    return new HateoasBuilder(req)
      .self("/clients")
      .create("clients", "Créer un nouveau client")
      .build();
  }

  // ── Types de service ───────────────────────────────────────────────────────

  static serviceLinks(req, id) {
    return new HateoasBuilder(req)
      .self(`/services/${id}`)
      .update(`/services/${id}`, "Modifier le service")
      .remove(`/services/${id}`, "Supprimer le service")
      .collection("services")
      .create("services", "Créer un nouveau service")
      .build();
  }

  static servicesCollectionLinks(req) {
    return new HateoasBuilder(req)
      .self("/services")
      .create("services", "Créer un nouveau service")
      .build();
  }

  // ── Dépôts ─────────────────────────────────────────────────────────────────

  static depotLinks(req, depot) {
    const builder = new HateoasBuilder(req)
      .self(`/depots/${depot.id}`)
      .collection("depots")
      .create("depots", "Créer un nouveau dépôt")
      .related("client",  `/clients/${depot.clientId}`,  "Client propriétaire")
      .related("employe", `/employes/${depot.employeId}`, "Employé réceptionniste")
      .related("service", `/services/${depot.serviceId}`, "Type de service");

    // Liens de transition de statut conditionnels selon l'état actuel
    const transitions = LinkFactory._depotTransitions(depot.statut);
    transitions.forEach(({ statut, title }) => {
      builder.patch(`/depots/${depot.id}/statut`, `transition:${statut}`, title);
    });

    return builder.build();
  }

  static depotsCollectionLinks(req) {
    return new HateoasBuilder(req)
      .self("/depots")
      .create("depots", "Créer un nouveau dépôt")
      .related("filter:statut",   "/depots?statut=DEPOSE",        "Filtrer par statut")
      .related("filter:clientId", "/depots?clientId={clientId}",  "Filtrer par client")
      .related("filter:employeId","/depots?employeId={employeId}","Filtrer par employé")
      .build();
  }

  /**
   * Retourne les transitions de statut autorisées selon l'état courant.
   * Un dépôt RETIRE est terminal : aucune transition possible.
   */
  static _depotTransitions(statutActuel) {
    const map = {
      DEPOSE:        [{ statut: "EN_TRAITEMENT", title: "Passer en traitement" }],
      EN_TRAITEMENT: [{ statut: "PRET",          title: "Marquer comme prêt" }],
      PRET:          [{ statut: "RETIRE",         title: "Marquer comme retiré" }],
      RETIRE:        [], // état terminal
    };
    return map[statutActuel] ?? [];
  }
}
