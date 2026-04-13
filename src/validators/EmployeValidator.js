// src/validators/EmployeValidator.js
import { z } from "zod";

const PosteEnum = z.enum(["REPASSEUR", "NETTOYEUR", "ACCUEIL"], {
  errorMap: () => ({ message: "Poste invalide. Valeurs : REPASSEUR, NETTOYEUR, ACCUEIL" }),
});

export class EmployeValidator {
  static get create() {
    return z.object({
      prenom:    z.string({ required_error: "Le prénom est obligatoire" }).min(1).trim(),
      nom:       z.string({ required_error: "Le nom est obligatoire" }).min(1).trim(),
      email:     z.string({ required_error: "L'email est obligatoire" }).email("Format d'email invalide").toLowerCase().trim(),
      telephone: z.string().optional(),
      poste:     PosteEnum,
    });
  }

  static get update() {
    return z.object({
      prenom:    z.string().min(1).trim().optional(),
      nom:       z.string().min(1).trim().optional(),
      email:     z.string().email("Format d'email invalide").toLowerCase().trim().optional(),
      telephone: z.string().optional(),
      poste:     PosteEnum.optional(),
    });
  }
}
