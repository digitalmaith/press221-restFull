// src/validators/ClientValidator.js
import { z } from "zod";

export class ClientValidator {
  static get create() {
    return z.object({
      prenom:    z.string({ required_error: "Le prénom est obligatoire" }).min(1).trim(),
      nom:       z.string({ required_error: "Le nom est obligatoire" }).min(1).trim(),
      email:     z.string({ required_error: "L'email est obligatoire" }).email("Format d'email invalide").toLowerCase().trim(),
      telephone: z.string({ required_error: "Le téléphone est obligatoire" }).min(1, "Le téléphone est obligatoire"),
      adresse:   z.string().optional(),
    });
  }

  static get update() {
    return z.object({
      prenom:    z.string().min(1).trim().optional(),
      nom:       z.string().min(1).trim().optional(),
      email:     z.string().email("Format d'email invalide").toLowerCase().trim().optional(),
      telephone: z.string().min(1).optional(),
      adresse:   z.string().optional(),
    });
  }
}
