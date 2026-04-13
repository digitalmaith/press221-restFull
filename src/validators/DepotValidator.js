// src/validators/DepotValidator.js
import { z } from "zod";

const StatutEnum = z.enum(["DEPOSE", "EN_TRAITEMENT", "PRET", "RETIRE"], {
  errorMap: () => ({ message: "Statut invalide. Valeurs : DEPOSE, EN_TRAITEMENT, PRET, RETIRE" }),
});

export class DepotValidator {
  static get create() {
    return z.object({
      clientId:    z.number({ required_error: "clientId est obligatoire", invalid_type_error: "clientId doit être un entier" }).int().positive(),
      employeId:   z.number({ required_error: "employeId est obligatoire", invalid_type_error: "employeId doit être un entier" }).int().positive(),
      serviceId:   z.number({ required_error: "serviceId est obligatoire", invalid_type_error: "serviceId doit être un entier" }).int().positive(),
      description: z.string({ required_error: "La description est obligatoire" }).min(1, "La description ne peut pas être vide").trim(),
      dateDepot:   z
        .string({ required_error: "La dateDepot est obligatoire" })
        .datetime({ message: "dateDepot doit être une date ISO 8601 valide" })
        .refine((d) => new Date(d) <= new Date(), {
          message: "La dateDepot ne peut pas être dans le futur",
        }),
    });
  }

  static get updateStatut() {
    return z.object({
      statut: StatutEnum,
    });
  }
}
