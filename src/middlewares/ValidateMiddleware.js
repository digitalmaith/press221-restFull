// src/middlewares/ValidateMiddleware.js
import { ResponseHelper } from "../utils/ResponseHelper.js";

export class ValidateMiddleware {
  /**
   * Retourne un middleware Express qui valide req.body avec un schéma Zod.
   * @param {import('zod').ZodSchema} schema
   */
  static body(schema) {
    return (req, res, next) => {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        const errors = result.error.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        }));
        return ResponseHelper.validationError(res, errors);
      }
      req.body = result.data; // données nettoyées et transformées
      next();
    };
  }
}
