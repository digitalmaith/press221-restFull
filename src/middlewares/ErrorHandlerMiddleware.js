// src/middlewares/ErrorHandlerMiddleware.js
import { Prisma } from "@prisma/client";
import { AppError } from "../utils/AppError.js";

export class ErrorHandlerMiddleware {
  /**
   * Gestionnaire d'erreurs global Express (4 paramètres obligatoires).
   */
  static handle(err, req, res, next) {
    // 1. Erreur métier contrôlée (AppError)
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    }

    // 2. Erreurs Prisma connues
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      return ErrorHandlerMiddleware._handlePrismaError(err, res);
    }

    // 3. Erreur inconnue (bug serveur)
    console.error("❌ Erreur interne non gérée :", err);
    return res.status(500).json({
      success: false,
      message: "Erreur interne du serveur",
    });
  }

  static _handlePrismaError(err, res) {
    switch (err.code) {
      case "P2002": {
        const field = err.meta?.target?.[0] ?? "champ";
        return res.status(409).json({
          success: false,
          message: `La valeur du champ '${field}' est déjà utilisée.`,
        });
      }
      case "P2025":
        return res.status(404).json({
          success: false,
          message: "Enregistrement introuvable.",
        });
      case "P2003":
        return res.status(400).json({
          success: false,
          message: "Référence invalide : un enregistrement lié est introuvable.",
        });
      default:
        return res.status(500).json({
          success: false,
          message: `Erreur base de données (code ${err.code}).`,
        });
    }
  }
}
