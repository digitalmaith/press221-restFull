// src/validators/TypeServiceValidator.js
import { z } from "zod";

export class TypeServiceValidator {
  static get create() {
    return z.object({
      code:    z.string({ required_error: "Le code est obligatoire" }).min(1).trim().toUpperCase(),
      libelle: z.string({ required_error: "Le libellé est obligatoire" }).min(1).trim(),
      prix:    z.number({ required_error: "Le prix est obligatoire", invalid_type_error: "Le prix doit être un nombre" })
                .positive("Le prix doit être strictement positif (> 0)"),
      delai:   z.number({ required_error: "Le délai est obligatoire", invalid_type_error: "Le délai doit être un entier" })
                .int("Le délai doit être un nombre entier")
                .positive("Le délai doit être strictement positif (> 0)"),
    });
  }

  static get update() {
    return z.object({
      code:    z.string().min(1).trim().toUpperCase().optional(),
      libelle: z.string().min(1).trim().optional(),
      prix:    z.number().positive("Le prix doit être strictement positif").optional(),
      delai:   z.number().int().positive("Le délai doit être strictement positif").optional(),
    });
  }
}
